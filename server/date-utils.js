'use strict';

/**
 * Validate a client-supplied YYYY-MM-DD local date and fall back to server UTC date
 * if missing, malformed, or outside valid timezone bounds (±1 day from UTC).
 * @param {string|null|undefined} clientDate
 * @returns {string} YYYY-MM-DD
 */
function resolveActivityDate(clientDate) {
  const utcToday = new Date().toISOString().slice(0, 10);
  if (typeof clientDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(clientDate)) {
    return utcToday;
  }
  const parsed = Date.parse(`${clientDate}T00:00:00Z`);
  const utcMid = Date.parse(`${utcToday}T00:00:00Z`);
  if (Number.isNaN(parsed) || Number.isNaN(utcMid)) {
    return utcToday;
  }
  // Real-world timezones range from UTC-12 to UTC+14 (at most ±1 calendar day from UTC)
  const diffDays = Math.abs(parsed - utcMid) / 86_400_000;
  return diffDays <= 1 ? clientDate : utcToday;
}

module.exports = { resolveActivityDate };
