-- ═══════════════════════════════════════════════════════════════════
-- Smart Compiler: AI Tutor Completed-Topics Persistence Migration
-- Run once in Supabase SQL Editor.
-- Stores ONLY completed topic IDs per language in a single JSONB
-- column on existing public.user_analytics rows (~0.25-2 KB/user).
-- ═══════════════════════════════════════════════════════════════════

-- 1. Add compact tutor_progress JSONB column to existing user_analytics table
ALTER TABLE public.user_analytics
  ADD COLUMN IF NOT EXISTS tutor_progress jsonb NOT NULL DEFAULT '{}'::jsonb;

COMMENT ON COLUMN public.user_analytics.tutor_progress IS
  'Per-language completed AI Tutor topic IDs, e.g. {"c":["hello-world"],"python":[],"java":[]}';

-- 2. Secure RPC so authenticated users can mark a topic completed
--    without opening a general UPDATE RLS policy on user_analytics.
CREATE OR REPLACE FUNCTION public.mark_tutor_topic_completed(
  p_language TEXT,
  p_topic_id TEXT
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user_id UUID := auth.uid();
  v_email   TEXT := COALESCE(auth.jwt() ->> 'email', '');
  v_lang    TEXT := LOWER(TRIM(COALESCE(p_language, '')));
  v_topic   TEXT := TRIM(COALESCE(p_topic_id, ''));
  v_current jsonb;
  v_list    jsonb;
  v_updated jsonb;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  IF v_lang NOT IN ('c', 'python', 'java') THEN
    RAISE EXCEPTION 'Invalid tutor language: %', p_language;
  END IF;

  IF v_topic = '' OR CHAR_LENGTH(v_topic) > 100 THEN
    RAISE EXCEPTION 'Invalid topic ID';
  END IF;

  -- Ensure the user has a row in user_analytics
  INSERT INTO public.user_analytics (id, email, tutor_progress)
  VALUES (v_user_id, v_email, '{}'::jsonb)
  ON CONFLICT (id) DO NOTHING;

  SELECT COALESCE(tutor_progress, '{}'::jsonb)
  INTO v_current
  FROM public.user_analytics
  WHERE id = v_user_id
  FOR UPDATE;

  v_list := COALESCE(v_current -> v_lang, '[]'::jsonb);

  IF NOT (v_list @> jsonb_build_array(v_topic)) THEN
    v_list := v_list || jsonb_build_array(v_topic);
  END IF;

  v_updated := jsonb_set(v_current, ARRAY[v_lang], v_list, true);

  UPDATE public.user_analytics
  SET tutor_progress = v_updated
  WHERE id = v_user_id;

  RETURN v_updated;
END;
$$;

REVOKE ALL ON FUNCTION public.mark_tutor_topic_completed(TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.mark_tutor_topic_completed(TEXT, TEXT) TO authenticated;
