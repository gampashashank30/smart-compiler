// Site popups: the founder's login greeting and the admin's announcement.
// Settings come from the server; "already shown today" is remembered only in this
// browser (localStorage), so showing popups never writes to the database.
import { call } from './supportChat.js';

export const POPUP_LIMITS = { title: 80, body: 500, link_label: 30, link_url: 500 };

export const popupsApi = {
  get: () => call('/api/site/popups'),
  adminGet: () => call('/api/admin/popups'),
  adminSave: (settings) => call('/api/admin/popups', { method: 'PUT', body: settings }),
};

/** Local calendar day, e.g. "2026-12-20". */
export function today() {
  return new Date().toLocaleDateString('en-CA');
}

/** Only http(s) links are ever rendered (the server checks this too). */
export function safeLink(url) {
  try {
    const u = new URL(String(url || ''));
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : '';
  } catch {
    return '';
  }
}

function readStore(key) {
  try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch { return null; }
}
function writeStore(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode: show again next time */ }
}

const greetKey = (uid) => `sc_popup_greeting:${uid}`;
const annKey = (uid) => `sc_popup_announcement:${uid}`;

export function shouldShowGreeting(uid) {
  return readStore(greetKey(uid))?.date !== today();
}
export function markGreetingShown(uid) {
  writeStore(greetKey(uid), { date: today() });
}

export function shouldShowAnnouncement(uid, ann) {
  if (!ann?.id) return false;
  const seen = readStore(annKey(uid));
  if (!seen || seen.id !== ann.id) return true;     // new or edited announcement
  if (ann.frequency === 'once') return false;       // once per student
  return seen.date !== today();                     // once per day
}
export function markAnnouncementShown(uid, ann) {
  writeStore(annKey(uid), { id: ann.id, date: today() });
}
