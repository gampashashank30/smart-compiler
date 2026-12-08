-- ══════════════════════════════════════════════════════════════════════════
-- smart-compiler: Database Schema Fixes
-- Generated: 2026-11-03
--
-- Run this script in:  Supabase Dashboard → SQL Editor → New query
-- All statements are idempotent (safe to re-run).
-- DO NOT run individual sections in isolation — run the whole file.
-- ══════════════════════════════════════════════════════════════════════════

-- ──────────────────────────────────────────────────────────────────────────
-- FIX 1 │ bug_events — add missing `language` column
-- ──────────────────────────────────────────────────────────────────────────
-- Root cause: bugTracker.js reads and writes a `language` column that was
-- never included in bug_events_migration.sql.  Any INSERT or SELECT on
-- `language` silently fails / returns undefined on clean databases.
-- Repair: add the column (IF NOT EXISTS keeps it safe to re-run) and
-- back-fill existing rows with 'c' as the conservative default.
ALTER TABLE public.bug_events
  ADD COLUMN IF NOT EXISTS language TEXT NOT NULL DEFAULT 'c';

-- Update any pre-existing rows that landed with the DEFAULT value so
-- the column is meaningful even for historical data.
UPDATE public.bug_events
SET    language = 'c'
WHERE  language IS NULL OR language = '';

-- Index allows efficient per-user, per-language bug history queries.
CREATE INDEX IF NOT EXISTS idx_bug_events_user_lang
  ON public.bug_events (user_id, language, timestamp DESC);


-- ──────────────────────────────────────────────────────────────────────────
-- FIX 2 │ user_stats (`runs_by_lang`, `clean_runs`, `clean_runs_by_lang`)
--         + `user_daily_runs` table for rolling 7-day "This Week" rankings
-- ──────────────────────────────────────────────────────────────────────────
ALTER TABLE public.user_stats
  ADD COLUMN IF NOT EXISTS runs_by_lang JSONB DEFAULT '{}'::jsonb;

ALTER TABLE public.user_stats
  ADD COLUMN IF NOT EXISTS clean_runs INT;

ALTER TABLE public.user_stats
  ADD COLUMN IF NOT EXISTS clean_runs_by_lang JSONB;

-- One-time backfill for existing users created before clean-run tracking existed
UPDATE public.user_stats
SET
  clean_runs         = COALESCE(total_runs, 0),
  clean_runs_by_lang = COALESCE(runs_by_lang, '{}'::jsonb)
WHERE clean_runs IS NULL;

UPDATE public.user_stats
SET clean_runs_by_lang = '{}'::jsonb
WHERE clean_runs_by_lang IS NULL;

ALTER TABLE public.user_stats
  ALTER COLUMN clean_runs SET DEFAULT 0,
  ALTER COLUMN clean_runs SET NOT NULL,
  ALTER COLUMN clean_runs_by_lang SET DEFAULT '{}'::jsonb,
  ALTER COLUMN clean_runs_by_lang SET NOT NULL;

COMMENT ON COLUMN public.user_stats.runs_by_lang IS
  'JSON map of language → run count, e.g. {"c": 12, "python": 4, "java": 1}';
COMMENT ON COLUMN public.user_stats.clean_runs IS
  'Count of error-free runs (exitCode = 0, no compile errors) used for +10 XP';
COMMENT ON COLUMN public.user_stats.clean_runs_by_lang IS
  'JSON map of language → clean run count used for per-language leaderboard XP';

-- Per-day, per-language run log so "This Week" counts only the last 7 days
CREATE TABLE IF NOT EXISTS public.user_daily_runs (
  user_id    UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  run_date   DATE NOT NULL,
  language   TEXT NOT NULL CHECK (language IN ('c', 'python', 'java')),
  total_runs INT  NOT NULL DEFAULT 0,
  clean_runs INT  NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, run_date, language)
);

CREATE INDEX IF NOT EXISTS idx_user_daily_runs_date
  ON public.user_daily_runs (run_date, language);

