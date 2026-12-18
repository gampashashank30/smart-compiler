'use strict';
/**
 * admin-xp.js — XP for the Admin Dashboard, computed with the SAME rules as
 * public.get_leaderboard (weekly_streak_migration.sql), so an admin can settle
 * a student's Leaderboard dispute without leaving the dashboard.
 *
 *   All Time XP        = clean_runs * 10            (never resets)
 *   All Time XP (lang) = clean_runs_by_lang[lang] * 10
 *   This Week XP       = this-week clean runs * 10 + weekly streak * 20
 *
 * Weekly streak mirrors public.compute_ist_weekly_streak: consecutive IST days
 * with >= 1 clean run inside the current Monday-start IST week, ending today
 * (or yesterday if today has none yet and yesterday is in this week); max 7.
 *
 * get_leaderboard itself can't be reused here: it returns only the top 100.
 */

const { getISTDateStr, shiftISTDateStr, getISTWeekStartStr } = require('./date-utils');

const LANGS = ['c', 'java', 'python'];

/** Per-language all-time clean runs, with the same legacy fallback as get_leaderboard. */
function cleanRunsByLang(stats) {
  const map = stats?.clean_runs_by_lang;
  const hasMap = map && typeof map === 'object' && Object.keys(map).length > 0;
  const out = {};
  for (const l of LANGS) {
    out[l] = hasMap
      ? Number(map[l] || 0)
      : (l === 'c' ? Number(stats?.clean_runs || 0) : 0);
  }
  return out;
}

/**
 * Group this week's user_daily_runs rows by user.
 * @param {{user_id:string, run_date:string, clean_runs:number}[]} rows
 * @returns {Map<string, Map<string, number>>} userId -> (date -> clean runs that day, all languages)
 */
function groupWeeklyClean(rows) {
  const byUser = new Map();
  for (const r of rows || []) {
    if (!r || !r.user_id || !r.run_date) continue;
    const date = String(r.run_date).slice(0, 10);
    let days = byUser.get(r.user_id);
    if (!days) { days = new Map(); byUser.set(r.user_id, days); }
    days.set(date, (days.get(date) || 0) + (Number(r.clean_runs) || 0));
  }
  return byUser;
}

/** Same algorithm as public.compute_ist_weekly_streak. */
function weeklyStreak(days, now = new Date()) {
  if (!days) return 0;
  const today = getISTDateStr(now);
  const weekStart = getISTWeekStartStr(now);
  const hasClean = (d) => (days.get(d) || 0) > 0;

  let cursor;
  if (hasClean(today)) cursor = today;
  else if (today > weekStart && hasClean(shiftISTDateStr(today, -1))) cursor = shiftISTDateStr(today, -1);
  else return 0;

  let streak = 0;
  while (cursor >= weekStart && hasClean(cursor)) {
    streak += 1;
    cursor = shiftISTDateStr(cursor, -1);
  }
  return Math.min(streak, 7);
}

/**
 * @param {object} stats       the user's user_stats row
 * @param {Map<string,number>|undefined} days  this week's clean runs per IST date
 * @returns {{ all_time: number, week: number, week_clean_runs: number,
 *             week_streak: number, by_lang: {c:number, java:number, python:number} }}
 */
function computeUserXp(stats, days, now = new Date()) {
  const allTimeClean = Number(stats?.clean_runs || 0);
  const weekStart = getISTWeekStartStr(now);
  const today = getISTDateStr(now);
  let weekClean = 0;
  if (days) {
    for (const [d, n] of days) if (d >= weekStart && d <= today) weekClean += n;
  }
  const streak = weeklyStreak(days, now);
  const perLang = cleanRunsByLang(stats);
  return {
    all_time: allTimeClean * 10,
    week: weekClean * 10 + streak * 20,
    week_clean_runs: weekClean,
    week_streak: streak,
    by_lang: { c: perLang.c * 10, java: perLang.java * 10, python: perLang.python * 10 },
  };
}

module.exports = { computeUserXp, groupWeeklyClean, weeklyStreak, cleanRunsByLang };
