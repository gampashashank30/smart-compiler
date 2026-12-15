'use strict';
/**
 * leaderboard-cache.js — Shared leaderboard cache & Supabase run recorder.
 *
 * Keeps leaderboardCache consistent across index.js (REST runs & resets) and
 * ws-executor.js (interactive WebSocket runs) without circular imports.
 */
const { resolveActivityDate, getISTDateStr, getISTWeekStartStr } = require('./date-utils');

const leaderboardCache = new Map(); // key → { data, expiresAt }
const LEADERBOARD_CACHE_TTL_MS = 60_000;

/**
 * Build cache key scoped to Asia/Kolkata week start AND IST date so entries
 * never bleed past Monday 00:00 IST or across IST midnight day boundaries.
 */
function getLeaderboardCacheKey(language, timeframe, now = new Date()) {
  const istWeekStart = getISTWeekStartStr(now);
  const istDate = getISTDateStr(now);
  return `${language}:${timeframe}:${istWeekStart}:${istDate}`;
}

/** Remove expired entries from leaderboardCache. */
function pruneExpiredLeaderboardCache(nowMs = Date.now()) {
  for (const [key, entry] of leaderboardCache.entries()) {
    if (!entry || entry.expiresAt <= nowMs) {
      leaderboardCache.delete(key);
    }
  }
}

/**
 * Read/populate leaderboardCache keyed by IST week start and date.
 */
async function getLeaderboardWithCache({
  language,
  timeframe,
  forceRefresh = false,
  now = new Date(),
  fetchFresh,
}) {
  const nowDate = now instanceof Date ? now : new Date(now);
  const nowMs = nowDate.getTime();
  const cacheKey = getLeaderboardCacheKey(language, timeframe, nowDate);
  const cached = !forceRefresh ? leaderboardCache.get(cacheKey) : null;

  if (cached && cached.expiresAt > nowMs) {
    return { data: cached.data, cached: true, cacheKey };
  }

  const data = await fetchFresh();
  pruneExpiredLeaderboardCache(nowMs);
  leaderboardCache.set(cacheKey, { data, expiresAt: nowMs + LEADERBOARD_CACHE_TTL_MS });
  return { data, cached: false, cacheKey };
}

/** Clears all cached leaderboard entries after a run or analytics reset. */
function invalidateLeaderboardCache() {
  leaderboardCache.clear();
}

/**
 * Fires Supabase `record_user_run` RPC and invalidates leaderboardCache once persisted.
 */
function recordUserRun({
  supabaseUrl,
  bearerKey,
  userId,
  userEmail,
  language = 'c',
  isCleanRun = false,
  localDate = null,
  logPrefix = '[recordUserRun]',
}) {
  if (!supabaseUrl || !bearerKey || !userId || userId === 'local-dev-user') return;
  const today = resolveActivityDate(localDate);
  const lang = ['c', 'java', 'python'].includes((language || '').toLowerCase())
    ? language.toLowerCase()
    : 'c';

  fetch(`${supabaseUrl}/rest/v1/rpc/record_user_run`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${bearerKey}`,
      'apikey': bearerKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      p_user_id: userId,
      p_user_email: userEmail || '',
      p_local_date: today,
      p_language: lang,
      p_is_clean_run: !!isCleanRun,
    }),
  })
    .then(async (res) => {
      if (res.ok) {
        invalidateLeaderboardCache();
      } else {
        const errText = await res.text().catch(() => '');
        console.error(`${logPrefix} record_user_run failed (${res.status}):`, errText);
      }
    })
    .catch(err => console.error(`${logPrefix} Failed to record run:`, err.message));
}

module.exports = {
  leaderboardCache,
  LEADERBOARD_CACHE_TTL_MS,
  getLeaderboardCacheKey,
  pruneExpiredLeaderboardCache,
  getLeaderboardWithCache,
  invalidateLeaderboardCache,
  recordUserRun,
};