ALTER TABLE public.user_daily_runs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view their own daily runs" ON public.user_daily_runs;
CREATE POLICY "Users can view their own daily runs"
  ON public.user_daily_runs FOR SELECT
  USING (auth.uid() = user_id);


-- ──────────────────────────────────────────────────────────────────────────
-- SUPPORT │ Ensure display_name and avatar_url columns exist on user_analytics
-- ──────────────────────────────────────────────────────────────────────────
-- record_user_run and get_leaderboard reference these columns. Add them safely if absent.
ALTER TABLE public.user_analytics
  ADD COLUMN IF NOT EXISTS display_name TEXT,
  ADD COLUMN IF NOT EXISTS avatar_url   TEXT;

COMMENT ON COLUMN public.user_analytics.display_name IS
  'User-visible name from Google profile or manual entry';
COMMENT ON COLUMN public.user_analytics.avatar_url IS
  'Google profile picture URL or null for email-only users';


-- ──────────────────────────────────────────────────────────────────────────
-- FIX 3 │ record_user_run — record runs, clean XP, daily log & profile info
-- ──────────────────────────────────────────────────────────────────────────
DROP FUNCTION IF EXISTS public.record_user_run(UUID, TEXT, TEXT);

CREATE OR REPLACE FUNCTION public.record_user_run(
  p_user_id      UUID,
  p_user_email   TEXT,
  p_local_date   TEXT,
  p_language     TEXT    DEFAULT 'c',
  p_is_clean_run BOOLEAN DEFAULT FALSE
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_current_streak INT := 0;
  v_last_activity  DATE;
  v_new_streak     INT := 1;
  v_lang           TEXT;
  v_current_count  INT;
  v_clean_count    INT;
  v_is_clean       BOOLEAN := COALESCE(p_is_clean_run, FALSE);
  v_display_name   TEXT;
  v_avatar_url     TEXT;
BEGIN
  -- Normalise language to one of the three supported values
  v_lang := LOWER(COALESCE(p_language, 'c'));
  IF v_lang NOT IN ('c', 'python', 'java') THEN
    v_lang := 'c';
  END IF;

  -- Pull profile name & avatar from auth.users metadata when available (Bug 5 fix)
  BEGIN
    SELECT
      NULLIF(TRIM(COALESCE(raw_user_meta_data->>'full_name', raw_user_meta_data->>'name', raw_user_meta_data->>'user_name', '')), ''),
      NULLIF(TRIM(COALESCE(raw_user_meta_data->>'avatar_url', raw_user_meta_data->>'picture', '')), '')
    INTO v_display_name, v_avatar_url
    FROM auth.users
    WHERE id = p_user_id;
  EXCEPTION WHEN OTHERS THEN
    v_display_name := NULL;
    v_avatar_url   := NULL;
  END;

  -- ── Ensure rows exist (and backfill missing display_name / avatar_url) ────
  INSERT INTO public.user_analytics (id, email, display_name, avatar_url, last_activity_date)
  VALUES (p_user_id, p_user_email, v_display_name, v_avatar_url, NULL)
  ON CONFLICT (id) DO UPDATE
    SET email        = EXCLUDED.email,
        display_name = COALESCE(NULLIF(public.user_analytics.display_name, ''), EXCLUDED.display_name),
        avatar_url   = COALESCE(NULLIF(public.user_analytics.avatar_url, ''),   EXCLUDED.avatar_url);

  INSERT INTO public.user_stats (id, total_runs, clean_runs, current_streak, runs_by_lang, clean_runs_by_lang)
  VALUES (p_user_id, 0, 0, 0, '{}'::jsonb, '{}'::jsonb)
  ON CONFLICT (id) DO NOTHING;

  -- ── Read current state ───────────────────────────────────────────────────
  SELECT last_activity_date INTO v_last_activity
  FROM   public.user_analytics
  WHERE  id = p_user_id;

  SELECT current_streak INTO v_current_streak
  FROM   public.user_stats
  WHERE  id = p_user_id;

  -- ── Streak calculation ───────────────────────────────────────────────────
  IF v_last_activity IS NULL THEN
    v_new_streak := 1;
  ELSIF v_last_activity >= p_local_date::DATE THEN
    -- Same day (or minor timezone overlap) — keep existing streak (at least 1)
    v_new_streak := GREATEST(COALESCE(v_current_streak, 0), 1);
  ELSIF v_last_activity = (p_local_date::DATE - INTERVAL '1 day')::DATE THEN
    -- Consecutive day — extend streak
    v_new_streak := COALESCE(v_current_streak, 0) + 1;
  ELSE
    -- Gap — reset streak
    v_new_streak := 1;
  END IF;

  -- ── Update last activity date ────────────────────────────────────────────
  UPDATE public.user_analytics
  SET    last_activity_date = GREATEST(COALESCE(last_activity_date, p_local_date::DATE), p_local_date::DATE)
  WHERE  id = p_user_id;

  -- ── Record daily run bucket (for accurate rolling 7-day "This Week") ────
  INSERT INTO public.user_daily_runs (user_id, run_date, language, total_runs, clean_runs)
  VALUES (p_user_id, p_local_date::DATE, v_lang, 1, CASE WHEN v_is_clean THEN 1 ELSE 0 END)
  ON CONFLICT (user_id, run_date, language) DO UPDATE
    SET total_runs = public.user_daily_runs.total_runs + 1,
        clean_runs = public.user_daily_runs.clean_runs + CASE WHEN v_is_clean THEN 1 ELSE 0 END;

  -- ── Update total_runs, clean_runs (only if clean), streak & maps ─────────
  SELECT
    COALESCE((runs_by_lang       ->> v_lang)::INT, 0),
    COALESCE((clean_runs_by_lang ->> v_lang)::INT, 0)
  INTO v_current_count, v_clean_count
  FROM public.user_stats
  WHERE id = p_user_id;

  UPDATE public.user_stats
  SET
    total_runs   = COALESCE(total_runs, 0) + 1,
    clean_runs   = COALESCE(clean_runs, 0) + CASE WHEN v_is_clean THEN 1 ELSE 0 END,
    current_streak = v_new_streak,
    runs_by_lang = jsonb_set(
      COALESCE(runs_by_lang, '{}'::jsonb),
      ARRAY[v_lang],
      to_jsonb(COALESCE(v_current_count, 0) + 1)
    ),
    clean_runs_by_lang = CASE
      WHEN v_is_clean THEN jsonb_set(
        COALESCE(clean_runs_by_lang, '{}'::jsonb),
        ARRAY[v_lang],
        to_jsonb(COALESCE(v_clean_count, 0) + 1)
      )
      ELSE COALESCE(clean_runs_by_lang, '{}'::jsonb)
    END
  WHERE id = p_user_id;
END;
$$;

-- Grant execution to all roles so both service_role and anon fallbacks can invoke it
GRANT EXECUTE ON FUNCTION public.record_user_run(UUID, TEXT, TEXT, TEXT, BOOLEAN)
  TO service_role, anon, authenticated;


-- ──────────────────────────────────────────────────────────────────────────
-- FIX 4 │ get_leaderboard — fix Bugs 1–5 + competition ranking, ties & NEW-01/02
-- ──────────────────────────────────────────────────────────────────────────
-- Fixes:
--   1. Filter by language: users with 0 runs in selected language are excluded.
--   2. Fix legacy 'c' fallback: only treat empty/null JSONB as 'c' (never credit Python/Java runs to C).
--   3. True 7-day "This Week": aggregate from user_daily_runs (last 7 days), not all-time total_runs.
--   4. Clean Run XP: award +10 XP only for clean_runs (exitCode = 0, no compile errors).
--   5. Profiles: return ua.display_name and ua.avatar_url populated from auth.users.
--   6. Shared competition rank (RANK() on XP) ordered by streak & runs tie-breakers.
--   7. Disambiguate colliding display names across distinct user accounts.
--   8. NEW-01: Count +20 XP/day streak bonus ONLY in 'all'; per-language tabs score run XP only.
--   9. NEW-02: Revoke anon execute permission on get_leaderboard.
DROP FUNCTION IF EXISTS public.get_leaderboard(TEXT, TEXT);

CREATE OR REPLACE FUNCTION public.get_leaderboard(
  p_language  TEXT DEFAULT 'all',
  p_timeframe TEXT DEFAULT 'weekly'
)
RETURNS TABLE (
  rank           BIGINT,
  user_id        UUID,
  display_name   TEXT,
  avatar_url     TEXT,
  xp             INT,
  total_runs     INT,
  current_streak INT,
  runs_by_lang   JSONB
)
LANGUAGE plpgsql
SECURITY DEFINER
STABLE
AS $$
DECLARE
  v_lang TEXT;
BEGIN
  v_lang := LOWER(COALESCE(p_language, 'all'));
  IF v_lang NOT IN ('all', 'c', 'python', 'java') THEN
    v_lang := 'all';
  END IF;

  IF p_timeframe NOT IN ('weekly', 'alltime') THEN
    p_timeframe := 'weekly';
  END IF;

  RETURN QUERY
  WITH weekly_agg AS (
    SELECT
      udr.user_id,
      COALESCE(SUM(udr.total_runs), 0)::INT AS w_total_runs,
      COALESCE(SUM(CASE WHEN udr.language = v_lang THEN udr.total_runs ELSE 0 END), 0)::INT AS w_total_lang,
      COALESCE(SUM(udr.clean_runs), 0)::INT AS w_clean_total,
      COALESCE(SUM(CASE WHEN udr.language = v_lang THEN udr.clean_runs ELSE 0 END), 0)::INT AS w_clean_lang,
      jsonb_strip_nulls(jsonb_build_object(
        'c',      NULLIF(SUM(CASE WHEN udr.language = 'c'      THEN udr.total_runs ELSE 0 END), 0)::INT,
        'python', NULLIF(SUM(CASE WHEN udr.language = 'python' THEN udr.total_runs ELSE 0 END), 0)::INT,
        'java',   NULLIF(SUM(CASE WHEN udr.language = 'java'   THEN udr.total_runs ELSE 0 END), 0)::INT
      )) AS w_runs_by_lang
    FROM public.user_daily_runs udr
    WHERE udr.run_date >= (CURRENT_DATE - INTERVAL '6 days')::DATE
    GROUP BY udr.user_id
  ),
  base AS (
    SELECT
      ua.id AS user_id,
      COALESCE(NULLIF(TRIM(ua.display_name), ''), NULLIF(split_part(ua.email, '@', 1), ''), 'Coder') AS raw_display_name,
      NULLIF(LOWER(TRIM(split_part(ua.email, '@', 2))), '') AS email_domain,
      ua.avatar_url,
      CASE
        WHEN ua.last_activity_date IS NOT NULL
         AND ua.last_activity_date >= (CURRENT_DATE - INTERVAL '1 day')::DATE
          THEN COALESCE(us.current_streak, 0)
        ELSE 0
      END AS effective_streak,
      CASE
        WHEN p_timeframe = 'weekly' THEN
          CASE
            WHEN v_lang = 'all' THEN COALESCE(wa.w_total_runs, 0)
            ELSE COALESCE(wa.w_total_lang, 0)
          END
        ELSE
          CASE
            WHEN v_lang = 'all' THEN COALESCE(us.total_runs, 0)
            WHEN us.runs_by_lang IS NULL OR us.runs_by_lang = '{}'::jsonb THEN
              CASE WHEN v_lang = 'c' THEN COALESCE(us.total_runs, 0) ELSE 0 END
            ELSE
              COALESCE((us.runs_by_lang ->> v_lang)::INT, 0)
          END
      END AS scoped_total_runs,
      CASE
        WHEN p_timeframe = 'weekly' THEN
          CASE
            WHEN v_lang = 'all' THEN COALESCE(wa.w_clean_total, 0)
            ELSE COALESCE(wa.w_clean_lang, 0)
          END
        ELSE
          CASE
            WHEN v_lang = 'all' THEN COALESCE(us.clean_runs, 0)
            WHEN us.clean_runs_by_lang IS NULL OR us.clean_runs_by_lang = '{}'::jsonb THEN
              CASE WHEN v_lang = 'c' THEN COALESCE(us.clean_runs, 0) ELSE 0 END
            ELSE
              COALESCE((us.clean_runs_by_lang ->> v_lang)::INT, 0)
          END
      END AS scored_clean_runs,
      CASE
        WHEN p_timeframe = 'weekly' THEN COALESCE(wa.w_runs_by_lang, '{}'::jsonb)
        WHEN us.runs_by_lang IS NOT NULL AND us.runs_by_lang != '{}'::jsonb THEN us.runs_by_lang
        ELSE jsonb_build_object('c', COALESCE(us.total_runs, 0))
      END AS scoped_runs_by_lang
    FROM public.user_analytics ua
    JOIN public.user_stats     us ON us.id = ua.id
    LEFT JOIN weekly_agg       wa ON wa.user_id = ua.id
  ),
  calculated AS (
    SELECT
      b.user_id,
      b.raw_display_name,
      b.email_domain,
      b.avatar_url,
      CASE
        WHEN v_lang = 'all' THEN ((b.scored_clean_runs * 10) + (b.effective_streak * 20))::INT
        ELSE (b.scored_clean_runs * 10)::INT
      END AS xp,
      b.scoped_total_runs AS total_runs,
      b.effective_streak  AS current_streak,
      b.scoped_runs_by_lang AS runs_by_lang
    FROM base b
    WHERE b.scored_clean_runs > 0
  ),
  ranked AS (
    SELECT
      RANK() OVER (ORDER BY c.xp DESC) AS calc_rank,
      c.user_id,
      c.raw_display_name,
      c.email_domain,
      c.avatar_url,
      c.xp,
      c.total_runs,
      c.current_streak,
      c.runs_by_lang
    FROM calculated c
    ORDER BY c.xp DESC, c.current_streak DESC, c.total_runs DESC, c.raw_display_name ASC, c.user_id ASC
    LIMIT 100
  ),
  disambiguated AS (
    SELECT
      r.*,
      COUNT(*) OVER (PARTITION BY LOWER(r.raw_display_name)) AS name_cnt,
      COUNT(*) OVER (PARTITION BY LOWER(r.raw_display_name), COALESCE(r.email_domain, '')) AS name_domain_cnt
    FROM ranked r
  )
  SELECT
    d.calc_rank,
    d.user_id,
    CASE
      WHEN d.name_cnt > 1 AND d.name_domain_cnt = 1 AND d.email_domain IS NOT NULL
        THEN d.raw_display_name || ' (@' || d.email_domain || ')'
      WHEN d.name_cnt > 1
        THEN d.raw_display_name || ' · #' || UPPER(LEFT(d.user_id::TEXT, 4))
      ELSE d.raw_display_name
    END,
    d.avatar_url,
    d.xp,
    d.total_runs,
    d.current_streak,
    d.runs_by_lang
  FROM disambiguated d
  ORDER BY d.calc_rank ASC, d.current_streak DESC, d.total_runs DESC, d.raw_display_name ASC, d.user_id ASC;
END;
$$;

-- Restrict get_leaderboard to server (service_role) and signed-in users (authenticated); revoke public/anon access (NEW-02)
REVOKE ALL ON FUNCTION public.get_leaderboard(TEXT, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_leaderboard(TEXT, TEXT) TO service_role, authenticated;

-- Ensure execute permissions on record_user_run are not blocked
GRANT EXECUTE ON FUNCTION public.record_user_run(UUID, TEXT, TEXT, TEXT, BOOLEAN) TO service_role, authenticated, anon;


-- ──────────────────────────────────────────────────────────────────────────
-- FIX 5 │ trg_reset_user_stats_on_bug_delete — recompute instead of wiping all
-- ──────────────────────────────────────────────────────────────────────────
-- Root cause: security_hardening_migration.sql defined a row-level AFTER DELETE
-- trigger that wiped error_counts = 0 and error_breakdown = '{}' for the entire
-- user whenever any bug_events row was deleted (e.g., resetting just Python bugs
-- wiped C and Java error stats too).
-- Repair: use a statement-level AFTER DELETE trigger that recomputes totals from
-- the remaining bug_events rows for each affected user.
CREATE OR REPLACE FUNCTION public.reset_user_stats_on_bug_delete()
RETURNS TRIGGER AS $$
DECLARE
  v_user_id UUID;
  v_error_counts INT;
  v_error_breakdown JSONB;
BEGIN
  FOR v_user_id IN
    SELECT DISTINCT user_id FROM old_rows
  LOOP
    SELECT
      COALESCE(SUM(cnt), 0)::INT,
      COALESCE(jsonb_object_agg(subtype, cnt), '{}'::jsonb)
    INTO v_error_counts, v_error_breakdown
    FROM (
      SELECT subtype, COUNT(*)::INT AS cnt
      FROM public.bug_events
      WHERE user_id = v_user_id
        AND subtype <> 'Successful Run'
      GROUP BY subtype
    ) sub;

    UPDATE public.user_stats
    SET
      error_counts = COALESCE(v_error_counts, 0),
      error_breakdown = COALESCE(v_error_breakdown, '{}'::jsonb)
    WHERE id = v_user_id;
  END LOOP;

  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_reset_user_stats_on_bug_delete ON public.bug_events;
CREATE TRIGGER trg_reset_user_stats_on_bug_delete
AFTER DELETE ON public.bug_events
REFERENCING OLD TABLE AS old_rows
FOR EACH STATEMENT
EXECUTE FUNCTION public.reset_user_stats_on_bug_delete();


-- ──────────────────────────────────────────────────────────────────────────
-- FIX 6 │ reset_user_analytics — reset per-language runs, time_spent, streak
-- ──────────────────────────────────────────────────────────────────────────
-- Allows authenticated users to clear their own analytics (keeping AI token usage
-- intact) cleanly under RLS via SECURITY DEFINER.
CREATE OR REPLACE FUNCTION public.reset_user_analytics(p_language TEXT DEFAULT 'c')
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_user_id            UUID := auth.uid();
  v_lang               TEXT;
  v_total_runs         INT;
  v_clean_runs         INT;
  v_runs_by_lang       JSONB;
  v_clean_runs_by_lang JSONB;
  v_lang_runs          INT;
  v_lang_clean_runs    INT;
BEGIN
  IF v_user_id IS NULL THEN
    RETURN;
  END IF;

  v_lang := LOWER(COALESCE(p_language, 'c'));
  IF v_lang NOT IN ('c', 'java', 'python') THEN
    v_lang := 'c';
  END IF;

  SELECT
    COALESCE(total_runs, 0),
    COALESCE(clean_runs, 0),
    COALESCE(runs_by_lang, '{}'::jsonb),
    COALESCE(clean_runs_by_lang, '{}'::jsonb)
  INTO v_total_runs, v_clean_runs, v_runs_by_lang, v_clean_runs_by_lang
  FROM public.user_stats
  WHERE id = v_user_id;

  IF FOUND THEN
    IF v_runs_by_lang = '{}'::jsonb THEN
      v_lang_runs := CASE WHEN v_lang = 'c' THEN v_total_runs ELSE 0 END;
    ELSE
      v_lang_runs := COALESCE((v_runs_by_lang ->> v_lang)::INT, 0);
    END IF;

    IF v_clean_runs_by_lang = '{}'::jsonb THEN
      v_lang_clean_runs := CASE WHEN v_lang = 'c' THEN v_clean_runs ELSE 0 END;
    ELSE
      v_lang_clean_runs := COALESCE((v_clean_runs_by_lang ->> v_lang)::INT, 0);
    END IF;

    UPDATE public.user_stats
    SET
      total_runs         = GREATEST(0, v_total_runs - v_lang_runs),
      clean_runs         = GREATEST(0, v_clean_runs - v_lang_clean_runs),
      runs_by_lang       = jsonb_set(v_runs_by_lang, ARRAY[v_lang], '0'::jsonb, TRUE),
      clean_runs_by_lang = jsonb_set(v_clean_runs_by_lang, ARRAY[v_lang], '0'::jsonb, TRUE),
      time_spent         = 0,
      current_streak     = 0
    WHERE id = v_user_id;
  END IF;

  DELETE FROM public.user_daily_runs
  WHERE user_id = v_user_id
    AND language = v_lang;

  UPDATE public.user_analytics
  SET last_activity_date = NULL
  WHERE id = v_user_id;
END;
$$;

GRANT EXECUTE ON FUNCTION public.reset_user_analytics(TEXT) TO authenticated;


-- ──────────────────────────────────────────────────────────────────────────
-- FIX 7 │ Sync display_name and avatar_url from auth.users (Bug 5)
-- ──────────────────────────────────────────────────────────────────────────
UPDATE public.user_analytics ua
SET
  display_name = COALESCE(
    NULLIF(ua.display_name, ''),
    NULLIF(TRIM(COALESCE(u.raw_user_meta_data->>'full_name', u.raw_user_meta_data->>'name', u.raw_user_meta_data->>'user_name', '')), '')
  ),
  avatar_url = COALESCE(
    NULLIF(ua.avatar_url, ''),
    NULLIF(TRIM(COALESCE(u.raw_user_meta_data->>'avatar_url', u.raw_user_meta_data->>'picture', '')), '')
  )
FROM auth.users u
WHERE ua.id = u.id
  AND (NULLIF(ua.display_name, '') IS NULL OR NULLIF(ua.avatar_url, '') IS NULL);


-- ──────────────────────────────────────────────────────────────────────────
-- FIX 8 │ Persistent Admin Audit Log (`public.admin_audit_logs`)
-- ──────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.admin_audit_logs (
  id             BIGSERIAL PRIMARY KEY,
  admin_email    TEXT NOT NULL,
  action         TEXT NOT NULL,
  target_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  target_email   TEXT,
  details        JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_admin_audit_logs_created_at
  ON public.admin_audit_logs (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_admin_audit_logs_target_user
  ON public.admin_audit_logs (target_user_id, created_at DESC);

ALTER TABLE public.admin_audit_logs ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.admin_audit_logs FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.admin_audit_logs TO service_role;
GRANT USAGE, SELECT ON SEQUENCE public.admin_audit_logs_id_seq TO service_role;


-- ──────────────────────────────────────────────────────────────────────────
-- FIX 9 │ Per-user, per-language bug counts RPC for Admin Dashboard
-- ──────────────────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.get_admin_bug_counts_by_lang()
RETURNS TABLE (
  user_id   UUID,
  language  TEXT,
  bug_count BIGINT
)
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT
    be.user_id,
    CASE
      WHEN LOWER(COALESCE(be.language, 'c')) IN ('c', 'python', 'java')
        THEN LOWER(COALESCE(be.language, 'c'))
      ELSE 'c'
    END AS language,
    COUNT(*)::BIGINT AS bug_count
  FROM public.bug_events be
  GROUP BY 1, 2;
$$;

REVOKE ALL ON FUNCTION public.get_admin_bug_counts_by_lang() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_admin_bug_counts_by_lang() TO service_role;


-- ──────────────────────────────────────────────────────────────────────────
-- VERIFY — run these queries after applying to confirm success
-- ──────────────────────────────────────────────────────────────────────────
-- SELECT column_name FROM information_schema.columns
--   WHERE table_name = 'bug_events' AND column_name = 'language';
-- → should return one row

-- SELECT column_name FROM information_schema.columns
--   WHERE table_name = 'user_stats' AND column_name = 'runs_by_lang';
-- → should return one row

-- SELECT pg_get_functiondef(oid) FROM pg_proc
--   WHERE proname = 'record_user_run';
-- → should show the 5-parameter version

-- SELECT * FROM public.get_leaderboard('all', 'weekly') LIMIT 5;
-- → should return rows (or empty set if no users yet — no error)
-- ══════════════════════════════════════════════════════════════════════════

