// Student ↔ Founder chat: server calls, live updates (Supabase Realtime) and "typing…".
// Every write goes through our server (/api/support/*), which checks who is asking.
// Realtime is read-only and protected by row-level security in the database.
import { supabase } from './supabaseClient.js';

export const SUPPORT_MAX_LENGTH = 1000;

// Shown to students as the person they are chatting with.
export const FOUNDER_NAME = 'Shashank Gampa';
export const FOUNDER_INITIALS = 'SG';

/** "ravi.kumar22@gmail.com" → "ravi.kumar22" */
export function nameFromEmail(email) {
  const s = String(email || '').trim();
  return s ? s.split('@')[0] : 'Student';
}

/** Characters as people count them (an emoji is 1, not 2). */
export function charCount(text) {
  return [...String(text || '')].length;
}

async function authToken() {
  try {
    const { data } = await supabase.auth.getSession();
    return data?.session?.access_token || '';
  } catch {
    return '';
  }
}

export async function call(path, { method = 'GET', body } = {}) {
  const token = await authToken();
  const res = await fetch(path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  let data;
  try { data = await res.json(); } catch { data = {}; }
  if (!res.ok) {
    const err = new Error(data.error || data.message || 'Something went wrong. Please try again.');
    err.status = res.status;
    throw err;
  }
  return data;
}

const enc = encodeURIComponent;

export const supportApi = {
  // student
  list: () => call('/api/support/messages'),
  send: (body) => call('/api/support/messages', { method: 'POST', body: { body } }),
  markRead: () => call('/api/support/read', { method: 'POST' }),
  unread: () => call('/api/support/unread'),
  // admin
  threads: () => call('/api/admin/support/threads'),
  thread: (studentId) => call(`/api/admin/support/threads/${enc(studentId)}/messages`),
  reply: (studentId, body) => call(`/api/admin/support/threads/${enc(studentId)}/messages`, { method: 'POST', body: { body } }),
  markThreadRead: (studentId) => call(`/api/admin/support/threads/${enc(studentId)}/read`, { method: 'POST' }),
  deleteMessage: (id) => call(`/api/admin/support/messages/${enc(id)}`, { method: 'DELETE' }),
  clearThread: (studentId) => call(`/api/admin/support/threads/${enc(studentId)}`, { method: 'DELETE' }),
};

const realtimeAvailable = () => !supabase.isDummy && typeof supabase.channel === 'function';

/**
 * Live message changes. studentId = one conversation (student); null = all (admin).
 * onChange({ type: 'insert'|'update'|'delete', row?, id? }); onStatus('SUBSCRIBED'|'CHANNEL_ERROR'|'TIMED_OUT'|'CLOSED'|'unavailable').
 * Returns an unsubscribe function.
 */
export function subscribeSupportMessages({ studentId = null, onChange, onStatus }) {
  if (!realtimeAvailable()) {
    onStatus?.('unavailable');
    return () => {};
  }
  const filter = studentId ? { filter: `student_id=eq.${studentId}` } : {};
  const table = { schema: 'public', table: 'support_messages' };
  const channel = supabase
    .channel(`support-msgs-${studentId || 'admin'}-${Math.random().toString(36).slice(2, 8)}`)
    .on('postgres_changes', { event: 'INSERT', ...table, ...filter }, (p) => onChange?.({ type: 'insert', row: p.new }))
    .on('postgres_changes', { event: 'UPDATE', ...table, ...filter }, (p) => onChange?.({ type: 'update', row: p.new }))
    // Deletes cannot be filtered by Realtime; they only carry the message id.
    .on('postgres_changes', { event: 'DELETE', ...table }, (p) => onChange?.({ type: 'delete', id: p.old?.id }))
    .subscribe((status) => onStatus?.(status));
  return () => { supabase.removeChannel(channel); };
}

/**
 * "Typing…" over a private Realtime Broadcast channel (support-typing:<studentId>).
 * Nothing is stored in the database. me = 'student' | 'founder'.
 */
export function joinTypingChannel(studentId, me, onTyping) {
  if (!realtimeAvailable() || !studentId) return { sendTyping() {}, leave() {} };
  const channel = supabase.channel(`support-typing:${studentId}`, {
    config: { private: true, broadcast: { self: false } },
  });
  channel.on('broadcast', { event: 'typing' }, ({ payload }) => {
    const from = payload?.from;
    if ((from === 'student' || from === 'founder') && from !== me) onTyping?.(from);
  });
  channel.subscribe();
  let last = 0;
  return {
    sendTyping() {
      const now = Date.now();
      if (now - last < 1500) return; // at most one signal every 1.5 s
      last = now;
      channel.send({ type: 'broadcast', event: 'typing', payload: { from: me } }).catch(() => {});
    },
    leave() { supabase.removeChannel(channel); },
  };
}

/** Insert or replace by id, keep oldest → newest. */
export function upsertMessage(list, msg) {
  if (!msg || !msg.id) return list;
  const i = list.findIndex(m => m.id === msg.id);
  const next = i >= 0 ? list.map(m => (m.id === msg.id ? { ...m, ...msg } : m)) : [...list, msg];
  return next.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
}

export function formatTime(iso) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function formatDay(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  if (d.toDateString() === today.toDateString()) return 'Today';
  if (d.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return d.toLocaleDateString([], { day: 'numeric', month: 'short', year: d.getFullYear() === today.getFullYear() ? undefined : 'numeric' });
}

/** Short time for lists: "10:42" today, otherwise "12 Dec". */
export function formatShort(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toDateString() === new Date().toDateString()
    ? formatTime(iso)
    : d.toLocaleDateString([], { day: 'numeric', month: 'short' });
}
