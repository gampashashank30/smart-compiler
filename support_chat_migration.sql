-- ════════════════════════════════════════════════════════════════════════════
-- Student ↔ Founder chat  (run once in Supabase → SQL Editor)
--
-- Security model
--   • Students can only READ their own conversation (row-level security).
--     They have NO insert / update / delete rights on the table, so nothing typed
--     in the browser console can write, edit or delete a message.
--   • Every write (send, mark as seen, delete) goes through the Express server,
--     which verifies the user's token and calls the functions below with the
--     service-role key. Those functions are not callable by students.
--   • Admins are the emails in the server's ADMIN_EMAILS; the server copies them
--     into support_admins at startup (used for the admin's live inbox).
--   • "Typing…" uses Realtime Broadcast on a private channel: nothing is stored.
-- Safe to run more than once.
-- ════════════════════════════════════════════════════════════════════════════

-- ── 1. Messages ─────────────────────────────────────────────────────────────
create table if not exists public.support_messages (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid not null references auth.users(id) on delete cascade,  -- account deleted → messages deleted
  sender      text not null check (sender in ('student', 'founder')),
  body        text not null check (char_length(body) between 1 and 1000),
  created_at  timestamptz not null default now(),
  read_at     timestamptz                                                   -- set when the other side has seen it
);

create index if not exists support_messages_student_created_idx
  on public.support_messages (student_id, created_at desc);
create index if not exists support_messages_unread_idx
  on public.support_messages (student_id, sender)
  where read_at is null;

-- ── 2. Admins (synced from ADMIN_EMAILS by the server) ───────────────────────
create table if not exists public.support_admins (
  email text primary key
);
alter table public.support_admins enable row level security;   -- no policies: not readable through the API
revoke all on public.support_admins from anon, authenticated;

create or replace function public.is_support_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.support_admins
    where email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
revoke all on function public.is_support_admin() from public, anon;
grant execute on function public.is_support_admin() to authenticated;

-- ── 3. Row-level security: read-only, own conversation (admin: all) ──────────
alter table public.support_messages enable row level security;
revoke all on public.support_messages from anon, authenticated;
grant select on public.support_messages to authenticated;

drop policy if exists support_messages_read on public.support_messages;
create policy support_messages_read
  on public.support_messages
  for select
  to authenticated
  using (student_id = (select auth.uid()) or (select public.is_support_admin()));

-- ── 4. Server-only functions (service role) ──────────────────────────────────

-- Send a message. Limits for students: 1000 characters, 10 per minute, 30 per day.
create or replace function public.support_send(p_student uuid, p_sender text, p_body text)
returns public.support_messages
language plpgsql
security definer
set search_path = public
as $$
declare
  v_body text := btrim(coalesce(p_body, ''));
  v_row  public.support_messages;
  v_n    int;
begin
  if p_student is null then raise exception 'NO_STUDENT'; end if;
  if p_sender not in ('student', 'founder') then raise exception 'BAD_SENDER'; end if;
  if char_length(v_body) = 0 then raise exception 'EMPTY'; end if;
  if char_length(v_body) > 1000 then raise exception 'TOO_LONG'; end if;

  if p_sender = 'student' then
    -- One student at a time, so parallel requests cannot slip past the limits.
    perform pg_advisory_xact_lock(hashtext('support:' || p_student::text));
    select count(*) into v_n from public.support_messages
      where student_id = p_student and sender = 'student' and created_at > now() - interval '1 minute';
    if v_n >= 10 then raise exception 'TOO_FAST'; end if;
    select count(*) into v_n from public.support_messages
      where student_id = p_student and sender = 'student' and created_at > now() - interval '24 hours';
    if v_n >= 30 then raise exception 'DAILY_LIMIT'; end if;
  end if;

  insert into public.support_messages (student_id, sender, body)
  values (p_student, p_sender, v_body)
  returning * into v_row;
  return v_row;
end;
$$;

-- Latest messages of one conversation, oldest first.
create or replace function public.support_list(p_student uuid, p_limit int default 200)
returns setof public.support_messages
language sql
stable
security definer
set search_path = public
as $$
  select * from (
    select * from public.support_messages
    where student_id = p_student
    order by created_at desc
    limit least(greatest(coalesce(p_limit, 200), 1), 500)
  ) t
  order by created_at asc;
$$;

-- Mark the other side's messages as seen (blue ticks).
create or replace function public.support_mark_read(p_student uuid, p_reader text)
returns int
language plpgsql
security definer
set search_path = public
as $$
declare v_n int;
begin
  if p_reader not in ('student', 'founder') then raise exception 'BAD_SENDER'; end if;
  update public.support_messages
     set read_at = now()
   where student_id = p_student and sender <> p_reader and read_at is null;
  get diagnostics v_n = row_count;
  return v_n;
end;
$$;

-- Unread founder replies for one student (header badge).
create or replace function public.support_unread(p_student uuid)
returns int
language sql
stable
security definer
set search_path = public
as $$
  select count(*)::int from public.support_messages
  where student_id = p_student and sender = 'founder' and read_at is null;
$$;

-- Admin inbox: one row per student with counts and the last message.
create or replace function public.support_threads()
returns table (
  student_id   uuid,
  email        text,
  total_count  int,
  unread_count int,
  last_body    text,
  last_sender  text,
  last_at      timestamptz
)
language sql
stable
security definer
set search_path = public, auth
as $$
  select m.student_id,
         u.email::text,
         count(*)::int,
         (count(*) filter (where m.sender = 'student' and m.read_at is null))::int,
         left((array_agg(m.body   order by m.created_at desc))[1], 140),
         (array_agg(m.sender order by m.created_at desc))[1],
         max(m.created_at)
    from public.support_messages m
    left join auth.users u on u.id = m.student_id
   group by m.student_id, u.email
   order by max(m.created_at) desc;
$$;

-- Admin deletes (rows are removed from the database).
create or replace function public.support_delete_message(p_id uuid)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  delete from public.support_messages where id = p_id;
  return found;
end;
$$;

create or replace function public.support_clear_thread(p_student uuid)
returns int
language plpgsql
security definer
set search_path = public
as $$
declare v_n int;
begin
  delete from public.support_messages where student_id = p_student;
  get diagnostics v_n = row_count;
  return v_n;
end;
$$;

-- Replace the admin list (called by the server at startup with ADMIN_EMAILS).
create or replace function public.support_set_admins(p_emails text[])
returns void
language plpgsql
security definer
set search_path = public
as $$
declare v_emails text[];
begin
  select coalesce(array_agg(distinct lower(btrim(e))), '{}')
    into v_emails
    from unnest(coalesce(p_emails, '{}')) e
   where btrim(e) <> '';
  delete from public.support_admins where not (email = any (v_emails));
  insert into public.support_admins (email)
  select unnest(v_emails)
  on conflict (email) do nothing;
end;
$$;

do $$
declare f text;
begin
  foreach f in array array[
    'support_send(uuid, text, text)', 'support_list(uuid, int)', 'support_mark_read(uuid, text)',
    'support_unread(uuid)', 'support_threads()', 'support_delete_message(uuid)',
    'support_clear_thread(uuid)', 'support_set_admins(text[])'
  ] loop
    execute format('revoke all on function public.%s from public, anon, authenticated', f);
    execute format('grant execute on function public.%s to service_role', f);
  end loop;
end $$;

-- ── 5. Realtime: instant new messages, ticks and deletes ─────────────────────
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and not exists (
       select 1 from pg_publication_tables
       where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'support_messages'
     ) then
    alter publication supabase_realtime add table public.support_messages;
  end if;
end $$;

-- "Typing…" on private channel  support-typing:<student id>
-- Only that student and the admin may join it. Broadcasts are not stored.
do $$
begin
  if to_regclass('realtime.messages') is not null then
    execute 'drop policy if exists support_typing_read on realtime.messages';
    execute 'drop policy if exists support_typing_send on realtime.messages';
    execute $p$
      create policy support_typing_read on realtime.messages
        for select to authenticated
        using (
          realtime.messages.extension = 'broadcast'
          and realtime.topic() like 'support-typing:%'
          and (realtime.topic() = 'support-typing:' || (select auth.uid())::text
               or (select public.is_support_admin()))
        )
    $p$;
    execute $p$
      create policy support_typing_send on realtime.messages
        for insert to authenticated
        with check (
          realtime.messages.extension = 'broadcast'
          and realtime.topic() like 'support-typing:%'
          and (realtime.topic() = 'support-typing:' || (select auth.uid())::text
               or (select public.is_support_admin()))
        )
    $p$;
  end if;
end $$;

-- ── 6. Automatic clean-up: delete messages older than 6 months (daily) ───────
do $$
begin
  begin
    create extension if not exists pg_cron;
  exception when others then
    raise notice 'pg_cron is not available, skipping the 6-month clean-up job: %', sqlerrm;
    return;
  end;
  perform cron.schedule(
    'support-messages-retention',
    '30 21 * * *',   -- 03:00 IST every day
    $c$delete from public.support_messages where created_at < now() - interval '6 months'$c$
  );
exception when others then
  raise notice 'Could not schedule the clean-up job: %', sqlerrm;
end $$;

-- ── 7. Site popups (login greeting + admin announcement) ─────────────────────
-- One small settings row, edited only by the server (admin routes). Students
-- read it through the server too, so the table is closed to anon/authenticated.
create table if not exists public.site_settings (
  key        text primary key check (key ~ '^[a-z_]{1,40}$'),
  value      jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.site_settings enable row level security;
revoke all on public.site_settings from public, anon, authenticated;

create or replace function public.site_settings_get(p_key text)
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select value from public.site_settings where key = p_key
$$;

create or replace function public.site_settings_set(p_key text, p_value jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_value is null or jsonb_typeof(p_value) <> 'object' then raise exception 'BAD_VALUE'; end if;
  if octet_length(p_value::text) > 8000 then raise exception 'TOO_BIG'; end if;
  insert into public.site_settings (key, value, updated_at)
  values (p_key, p_value, now())
  on conflict (key) do update set value = excluded.value, updated_at = now();
  return p_value;
end
$$;

revoke all on function public.site_settings_get(text) from public, anon, authenticated;
revoke all on function public.site_settings_set(text, jsonb) from public, anon, authenticated;
grant execute on function public.site_settings_get(text) to service_role;
grant execute on function public.site_settings_set(text, jsonb) to service_role;
