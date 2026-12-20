'use strict';
/* global module */
/**
 * Student ↔ Founder chat — HTTP endpoints.
 *
 * Every write goes through here: the user is identified from their verified
 * Supabase token (never from the request body), the sender is fixed by the route,
 * and the database functions (support_chat_migration.sql) are called with the
 * service-role key, which students never have. Students can only READ their own
 * conversation directly (row-level security), for live updates.
 */

const MAX_LEN = 1000;

const DB_ERRORS = {
  EMPTY: [400, 'Message is empty.'],
  TOO_LONG: [400, `Message is too long (max ${MAX_LEN} characters).`],
  TOO_FAST: [429, 'You are sending messages too quickly (max 10 a minute). Please wait a moment.'],
  DAILY_LIMIT: [429, 'You have reached today\'s limit of 30 messages. Please try again tomorrow.'],
};

/** Plain text only: drop control characters, normalise line breaks, trim, enforce the limit. */
function cleanBody(raw) {
  if (typeof raw !== 'string') return { error: 'Message must be text.' };
  const text = raw
    .replace(/\r\n?/g, '\n')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g, '')
    .replace(/\n{4,}/g, '\n\n\n')
    .trim();
  if (!text) return { error: 'Message is empty.' };
  if ([...text].length > MAX_LEN) return { error: `Message is too long (max ${MAX_LEN} characters).` };
  return { text };
}

/** Only these fields ever leave the server. */
function publicMessage(m, { withStudent = false } = {}) {
  if (!m || typeof m !== 'object') return null;
  const out = {
    id: m.id,
    sender: m.sender === 'founder' ? 'founder' : 'student',
    body: String(m.body ?? ''),
    created_at: m.created_at,
    read_at: m.read_at ?? null,
  };
  if (withStudent) out.student_id = m.student_id;
  return out;
}

