import { supabase } from './supabaseClient.js';

const SUPPORTED_LANGS = ['c', 'python', 'java'];

function loadLangNum(prefix, lang, userId = null, fallback = 0) {
  if (!userId) return fallback;
  try {
    const val = localStorage.getItem(`sc_analytics_${userId}_${prefix}_${lang}`);
    return val !== null ? parseInt(val, 10) : fallback;
  } catch { return fallback; }
}

function saveLangNum(prefix, lang, val, userId = null) {
  if (!userId) return;
  try {
    localStorage.setItem(`sc_analytics_${userId}_${prefix}_${lang}`, String(val));
  } catch { /* ignore */ }
}

function clearLegacyAnalyticsStorage(userId = null) {
  try {
    for (const l of SUPPORTED_LANGS) {
      localStorage.removeItem(`sc_analytics_runs_${l}`);
      localStorage.removeItem(`sc_analytics_errors_${l}`);
      if (userId) {
        localStorage.removeItem(`sc_analytics_${userId}_runs_${l}`);
        localStorage.removeItem(`sc_analytics_${userId}_errors_${l}`);
      }
    }
  } catch { /* ignore */ }
}

function createDefaultLocalStats(email = '') {
  return {
    total_runs: 0,
    ai_tokens_used: 0,
    time_spent: 0,
    error_counts: 0,
    error_breakdown: {},
    email,
    token_limit: 15000,
    current_streak: 0,
    last_activity_date: null,
    last_clean_run_date: null,
    streak_week_start: null,
    runs_by_lang: { c: 0, python: 0, java: 0 },
    errors_by_lang: { c: 0, python: 0, java: 0 },
  };
}

let activeLang = 'c';
let currentUserId = null;
let initializedUserId = null;
let initInFlight = null;
let localStats = createDefaultLocalStats();

let listeners = [];
let timeBuffer = 0; // Accumulate time locally before saving
let resetSeq = 0;   // Invalidates in-flight time syncs when analytics is reset

const IST_TIMEZONE = 'Asia/Kolkata';
const istDateFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: IST_TIMEZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

// Returns date as 'YYYY-MM-DD' in the user's LOCAL timezone (used for local session views)
export function toLocalDateStr(date = new Date()) {
  const d = typeof date === 'number' || typeof date === 'string' ? new Date(date) : date;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/**
 * Return 'YYYY-MM-DD' in Asia/Kolkata regardless of browser/OS timezone.
 */
export function toISTDateStr(date = new Date()) {
  const d = typeof date === 'number' || typeof date === 'string' ? new Date(date) : date;
  const parts = istDateFormatter.formatToParts(Number.isNaN(d.getTime()) ? new Date() : d);
  const year = parts.find(p => p.type === 'year')?.value;
  const month = parts.find(p => p.type === 'month')?.value;
  const day = parts.find(p => p.type === 'day')?.value;
  return `${year}-${month}-${day}`;
}

/**
 * Shift a YYYY-MM-DD date string by deltaDays calendar days.
 */
export function shiftISTDateStr(dateStr, deltaDays) {
  const [y, m, d] = String(dateStr).split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + deltaDays)).toISOString().slice(0, 10);
}

/**
 * Return Monday 'YYYY-MM-DD' starting the current Asia/Kolkata week (Mon 00:00 IST -> next Mon 00:00 IST).
 */
export function getISTWeekStartStr(date = new Date()) {
  const istDate = toISTDateStr(date);
  const [y, m, d] = istDate.split('-').map(Number);
  const utcDay = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0=Sun..6=Sat
  const daysSinceMonday = (utcDay + 6) % 7;
  return shiftISTDateStr(istDate, -daysSinceMonday);
}

/**
 * Return the active weekly streak (0..7) in Asia/Kolkata:
 * - Resets to 0 at Monday 00:00 IST for all users (no Sunday -> Monday carry-over).
 * - Expires to 0 if the user missed yesterday (inside the current IST week).
 */
