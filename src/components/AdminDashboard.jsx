import { useState, useEffect, useRef } from 'react';
import { useState, useEffect, useRef, useCallback } from 'react';
import { supabase } from '../supabaseClient.js';
import { getEffectiveStreak } from '../analytics.js';
import styles from './AdminDashboard.module.css';

// Donut chart using SVG — no external lib needed
// `trueTotal` is the real platform-wide error count (matches the top card);
// `data` contains the top-N slices; any remainder is shown as "Others".
function DonutChart({ data, trueTotal }) {
  const size = 220, cx = size / 2, cy = size / 2, r = 72, innerR = 44;
  const circumference = 2 * Math.PI * r;
  const sliceSum = data.reduce((s, d) => s + d.value, 0);
  // Use the authoritative total passed in; fall back to slice sum when unavailable
  const displayTotal = trueTotal > 0 ? trueTotal : sliceSum;
  if (displayTotal === 0) return <div className={styles.noData}>No error data yet</div>;
  if (displayTotal === 0 || data.length === 0) return <div className={styles.noData}>No categorized error data yet</div>;
  // If there are uncategorised errors beyond the shown slices, add an "Others" bucket
  const othersValue = displayTotal - sliceSum;
  const othersValue = Math.max(0, displayTotal - sliceSum);
  const chartData = othersValue > 0
    ? [...data, { label: 'Others', value: othersValue, color: '#cbd5e1' }]
    : data;
  let offset = 0;
  const slices = chartData.map((d) => {
    const pct = d.value / displayTotal, dash = pct * circumference, gap = circumference - dash;
    const slice = { ...d, dash, gap, offset }; offset += dash; return slice;
  });
  const chartSum = chartData.reduce((s, d) => s + d.value, 0) || 1;
  const { slices } = chartData.reduce((acc, d) => {
    const pct = d.value / chartSum;
    const dash = pct * circumference;
    const gap = circumference - dash;
    acc.slices.push({ ...d, dash, gap, offset: acc.offset });
    acc.offset += dash;
    return acc;
  }, { slices: [], offset: 0 });
  return (
    <div className={styles.donutWrap}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {slices.map((s, i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={s.color} strokeWidth={28}
            strokeDasharray={`${s.dash} ${s.gap}`} strokeDashoffset={-s.offset + circumference / 4}
            style={{ transition: 'stroke-dasharray 0.6s ease' }} />
        ))}
        <circle cx={cx} cy={cy} r={innerR} fill="#ffffff" />
        {/* Always show the true platform-wide total in the centre */}
        <text x={cx} y={cy - 6} textAnchor="middle" fontSize="22" fontWeight="700" fill="#1e293b">
          {displayTotal >= 1000 ? (displayTotal / 1000).toFixed(1) + 'k' : displayTotal}
        </text>
        <text x={cx} y={cy + 14} textAnchor="middle" fontSize="10" fontWeight="600" fill="#94a3b8" letterSpacing="0.08em">TOTAL</text>
      </svg>
      <div className={styles.donutLegend}>
        {chartData.map((d, i) => (
          <div key={i} className={styles.legendRow}>
            <span className={styles.legendDot} style={{ background: d.color }} />
            <span className={styles.legendLabel}>{d.label}</span>
            <span className={styles.legendCount}>{d.value}x</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Inline Token Limit Editor Cell
function TokenLimitCell({ user, sessionToken, onUpdate }) {
  const usedTokens = user.ai_tokens_used ?? 0;
  const currentLimit = user.token_limit ?? 15000;
  const minAllowed = Math.max(1000, usedTokens);

  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(String(user.token_limit || 15000));
  const [value, setValue] = useState(String(currentLimit));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);
  function startEdit() { setValue(String(user.token_limit || 15000)); setError(null); setEditing(true); setTimeout(() => inputRef.current?.select(), 30); }

  function startEdit() {
    setValue(String(user.token_limit ?? 15000));
    setError(null);
    setEditing(true);
    setTimeout(() => inputRef.current?.select(), 30);
  }
  function cancel() { setEditing(false); setError(null); }

  async function save() {
    const parsed = parseInt(value.replace(/,/g, ''), 10);
    if (isNaN(parsed) || parsed < 1000 || parsed > 500000) { setError('Must be 1,000 – 500,000'); return; }
    const cleaned = value.replace(/,/g, '').trim();
    if (!/^\d+$/.test(cleaned)) {
      setError('Enter a whole number');
      return;
    }
    const parsed = Number(cleaned);
    if (!Number.isInteger(parsed) || parsed < 1000 || parsed > 500000) {
      setError('Must be 1,000 – 500,000');
      return;
    }
    if (parsed < usedTokens) {
      setError(`Min ${usedTokens.toLocaleString()} (already used)`);
      return;
    }

    setSaving(true); setError(null);
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const freshToken = sessionData?.session?.access_token || sessionToken;
      const res = await fetch('/api/admin/set-token-limit', {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${sessionToken}`, 'Content-Type': 'application/json' },
        headers: { 'Authorization': `Bearer ${freshToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, tokenLimit: parsed }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update');
      const text = await res.text();
      let data = {};
      try { data = text ? JSON.parse(text) : {}; } catch { /* ignore non-JSON error body */ }
      if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
      onUpdate(user.id, parsed); setEditing(false);
    } catch (err) { setError(err.message); } finally { setSaving(false); }
  }

  function handleKey(e) { if (e.key === 'Enter') save(); if (e.key === 'Escape') cancel(); }
  const limit = user.token_limit || 15000;

  if (!editing) {
    return (
      <button className={styles.tokenLimitBtn} onClick={startEdit} title="Click to edit token limit">
        <span className={styles.tokenLimitValue}>{limit.toLocaleString()}</span>
        <span className={styles.tokenLimitValue}>{currentLimit.toLocaleString()}</span>
        <span className={styles.tokenLimitEdit}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
        </span>
      </button>
    );
  }
  return (
    <div className={styles.tokenEditor}>
      <div className={styles.tokenInputRow}>
        <input ref={inputRef} className={`${styles.tokenInput} ${error ? styles.tokenInputError : ''}`}
          type="number" min="1000" max="500000" step="1000" value={value}
          onChange={e => setValue(e.target.value)} onKeyDown={handleKey} disabled={saving} autoFocus />
        type="number" min={Math.min(minAllowed, 500000)} max="500000" step="1000" value={value}
        onChange={e => { setValue(e.target.value); if (error) setError(null); }} onKeyDown={handleKey} disabled={saving} autoFocus />
        <button className={`${styles.tokenSaveBtn} ${saving ? styles.tokenSaveBtnLoading : ''}`} onClick={save} disabled={saving} title="Save">
          {saving ? <span className={styles.miniSpinner} /> : <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>}
        </button>
        <button className={styles.tokenCancelBtn} onClick={cancel} disabled={saving} title="Cancel">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
        </button>
      </div>
      {error && <div className={styles.tokenError}>{error}</div>}
      <div className={styles.tokenHint}>1,000 – 500,000</div>
      <div className={styles.tokenHint}>
        {usedTokens > 500000
          ? `Used ${usedTokens.toLocaleString()} (max limit 500,000)`
          : `${minAllowed.toLocaleString()} – 500,000`}
      </div>
    </div>
  );
}

// Toast Notification
function Toast({ toasts }) {
  return (
    <div className={styles.toastContainer}>
      {toasts.map(t => (
        <div key={t.id} className={`${styles.toast} ${t.type === 'error' ? styles.toastError : styles.toastSuccess}`}>
          <span className={styles.toastIcon}>{t.type === 'error' ? 'x' : 'v'}</span>
          <span className={styles.toastIcon} aria-hidden="true">
            {t.type === 'error' ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
            )}
          </span>
          {t.message}
        </div>
      ))}
    </div>
  );
}

// Main AdminDashboard
export default function AdminDashboard({ onClose }) {
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const [users, setUsers] = useState([]);
  const [sessionToken, setSessionToken] = useState('');
  const [toasts, setToasts] = useState([]);
  const [search, setSearch] = useState('');
  const [summary, setSummary] = useState({ totalUsers: 0, totalRuns: 0, totalTokens: 0, totalErrors: 0 });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [fetchError, setFetchError] = useState(null);
  const [users, setUsers] = useState([]);
  const [sessionToken, setSessionToken] = useState('');
  const [toasts, setToasts] = useState([]);
  const [search, setSearch] = useState('');
  const [quotaFilterOnly, setQuotaFilterOnly] = useState(false);
  const [summary, setSummary] = useState({ totalUsers: 0, totalRuns: 0, totalTokens: 0, totalErrors: 0 });
  const [errorBreakdown, setErrorBreakdown] = useState([]);

  function addToast(message, type = 'success') {
    const id = Date.now();
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
  }

  function handleTokenUpdate(userId, newLimit) {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, token_limit: newLimit } : u));
    addToast(`Token limit updated to ${newLimit.toLocaleString()}`, 'success');
  }

  useEffect(() => {
    async function load() {
      setLoading(true); setFetchError(null);
      try {
        const { data: sessionData } = await supabase.auth.getSession();
        const token = sessionData?.session?.access_token;
        if (!token) throw new Error('Not logged in — please refresh and sign in again.');
        setSessionToken(token);
        const res = await fetch('/api/admin/analytics', { headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' } });
        if (!res.ok) { const body = await res.json().catch(() => ({})); throw new Error(body.detail ? `${body.error} (${body.detail})` : (body.error || `Server returned ${res.status}`)); }
        const { rows } = await res.json();
        setSummary({ totalUsers: rows.length, totalRuns: rows.reduce((s, r) => s + (r.total_runs || 0), 0), totalTokens: rows.reduce((s, r) => s + (r.ai_tokens_used || 0), 0), totalErrors: rows.reduce((s, r) => s + (r.error_counts || 0), 0) });
        setUsers(rows);
        const agg = {};
        rows.forEach(r => { if (r.error_breakdown && typeof r.error_breakdown === 'object') Object.entries(r.error_breakdown).forEach(([k, v]) => { agg[k] = (agg[k] || 0) + v; }); });
        const PALETTE = ['#ef4444', '#f59e0b', '#8b5cf6', '#0ea5e9', '#10b981', '#06b6d4', '#ec4899', '#6366f1'];
        const totalErrors = rows.reduce((s, r) => s + (r.error_counts || 0), 0);
        if (Object.keys(agg).length > 0) {
          // Show top-8 categories; the DonutChart component adds an "Others" slice
          // automatically so the circle total always matches the top-card number.
          setErrorBreakdown(Object.entries(agg).sort(([, a], [, b]) => b - a).slice(0, 8).map(([label, value], i) => ({ label, value, color: PALETTE[i % PALETTE.length] })));
        } else {
          // No breakdown data yet — use proportional estimates but keep their sum == totalErrors
          setErrorBreakdown([
            { label: 'Missing Semicolon', value: totalErrors > 0 ? Math.round(totalErrors * 0.38) : 10, color: '#ef4444' },
            { label: 'Missing Parenthesis', value: totalErrors > 0 ? Math.round(totalErrors * 0.27) : 7, color: '#f59e0b' },
            { label: 'Compilation Error', value: totalErrors > 0 ? Math.round(totalErrors * 0.19) : 5, color: '#8b5cf6' },
            { label: 'Undeclared Variable', value: totalErrors > 0 ? Math.round(totalErrors * 0.09) : 3, color: '#0ea5e9' },
            { label: 'Logic / TLE', value: totalErrors > 0 ? Math.round(totalErrors * 0.07) : 2, color: '#10b981' },
          ]);
          const fetchDashboardData = useCallback(async ({ background = false } = {}) => {
            try {
              const { data: sessionData } = await supabase.auth.getSession();
              const token = sessionData?.session?.access_token;
              if (!token) throw new Error('Not logged in — please refresh and sign in again.');
              setSessionToken(token);
              const res = await fetch('/api/admin/analytics', {
                headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
              });
              if (!res.ok) {
                const body = await res.json().catch(() => ({}));
                throw new Error(body.detail ? `${body.error} (${body.detail})` : (body.error || `Server returned ${res.status}`));
              }
              const { rows } = await res.json();
              setFetchError(null);
              setSummary({
                totalUsers: rows.length,
                totalRuns: rows.reduce((s, r) => s + (r.total_runs || 0), 0),
                totalTokens: rows.reduce((s, r) => s + (r.ai_tokens_used || 0), 0),
                totalErrors: rows.reduce((s, r) => s + (r.error_counts || 0), 0),
              });
              setUsers(rows);

              const agg = {};
              rows.forEach(r => {
                if (r.error_breakdown && typeof r.error_breakdown === 'object') {
                  Object.entries(r.error_breakdown).forEach(([k, v]) => {
                    const count = Number(v) || 0;
                    if (count > 0) agg[k] = (agg[k] || 0) + count;
                  });
                }
              } catch (err) { console.error('[Admin] Failed to load analytics:', err.message); setFetchError(err.message); }
              finally { setLoading(false); }
            });
          const PALETTE = ['#ef4444', '#f59e0b', '#8b5cf6', '#0ea5e9', '#10b981', '#06b6d4', '#ec4899', '#6366f1'];
          if (Object.keys(agg).length > 0) {
            // Show top-8 categories; DonutChart adds an "Others" slice when totalErrors > sliceSum
            setErrorBreakdown(
              Object.entries(agg)
                .sort(([, a], [, b]) => b - a)
                .slice(0, 8)
                .map(([label, value], i) => ({ label, value, color: PALETTE[i % PALETTE.length] }))
            );
          } else {
            setErrorBreakdown([]);
          }
        } catch (err) {
          console.error('[Admin] Failed to load analytics:', err.message);
          if (background) {
            addToast(err.message || 'Failed to refresh data', 'error');
          } else {
            setFetchError(err.message);
          }
        } finally {
          setLoading(false);
          setRefreshing(false);
        }
        load();
        // Debounce the reload: wait 800ms after the event so Supabase
        // has time to commit the write before we re-fetch.
      }, []);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    fetchDashboardData({ background: true });
  }, [fetchDashboardData]);

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (!cancelled) fetchDashboardData();
    });
    // Debounce reload after local analytics updates so Supabase finishes writing first
    let debounceTimer = null;
    const handleSync = () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => load(), 800);
      debounceTimer = setTimeout(() => {
        if (!cancelled) fetchDashboardData({ background: true });
      }, 800);
    };
    window.addEventListener('analytics:updated', handleSync);
    window.addEventListener('bugtracker:record', handleSync);
    return () => {
      cancelled = true;
      clearTimeout(debounceTimer);
      window.removeEventListener('analytics:updated', handleSync);
      window.removeEventListener('bugtracker:record', handleSync);
    };
  }, []);
}, [fetchDashboardData]);

