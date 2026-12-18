-- ══════════════════════════════════════════════════════════════════════════
-- smart-compiler: Admin per-language "Bugs" fix (AP-51)
-- Generated: 2026-12-19
--
-- Run this script in:  Supabase Dashboard → SQL Editor → New query
-- Idempotent (safe to re-run). Run the whole file.
-- ══════════════════════════════════════════════════════════════════════════
--
-- Root cause: every run, including clean ones, is stored in bug_events
-- (clean runs have subtype 'Successful Run'). get_admin_bug_counts_by_lang()
-- did COUNT(*) over all rows, so the admin's per-language "Bugs" counted clean
-- runs too and mirrored "Runs" (e.g. C 1 / Java 2 / Python 1 when the student
-- had only one error run, in Java).
--
-- Fix: count only non-clean events, with the same rule the bug_events
-- trigger uses for user_stats.error_counts (subtype <> 'Successful Run'),
-- so the per-language numbers always add up to the student's bug total.
--
-- The server calls get_admin_bug_counts_by_lang_v2 and, until this file is
-- applied, falls back to a correctly filtered direct read of bug_events.
-- ══════════════════════════════════════════════════════════════════════════

CREATE OR REPLACE FUNCTION public.get_admin_bug_counts_by_lang_v2()
RETURNS TABLE (
  user_id   UUID,
  language  TEXT,
  bug_count BIGINT
)
LANGUAGE sql
SECURITY DEFINER
STABLE
SET search_path = public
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
  WHERE be.subtype <> 'Successful Run'
  GROUP BY 1, 2;
$$;

REVOKE ALL ON FUNCTION public.get_admin_bug_counts_by_lang_v2() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_admin_bug_counts_by_lang_v2() TO service_role;

-- The old function counted clean runs as bugs and is no longer called.
DROP FUNCTION IF EXISTS public.get_admin_bug_counts_by_lang();

-- ──────────────────────────────────────────────────────────────────────────
-- VERIFY — per-language bugs must add up to each student's error_counts:
-- ──────────────────────────────────────────────────────────────────────────
-- SELECT s.id, s.error_counts, COALESCE(SUM(b.bug_count), 0) AS sum_by_lang
--   FROM public.user_stats s
--   LEFT JOIN public.get_admin_bug_counts_by_lang_v2() b ON b.user_id = s.id
--  GROUP BY s.id, s.error_counts
-- HAVING s.error_counts <> COALESCE(SUM(b.bug_count), 0);
-- → should return 0 rows
-- ══════════════════════════════════════════════════════════════════════════