export function getEffectiveStreak(currentStreak, lastActivityDate, streakWeekStart = null, now = new Date()) {
  const parsed = Number(currentStreak);
  if (!Number.isFinite(parsed) || parsed <= 0 || !lastActivityDate) return 0;

  const todayIST = toISTDateStr(now);
  const weekStartIST = getISTWeekStartStr(now);
  const yesterdayIST = shiftISTDateStr(todayIST, -1);

  if (streakWeekStart && String(streakWeekStart).slice(0, 10) !== weekStartIST) {
    return 0;
  }

  const activityStr = String(lastActivityDate).slice(0, 10);
  if (activityStr < weekStartIST || activityStr < yesterdayIST) {
    return 0;
  }

  return Math.min(7, parsed);
}

/**
 * Resolve effective weekly streak from a DB/user row using week-aware fields when available.
 */
export function getRowEffectiveStreak(row, now = new Date()) {
  if (!row) return 0;
  const activityDate = row.streak_week_start
    ? row.last_clean_run_date
    : (row.last_clean_run_date || row.last_activity_date);
  return getEffectiveStreak(row.current_streak, activityDate, row.streak_week_start ?? null, now);
}

/**
 * Compute weekly clean-run streak from local BugTracker session history using Asia/Kolkata week boundaries.
 */
export function computeWeeklyStreakFromSessions(sessions = [], now = new Date()) {
  if (!Array.isArray(sessions) || sessions.length === 0) return 0;
  const todayIST = toISTDateStr(now);
  const weekStartIST = getISTWeekStartStr(now);
  const yesterdayIST = shiftISTDateStr(todayIST, -1);

  const cleanDays = new Set(
    sessions
      .filter(s => s && s.subtype === 'Successful Run' && s.timestamp != null)
      .map(s => toISTDateStr(s.timestamp))
      .filter(d => d >= weekStartIST && d <= todayIST)
  );

  let cursor = cleanDays.has(todayIST)
    ? todayIST
    : (yesterdayIST >= weekStartIST && cleanDays.has(yesterdayIST) ? yesterdayIST : null);
  if (!cursor) return 0;

  let streak = 0;
  while (cursor >= weekStartIST && cleanDays.has(cursor)) {
    streak += 1;
    cursor = shiftISTDateStr(cursor, -1);
  }
  return Math.min(7, streak);
}

