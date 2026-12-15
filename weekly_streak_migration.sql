-- ══════════════════════════════════════════════════════════════════════════
-- smart-compiler: Weekly Monday-00:00 IST Streak & Leaderboard Migration
-- Depends on: database_fixes_migration.sql (already applied — do NOT edit it)
--
-- Run this script in:  Supabase Dashboard → SQL Editor → New query
-- Idempotent and non-destructive: preserves all user_daily_runs and history.
-- ══════════════════════════════════════════════════════════════════════════

-- ──────────────────────────────────────────────────────────────────────────
-- 1 │ Add week metadata columns to user_stats (preserves all existing rows)
-- ──────────────────────────────────────────────────────────────────────────
ALTER TABLE public.user_stats
  ADD COLUMN IF NOT EXISTS streak_week_start   DATE,
  ADD COLUMN IF NOT EXISTS last_clean_run_date DATE;

COMMENT ON COLUMN public.user_stats.streak_week_start IS
  'Monday YYYY-MM-DD (Asia/Kolkata) of the ISO week for current_streak';
COMMENT ON COLUMN public.user_stats.last_clean_run_date IS
  'Most recent Asia/Kolkata calendar date in streak_week_start with clean_runs > 0';


-- ──────────────────────────────────────────────────────────────────────────
-- 2 │ compute_ist_weekly_streak — authoritative weekly streak helper (0..7)
-- ──────────────────────────────────────────────────────────────────────────
-- Rules:
--   - Week runs Monday 00:00 Asia/Kolkata to next Monday 00:00 Asia/Kolkata.
--   - Counts consecutive IST calendar days with >= 1 clean run (clean_runs > 0)
--     within [v_week_start .. v_today], ending at v_today (or v_today - 1 if
--     today has no clean run yet AND yesterday is still in the same IST week).
--   - Resets to 0 for everyone at Monday 00:00 Asia/Kolkata.
--   - Maximum streak is 7. No history in user_daily_runs is deleted.
CREATE OR REPLACE FUNCTION public.compute_ist_weekly_streak(
  p_user_id UUID,
  p_ref_ts  TIMESTAMPTZ DEFAULT NOW()
)
RETURNS INT
LANGUAGE plpgsql
SECURITY DEFINER
STABLE
SET search_path = public
AS $$
DECLARE
  v_now_ist    TIMESTAMP := COALESCE(p_ref_ts, NOW()) AT TIME ZONE 'Asia/Kolkata';
  v_today      DATE      := v_now_ist::DATE;
  v_week_start DATE      := DATE_TRUNC('week', v_now_ist)::DATE;
  v_cursor     DATE;
  v_has_clean  BOOLEAN;
  v_streak     INT       := 0;
BEGIN
  IF p_user_id IS NULL THEN
    RETURN 0;
  END IF;

  SELECT EXISTS (
    SELECT 1
    FROM public.user_daily_runs udr
    WHERE udr.user_id = p_user_id
      AND udr.run_date = v_today
      AND udr.clean_runs > 0
  ) INTO v_has_clean;

  IF v_has_clean THEN
    v_cursor := v_today;
  ELSIF v_today > v_week_start THEN
    SELECT EXISTS (
      SELECT 1
      FROM public.user_daily_runs udr
      WHERE udr.user_id = p_user_id
        AND udr.run_date = (v_today - 1)
        AND udr.clean_runs > 0
    ) INTO v_has_clean;

    IF v_has_clean THEN
      v_cursor := v_today - 1;
    ELSE
      RETURN 0;
    END IF;
  ELSE
    -- Monday 00:00 IST with no clean run on Monday yet:
    -- Sunday belonged to last week and must NOT carry over.
    RETURN 0;
  END IF;

  WHILE v_cursor >= v_week_start LOOP
    SELECT EXISTS (
      SELECT 1
      FROM public.user_daily_runs udr
      WHERE udr.user_id = p_user_id
        AND udr.run_date = v_cursor
        AND udr.clean_runs > 0
    ) INTO v_has_clean;

    EXIT WHEN NOT v_has_clean;
    v_streak := v_streak + 1;
    v_cursor := v_cursor - 1;
  END LOOP;

  RETURN LEAST(v_streak, 7);
END;
$$;

REVOKE ALL ON FUNCTION public.compute_ist_weekly_streak(UUID, TIMESTAMPTZ) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.compute_ist_weekly_streak(UUID, TIMESTAMPTZ) TO service_role, authenticated;


