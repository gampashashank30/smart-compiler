'use strict';
/**
 * leaderboard-cache.js — Shared leaderboard cache & Supabase run recorder.
 *
 * Keeps leaderboardCache consistent across index.js (REST runs & resets) and
 * ws-executor.js (interactive WebSocket runs) without circular imports.
 */
const { resolveActivityDate } = require('./date-utils');

const leaderboardCache = new Map(); // key → { data, expiresAt }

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
  invalidateLeaderboardCache,
  recordUserRun,
};
