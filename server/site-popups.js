'use strict';
/* global module */
/**
 * Site popups — the login greeting from the founder and one admin-made announcement.
 *
 * Settings live in public.site_settings (support_chat_migration.sql, section 7),
 * which only the service role can touch. Students read a cleaned copy through
 * GET /api/site/popups; only admins can change it (PUT /api/admin/popups).
 * Everything is validated here: plain text with length limits, and links must be
 * http(s) so a "javascript:" link can never be saved.
 */

const LIMITS = { title: 80, body: 500, link_label: 30, link_url: 500 };
const FREQUENCIES = ['daily', 'once'];
const CACHE_MS = 30 * 1000;

const DEFAULTS = Object.freeze({
  greeting: { enabled: true },
  announcement: {
    enabled: false, title: '', body: '', link_url: '', link_label: '', frequency: 'daily', version: '',
  },
});

function cleanText(raw, max, { multiline = false } = {}) {
  if (raw == null) return { text: '' };
  if (typeof raw !== 'string') return { error: 'must be text' };
  let text = raw
    .replace(/\r\n?/g, '\n')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g, '');
  text = multiline ? text.replace(/\n{3,}/g, '\n\n') : text.replace(/\s*\n\s*/g, ' ');
  text = text.trim();
  if ([...text].length > max) return { error: `is too long (max ${max} characters)` };
  return { text };
}

/** Only absolute http(s) links. Returns '' for empty, null for invalid. */
function cleanUrl(raw) {
  if (raw == null || raw === '') return '';
  if (typeof raw !== 'string') return null;
  const s = raw.trim();
  if (!s) return '';
  if (s.length > LIMITS.link_url) return null;
  let url;
  try { url = new URL(s); } catch { return null; }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
  if (url.username || url.password) return null;
  return url.href;
}

/** Merge stored JSON with defaults so missing/old fields never break the page. */
function withDefaults(stored) {
  const s = stored && typeof stored === 'object' ? stored : {};
  const g = s.greeting && typeof s.greeting === 'object' ? s.greeting : {};
  const a = s.announcement && typeof s.announcement === 'object' ? s.announcement : {};
  return {
    greeting: { enabled: typeof g.enabled === 'boolean' ? g.enabled : DEFAULTS.greeting.enabled },
    announcement: {
      enabled: a.enabled === true,
      title: typeof a.title === 'string' ? a.title : '',
      body: typeof a.body === 'string' ? a.body : '',
      link_url: typeof a.link_url === 'string' ? a.link_url : '',
      link_label: typeof a.link_label === 'string' ? a.link_label : '',
      frequency: FREQUENCIES.includes(a.frequency) ? a.frequency : 'daily',
      version: typeof a.version === 'string' ? a.version : '',
    },
  };
}

/** Validate an admin's save. Returns { value } or { error }. */
function validateSettings(input, previous) {
  if (!input || typeof input !== 'object') return { error: 'Invalid settings.' };
  const prev = withDefaults(previous);
  const g = input.greeting || {};
  const a = input.announcement || {};
  if (typeof g.enabled !== 'boolean') return { error: 'Greeting on/off is missing.' };
  if (typeof a.enabled !== 'boolean') return { error: 'Announcement on/off is missing.' };

  const title = cleanText(a.title, LIMITS.title);
  if (title.error) return { error: `Heading ${title.error}.` };
  const body = cleanText(a.body, LIMITS.body, { multiline: true });
  if (body.error) return { error: `Message ${body.error}.` };
  const label = cleanText(a.link_label, LIMITS.link_label);
  if (label.error) return { error: `Button text ${label.error}.` };
  const url = cleanUrl(a.link_url);
  if (url === null) return { error: 'Link must be a full web address starting with https:// (or http://).' };
  const frequency = FREQUENCIES.includes(a.frequency) ? a.frequency : null;
  if (!frequency) return { error: 'Choose how often the announcement is shown.' };
  if (a.enabled && !title.text) return { error: 'Add a heading before turning the announcement on.' };
  if (label.text && !url) return { error: 'Add a link for the button, or clear the button text.' };

  const announcement = {
    enabled: a.enabled,
    title: title.text,
    body: body.text,
    link_url: url,
    link_label: url ? (label.text || 'Open link') : '',
    frequency,
    version: prev.announcement.version,
  };
  // A new version makes students see the popup again, even if they saw the old one today.
  const changed = ['title', 'body', 'link_url', 'link_label', 'frequency']
    .some(k => announcement[k] !== prev.announcement[k]);
  if (changed || !announcement.version) announcement.version = new Date().toISOString();

  return { value: { greeting: { enabled: g.enabled }, announcement } };
}

/** What students receive: only what they need to show. */
function publicView(settings) {
  const s = withDefaults(settings);
  const a = s.announcement;
  return {
    greeting: { enabled: s.greeting.enabled },
    announcement: a.enabled && a.title
      ? { id: a.version, title: a.title, body: a.body, link_url: a.link_url, link_label: a.link_label, frequency: a.frequency }
      : null,
  };
}

function createSitePopups({ rpc, identify }) {
  let cache = null; // { at, value }

  async function load() {
    if (cache && Date.now() - cache.at < CACHE_MS) return cache.value;
    const stored = await rpc('site_settings_get', { p_key: 'popups' });
    const value = withDefaults(stored);
    cache = { at: Date.now(), value };
    return value;
  }

  function register(app, { limiter, adminLimiter } = {}) {
    const lim = limiter ? [limiter] : [];
    const admLim = adminLimiter ? [adminLimiter] : lim;

    app.get('/api/site/popups', ...lim, async (req, res) => {
      const me = await identify(req, res);
      if (!me) return;
      try {
        res.set('Cache-Control', 'no-store');
        return res.json(publicView(await load()));
      } catch (err) {
        console.warn('[site-popups] read failed:', err && err.message);
        return res.json(publicView(null)); // fail quietly: default greeting, no announcement
      }
    });

    app.get('/api/admin/popups', ...admLim, async (req, res) => {
      const me = await identify(req, res, { admin: true });
      if (!me) return;
      try {
        cache = null;
        return res.json({ settings: await load(), limits: LIMITS });
      } catch (err) {
        console.error('[site-popups] admin read failed:', err && err.message);
        return res.status(502).json({ error: 'Could not load popup settings. Did you run support_chat_migration.sql?' });
      }
    });

    app.put('/api/admin/popups', ...admLim, async (req, res) => {
      const me = await identify(req, res, { admin: true });
      if (!me) return;
      try {
        const previous = await rpc('site_settings_get', { p_key: 'popups' });
        const { value, error } = validateSettings(req.body, previous);
        if (error) return res.status(400).json({ error });
        await rpc('site_settings_set', { p_key: 'popups', p_value: value });
        cache = { at: Date.now(), value };
        return res.json({ settings: value });
      } catch (err) {
        console.error('[site-popups] save failed:', err && err.message);
        return res.status(502).json({ error: 'Could not save. Please try again.' });
      }
    });
  }

  return { register };
}

module.exports = { createSitePopups, validateSettings, publicView, cleanUrl, LIMITS };