export const analyticsStore = {
  // Initialize and load user data from Supabase
  async init(user) {
    if (!user?.id) {
      currentUserId = null;
      initializedUserId = null;
      initInFlight = null;
      timeBuffer = 0;
      localStats = createDefaultLocalStats();
      this.notify();
      return;
    }

    const initUserId = user.id;
    if (initializedUserId === initUserId) {
      return;
    }
    if (initInFlight && currentUserId === initUserId) {
      return initInFlight;
    }

    const isAccountSwitch = currentUserId !== initUserId;
    currentUserId = initUserId;
    timeBuffer = 0;
    clearLegacyAnalyticsStorage();
    if (isAccountSwitch) {
      localStats = createDefaultLocalStats(user.email || '');
    }

    const runInit = async () => {
      if (!supabase || typeof supabase.from !== 'function') {
        localStats.runs_by_lang = {
          c:      loadLangNum('runs', 'c', initUserId, 0),
          python: loadLangNum('runs', 'python', initUserId, 0),
          java:   loadLangNum('runs', 'java', initUserId, 0),
        };
        localStats.errors_by_lang = {
          c:      loadLangNum('errors', 'c', initUserId, 0),
          python: loadLangNum('errors', 'python', initUserId, 0),
          java:   loadLangNum('errors', 'java', initUserId, 0),
        };
        initializedUserId = initUserId;
        this.notify();
        return;
      }

      if (isAccountSwitch) {
        this.notify();
      }

    try {
      // Check if user has an analytics row and join the user_stats table
      let { data, error } = await supabase
        .from('user_analytics')
        .select('*, user_stats(*)')
        .eq('id', initUserId)
        .maybeSingle();

      if (currentUserId !== initUserId) return;
      if (error) throw error;

      let statsData = null;

      if (!data) {
        // If row doesn't exist in user_analytics, create both manually.
        // Detect provider and google_id from the Supabase user identity metadata.
        const providerName = user.app_metadata?.provider ?? 'email';
        const googleIdentity = user.identities?.find(i => i.provider === 'google');
        const googleId = googleIdentity?.identity_data?.sub ?? null;
        const displayName = user.user_metadata?.full_name || user.user_metadata?.name || null;
        const avatarUrl = user.user_metadata?.avatar_url || user.user_metadata?.picture || null;

        const newAnalyticsRow = {
          id: initUserId,
          email: user.email,
          provider: providerName,
          google_id: googleId,
          display_name: displayName,
          avatar_url: avatarUrl,
          last_activity_date: null
        };

        const { data: insertedAnalytics, error: insertAnalyticsError } = await supabase
          .from('user_analytics')
          .insert(newAnalyticsRow)
          .select()
          .single();

        if (currentUserId !== initUserId) return;
        if (insertAnalyticsError) throw insertAnalyticsError;
        data = insertedAnalytics;

        const newStatsRow = {
          id: initUserId,
          total_runs: 0,
          ai_tokens_used: 0,
          time_spent: 0,
          error_counts: 0,
          token_limit: 15000,
          current_streak: 0
        };

        const { data: insertedStats, error: insertStatsError } = await supabase
          .from('user_stats')
          .insert(newStatsRow)
          .select()
          .single();

        if (currentUserId !== initUserId) return;
        if (insertStatsError) throw insertStatsError;
        statsData = insertedStats;
      } else {
        // user_analytics row exists, check if user_stats row exists (migration fallback)
        const rawStats = Array.isArray(data.user_stats) ? data.user_stats[0] : data.user_stats;
        if (!rawStats) {
          const newStatsRow = {
            id: initUserId,
            total_runs: 0,
            ai_tokens_used: 0,
            time_spent: 0,
            error_counts: 0,
            token_limit: 15000,
            current_streak: 0
          };

          const { data: insertedStats, error: insertStatsError } = await supabase
            .from('user_stats')
            .insert(newStatsRow)
            .select()
            .single();

          if (currentUserId !== initUserId) return;
          if (insertStatsError) throw insertStatsError;
          statsData = insertedStats;
        } else {
          statsData = rawStats;
        }
      }

      if (currentUserId !== initUserId) return;

      const totalRuns = statsData.total_runs ?? 0;
      const errorCounts = statsData.error_counts ?? 0;

      // Sync local state with database records (never leak another user's cached numbers)
      localStats = {
        total_runs: totalRuns,
        ai_tokens_used: statsData.ai_tokens_used ?? 0,
        time_spent: statsData.time_spent ?? 0,
        error_counts: errorCounts,
        error_breakdown: statsData.error_breakdown ?? {},
        email: data.email ?? user.email,
        token_limit: statsData.token_limit ?? 15000,
        current_streak: statsData.current_streak ?? 0,
        last_activity_date: data.last_activity_date ?? null,
        last_clean_run_date: statsData.last_clean_run_date ?? null,
        streak_week_start: statsData.streak_week_start ?? null,
        runs_by_lang: statsData.runs_by_lang ?? (totalRuns === 0
          ? { c: 0, python: 0, java: 0 }
          : {
            c: loadLangNum('runs', 'c', initUserId, 0),
            python: loadLangNum('runs', 'python', initUserId, 0),
            java: loadLangNum('runs', 'java', initUserId, 0),
          }),
        errors_by_lang: statsData.errors_by_lang ?? (errorCounts === 0
          ? { c: 0, python: 0, java: 0 }
          : {
            c: loadLangNum('errors', 'c', initUserId, 0),
            python: loadLangNum('errors', 'python', initUserId, 0),
            java: loadLangNum('errors', 'java', initUserId, 0),
          }),
      };

      initializedUserId = initUserId;
      this.notify();
    } catch (err) {
      console.error('[Analytics] Failed to initialize:', err.message);
    }
    };

    const promise = runInit().finally(() => {
      if (initInFlight === promise) {
        initInFlight = null;
      }
    });
    initInFlight = promise;
    return promise;
  },

  clearSessionData(userId = null) {
    const uid = userId || currentUserId;
    clearLegacyAnalyticsStorage(uid);
    currentUserId = null;
    initializedUserId = null;
    initInFlight = null;
    timeBuffer = 0;
    localStats = createDefaultLocalStats();
    this.notify();
  },

  _localDateStr(date = new Date()) {
    return toISTDateStr(date);
  },

  // Compute new weekly streak value using Asia/Kolkata week boundaries (Mon 00:00 IST reset).
  // Only clean runs start or extend a weekly streak; capped at 7 days.
  _computeStreak(
    currentStreak,
    lastCleanOrActivityDate,
    streakWeekStart = null,
    isCleanRun = true,
    now = new Date()
  ) {
    const today = toISTDateStr(now);
    const weekStart = getISTWeekStartStr(now);
    const yesterdayStr = shiftISTDateStr(today, -1);
    const effective = getEffectiveStreak(currentStreak, lastCleanOrActivityDate, streakWeekStart, now);
    const prevDateStr = lastCleanOrActivityDate ? String(lastCleanOrActivityDate).slice(0, 10) : null;

    if (!isCleanRun) {
      return {
        newStreak: effective,
        newDate: effective > 0 ? prevDateStr : null,
        newWeekStart: effective > 0 ? weekStart : (streakWeekStart ?? null),
        changed: false,
      };
    }

    if (effective > 0 && prevDateStr === today) {
      // Already counted a clean run today in the current IST week
      return {
        newStreak: Math.min(7, effective),
        newDate: today,
        newWeekStart: weekStart,
        changed: false,
      };
    }

    if (
      effective > 0
      && prevDateStr === yesterdayStr
      && yesterdayStr >= weekStart
      && (!streakWeekStart || String(streakWeekStart).slice(0, 10) === weekStart)
    ) {
      // Consecutive day within the SAME Asia/Kolkata week — extend streak (max 7)
      return {
        newStreak: Math.min(7, effective + 1),
        newDate: today,
        newWeekStart: weekStart,
        changed: true,
      };
    }

    // First clean run of the week, or after a skipped day inside the week
    return { newStreak: 1, newDate: today, newWeekStart: weekStart, changed: true };
  },

  setActiveLanguage(lang) {
    if (!lang || activeLang === lang) return;
    activeLang = lang;
    this.notify();
  },

  getActiveLanguage() {
    return activeLang;
  },

  getStats(language = null) {
    const lang = language || activeLang;
    const runsMap = localStats.runs_by_lang || {};
    const errorsMap = localStats.errors_by_lang || {};
    const langRuns = runsMap[lang] ?? 0;
    const langErrors = errorsMap[lang] ?? 0;
    const globalRuns = Math.max(
      localStats.total_runs ?? 0,
      Object.values(runsMap).reduce((sum, v) => sum + (v || 0), 0)
    );
    const globalErrors = Math.max(
      localStats.error_counts ?? 0,
      Object.values(errorsMap).reduce((sum, v) => sum + (v || 0), 0)
    );
    return {
      ...localStats,
      current_streak: getRowEffectiveStreak(localStats),
      activeLanguage: lang,
      lang_runs: langRuns,
      lang_errors: langErrors,
      total_runs: langRuns,
      error_counts: langErrors,
      global_total_runs: globalRuns,
      global_error_counts: globalErrors,
    };
  },

  isLimitReached() {
    // Only enforce limit if Supabase is active
    if (!supabase) return false;
    return localStats.ai_tokens_used >= (localStats.token_limit ?? 15000);
  },

  // Fetch authoritative token usage and limit from Supabase so admin quota updates
  // apply immediately without requiring a full page reload.
  async refreshQuota() {
    if (!supabase || !currentUserId || typeof supabase.from !== 'function') {
      return this.getStats();
    }
    try {
      const { data, error } = await supabase
        .from('user_stats')
        .select('ai_tokens_used, token_limit')
        .eq('id', currentUserId)
        .maybeSingle();
      if (!error && data) {
        localStats.ai_tokens_used = data.ai_tokens_used ?? localStats.ai_tokens_used;
        localStats.token_limit = data.token_limit ?? localStats.token_limit;
        this.notify();
      }
    } catch (err) {
      console.warn('[Analytics] Failed to refresh quota:', err.message);
    }
    return this.getStats();
  },

  // Record token usage — LOCAL STATE ONLY.
  // The server (/api/ai) is the single source of truth for ai_tokens_used in Supabase.
  // Writing here too caused every AI call to double-count tokens.
  recordTokens(count) {
    localStats.ai_tokens_used += count;
    this.notify();
    // DO NOT write to Supabase here — server already wrote the correct value.
  },

  // Record code run execution — updates weekly streak on clean runs
  async recordRun(language = null, isCleanRun = false) {
    const lang = language || activeLang || 'c';
    localStats.runs_by_lang[lang] = (localStats.runs_by_lang[lang] || 0) + 1;
    saveLangNum('runs', lang, localStats.runs_by_lang[lang], currentUserId);
    localStats.total_runs = Math.max(
      localStats.total_runs || 0,
      Object.values(localStats.runs_by_lang).reduce((sum, v) => sum + (v || 0), 0)
    );

    const prevCleanOrActivity = localStats.streak_week_start
      ? localStats.last_clean_run_date
      : (localStats.last_clean_run_date || localStats.last_activity_date);
    // Update streak locally for instant UI feedback (server computes the authoritative value)
    const { newStreak, newDate, newWeekStart } = this._computeStreak(
      localStats.current_streak,
      prevCleanOrActivity,
      localStats.streak_week_start,
      isCleanRun
    );
    localStats.current_streak = newStreak;
    localStats.last_activity_date = toISTDateStr();
    if (isCleanRun) {
      localStats.last_clean_run_date = newDate;
      localStats.streak_week_start = newWeekStart;
    }

    this.notify();
  },

  // Record error counts from bug tracker
  async recordErrors(count, language = null) {
    const lang = language || activeLang || 'c';
    localStats.errors_by_lang[lang] = count;
    saveLangNum('errors', lang, count, currentUserId);
    const globalCount = Object.values(localStats.errors_by_lang).reduce((sum, v) => sum + (v || 0), 0);
    localStats.error_counts = globalCount;
    this.notify();

    if (!supabase || !currentUserId) return;
    try {
      await supabase
        .from('user_stats')
        .update({ error_counts: globalCount })
        .eq('id', currentUserId);
    } catch (err) {
      console.error('[Analytics] Failed to save error count:', err.message);
    }
  },

  // Local state sync only — DB user_stats.error_counts and error_breakdown
  // are maintained authoritatively by PostgreSQL triggers on bug_events.
  syncLocalErrors(count, breakdown, language = null, globalCountOverride = null) {
    const lang = language || activeLang || 'c';
    localStats.errors_by_lang[lang] = count;
    saveLangNum('errors', lang, count, currentUserId);
    const localSum = Object.values(localStats.errors_by_lang).reduce((sum, v) => sum + (v || 0), 0);
    localStats.error_counts = globalCountOverride !== null ? globalCountOverride : localSum;
    if (breakdown !== undefined && breakdown !== null) {
      localStats.error_breakdown = breakdown;
    }
    this.notify();
  },

  // Buffer and periodically save time spent
  addTimeSpent(seconds) {
    localStats.time_spent += seconds;
    timeBuffer += seconds;
    this.notify();

    // Sync to DB when local buffer reaches 20 seconds
    if (timeBuffer >= 20) {
      this.syncTimeSpent();
    }
  },

  async syncTimeSpent() {
    if (!supabase || !currentUserId || timeBuffer === 0) return;
    const toSync = timeBuffer;
    const seqAtStart = resetSeq;
    timeBuffer = 0; // Clear buffer first to prevent double-counting in async race

    try {
      // Use the secure RPC to prevent the client from writing arbitrary stats columns.
      // update_user_time_spent only allows updating time_spent for the authenticated user.
      const { error } = await supabase
        .rpc('update_user_time_spent', { p_time_spent: localStats.time_spent });
      if (error) throw error;
    } catch (err) {
      if (resetSeq === seqAtStart) {
        timeBuffer += toSync; // restore buffer on failure (unless reset happened mid-flight)
      }
      console.error('[Analytics] Failed to sync time spent:', err.message);
    }
  },

  // Reset selected language's all-time runs, time spent, and streak (preserving AI token usage).
  async resetCloudStats(language = null) {
    const lang = SUPPORTED_LANGS.includes((language || activeLang || '').toLowerCase())
      ? (language || activeLang).toLowerCase()
      : 'c';

    const prevMap = { ...(localStats.runs_by_lang || {}) };
    const prevLangRuns = prevMap[lang] || 0;
    prevMap[lang] = 0;
    const remainingSum = Object.values(prevMap).reduce((s, v) => s + (v || 0), 0);

    resetSeq += 1;
    timeBuffer = 0;
    localStats.runs_by_lang = prevMap;
    saveLangNum('runs', lang, 0, currentUserId);
    localStats.total_runs = Math.max(0, (localStats.total_runs || 0) - prevLangRuns, remainingSum);
    localStats.time_spent = 0;
    localStats.current_streak = 0;
    localStats.last_activity_date = null;
    localStats.last_clean_run_date = null;
    localStats.streak_week_start = null;
    this.notify();

    if (!supabase || supabase.isDummy || !currentUserId) return;

    try {
      const { data: { session } } = await supabase.auth.getSession();
      const token = session?.access_token || '';
      if (token) {
        const res = await fetch('/api/analytics/reset', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify({ language: lang }),
        });
        if (res.ok) {
          const data = await res.json();
          localStats.total_runs = data.total_runs ?? localStats.total_runs;
          localStats.runs_by_lang = {
            c: 0,
            python: 0,
            java: 0,
            ...(data.runs_by_lang || {}),
            [lang]: 0,
          };
          localStats.time_spent = 0;
          localStats.current_streak = 0;
          localStats.last_activity_date = null;
          localStats.last_clean_run_date = null;
          localStats.streak_week_start = null;
          this.notify();
          return;
        }
      }
    } catch (err) {
      console.warn('[Analytics] Server reset failed, trying RPC fallback:', err.message);
    }

    // Fallback to DB RPC if server endpoint returned 503 (missing service key) or failed
    try {
      const { error: rpcErr } = await supabase.rpc('reset_user_analytics', { p_language: lang });
      if (rpcErr) {
        await supabase.rpc('update_user_time_spent', { p_time_spent: 0 });
      }
    } catch (err) {
      console.error('[Analytics] Failed to reset cloud stats:', err.message);
    }
  },

  subscribe(fn) {
    listeners.push(fn);
    // Trigger callback with initial stats immediately
    fn(this.getStats());
    return () => {
      listeners = listeners.filter(l => l !== fn);
    };
  },

  notify() {
    const stats = this.getStats();
    for (const fn of listeners) {
      try {
        fn(stats);
      } catch (err) {
        console.error('[Analytics] Listener notification error:', err);
      }
    }
  }
};