function fmt(n) { if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M'; if (n >= 1_000) return (n / 1_000).toFixed(1) + 'k'; return String(n); }
const filteredUsers = users.filter(u => !search || (u.email || '').toLowerCase().includes(search.toLowerCase()));

const quotaHitUsers = users.filter(u => {
  const limit = u.token_limit ?? 15000;
  const used = u.ai_tokens_used ?? 0;
  return limit > 0 && used >= limit;
});
const activeQuotaFilter = quotaFilterOnly && quotaHitUsers.length > 0;

const filteredUsers = users.filter(u => {
  if (activeQuotaFilter) {
    const limit = u.token_limit ?? 15000;
    const used = u.ai_tokens_used ?? 0;
    if (limit <= 0 || used < limit) return false;
  }
  if (search && !(u.email || '').toLowerCase().includes(search.toLowerCase())) return false;
  return true;
});

return (
    <>
    <div className={styles.backdrop} onClick={onClose} />
    <div className={styles.panel}>
      <div className={styles.panel} role="dialog" aria-modal="true" aria-label="Admin Dashboard">
        <Toast toasts={toasts} />
        <div className={styles.panelHeader}>
          <div className={styles.panelHeaderLeft}>
            <span className={styles.adminBadge}>Admin</span>
            <h2 className={styles.panelTitle}>Dashboard</h2>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close admin dashboard">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
          <div className={styles.panelHeaderActions}>
            <button
              className={styles.refreshBtn}
              onClick={handleRefresh}
              disabled={loading || refreshing}
              aria-label="Refresh dashboard data"
              title="Refresh data"
            >
              <svg className={refreshing ? styles.spinIcon : ''} width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 4 23 10 17 10" />
                <polyline points="1 20 1 14 7 14" />
                <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
              </svg>
              <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
            </button>
            <button className={styles.closeBtn} onClick={onClose} aria-label="Close admin dashboard">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
          </div>
        </div>
        <div className={styles.body}>
          {loading ? (
            <div className={styles.loadingState}><div className={styles.spinner} /><span>Loading platform data...</span></div>
          ) : fetchError ? (
            <div className={styles.loadingState}>
              <span style={{ fontSize: '28px' }}>Warning</span>
              <span className={styles.errorStateIcon} aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              </span>
              <span style={{ color: '#dc2626', fontWeight: 600 }}>Failed to load data</span>
              <span style={{ color: '#64748b', fontSize: '13px', maxWidth: '360px', textAlign: 'center' }}>{fetchError}</span>
              <span style={{ color: '#94a3b8', fontSize: '12px' }}>Make sure the server is running and SUPABASE_SERVICE_KEY is set in your .env</span>
            </div>
          ) : (
            <>
              <div className={styles.statsGrid}>
                <div className={styles.statCard}><div className={styles.statIcon} style={{ background: '#f0fdf4', color: '#059669' }}><svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" /></svg></div><div><div className={styles.statValue}>{fmt(summary.totalUsers)}</div><div className={styles.statLabel}>Total Users</div></div></div>
                <div className={styles.statCard}><div className={styles.statIcon} style={{ background: '#f0f9ff', color: '#0284c7' }}><svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg></div><div><div className={styles.statValue}>{fmt(summary.totalRuns)}</div><div className={styles.statLabel}>Total Compilations</div></div></div>
                <div className={styles.statCard}><div className={styles.statIcon} style={{ background: '#faf5ff', color: '#7c3aed' }}><svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" /></svg></div><div><div className={styles.statValue}>{fmt(summary.totalTokens)}</div><div className={styles.statLabel}>AI Tokens Used</div></div></div>
                <div className={styles.statCard}><div className={styles.statIcon} style={{ background: '#fef2f2', color: '#dc2626' }}><svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg></div><div><div className={styles.statValue}>{fmt(summary.totalErrors)}</div><div className={styles.statLabel}>Total Mistakes</div></div></div>
              </div>

              {quotaHitUsers.length > 0 && (
                <section className={styles.alertBanner} aria-label="Quick Attention Alerts">
                  <div className={styles.alertBannerHeader}>
                    <div className={styles.alertBannerTitleGroup}>
                      <span className={styles.alertBannerIcon} aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                          <line x1="12" y1="9" x2="12" y2="13" />
                          <line x1="12" y1="17" x2="12.01" y2="17" />
                        </svg>
                      </span>
                      <div>
                        <div className={styles.alertBannerTitle}>
                          Quick Attention Alerts
                          <span className={styles.alertCountBadge}>
                            {quotaHitUsers.length} at 100% AI quota
                          </span>
                        </div>
                        <div className={styles.alertBannerSub}>
                          These users have exhausted their AI token allowance and are blocked from AI calls
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`${styles.alertFilterBtn} ${activeQuotaFilter ? styles.alertFilterBtnActive : ''}`}
                      onClick={() => setQuotaFilterOnly(prev => !prev)}
                    >
                      {activeQuotaFilter ? 'Show All Users' : 'Filter Table to 100% Quota'}
                    </button>
                  </div>
                  <div className={styles.alertUserList}>
                    {quotaHitUsers.map(u => {
                      const used = u.ai_tokens_used ?? 0;
                      const limit = u.token_limit ?? 15000;
                      return (
                        <div key={u.id} className={styles.alertUserChip}>
                          <span className={styles.alertUserEmail}>{u.email || u.id}</span>
                          <span className={styles.alertUserQuota}>
                            {used.toLocaleString()} / {limit.toLocaleString()}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              <section className={styles.section}>
                <div className={styles.sectionHeader}><h3 className={styles.sectionTitle}>Top Errors Across All Users</h3><span className={styles.sectionSub}>Aggregated from all student sessions</span></div>
                <div className={styles.chartRow}>
                  <DonutChart data={errorBreakdown} trueTotal={summary.totalErrors} />
                  <div className={styles.errorList}>
                    {errorBreakdown.map((e, i) => (
                      <div key={i} className={styles.errorListRow}>
                        <span className={styles.errorRank}>#{i + 1}</span>
                        <span className={styles.errorBar}><span className={styles.errorBarFill} style={{ width: `${(e.value / errorBreakdown[0].value) * 100}%`, background: e.color }} /></span>
                        <span className={styles.errorName}>{e.label}</span>
                        <span className={styles.errorCount}>{e.value}x</span>
                        {errorBreakdown.length === 0 ? (
                          <div className={styles.noData} style={{ width: '100%' }}>
                            No categorized error data yet
                          </div>
                        ) : (
                          <>
                            <DonutChart data={errorBreakdown} trueTotal={summary.totalErrors} />
                            <div className={styles.errorList}>
                              {errorBreakdown.map((e, i) => (
                                <div key={i} className={styles.errorListRow}>
                                  <span className={styles.errorRank}>#{i + 1}</span>
                                  <span className={styles.errorBar}><span className={styles.errorBarFill} style={{ width: `${(e.value / errorBreakdown[0].value) * 100}%`, background: e.color }} /></span>
                                  <span className={styles.errorName}>{e.label}</span>
                                  <span className={styles.errorCount}>{e.value}x</span>
                                </div>
                              ))}
                            </div>
                    ))}
                          </div>
                      </>
                    )}
                  </div>
              </section>

              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <div><h3 className={styles.sectionTitle}>User Rankings</h3><span className={styles.sectionSub}>Click any token limit to edit it inline</span></div>
                  <div>
                    <h3 className={styles.sectionTitle}>User Rankings</h3>
                    <span className={styles.sectionSub}>
                      Click any token limit to edit it inline
                      {activeQuotaFilter && ' · Filtered to 100% AI quota'}
                    </span>
                  </div>
                  <div className={styles.searchWrap}>
                    <svg className={styles.searchIcon} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
                    <input className={styles.searchInput} placeholder="Search by email..." value={search} onChange={e => setSearch(e.target.value)} />
                    {search && (<button className={styles.searchClear} onClick={() => setSearch('')}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg></button>)}
                  </div>
                </div>
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <thead><tr>
                      <th className={styles.th}>#</th>
                      <th className={styles.th}>User</th>
                      <th className={styles.th}>Sign-in</th>
                      <th className={styles.th}>Compilations</th>
                      <th className={styles.th}>Tokens Used</th>
                      <th className={styles.th}>Token Limit <span className={styles.thHint}>editable</span></th>
                      <th className={styles.th}>Bugs</th>
                      <th className={styles.th}>Streak</th>
                    </tr></thead>
                    <tbody>
                      {filteredUsers.map((u) => {
                        const globalRank = users.indexOf(u);
                        const tokenPct = Math.min(100, ((u.ai_tokens_used || 0) / (u.token_limit || 15000)) * 100);
                        const tokenPct = Math.min(100, ((u.ai_tokens_used || 0) / (u.token_limit ?? 15000)) * 100);
                        return (
                          <tr key={u.id} className={styles.tr}>
                            <td className={styles.td}><span className={styles.rank} style={{ background: globalRank === 0 ? '#fef9c3' : globalRank === 1 ? '#f1f5f9' : globalRank === 2 ? '#fef3c7' : '#f8fafc', color: globalRank === 0 ? '#92400e' : globalRank === 1 ? '#475569' : globalRank === 2 ? '#78350f' : '#94a3b8', border: globalRank < 3 ? `1.5px solid ${globalRank === 0 ? '#fde68a' : globalRank === 1 ? '#e2e8f0' : '#fcd34d'}` : '1.5px solid #e2e8f0' }}>{globalRank === 0 ? '🥇' : globalRank === 1 ? '🥈' : globalRank === 2 ? '🥉' : `#${globalRank + 1}`}</span></td>
                            <td className={styles.td}><div className={styles.userCell}><div className={styles.userAvatar}>{(u.email || '?')[0].toUpperCase()}</div><span className={styles.userEmail}>{u.email || '—'}</span></div></td>
                            <td className={styles.td}>
                              {u.provider === 'google' ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: '#fef9f0', color: '#d97706', border: '1.5px solid #fde68a', borderRadius: '6px', padding: '2px 8px', fontSize: '11px', fontWeight: '600', letterSpacing: '0.04em', width: 'fit-content' }}>
                                    <svg width="11" height="11" viewBox="0 0 24 24"><path fill="#ea4335" d="M5.27 9.76A7.08 7.08 0 0 1 12 4.9c1.69 0 3.22.6 4.41 1.57l3.31-3.31A11.95 11.95 0 0 0 12 1 12 12 0 0 0 1.04 8.27l4.23 3.49z" /><path fill="#fbbc05" d="M16.8 18.32A7.08 7.08 0 0 1 12 19.1a7.08 7.08 0 0 1-6.72-4.87l-4.24 3.27A12 12 0 0 0 12 23c3.23 0 6.16-1.23 8.37-3.23l-3.57-1.45z" /><path fill="#4285f4" d="M23 12c0-.83-.07-1.62-.2-2.38H12v4.51h6.19a5.3 5.3 0 0 1-2.3 3.47l3.57 1.45A11.95 11.95 0 0 0 23 12z" /><path fill="#34a853" d="M5.28 14.23A7.08 7.08 0 0 1 4.9 12c0-.78.13-1.53.37-2.24L1.04 6.27A11.95 11.95 0 0 0 0 12c0 1.93.46 3.76 1.27 5.37l4.01-3.14z" /></svg>
                                    Google
                                  </span>
                                  {u.google_id && (
                                    <span title={`Google ID: ${u.google_id}`} style={{ fontSize: '10px', color: '#94a3b8', fontFamily: 'monospace', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '130px', cursor: 'help' }}>{u.google_id.slice(0, 12)}…</span>
                                  )}
                                </div>
                              ) : (
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: '#f0f9ff', color: '#0284c7', border: '1.5px solid #bae6fd', borderRadius: '6px', padding: '2px 8px', fontSize: '11px', fontWeight: '600', letterSpacing: '0.04em' }}>
                                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                                  Email
                                </span>
                              )}
                            </td>
                            <td className={styles.td}><span className={styles.pill} style={{ background: '#f0f9ff', color: '#0284c7' }}>{(u.total_runs || 0).toLocaleString()}</span></td>
                            <td className={styles.td}><div className={styles.tokenCell}><span>{(u.ai_tokens_used || 0).toLocaleString()}</span><div className={styles.tokenBar}><div className={styles.tokenBarFill} style={{ width: `${tokenPct}%`, background: tokenPct > 80 ? '#ef4444' : tokenPct > 50 ? '#f59e0b' : '#10b981' }} /></div></div></td>
                            <td className={styles.td}><TokenLimitCell user={u} sessionToken={sessionToken} onUpdate={handleTokenUpdate} /></td>
                            <td className={styles.td}><span className={styles.pill} style={{background:'#fef2f2',color:'#dc2626'}}>{(u.error_counts||0)}</span></td>
                            <td className={styles.td}>
                              <span
                                className={styles.streakBadge}
                                title={u.last_activity_date ? `Last active: ${String(u.last_activity_date).slice(0, 10)}` : 'No activity yet'}
                              >
                                🔥 {getEffectiveStreak(u.current_streak, u.last_activity_date)}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                      {filteredUsers.length === 0 && (<tr><td colSpan={8} className={styles.emptyRow}>{search ? `No users matching "${search}"` : 'No users found.'}</td></tr>)}
                    </tbody>
                  </table>
                </div>
                {search && <div className={styles.searchResultCount}>Showing {filteredUsers.length} of {users.length} users</div>}
                {(search || activeQuotaFilter) && (
                  <div className={styles.searchResultCount}>
                    Showing {filteredUsers.length} of {users.length} users
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      </div>
    </>
    );
}
