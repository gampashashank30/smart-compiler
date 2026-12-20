import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { supabase } from '../supabaseClient.js';
import { getRowEffectiveStreak } from '../analytics.js';
import styles from './AdminDashboard.module.css';
import SupportInbox from './SupportInbox.jsx';
import PopupSettings from './PopupSettings.jsx';
import { supportApi } from '../supportChat.js';

const LANG_META = [
  { key: 'c', label: 'C', short: 'C', color: '#3b82f6', bg: '#eff6ff', border: '#bfdbfe' },
  { key: 'java', label: 'Java', short: 'Ja', color: '#f97316', bg: '#fff7ed', border: '#fed7aa' },
  { key: 'python', label: 'Python', short: 'Py', color: '#10b981', bg: '#ecfdf5', border: '#a7f3d0' },
];

const PAGE_SIZES = [25, 50, 100];

/** XP as the server computed it with the Leaderboard's rules (null = unavailable). */
function getUserXp(user) {
  const xp = user && typeof user.xp === 'object' && user.xp ? user.xp : null;
  return {
    allTime: Number.isFinite(xp?.all_time) ? xp.all_time : null,
    week: Number.isFinite(xp?.week) ? xp.week : null,
    weekClean: Number.isFinite(xp?.week_clean_runs) ? xp.week_clean_runs : null,
    weekStreak: Number.isFinite(xp?.week_streak) ? xp.week_streak : null,
    byLang: xp?.by_lang && typeof xp.by_lang === 'object' ? xp.by_lang : null,
  };
}

/**
 * Weekly streak shown in the admin: the same authoritative value the Leaderboard uses
 * (server-computed from user_daily_runs), falling back to the saved stats fields.
 */
function getAdminStreak(user) {
  const xp = getUserXp(user);
  return xp.weekStreak !== null ? xp.weekStreak : getRowEffectiveStreak(user);
}

function getUserLangStats(user) {
  const runsMap = (user.runs_by_lang && typeof user.runs_by_lang === 'object') ? user.runs_by_lang : {};
  const hasRunsMap = LANG_META.some(l => Number(runsMap[l.key] || 0) > 0);
  const cleanMap = (user.clean_runs_by_lang && typeof user.clean_runs_by_lang === 'object') ? user.clean_runs_by_lang : {};
  const hasCleanMap = LANG_META.some(l => Number(cleanMap[l.key] || 0) > 0);
  const bugsMap = (user.bugs_by_lang && typeof user.bugs_by_lang === 'object')
    ? user.bugs_by_lang
    : ((user.errors_by_lang && typeof user.errors_by_lang === 'object') ? user.errors_by_lang : {});
  const hasBugsMap = LANG_META.some(l => Number(bugsMap[l.key] || 0) > 0);

  const out = {};
  for (const { key } of LANG_META) {
    const runs = hasRunsMap
      ? Number(runsMap[key] || 0)
      : (key === 'c' ? Number(user.total_runs || 0) : 0);
    const clean = hasCleanMap
      ? Number(cleanMap[key] || 0)
      : (key === 'c' ? Number(user.clean_runs || 0) : 0);
    const bugs = hasBugsMap
      ? Number(bugsMap[key] || 0)
      : (key === 'c' ? Number(user.error_counts || 0) : 0);
    out[key] = { runs, clean, bugs };
  }
  return out;
}