-- ──────────────────────────────────────────────────────────────────────────
-- 3 │ record_user_run — use authoritative Asia/Kolkata date & weekly streak
-- ──────────────────────────────────────────────────────────────────────────
-- Ignores client-supplied p_local_date so no timezone/spoofing can carry
-- last week's date or streak past Monday 00:00 Asia/Kolkata.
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
SET search_path = public
AS $$
DECLARE
  v_now_ist        TIMESTAMP := NOW() AT TIME ZONE 'Asia/Kolkata';
  v_today          DATE      := v_now_ist::DATE;
  v_week_start     DATE      := DATE_TRUNC('week', v_now_ist)::DATE;
  v_lang           TEXT;
  v_current_count  INT;
  v_clean_count    INT;
  v_is_clean       BOOLEAN   := COALESCE(p_is_clean_run, FALSE);
  v_new_streak     INT       := 0;
  v_last_clean     DATE;
  v_display_name   TEXT;
  v_avatar_url     TEXT;
BEGIN
  v_lang := LOWER(COALESCE(p_language, 'c'));
  IF v_lang NOT IN ('c', 'python', 'java') THEN
    v_lang := 'c';
  END IF;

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

  INSERT INTO public.user_analytics (id, email, display_name, avatar_url, last_activity_date)
  VALUES (p_user_id, p_user_email, v_display_name, v_avatar_url, NULL)
  ON CONFLICT (id) DO UPDATE
    SET email        = EXCLUDED.email,
        display_name = COALESCE(NULLIF(public.user_analytics.display_name, ''), EXCLUDED.display_name),
        avatar_url   = COALESCE(NULLIF(public.user_analytics.avatar_url, ''),   EXCLUDED.avatar_url);

  INSERT INTO public.user_stats (id, total_runs, clean_runs, current_streak, runs_by_lang, clean_runs_by_lang, streak_week_start, last_clean_run_date)
  VALUES (p_user_id, 0, 0, 0, '{}'::jsonb, '{}'::jsonb, v_week_start, NULL)
  ON CONFLICT (id) DO NOTHING;

  UPDATE public.user_analytics
  SET    last_activity_date = GREATEST(COALESCE(last_activity_date, v_today), v_today)
  WHERE  id = p_user_id;

  INSERT INTO public.user_daily_runs (user_id, run_date, language, total_runs, clean_runs)
  VALUES (p_user_id, v_today, v_lang, 1, CASE WHEN v_is_clean THEN 1 ELSE 0 END)
  ON CONFLICT (user_id, run_date, language) DO UPDATE
    SET total_runs = public.user_daily_runs.total_runs + 1,
        clean_runs = public.user_daily_runs.clean_runs + CASE WHEN v_is_clean THEN 1 ELSE 0 END;

  v_new_streak := public.compute_ist_weekly_streak(p_user_id, NOW());

  SELECT MAX(udr.run_date)
  INTO v_last_clean
  FROM public.user_daily_runs udr
  WHERE udr.user_id = p_user_id
    AND udr.run_date BETWEEN v_week_start AND v_today
    AND udr.clean_runs > 0;

  SELECT
    COALESCE((runs_by_lang       ->> v_lang)::INT, 0),
    COALESCE((clean_runs_by_lang ->> v_lang)::INT, 0)
  INTO v_current_count, v_clean_count
  FROM public.user_stats
  WHERE id = p_user_id;

  UPDATE public.user_stats
  SET
    total_runs          = COALESCE(total_runs, 0) + 1,
    clean_runs          = COALESCE(clean_runs, 0) + CASE WHEN v_is_clean THEN 1 ELSE 0 END,
    current_streak      = v_new_streak,
    streak_week_start   = v_week_start,
    last_clean_run_date = v_last_clean,
    runs_by_lang        = jsonb_set(
      COALESCE(runs_by_lang, '{}'::jsonb),
      ARRAY[v_lang],
      to_jsonb(COALESCE(v_current_count, 0) + 1)
    ),
    clean_runs_by_lang  = CASE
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

GRANT EXECUTE ON FUNCTION public.record_user_run(UUID, TEXT, TEXT, TEXT, BOOLEAN)
  TO service_role, anon, authenticated;


