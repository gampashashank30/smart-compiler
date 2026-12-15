'use strict';

const IST_TIMEZONE = 'Asia/Kolkata';
const istDateFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: IST_TIMEZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

/**
 * Return YYYY-MM-DD in Asia/Kolkata for the supplied instant (default now).
 * @param {Date|number|string} [now]
 * @returns {string}
 */
function getISTDateStr(now = new Date()) {
  const d = now instanceof Date ? now : new Date(now);
  const parts = istDateFormatter.formatToParts(Number.isNaN(d.getTime()) ? new Date() : d);
  const year = parts.find(p => p.type === 'year')?.value;
  const month = parts.find(p => p.type === 'month')?.value;
  const day = parts.find(p => p.type === 'day')?.value;
  return `${year}-${month}-${day}`;
}

/**
 * Shift a YYYY-MM-DD date string by deltaDays calendar days.
 * @param {string} dateStr
 * @param {number} deltaDays
 * @returns {string}
 */
function shiftISTDateStr(dateStr, deltaDays) {
  const [y, m, d] = String(dateStr).split('-').map(Number);
  const shifted = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return shifted.toISOString().slice(0, 10);
}

/**
 * Return the Monday YYYY-MM-DD starting the Asia/Kolkata ISO week (Mon 00:00 IST -> next Mon 00:00 IST).
 * @param {Date|number|string} [now]
 * @returns {string}
 */
function getISTWeekStartStr(now = new Date()) {
  const istDate = getISTDateStr(now);
  const [y, m, d] = istDate.split('-').map(Number);
  const utcDay = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0=Sun..6=Sat
  const daysSinceMonday = (utcDay + 6) % 7;
  return shiftISTDateStr(istDate, -daysSinceMonday);
}

/**
 * Authoritative activity date in Asia/Kolkata.
 * Client-supplied dates are intentionally ignored so non-IST timezones or
 * spoofed localDate payloads cannot retain last week's date after Mon 00:00 IST.
 * @param {string|null|undefined} [_clientDate]
 * @param {Date|number|string} [now]
 * @returns {string} YYYY-MM-DD in Asia/Kolkata
 */
function resolveActivityDate(_clientDate, now = new Date()) {
  return getISTDateStr(now);
}

module.exports = {
  IST_TIMEZONE,
  getISTDateStr,
  getISTWeekStartStr,
  shiftISTDateStr,
  resolveActivityDate,
};