function createSupportChat({ supabaseUrl, serviceKey, verifyToken, adminEmails, allowedOrigins, uuidRe, fetchImpl }) {
  const doFetch = fetchImpl || fetch;
  const admins = (adminEmails || []).map(e => String(e).trim().toLowerCase()).filter(Boolean);
  let adminsSynced = false;

  async function rpc(fn, args) {
    const res = await doFetch(`${supabaseUrl}/rest/v1/rpc/${fn}`, {
      method: 'POST',
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(args || {}),
    });
    const text = await res.text();
    let data;
    try { data = text ? JSON.parse(text) : null; } catch { data = null; }
    if (!res.ok) {
      const err = new Error((data && data.message) || `RPC ${fn} failed (${res.status})`);
      err.status = res.status;
      throw err;
    }
    return data;
  }

  /** Copy ADMIN_EMAILS into the database so the admin's live inbox (Realtime) can read every message. */
  async function syncAdmins() {
    if (!serviceKey || adminsSynced) return adminsSynced;
    try {
      await rpc('support_set_admins', { p_emails: admins });
      adminsSynced = true;
    } catch (err) {
      console.warn('[support-chat] Could not sync admins (run support_chat_migration.sql in Supabase):', err.message);
    }
    return adminsSynced;
  }

  async function identify(req, res, { admin = false } = {}) {
    const origin = req.headers.origin || '';
    if (origin && !allowedOrigins.includes(origin)) {
      res.status(403).json({ error: 'Forbidden' });
      return null;
    }
    if (!serviceKey) {
      res.status(503).json({ error: 'Chat is not available right now.' });
      return null;
    }
    const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '').trim();
    const user = token ? await verifyToken(token) : null;
    if (!user || typeof user.id !== 'string' || !uuidRe.test(user.id)) {
      res.status(401).json({ error: 'Please sign in to use chat.' });
      return null;
    }
    const isAdmin = Boolean(user.email && admins.includes(String(user.email).toLowerCase()));
    if (admin && !isAdmin) {
      res.status(403).json({ error: 'Forbidden: Admin only' });
      return null;
    }
    return { id: user.id, email: user.email || '', isAdmin };
  }

  function fail(res, err, where) {
    const key = Object.keys(DB_ERRORS).find(k => String(err && err.message).includes(k));
    if (key) return res.status(DB_ERRORS[key][0]).json({ error: DB_ERRORS[key][1] });
    console.error(`[support-chat] ${where}:`, err && err.message);
    return res.status(502).json({ error: 'Chat is not available right now. Please try again.' });
  }

  const studentIdParam = (req, res) => {
    const id = String(req.params.studentId || '');
    if (!uuidRe.test(id)) { res.status(400).json({ error: 'Invalid student' }); return null; }
    return id;
  };

  function register(app, { limiter, adminLimiter } = {}) {
    const lim = limiter ? [limiter] : [];
    const admLim = adminLimiter ? [adminLimiter] : lim;

    // ── Student ──────────────────────────────────────────────────────────────
    app.get('/api/support/messages', ...lim, async (req, res) => {
      const me = await identify(req, res);
      if (!me) return;
      try {
        const rows = await rpc('support_list', { p_student: me.id, p_limit: 200 });
        return res.json({ messages: (rows || []).map(m => publicMessage(m)), maxLength: MAX_LEN, isAdmin: me.isAdmin });
      } catch (err) { return fail(res, err, 'list'); }
    });

    app.post('/api/support/messages', ...lim, async (req, res) => {
      const me = await identify(req, res);
      if (!me) return;
      if (me.isAdmin) return res.status(403).json({ error: 'Reply to students from the Admin Dashboard inbox.' });
      const { text, error } = cleanBody(req.body && req.body.body);
      if (error) return res.status(400).json({ error });
      try {
        const row = await rpc('support_send', { p_student: me.id, p_sender: 'student', p_body: text });
        return res.status(201).json({ message: publicMessage(row) });
      } catch (err) { return fail(res, err, 'send'); }
    });

    app.post('/api/support/read', ...lim, async (req, res) => {
      const me = await identify(req, res);
      if (!me) return;
      try {
        const n = await rpc('support_mark_read', { p_student: me.id, p_reader: 'student' });
        return res.json({ marked: Number(n) || 0 });
      } catch (err) { return fail(res, err, 'read'); }
    });

    app.get('/api/support/unread', ...lim, async (req, res) => {
      const me = await identify(req, res);
      if (!me) return;
      try {
        const n = await rpc('support_unread', { p_student: me.id });
        return res.json({ unread: Number(n) || 0 });
      } catch (err) { return fail(res, err, 'unread'); }
    });

    // ── Admin ────────────────────────────────────────────────────────────────
    app.get('/api/admin/support/threads', ...admLim, async (req, res) => {
      const me = await identify(req, res, { admin: true });
      if (!me) return;
      await syncAdmins();
      try {
        const rows = await rpc('support_threads', {});
        const threads = (rows || []).map(t => ({
          student_id: t.student_id,
          email: t.email || '',
          name: t.email ? String(t.email).split('@')[0] : 'Deleted user',
          total_count: Number(t.total_count) || 0,
          unread_count: Number(t.unread_count) || 0,
          last_body: String(t.last_body ?? ''),
          last_sender: t.last_sender === 'founder' ? 'founder' : 'student',
          last_at: t.last_at,
        }));
        const totals = threads.reduce((acc, t) => {
          acc.messages += t.total_count;
          acc.unread += t.unread_count;
          return acc;
        }, { conversations: threads.length, messages: 0, unread: 0 });
        return res.json({ threads, totals, maxLength: MAX_LEN });
      } catch (err) { return fail(res, err, 'threads'); }
    });

    app.get('/api/admin/support/threads/:studentId/messages', ...admLim, async (req, res) => {
      const me = await identify(req, res, { admin: true });
      if (!me) return;
      const sid = studentIdParam(req, res);
      if (!sid) return;
      try {
        const rows = await rpc('support_list', { p_student: sid, p_limit: 500 });
        return res.json({ messages: (rows || []).map(m => publicMessage(m)) });
      } catch (err) { return fail(res, err, 'admin list'); }
    });

    app.post('/api/admin/support/threads/:studentId/messages', ...admLim, async (req, res) => {
      const me = await identify(req, res, { admin: true });
      if (!me) return;
      const sid = studentIdParam(req, res);
      if (!sid) return;
      const { text, error } = cleanBody(req.body && req.body.body);
      if (error) return res.status(400).json({ error });
      try {
        const row = await rpc('support_send', { p_student: sid, p_sender: 'founder', p_body: text });
        return res.status(201).json({ message: publicMessage(row) });
      } catch (err) { return fail(res, err, 'reply'); }
    });

    app.post('/api/admin/support/threads/:studentId/read', ...admLim, async (req, res) => {
      const me = await identify(req, res, { admin: true });
      if (!me) return;
      const sid = studentIdParam(req, res);
      if (!sid) return;
      try {
        const n = await rpc('support_mark_read', { p_student: sid, p_reader: 'founder' });
        return res.json({ marked: Number(n) || 0 });
      } catch (err) { return fail(res, err, 'admin read'); }
    });

    app.delete('/api/admin/support/messages/:messageId', ...admLim, async (req, res) => {
      const me = await identify(req, res, { admin: true });
      if (!me) return;
      const mid = String(req.params.messageId || '');
      if (!uuidRe.test(mid)) return res.status(400).json({ error: 'Invalid message' });
      try {
        const ok = await rpc('support_delete_message', { p_id: mid });
        if (!ok) return res.status(404).json({ error: 'Message not found' });
        return res.json({ deleted: true });
      } catch (err) { return fail(res, err, 'delete'); }
    });

    app.delete('/api/admin/support/threads/:studentId', ...admLim, async (req, res) => {
      const me = await identify(req, res, { admin: true });
      if (!me) return;
      const sid = studentIdParam(req, res);
      if (!sid) return;
      try {
        const n = await rpc('support_clear_thread', { p_student: sid });
        return res.json({ deleted: Number(n) || 0 });
      } catch (err) { return fail(res, err, 'clear'); }
    });
  }

  return { register, syncAdmins, rpc, identify };
}

module.exports = { createSupportChat, cleanBody, publicMessage, MAX_LEN };