-- ──────────────────────────────────────────────────────────────────────────
-- 4 │ get_leaderboard — Monday 00:00 IST calendar week for weekly XP & streak
-- ──────────────────────────────────────────────────────────────────────────
-- Both 'weekly' (This Week) runs AND effective_streak reset together at
-- Monday 00:00 Asia/Kolkata. 'alltime' keeps cumulative clean_runs * 10 only
-- (no weekly streak bonus) so All Time XP never drops on Monday.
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
SET search_path = public
AS $$
DECLARE
  v_lang       TEXT;
  v_now_ist    TIMESTAMP := NOW() AT TIME ZONE 'Asia/Kolkata';
  v_today      DATE      := v_now_ist::DATE;
  v_week_start DATE      := DATE_TRUNC('week', v_now_ist)::DATE;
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
    WHERE udr.run_date >= v_week_start
      AND udr.run_date <= v_today
    GROUP BY udr.user_id
  ),
  base AS (
    SELECT
      ua.id AS user_id,
      COALESCE(NULLIF(TRIM(ua.display_name), ''), NULLIF(split_part(ua.email, '@', 1), ''), 'Coder') AS raw_display_name,
      NULLIF(LOWER(TRIM(split_part(ua.email, '@', 2))), '') AS email_domain,
      ua.avatar_url,
      public.compute_ist_weekly_streak(ua.id, NOW()) AS effective_streak,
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
      END AS scoped_clean_runs,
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
        WHEN p_timeframe = 'weekly' AND v_lang = 'all'
          THEN ((b.scoped_clean_runs * 10) + (b.effective_streak * 20))::INT
        ELSE (b.scoped_clean_runs * 10)::INT
      END AS xp,
      b.scoped_total_runs   AS total_runs,
      b.effective_streak    AS current_streak,
      b.scoped_runs_by_lang AS runs_by_lang
    FROM base b
    WHERE b.scoped_clean_runs > 0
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

REVOKE ALL ON FUNCTION public.get_leaderboard(TEXT, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_leaderboard(TEXT, TEXT) TO service_role, authenticated;


-- ──────────────────────────────────────────────────────────────────────────
-- 5 │ reset_user_analytics — clear new week streak columns alongside streak
-- ──────────────────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.reset_user_analytics(p_language TEXT DEFAULT 'c')
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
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
      total_runs          = GREATEST(0, v_total_runs - v_lang_runs),
      clean_runs          = GREATEST(0, v_clean_runs - v_lang_clean_runs),
      runs_by_lang        = jsonb_set(v_runs_by_lang, ARRAY[v_lang], '0'::jsonb, TRUE),
      clean_runs_by_lang  = jsonb_set(v_clean_runs_by_lang, ARRAY[v_lang], '0'::jsonb, TRUE),
      time_spent          = 0,
      current_streak      = 0,
      streak_week_start   = NULL,
      last_clean_run_date = NULL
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
-- 6 │ Non-destructive backfill of current weekly streak on deploy
-- ──────────────────────────────────────────────────────────────────────────
-- Recomputes current_streak strictly from this Asia/Kolkata week's clean runs
-- without deleting any user_daily_runs, bug_events, or cumulative stats.
WITH week_ctx AS (
  SELECT
    (NOW() AT TIME ZONE 'Asia/Kolkata')::DATE AS today_ist,
    DATE_TRUNC('week', NOW() AT TIME ZONE 'Asia/Kolkata')::DATE AS week_start_ist
),
clean_latest AS (
  SELECT
    udr.user_id,
    MAX(udr.run_date) AS max_clean_date
  FROM public.user_daily_runs udr
  CROSS JOIN week_ctx wc
  WHERE udr.run_date BETWEEN wc.week_start_ist AND wc.today_ist
    AND udr.clean_runs > 0
  GROUP BY udr.user_id
)
UPDATE public.user_stats us
SET
  current_streak      = public.compute_ist_weekly_streak(us.id, NOW()),
  streak_week_start   = wc.week_start_ist,
  last_clean_run_date = cl.max_clean_date
FROM week_ctx wc
LEFT JOIN clean_latest cl ON cl.user_id = us.id;


-- ──────────────────────────────────────────────────────────────────────────
-- VERIFY — read-only checks after applying
-- ──────────────────────────────────────────────────────────────────────────
-- SELECT NOW() AT TIME ZONE 'Asia/Kolkata' AS now_ist,
--        DATE_TRUNC('week', NOW() AT TIME ZONE 'Asia/Kolkata')::DATE AS week_start_ist;
-- SELECT id, current_streak, streak_week_start, last_clean_run_date FROM public.user_stats LIMIT 10;
-- SELECT * FROM public.get_leaderboard('all', 'weekly') LIMIT 10;