function LanguageSplitSection({ users, totalMistakes }) {
  const totals = {
    c: { runs: 0, clean: 0, bugs: 0, students: 0 },
    java: { runs: 0, clean: 0, bugs: 0, students: 0 },
    python: { runs: 0, clean: 0, bugs: 0, students: 0 },
  };

  for (const u of users) {
    const per = getUserLangStats(u);
    for (const { key } of LANG_META) {
      totals[key].runs += per[key].runs;
      totals[key].clean += per[key].clean;
      totals[key].bugs += per[key].bugs;
      if (per[key].runs > 0 || per[key].bugs > 0) totals[key].students += 1;
    }
  }

  const grandRuns = LANG_META.reduce((s, l) => s + totals[l.key].runs, 0);
  const langBugsSum = LANG_META.reduce((s, l) => s + totals[l.key].bugs, 0);
  // One mistakes total everywhere: the same number as the "Total Mistakes" card.
  const grandBugs = Number.isFinite(totalMistakes) ? totalMistakes : langBugsSum;
  const untaggedBugs = grandBugs - langBugsSum;

  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <div>
          <h3 className={styles.sectionTitle}>Language Breakdown</h3>
          <span className={styles.sectionSub}>
            Live distribution across C, Java, and Python sessions ({grandRuns.toLocaleString()} runs · {grandBugs.toLocaleString()} mistakes)
          </span>
          {untaggedBugs !== 0 && (
            <span className={styles.sectionSub} style={{ display: 'block', color: '#b45309' }}>
              {untaggedBugs > 0
                ? `${untaggedBugs.toLocaleString()} of these mistakes have no language recorded, so the language cards add up to ${langBugsSum.toLocaleString()}.`
                : `Language cards add up to ${langBugsSum.toLocaleString()} mistakes, ${Math.abs(untaggedBugs).toLocaleString()} more than the total.`}
            </span>
          )}
        </div>
      </div>

      <div className={styles.langSplitCard}>
        <div className={styles.langSplitBarWrap}>
          <div className={styles.langSegmentedBar} role="img" aria-label="Language compilation share">
            {grandRuns > 0 ? (
              LANG_META.map(l => {
                const runs = totals[l.key].runs;
                if (runs <= 0) return null;
                const pct = (runs / grandRuns) * 100;
                return (
                  <div
                    key={l.key}
                    className={styles.langSegment}
                    style={{ width: `${pct}%`, background: l.color }}
                    title={`${l.label}: ${runs.toLocaleString()} runs (${pct.toFixed(1)}%)`}
                  />
                );
              })
            ) : (
              <div className={styles.langSegment} style={{ width: '100%', background: '#e2e8f0' }} />
            )}
          </div>

          <div className={styles.langLegendRow}>
            <div className={styles.langLegendItems}>
              <span className={styles.langLegendLabel}>Share of all runs:</span>
              {LANG_META.map(l => {
                const runs = totals[l.key].runs;
                const pct = grandRuns > 0 ? ((runs / grandRuns) * 100).toFixed(1) : '0.0';
                return (
                  <span key={l.key} className={styles.langLegendItem}>
                    <span className={styles.langDot} style={{ background: l.color }} />
                    <span>{l.label}</span>
                    <span style={{ color: '#64748b', fontWeight: 500 }}>{pct}%</span>
                  </span>
                );
              })}
            </div>
            <span>Clean rate &amp; mistakes tracked per language</span>
          </div>
        </div>

        <div className={styles.langCardsGrid}>
          {LANG_META.map(l => {
            const st = totals[l.key];
            const sharePct = grandRuns > 0 ? ((st.runs / grandRuns) * 100).toFixed(1) : '0.0';
            const cleanPct = st.runs > 0 ? Math.min(100, Math.round((st.clean / st.runs) * 100)) : 0;
            const bugSharePct = grandBugs > 0 ? ((st.bugs / grandBugs) * 100).toFixed(0) : '0';
            return (
              <div key={l.key} className={styles.langCard} style={{ borderTop: `3px solid ${l.color}` }}>
                <div className={styles.langCardHeader}>
                  <span className={styles.langBadge} style={{ background: l.bg, color: l.color, border: `1px solid ${l.border}` }}>
                    <span className={styles.langDot} style={{ background: l.color }} />
                    {l.label}
                  </span>
                  <span className={styles.langShareBadge}>{sharePct}% of runs</span>
                </div>

                <div className={styles.langPrimaryMetric}>
                  <div>
                    <span className={styles.langRunsValue}>{st.runs.toLocaleString()}</span>
                    <span className={styles.langRunsUnit}>runs</span>
                  </div>
                  <span className={styles.langUsersTag}>{st.students.toLocaleString()} active users</span>
                </div>

                <div className={styles.langMiniBar}>
                  <div className={styles.langMiniBarFill} style={{ width: `${grandRuns > 0 ? (st.runs / grandRuns) * 100 : 0}%`, background: l.color }} />
                </div>

                <div className={styles.langSubMetrics}>
                  <div className={styles.langSubStat}>
                    <span className={styles.langSubLabel}>Clean Runs</span>
                    <span className={styles.langSubVal}>{st.clean.toLocaleString()}</span>
                    <span className={styles.langSubPct} style={{ color: '#059669' }}>{cleanPct}% of {l.label} runs</span>
                  </div>
                  <div className={styles.langSubStat}>
                    <span className={styles.langSubLabel}>Mistakes</span>
                    <span className={styles.langSubVal}>{st.bugs.toLocaleString()}</span>
                    <span className={styles.langSubPct} style={{ color: '#dc2626' }}>{bugSharePct}% of all mistakes</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function DrawerAvatar({ name, avatarUrl }) {
  const [failedUrl, setFailedUrl] = useState(null);
  const showImg = Boolean(avatarUrl && failedUrl !== avatarUrl);
  const initial = (name || '?')[0].toUpperCase();
  if (showImg) {
    return (
      <img
        src={avatarUrl}
        alt={name}
        className={styles.drawerAvatarImg}
        onError={() => setFailedUrl(avatarUrl)}
      />
    );
  }
  return <div className={styles.drawerAvatarFallback}>{initial}</div>;
}

function UserDetailDrawer({
  user,
  sessionToken,
  onClose,
  onQuotaSaved,
  onTokensReset,
  onAnalyticsReset,
  onToast,
}) {
  const [limitInput, setLimitInput] = useState(String(user.token_limit ?? 15000));
  const [savingLimit, setSavingLimit] = useState(false);
  const [confirmTokens, setConfirmTokens] = useState(false);
  const [resettingTokens, setResettingTokens] = useState(false);
  const [resetLang, setResetLang] = useState('all');
  const [confirmReset, setConfirmReset] = useState(false);
  const [resettingStats, setResettingStats] = useState(false);

  const displayName = (user.display_name && user.display_name.trim())
    || (user.email ? user.email.split('@')[0] : 'Coder');
  const perLang = getUserLangStats(user);
  const xp = getUserXp(user);
  const usedTokens = user.ai_tokens_used ?? 0;
  const tokenLimit = user.token_limit ?? 15000;
  const tokenPct = Math.min(100, tokenLimit > 0 ? Math.round((usedTokens / tokenLimit) * 100) : 0);
  const totalRuns = user.total_runs ?? 0;
  const cleanRuns = user.clean_runs ?? 0;
  const cleanPct = totalRuns > 0 ? Math.min(100, Math.round((cleanRuns / totalRuns) * 100)) : 0;
  const streakDays = getAdminStreak(user);
  const lastActivity = user.last_activity_date
    ? String(user.last_activity_date).slice(0, 10)
    : 'No activity yet';

  const topPersonalErrors = (user.error_breakdown && typeof user.error_breakdown === 'object')
    ? Object.entries(user.error_breakdown)
      .filter(([, cnt]) => Number(cnt) > 0)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
    : [];

  async function getFreshToken() {
    const { data: sessionData } = await supabase.auth.getSession();
    return sessionData?.session?.access_token || sessionToken;
  }

  async function handleSaveQuota(targetVal) {
    const cleaned = String(targetVal ?? limitInput).replace(/,/g, '').trim();
    if (!/^\d+$/.test(cleaned)) {
      onToast('Enter a valid whole number for token limit', 'error');
      return;
    }
    const parsed = Number(cleaned);
    if (!Number.isInteger(parsed) || parsed < 1000 || parsed > 500000) {
      onToast('Token limit must be between 1,000 and 500,000', 'error');
      return;
    }
    if (parsed < usedTokens) {
      onToast(`Limit cannot be below ${usedTokens.toLocaleString()} already used`, 'error');
      return;
    }
    setSavingLimit(true);
    try {
      const freshToken = await getFreshToken();
      const res = await fetch('/api/admin/set-token-limit', {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${freshToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, tokenLimit: parsed }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || `Failed (${res.status})`);
      setLimitInput(String(parsed));
      onQuotaSaved(user.id, parsed);
    } catch (err) {
      onToast(err.message || 'Failed to update token limit', 'error');
    } finally {
      setSavingLimit(false);
    }
  }

  async function handleResetUsedTokens() {
    setResettingTokens(true);
    try {
      const freshToken = await getFreshToken();
      const res = await fetch('/api/admin/reset-ai-tokens', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${freshToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || `Failed (${res.status})`);
      setConfirmTokens(false);
      onTokensReset(user.id);
    } catch (err) {
      onToast(err.message || 'Failed to reset AI tokens', 'error');
    } finally {
      setResettingTokens(false);
    }
  }

  async function handleResetAnalytics() {
    setResettingStats(true);
    try {
      const freshToken = await getFreshToken();
      const res = await fetch('/api/admin/reset-user-analytics', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${freshToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, language: resetLang }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || `Failed (${res.status})`);
      setConfirmReset(false);
      onAnalyticsReset(user.id, resetLang);
    } catch (err) {
      onToast(err.message || 'Failed to reset student analytics', 'error');
    } finally {
      setResettingStats(false);
    }
  }

  return (
    <>
      <div className={styles.drawerBackdrop} onClick={onClose} aria-hidden="true" />
      <aside className={styles.drawer} role="dialog" aria-label={`Details for ${displayName}`}>
        <div className={styles.drawerHeader}>
          <div className={styles.drawerIdentity}>
            <DrawerAvatar name={displayName} avatarUrl={user.avatar_url} />
            <div className={styles.drawerIdentityText}>
              <h3 className={styles.drawerName}>{displayName}</h3>
              <span className={styles.drawerEmail}>{user.email || user.id}</span>
              <div className={styles.drawerMetaBadges}>
                <span className={styles.drawerMetaPill}>
                  {user.provider === 'google' ? 'Google OAuth' : 'Email Sign-in'}
                </span>
                <span className={styles.drawerMetaPill}>
                  Last active: {lastActivity}
                </span>
                <span className={styles.drawerMetaPill}>
                  🔥 {streakDays}d streak
                </span>
              </div>
            </div>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close student details">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>

        <div className={styles.drawerBody}>
          <div className={styles.drawerStatsRow}>
            <div className={styles.drawerStatTile}>
              <span className={styles.drawerStatLabel}>Compilations</span>
              <span className={styles.drawerStatVal}>{totalRuns.toLocaleString()}</span>
              <span className={styles.drawerStatSub}>{cleanRuns.toLocaleString()} clean ({cleanPct}%)</span>
            </div>
            <div className={styles.drawerStatTile}>
              <span className={styles.drawerStatLabel}>AI Tokens</span>
              <span className={styles.drawerStatVal}>{usedTokens.toLocaleString()}</span>
              <span className={styles.drawerStatSub}>of {tokenLimit.toLocaleString()} ({tokenPct}%)</span>
            </div>
            <div className={styles.drawerStatTile}>
              <span className={styles.drawerStatLabel}>Total Mistakes</span>
              <span className={styles.drawerStatVal}>{(user.error_counts || 0).toLocaleString()}</span>
              <span className={styles.drawerStatSub}>Tracked bugs</span>
            </div>
          </div>

          <div className={styles.drawerSection}>
            <h4 className={styles.drawerSectionTitle}>Leaderboard XP</h4>
            {xp.allTime === null ? (
              <span className={styles.drawerStatSub}>XP is not available for this student right now.</span>
            ) : (
              <>
                <div className={styles.xpDrawerRow}>
                  <div className={styles.xpDrawerTile}>
                    <span className={styles.drawerStatLabel}>All Time</span>
                    <span className={styles.drawerStatVal}>{xp.allTime.toLocaleString()} XP</span>
                    <span className={styles.drawerStatSub}>{cleanRuns.toLocaleString()} clean runs × 10</span>
                  </div>
                  <div className={styles.xpDrawerTile}>
                    <span className={styles.drawerStatLabel}>This Week</span>
                    <span className={styles.drawerStatVal}>{xp.week === null ? '—' : `${xp.week.toLocaleString()} XP`}</span>
                    <span className={styles.drawerStatSub}>
                      {xp.week === null
                        ? 'Weekly data unavailable'
                        : `${xp.weekClean} clean × 10 + ${xp.weekStreak}d streak × 20`}
                    </span>
                  </div>
                </div>
                {xp.byLang && (
                  <div className={styles.xpLangRow}>
                    {LANG_META.map(l => (
                      <span key={l.key} className={styles.drawerMetaPill}>
                        {l.label}: <strong>{Number(xp.byLang[l.key] || 0).toLocaleString()} XP</strong>
                      </span>
                    ))}
                  </div>
                )}
                <span className={styles.xpNote}>Same rules as the Leaderboard. Per-language XP is all-time.</span>
              </>
            )}
          </div>

          <div className={styles.drawerSection}>
            <h4 className={styles.drawerSectionTitle}>Per-Language Activity</h4>
            <div className={styles.drawerLangList}>
              {LANG_META.map(l => {
                const st = perLang[l.key];
                return (
                  <div key={l.key} className={styles.drawerLangBox} style={{ borderTop: `2px solid ${l.color}` }}>
                    <div className={styles.drawerLangBoxTop}>
                      <span className={styles.langDot} style={{ background: l.color }} />
                      <span>{l.label}</span>
                    </div>
                    <div className={styles.drawerLangLine}><span>Runs</span><strong>{st.runs.toLocaleString()}</strong></div>
                    <div className={styles.drawerLangLine}><span>Clean</span><strong>{st.clean.toLocaleString()}</strong></div>
                    <div className={styles.drawerLangLine}><span>Bugs</span><strong>{st.bugs.toLocaleString()}</strong></div>
                  </div>
                );
              })}
            </div>
            {topPersonalErrors.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
                {topPersonalErrors.map(([errName, cnt]) => (
                  <span key={errName} className={styles.drawerMetaPill}>
                    {errName}: <strong>{cnt}×</strong>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className={styles.drawerSection}>
            <h4 className={styles.drawerSectionTitle}>Adjust AI Token Quota</h4>
            <div className={styles.tokenBar} style={{ height: 6 }}>
              <div
                className={styles.tokenBarFill}
                style={{ width: `${tokenPct}%`, background: tokenPct > 80 ? '#ef4444' : tokenPct > 50 ? '#f59e0b' : '#10b981' }}
              />
            </div>
            <div className={styles.drawerActionRow}>
              <input
                type="number"
                min={Math.min(Math.max(1000, usedTokens), 500000)}
                max={500000}
                step={1000}
                className={styles.drawerInput}
                value={limitInput}
                onChange={e => setLimitInput(e.target.value)}
                disabled={savingLimit}
              />
              <button
                type="button"
                className={styles.drawerPrimaryBtn}
                onClick={() => handleSaveQuota()}
                disabled={savingLimit}
              >
                {savingLimit ? 'Saving...' : 'Save Limit'}
              </button>
            </div>
            <div className={styles.drawerPresetRow}>
              {[5000, 15000, 50000].map(inc => (
                <button
                  key={inc}
                  type="button"
                  className={styles.presetBtn}
                  disabled={savingLimit || tokenLimit >= 500000}
                  onClick={() => handleSaveQuota(Math.min(500000, Math.max(usedTokens, tokenLimit + inc)))}
                >
                  +{inc / 1000}k
                </button>
              ))}
              {!confirmTokens ? (
                <button
                  type="button"
                  className={styles.drawerSecondaryBtn}
                  disabled={resettingTokens || usedTokens === 0}
                  onClick={() => setConfirmTokens(true)}
                  style={{ marginLeft: 'auto' }}
                >
                  Reset Used → 0
                </button>
              ) : (
                <div className={styles.drawerActionRow} style={{ marginLeft: 'auto' }}>
                  <button
                    type="button"
                    className={styles.drawerDangerBtn}
                    disabled={resettingTokens}
                    onClick={handleResetUsedTokens}
                  >
                    {resettingTokens ? 'Resetting...' : 'Confirm Reset Tokens'}
                  </button>
                  <button type="button" className={styles.drawerSecondaryBtn} onClick={() => setConfirmTokens(false)}>
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className={styles.drawerSection}>
            <h4 className={styles.drawerSectionTitle}>Reset Student Analytics</h4>
            <div className={styles.drawerActionRow}>
              <select
                className={styles.drawerSelect}
                value={resetLang}
                onChange={e => { setResetLang(e.target.value); setConfirmReset(false); }}
                disabled={resettingStats}
                aria-label="Language scope to reset"
              >
                <option value="all">All Languages (Runs, Bugs, Streak)</option>
                <option value="c">C Only</option>
                <option value="java">Java Only</option>
                <option value="python">Python Only</option>
              </select>
              {!confirmReset && (
                <button
                  type="button"
                  className={styles.drawerDangerBtn}
                  onClick={() => setConfirmReset(true)}
                >
                  Reset Analytics
                </button>
              )}
            </div>
            {confirmReset && (
              <div className={styles.drawerConfirmBox}>
                <span>
                  Reset <strong>{resetLang === 'all' ? 'ALL' : resetLang.toUpperCase()}</strong> analytics and streak for <strong>{user.email || displayName}</strong>?
                </span>
                <div className={styles.drawerActionRow}>
                  <button
                    type="button"
                    className={styles.drawerDangerBtn}
                    disabled={resettingStats}
                    onClick={handleResetAnalytics}
                  >
                    {resettingStats ? 'Resetting...' : 'Yes, Reset'}
                  </button>
                  <button type="button" className={styles.drawerSecondaryBtn} onClick={() => setConfirmReset(false)}>
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}

function DeleteUserModal({ user, sessionToken, onClose, onDeleted, onToast }) {
  const [confirmText, setConfirmText] = useState('');
  const [deleting, setDeleting] = useState(false);

  const displayName = (user.display_name && user.display_name.trim())
    || (user.email ? user.email.split('@')[0] : user.id);
  const canDelete = confirmText.trim() === 'DELETE' && !deleting;

  async function handleDelete() {
    if (!canDelete) return;
    setDeleting(true);
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const freshToken = sessionData?.session?.access_token || sessionToken;
      const res = await fetch(`/api/admin/users/${user.id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${freshToken}` },
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || `Failed (${res.status})`);
      onDeleted(user.id, user.email || displayName);
    } catch (err) {
      onToast(err.message || 'Failed to delete user account', 'error');
      setDeleting(false);
    }
  }

  return (
    <div className={styles.modalBackdrop} onClick={() => { if (!deleting) onClose(); }}>
      <div
        className={styles.deleteModal}
        role="dialog"
        aria-modal="true"
        aria-label={`Delete account ${user.email || displayName}`}
        onClick={e => e.stopPropagation()}
      >
        <div className={styles.deleteModalHeader}>
          <div className={styles.deleteModalIcon} aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
          </div>
          <div>
            <h3 className={styles.deleteModalTitle}>Delete Student Account?</h3>
            <p className={styles.deleteModalSub}>
              {displayName}{user.email ? ` · ${user.email}` : ''}
            </p>
          </div>
        </div>

        <div className={styles.deleteWarningBox}>
          This permanently deletes the account&apos;s login and all runs, clean XP, mistakes, daily logs, and streaks. The student will have to create a new account to use Smart Compiler again.
        </div>

        <label className={styles.deleteConfirmLabel}>
          Type <strong>DELETE</strong> to confirm permanent deletion:
          <input
            type="text"
            className={styles.deleteConfirmInput}
            placeholder="DELETE"
            value={confirmText}
            onChange={e => setConfirmText(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && canDelete) handleDelete(); }}
            disabled={deleting}
            autoFocus
          />
        </label>

        <div className={styles.deleteModalActions}>
          <button type="button" className={styles.drawerSecondaryBtn} onClick={onClose} disabled={deleting}>
            Cancel
          </button>
          <button type="button" className={styles.deleteConfirmBtn} onClick={handleDelete} disabled={!canDelete}>
            {deleting ? 'Deleting...' : 'Delete Account'}
          </button>
        </div>
      </div>
    </div>
  );
}

// Donut chart using SVG — no external lib needed
// `trueTotal` is the real platform-wide error count (matches the top card);
// `data` contains the top-N slices; any remainder is shown as "Others".
function DonutChart({ data, trueTotal }) {
  const size = 220, cx = size / 2, cy = size / 2, r = 72, innerR = 44;
  const circumference = 2 * Math.PI * r;
  const sliceSum = data.reduce((s, d) => s + d.value, 0);
  // Use the authoritative total passed in; fall back to slice sum when unavailable
  const displayTotal = trueTotal > 0 ? trueTotal : sliceSum;
  if (displayTotal === 0 || data.length === 0) return <div className={styles.noData}>No categorized error data yet</div>;
  // If there are uncategorised errors beyond the shown slices, add an "Others" bucket
  const othersValue = Math.max(0, displayTotal - sliceSum);
  const chartData = othersValue > 0
    ? [...data, { label: 'Others', value: othersValue, color: '#cbd5e1' }]
    : data;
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
  const [value, setValue] = useState(String(currentLimit));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  function startEdit() {
    setValue(String(user.token_limit ?? 15000));
    setError(null);
    setEditing(true);
    setTimeout(() => inputRef.current?.select(), 30);
  }
  function cancel() { setEditing(false); setError(null); }

  async function save() {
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
        headers: { 'Authorization': `Bearer ${freshToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, tokenLimit: parsed }),
      });
      const text = await res.text();
      let data = {};
      try { data = text ? JSON.parse(text) : {}; } catch { /* ignore non-JSON error body */ }
      if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
      onUpdate(user.id, parsed); setEditing(false);
    } catch (err) { setError(err.message); } finally { setSaving(false); }
  }

  function handleKey(e) { if (e.key === 'Enter') save(); if (e.key === 'Escape') cancel(); }

  if (!editing) {
    return (
      <button className={styles.tokenLimitBtn} onClick={startEdit} title="Click to edit token limit">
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
  const [adminView, setAdminView] = useState('users');
  const [supportUnread, setSupportUnread] = useState(0);
  useEffect(() => {
    supportApi.threads().then(d => setSupportUnread(Number(d?.totals?.unread) || 0)).catch(() => {});
  }, []);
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
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);

  function addToast(message, type = 'success') {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
  }

  function handleTokenUpdate(userId, newLimit) {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, token_limit: newLimit } : u));
    addToast(`Token limit updated to ${newLimit.toLocaleString()}`, 'success');
  }

  function handleTokensReset(userId) {
    setUsers(prev => prev.map(u => {
      if (u.id !== userId) return u;
      return { ...u, ai_tokens_used: 0 };
    }));
    addToast('AI tokens used reset to 0', 'success');
  }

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
  }, []);

  function handleAnalyticsReset(userId, lang) {
    addToast(`Reset ${lang === 'all' ? 'all' : lang.toUpperCase()} analytics`, 'success');
    setRefreshing(true);
    fetchDashboardData({ background: true });
    if (selectedUserId !== userId) setSelectedUserId(userId);
  }

  function handleUserDeleted(userId, label) {
    setDeleteTarget(null);
    if (selectedUserId === userId) setSelectedUserId(null);
    setUsers(prev => prev.filter(u => u.id !== userId));
    addToast(`Deleted account ${label}`, 'success');
    setRefreshing(true);
    fetchDashboardData({ background: true });
  }

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    fetchDashboardData({ background: true });
  }, [fetchDashboardData]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (deleteTarget) setDeleteTarget(null);
      else if (selectedUserId) setSelectedUserId(null);
      else onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [deleteTarget, selectedUserId, onClose]);

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (!cancelled) fetchDashboardData();
    });
    // Debounce reload after local analytics updates so Supabase finishes writing first
    let debounceTimer = null;
    const handleSync = () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        if (!cancelled) fetchDashboardData({ background: true });
      }, 800);
    };
    window.addEventListener('analytics:updated', handleSync);
    return () => {
      cancelled = true;
      clearTimeout(debounceTimer);
      window.removeEventListener('analytics:updated', handleSync);
    };
  }, [fetchDashboardData]);

  function fmt(n) { if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M'; if (n >= 1_000) return (n / 1_000).toFixed(1) + 'k'; return String(n); }

  const quotaHitUsers = users.filter(u => {
    const limit = u.token_limit ?? 15000;
    const used = u.ai_tokens_used ?? 0;
    return limit > 0 && used >= limit;
  });
  const activeQuotaFilter = quotaFilterOnly && quotaHitUsers.length > 0;

  const selectedUser = selectedUserId ? (users.find(u => u.id === selectedUserId) || null) : null;

  const filteredUsers = users.filter(u => {
    if (activeQuotaFilter) {
      const limit = u.token_limit ?? 15000;
      const used = u.ai_tokens_used ?? 0;
      if (limit <= 0 || used < limit) return false;
    }
    if (search) {
      const q = search.toLowerCase();
      const matchEmail = (u.email || '').toLowerCase().includes(q);
      const matchName = (u.display_name || '').toLowerCase().includes(q);
      if (!matchEmail && !matchName) return false;
    }
    return true;
  });

  // Rank = position in the full list (sorted by runs on the server). O(1) per row.
  const rankById = useMemo(() => new Map(users.map((u, i) => [u.id, i])), [users]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const pageStart = (currentPage - 1) * pageSize;
  const pageUsers = filteredUsers.slice(pageStart, pageStart + pageSize);

  function handleSearchChange(value) {
    setSearch(value);
    setPage(1);
  }

  return (
    <>
      <div className={styles.backdrop} onClick={onClose} />
      <div className={styles.panel} role="dialog" aria-modal="true" aria-label="Admin Dashboard">
        <Toast toasts={toasts} />
        <div className={styles.panelHeader}>
          <div className={styles.panelHeaderLeft}>
            <span className={styles.adminBadge}>Admin</span>
            <h2 className={styles.panelTitle}>Dashboard</h2>
            <div className={styles.viewTabs} role="tablist" aria-label="Admin sections">
              <button type="button" role="tab" aria-selected={adminView === 'users'} className={`${styles.viewTab} ${adminView === 'users' ? styles.viewTabActive : ''}`} onClick={() => setAdminView('users')}>
                Users
              </button>
              <button type="button" role="tab" aria-selected={adminView === 'messages'} className={`${styles.viewTab} ${adminView === 'messages' ? styles.viewTabActive : ''}`} onClick={() => setAdminView('messages')}>
                Messages
                {supportUnread > 0 && <span className={styles.viewTabBadge} aria-label={`${supportUnread} unread`}>{supportUnread > 99 ? '99+' : supportUnread}</span>}
              </button>
              <button type="button" role="tab" aria-selected={adminView === 'popups'} className={`${styles.viewTab} ${adminView === 'popups' ? styles.viewTabActive : ''}`} onClick={() => setAdminView('popups')}>
                Popups
              </button>
            </div>
          </div>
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
          {adminView === 'messages' ? (
            <SupportInbox onUnreadChange={setSupportUnread} />
          ) : adminView === 'popups' ? (
            <PopupSettings />
          ) : loading ? (
            <div className={styles.loadingState}><div className={styles.spinner} /><span>Loading platform data...</span></div>
          ) : fetchError ? (
            <div className={styles.loadingState}>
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
                      onClick={() => { setQuotaFilterOnly(prev => !prev); setPage(1); }}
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

              <LanguageSplitSection users={users} totalMistakes={summary.totalErrors} />

              <section className={styles.section}>
                <div className={styles.sectionHeader}><h3 className={styles.sectionTitle}>Top Errors Across All Users</h3><span className={styles.sectionSub}>Aggregated from all student sessions</span></div>
                <div className={styles.chartRow}>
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
                    </>
                  )}
                </div>
              </section>

              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <div>
                    <h3 className={styles.sectionTitle}>User Rankings</h3>
                    <span className={styles.sectionSub}>
                      Click any token limit to edit it inline
                      {activeQuotaFilter && ' · Filtered to 100% AI quota'}
                    </span>
                  </div>
                  <div className={styles.searchWrap}>
                    <svg className={styles.searchIcon} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
                    <input className={styles.searchInput} placeholder="Search by email..." aria-label="Search users by email or name" value={search} onChange={e => handleSearchChange(e.target.value)} />
                    {search && (<button className={styles.searchClear} aria-label="Clear search" onClick={() => handleSearchChange('')}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg></button>)}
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
                      <th className={styles.th} title="Same rules as the Leaderboard: All Time = clean runs × 10; This Week = this week's clean runs × 10 + streak × 20">XP</th>
                      <th className={styles.th}>Streak</th>
                      <th className={`${styles.th} ${styles.stickyCol}`}>Actions</th>
                    </tr></thead>
                    <tbody>
                      {pageUsers.map((u) => {
                        const globalRank = rankById.get(u.id) ?? 0;
                        const xp = getUserXp(u);
                        const tokenPct = Math.min(100, ((u.ai_tokens_used || 0) / (u.token_limit ?? 15000)) * 100);
                        const langStats = getUserLangStats(u);
                        const isSelected = selectedUserId === u.id;
                        return (
                          <tr
                            key={u.id}
                            className={`${styles.tr} ${styles.trClickable} ${isSelected ? styles.trSelected : ''}`}
                            onClick={() => setSelectedUserId(u.id)}
                            title="Click to inspect student details & admin actions"
                          >
                            <td className={styles.td}><span className={styles.rank} style={{ background: globalRank === 0 ? '#fef9c3' : globalRank === 1 ? '#f1f5f9' : globalRank === 2 ? '#fef3c7' : '#f8fafc', color: globalRank === 0 ? '#92400e' : globalRank === 1 ? '#475569' : globalRank === 2 ? '#78350f' : '#94a3b8', border: globalRank < 3 ? `1.5px solid ${globalRank === 0 ? '#fde68a' : globalRank === 1 ? '#e2e8f0' : '#fcd34d'}` : '1.5px solid #e2e8f0' }}>{globalRank === 0 ? '🥇' : globalRank === 1 ? '🥈' : globalRank === 2 ? '🥉' : `#${globalRank + 1}`}</span></td>
                            <td className={styles.td}><div className={styles.userCell}><div className={styles.userAvatar}>{(u.email || '?')[0].toUpperCase()}</div><span className={styles.userEmail} title={u.email || ''}>{u.email || '—'}</span></div></td>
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
                            <td className={styles.td}>
                              <div className={styles.cellWithPills}>
                                <span className={styles.pill} style={{ background: '#f0f9ff', color: '#0284c7' }}>{(u.total_runs || 0).toLocaleString()}</span>
                                <span className={styles.rowLangPills}>
                                  {LANG_META.filter(l => langStats[l.key].runs > 0).map(l => (
                                    <span
                                      key={l.key}
                                      className={styles.rowLangPill}
                                      style={{ background: l.bg, color: l.color, borderColor: l.border }}
                                      title={`${l.label}: ${langStats[l.key].runs} runs`}
                                    >
                                      {l.short} {langStats[l.key].runs}
                                    </span>
                                  ))}
                                </span>
                              </div>
                            </td>
                            <td className={styles.td}><div className={styles.tokenCell}><span>{(u.ai_tokens_used || 0).toLocaleString()}</span><div className={styles.tokenBar}><div className={styles.tokenBarFill} style={{ width: `${tokenPct}%`, background: tokenPct > 80 ? '#ef4444' : tokenPct > 50 ? '#f59e0b' : '#10b981' }} /></div></div></td>
                            <td className={styles.td} onClick={e => e.stopPropagation()}><TokenLimitCell user={u} sessionToken={sessionToken} onUpdate={handleTokenUpdate} /></td>
                            <td className={styles.td}>
                              <div className={styles.cellWithPills}>
                                <span className={styles.pill} style={{ background: '#fef2f2', color: '#dc2626' }}>{(u.error_counts || 0)}</span>
                                <span className={styles.rowLangPills}>
                                  {LANG_META.filter(l => langStats[l.key].bugs > 0).map(l => (
                                    <span
                                      key={l.key}
                                      className={styles.rowLangPill}
                                      style={{ background: '#fff1f2', color: '#be123c', borderColor: '#fecdd3' }}
                                      title={`${l.label}: ${langStats[l.key].bugs} mistakes`}
                                    >
                                      {l.short} {langStats[l.key].bugs}
                                    </span>
                                  ))}
                                </span>
                              </div>
                            </td>
                            <td className={styles.td}>
                              <div className={styles.xpCell} title={xp.allTime === null ? 'XP unavailable' : `All Time: ${xp.allTime} XP · This Week: ${xp.week ?? '—'} XP`}>
                                <span className={styles.xpValue}>{xp.allTime === null ? '—' : `${xp.allTime.toLocaleString()} XP`}</span>
                                <span className={styles.xpSub}>This week: {xp.week === null ? '—' : xp.week.toLocaleString()}</span>
                              </div>
                            </td>
                            <td className={styles.td}>
                              <span
                                className={styles.streakBadge}
                                title={u.last_activity_date ? `Last active: ${String(u.last_activity_date).slice(0, 10)}` : 'No activity yet'}
                              >
                                🔥 {getAdminStreak(u)}
                              </span>
                            </td>
                            <td className={`${styles.td} ${styles.stickyCol}`} onClick={e => e.stopPropagation()}>
                              {u.is_protected_admin ? (
                                <span className={styles.protectedPill} title="Admin accounts cannot be deleted">
                                  Protected
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  className={styles.deleteRowBtn}
                                  title="Delete account permanently"
                                  aria-label={`Delete account ${u.email || u.id}`}
                                  onClick={() => setDeleteTarget(u)}
                                >
                                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="3 6 5 6 21 6" />
                                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                    <path d="M10 11v6" />
                                    <path d="M14 11v6" />
                                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                                  </svg>
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                      {filteredUsers.length === 0 && (<tr><td colSpan={10} className={styles.emptyRow}>{search ? `No users matching "${search}"` : 'No users found.'}</td></tr>)}
                    </tbody>
                  </table>
                </div>
                <div className={styles.pager}>
                  <span className={styles.pagerInfo}>
                    {filteredUsers.length === 0
                      ? `Showing 0 of ${users.length.toLocaleString()} users`
                      : `Showing ${(pageStart + 1).toLocaleString()}–${(pageStart + pageUsers.length).toLocaleString()} of ${filteredUsers.length.toLocaleString()} ${(search || activeQuotaFilter) ? `matching users (${users.length.toLocaleString()} total)` : 'users'}`}
                  </span>
                  <div className={styles.pagerControls}>
                    <label className={styles.pagerSizeLabel}>
                      Rows per page
                      <select
                        className={styles.pagerSelect}
                        value={pageSize}
                        onChange={e => { setPageSize(Number(e.target.value)); setPage(1); }}
                      >
                        {PAGE_SIZES.map(n => <option key={n} value={n}>{n}</option>)}
                      </select>
                    </label>
                    <button type="button" className={styles.pagerBtn} onClick={() => setPage(currentPage - 1)} disabled={currentPage <= 1} aria-label="Previous page">‹ Previous</button>
                    <span className={styles.pagerPage}>Page {currentPage} of {totalPages}</span>
                    <button type="button" className={styles.pagerBtn} onClick={() => setPage(currentPage + 1)} disabled={currentPage >= totalPages} aria-label="Next page">Next ›</button>
                  </div>
                </div>
              </section>
            </>
          )}
        </div>
        {selectedUser && (
          <UserDetailDrawer
            key={`${selectedUser.id}:${selectedUser.token_limit ?? 15000}`}
            user={selectedUser}
            sessionToken={sessionToken}
            onClose={() => setSelectedUserId(null)}
            onQuotaSaved={handleTokenUpdate}
            onTokensReset={handleTokensReset}
            onAnalyticsReset={handleAnalyticsReset}
            onToast={addToast}
          />
        )}
        {deleteTarget && (
          <DeleteUserModal
            key={deleteTarget.id}
            user={deleteTarget}
            sessionToken={sessionToken}
            onClose={() => setDeleteTarget(null)}
            onDeleted={handleUserDeleted}
            onToast={addToast}
          />
        )}
      </div>
    </>
  );
}
