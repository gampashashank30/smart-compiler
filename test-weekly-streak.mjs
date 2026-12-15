/**
 * test-weekly-streak.mjs — Deterministic verification for Monday 00:00 IST
 * weekly streak & leaderboard reset across server, frontend, cache, and SQL rules.
 *
 * Uses only seeded in-memory test data (never touches production Supabase or real users).
 * Run with: node test-weekly-streak.mjs
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

const {
  getISTDateStr,
  getISTWeekStartStr,
  shiftISTDateStr,
  resolveActivityDate,
} = require('./server/date-utils.js');

const {
  leaderboardCache,
  getLeaderboardCacheKey,
  getLeaderboardWithCache,
  invalidateLeaderboardCache,
} = require('./server/leaderboard-cache.js');

import {
  toISTDateStr,
  getISTWeekStartStr as feGetISTWeekStartStr,
  getEffectiveStreak,
  getRowEffectiveStreak,
  computeWeeklyStreakFromSessions,
  analyticsStore,
} from './src/analytics.js';

/**
 * Exact JS mirror of weekly_streak_migration.sql (`compute_ist_weekly_streak`,
 * `record_user_run`, and `get_leaderboard`) operating on seeded `user_daily_runs`
 * and `user_stats` test tables. Used to verify SQL algorithm rules deterministically
 * without touching production DB.
 */
class SeededWeeklyStreakStore {
  constructor() {
    this.userDailyRuns = []; // { userId, runDate, language, totalRuns, cleanRuns }
    this.userStats = new Map(); // userId -> { displayName, totalRuns, cleanRuns, currentStreak, streakWeekStart, lastCleanRunDate, lastActivityDate }
  }

  seedUser(userId, displayName) {
    if (!this.userStats.has(userId)) {
      this.userStats.set(userId, {
        userId,
        displayName,
        totalRuns: 0,
        cleanRuns: 0,
        currentStreak: 0,
        streakWeekStart: null,
        lastCleanRunDate: null,
        lastActivityDate: null,
      });
    }
  }

  recordRun(userId, instantIso, language = 'c', isCleanRun = true) {
    this.seedUser(userId, userId);
    const todayIST = getISTDateStr(instantIso);
    const weekStartIST = getISTWeekStartStr(instantIso);
    const stats = this.userStats.get(userId);

    if (!stats.lastActivityDate || todayIST > stats.lastActivityDate) {
      stats.lastActivityDate = todayIST;
    }

    let row = this.userDailyRuns.find(
      r => r.userId === userId && r.runDate === todayIST && r.language === language
    );
    if (!row) {
      row = { userId, runDate: todayIST, language, totalRuns: 0, cleanRuns: 0 };
      this.userDailyRuns.push(row);
    }
    row.totalRuns += 1;
    if (isCleanRun) row.cleanRuns += 1;

    stats.totalRuns += 1;
    if (isCleanRun) stats.cleanRuns += 1;
    stats.currentStreak = this.computeISTWeeklyStreak(userId, instantIso);
    stats.streakWeekStart = weekStartIST;

    const cleanDates = this.userDailyRuns
      .filter(r => r.userId === userId && r.runDate >= weekStartIST && r.runDate <= todayIST && r.cleanRuns > 0)
      .map(r => r.runDate)
      .sort();
    stats.lastCleanRunDate = cleanDates.length ? cleanDates[cleanDates.length - 1] : null;
  }

  computeISTWeeklyStreak(userId, instantIso) {
    const todayIST = getISTDateStr(instantIso);
    const weekStartIST = getISTWeekStartStr(instantIso);

    const hasCleanOn = (d) =>
      this.userDailyRuns.some(r => r.userId === userId && r.runDate === d && r.cleanRuns > 0);

    let cursor;
    if (hasCleanOn(todayIST)) {
      cursor = todayIST;
    } else if (todayIST > weekStartIST && hasCleanOn(shiftISTDateStr(todayIST, -1))) {
      cursor = shiftISTDateStr(todayIST, -1);
    } else {
      return 0;
    }

    let streak = 0;
    while (cursor >= weekStartIST && hasCleanOn(cursor)) {
      streak += 1;
      cursor = shiftISTDateStr(cursor, -1);
    }
    return Math.min(streak, 7);
  }

  getLeaderboard({ language = 'all', timeframe = 'weekly', nowIso }) {
    const todayIST = getISTDateStr(nowIso);
    const weekStartIST = getISTWeekStartStr(nowIso);
    const out = [];

    for (const stats of this.userStats.values()) {
      const effectiveStreak = this.computeISTWeeklyStreak(stats.userId, nowIso);
      const weekRows = this.userDailyRuns.filter(
        r => r.userId === stats.userId && r.runDate >= weekStartIST && r.runDate <= todayIST
      );

      const scopedCleanRuns = timeframe === 'weekly'
        ? weekRows
            .filter(r => language === 'all' || r.language === language)
            .reduce((s, r) => s + r.cleanRuns, 0)
        : (language === 'all'
            ? stats.cleanRuns
            : this.userDailyRuns
                .filter(r => r.userId === stats.userId && r.language === language)
                .reduce((s, r) => s + r.cleanRuns, 0));

      if (scopedCleanRuns <= 0) continue;

      const xp = (timeframe === 'weekly' && language === 'all')
        ? (scopedCleanRuns * 10) + (effectiveStreak * 20)
        : (scopedCleanRuns * 10);

      out.push({
        user_id: stats.userId,
        display_name: stats.displayName,
        xp,
        clean_runs: scopedCleanRuns,
        current_streak: effectiveStreak,
      });
    }

    out.sort((a, b) => b.xp - a.xp || b.current_streak - a.current_streak);
    return out.map((r, i) => ({ rank: i + 1, ...r }));
  }
}

function logPass(name) {
  console.log(`PASS: ${name}`);
}

async function main() {
  // ── 0. Backend & Frontend Asia/Kolkata date helpers parity ────────────────
  assert.equal(getISTDateStr('2026-12-13T23:59:00+05:30'), '2026-12-13');
  assert.equal(getISTWeekStartStr('2026-12-13T23:59:00+05:30'), '2026-12-07');
  assert.equal(getISTDateStr('2026-12-14T00:01:00+05:30'), '2026-12-14');
  assert.equal(getISTWeekStartStr('2026-12-14T00:01:00+05:30'), '2026-12-14');
  assert.equal(toISTDateStr('2026-12-14T00:01:00+05:30'), '2026-12-14');
  assert.equal(feGetISTWeekStartStr('2026-12-13T23:59:00+05:30'), '2026-12-07');
  assert.equal(feGetISTWeekStartStr('2026-12-14T00:01:00+05:30'), '2026-12-14');
  // Spoofed / US PST localDate at Monday 00:01 IST (Sunday 10:31 AM PST) cannot preserve Sunday
  assert.equal(resolveActivityDate('2026-12-13', '2026-12-14T00:01:00+05:30'), '2026-12-14');
  logPass('0. Backend & Frontend IST date helpers + anti-spoof validation');

  // ── 1. Mon+Tue+Wed = 3; skip Thu, run Fri = 1; failed runs don't extend ───
  {
    const db = new SeededWeeklyStreakStore();
    db.seedUser('u1', 'Alice');

    // Mon Dec 14, Tue Dec 15, Wed Dec 16 clean runs
    db.recordRun('u1', '2026-12-14T10:00:00+05:30', 'c', true);
    assert.equal(db.userStats.get('u1').currentStreak, 1);
    db.recordRun('u1', '2026-12-15T11:00:00+05:30', 'python', true);
    assert.equal(db.userStats.get('u1').currentStreak, 2);
    db.recordRun('u1', '2026-12-16T09:00:00+05:30', 'java', true);
    assert.equal(db.userStats.get('u1').currentStreak, 3);

    // Failed run on Thu Dec 17 does NOT advance streak to 4
    db.recordRun('u1', '2026-12-17T14:00:00+05:30', 'c', false);
    assert.equal(db.computeISTWeeklyStreak('u1', '2026-12-17T14:05:00+05:30'), 3); // Wed streak still active during Thu
    // Next day Fri Dec 18 after missing clean run on Thu -> Fri clean run resets to 1
    db.recordRun('u1', '2026-12-18T10:00:00+05:30', 'c', true);
    assert.equal(db.userStats.get('u1').currentStreak, 1);

    // Frontend _computeStreak parity check for same sequence
    let fe = analyticsStore._computeStreak(0, null, null, true, new Date('2026-12-14T10:00:00+05:30'));
    assert.equal(fe.newStreak, 1);
    fe = analyticsStore._computeStreak(fe.newStreak, fe.newDate, fe.newWeekStart, true, new Date('2026-12-15T11:00:00+05:30'));
    assert.equal(fe.newStreak, 2);
    fe = analyticsStore._computeStreak(fe.newStreak, fe.newDate, fe.newWeekStart, true, new Date('2026-12-16T09:00:00+05:30'));
    assert.equal(fe.newStreak, 3);
    fe = analyticsStore._computeStreak(fe.newStreak, fe.newDate, fe.newWeekStart, false, new Date('2026-12-17T14:00:00+05:30'));
    assert.equal(fe.newStreak, 3); // error run does not increment
    fe = analyticsStore._computeStreak(fe.newStreak, fe.newDate, fe.newWeekStart, true, new Date('2026-12-18T10:00:00+05:30'));
    assert.equal(fe.newStreak, 1);

    // Local sessions fallback parity
    const sessions = [
      { subtype: 'Successful Run', timestamp: Date.parse('2026-12-14T10:00:00+05:30') },
      { subtype: 'Successful Run', timestamp: Date.parse('2026-12-15T11:00:00+05:30') },
      { subtype: 'Successful Run', timestamp: Date.parse('2026-12-16T09:00:00+05:30') },
      { subtype: 'Missing Semicolon', timestamp: Date.parse('2026-12-17T14:00:00+05:30') },
      { subtype: 'Successful Run', timestamp: Date.parse('2026-12-18T10:00:00+05:30') },
    ];
    assert.equal(computeWeeklyStreakFromSessions(sessions.slice(0, 3), new Date('2026-12-16T12:00:00+05:30')), 3);
    assert.equal(computeWeeklyStreakFromSessions(sessions, new Date('2026-12-18T12:00:00+05:30')), 1);
    logPass('1. Mon+Tue+Wed = 3; skip Thu, run Fri = 1; error runs do not count');
  }

  // ── 2. Sat+Sun -> Monday = 1 (no carry-over), Wed first run = 1, Max = 7 ─
  {
    const db = new SeededWeeklyStreakStore();
    db.seedUser('u2', 'Bob');
    db.recordRun('u2', '2026-12-12T10:00:00+05:30', 'c', true); // Sat
    db.recordRun('u2', '2026-12-13T10:00:00+05:30', 'c', true); // Sun
    assert.equal(db.userStats.get('u2').currentStreak, 2);

    // Run on Monday Dec 14 -> streak is 1, NOT 3
    db.recordRun('u2', '2026-12-14T08:00:00+05:30', 'c', true);
    assert.equal(db.userStats.get('u2').currentStreak, 1);

    // User whose first run of the new week is Wednesday Dec 16 -> streak is 1
    db.seedUser('u3', 'Cara');
    db.recordRun('u3', '2026-12-13T20:00:00+05:30', 'python', true); // Sun
    db.recordRun('u3', '2026-12-16T10:00:00+05:30', 'python', true); // Wed
    assert.equal(db.userStats.get('u3').currentStreak, 1);

    // Full Mon..Sun (7 days) capped at 7, then drops to 0 on next Monday Dec 21
    db.seedUser('u4', 'Dan');
    for (let d = 14; d <= 20; d++) {
      db.recordRun('u4', `2026-12-${d}T12:00:00+05:30`, 'c', true);
    }
    assert.equal(db.userStats.get('u4').currentStreak, 7);
    assert.equal(db.computeISTWeeklyStreak('u4', '2026-12-21T00:00:01+05:30'), 0);
    // Old daily history is preserved untouched
    assert.equal(db.userDailyRuns.filter(r => r.userId === 'u4').length, 7);
    logPass('2. Sat+Sun -> Mon = 1, Wed first run = 1, max streak = 7, zero history deleted');
  }

  // ── 3 & 4. Sun 23:59 IST vs Mon 00:01 IST boundary & last-week user = 0 everywhere ─
  {
    const db = new SeededWeeklyStreakStore();
    db.seedUser('leader', 'Leader');
    db.seedUser('dec8', 'Dec8User');

    // Leader ran Wed..Sun (5 consecutive days Dec 9..13)
    for (let d = 9; d <= 13; d++) {
      const dd = String(d).padStart(2, '0');
      db.recordRun('leader', `2026-12-${dd}T15:00:00+05:30`, 'java', true);
    }
    // Last-week-only user ran Dec 8-9 cleanly (2 days, 4 runs = 40 XP)
    db.recordRun('dec8', '2026-12-08T10:00:00+05:30', 'c', true);
    db.recordRun('dec8', '2026-12-08T11:00:00+05:30', 'c', true);
    db.recordRun('dec8', '2026-12-09T10:00:00+05:30', 'c', true);
    db.recordRun('dec8', '2026-12-09T11:00:00+05:30', 'c', true);

    const sun2359 = '2026-12-13T23:59:00+05:30';
    const mon0001 = '2026-12-14T00:01:00+05:30';

    // Sunday 23:59 IST: leader streak = 5 everywhere; dec8 streak = 0 (missed Thu-Sun)
    assert.equal(db.computeISTWeeklyStreak('leader', sun2359), 5);
    assert.equal(getRowEffectiveStreak(
      {
        current_streak: db.userStats.get('leader').currentStreak,
        last_clean_run_date: db.userStats.get('leader').lastCleanRunDate,
        streak_week_start: db.userStats.get('leader').streakWeekStart,
      },
      new Date(sun2359)
    ), 5);

    // Monday 00:01 IST BEFORE running: both leader and dec8 show 0 everywhere
    assert.equal(db.computeISTWeeklyStreak('leader', mon0001), 0);
    assert.equal(db.computeISTWeeklyStreak('dec8', mon0001), 0);
    assert.equal(getRowEffectiveStreak(
      {
        current_streak: db.userStats.get('leader').currentStreak,
        last_clean_run_date: db.userStats.get('leader').lastCleanRunDate,
        streak_week_start: db.userStats.get('leader').streakWeekStart,
      },
      new Date(mon0001)
    ), 0);
    assert.equal(getEffectiveStreak(5, '2026-12-13', null, new Date(mon0001)), 0);
    assert.equal(getRowEffectiveStreak(
      {
        current_streak: db.userStats.get('dec8').currentStreak,
        last_clean_run_date: db.userStats.get('dec8').lastCleanRunDate,
        streak_week_start: db.userStats.get('dec8').streakWeekStart,
      },
      new Date(mon0001)
    ), 0);

    // BugTracker session fallback at Mon 00:01 IST also shows 0 (even with Sun Dec 13 session!)
    const leaderSessions = [9, 10, 11, 12, 13].map(d => ({
      subtype: 'Successful Run',
      timestamp: Date.parse(`2026-12-${String(d).padStart(2, '0')}T15:00:00+05:30`),
    }));
    assert.equal(computeWeeklyStreakFromSessions(leaderSessions, new Date(sun2359)), 5);
    assert.equal(computeWeeklyStreakFromSessions(leaderSessions, new Date(mon0001)), 0);

    // ── 5. Leaderboard XP before & after boundary (Weekly + All Time) ──────
    const lbSunWeekly = db.getLeaderboard({ language: 'all', timeframe: 'weekly', nowIso: sun2359 });
    assert.equal(lbSunWeekly.find(r => r.user_id === 'leader').xp, 5 * 10 + 5 * 20); // 150
    assert.equal(lbSunWeekly.find(r => r.user_id === 'dec8').xp, 40); // streak 0 -> 4*10

    // All Time x All uses cumulative clean_runs * 10 only (NO weekly streak bonus)
    const lbSunAllTime = db.getLeaderboard({ language: 'all', timeframe: 'alltime', nowIso: sun2359 });
    assert.equal(lbSunAllTime.find(r => r.user_id === 'leader').current_streak, 5);
    assert.equal(lbSunAllTime.find(r => r.user_id === 'leader').xp, 50); // 5*10 only
    assert.equal(lbSunAllTime.find(r => r.user_id === 'dec8').xp, 40);

    // At Monday 00:01 IST before any Monday runs:
    const lbMonWeeklyBefore = db.getLeaderboard({ language: 'all', timeframe: 'weekly', nowIso: mon0001 });
    assert.equal(lbMonWeeklyBefore.length, 0); // This Week completely reset!
    const lbMonAllTimeBefore = db.getLeaderboard({ language: 'all', timeframe: 'alltime', nowIso: mon0001 });
    // All Time XP is 100% IDENTICAL on Sun 23:59 IST and Mon 00:01 IST (50 and 40), while streak resets to 0
    assert.equal(lbMonAllTimeBefore.find(r => r.user_id === 'leader').current_streak, 0);
    assert.equal(lbMonAllTimeBefore.find(r => r.user_id === 'leader').xp, lbSunAllTime.find(r => r.user_id === 'leader').xp);
    assert.equal(lbMonAllTimeBefore.find(r => r.user_id === 'leader').xp, 50);
    assert.equal(lbMonAllTimeBefore.find(r => r.user_id === 'dec8').current_streak, 0);
    assert.equal(lbMonAllTimeBefore.find(r => r.user_id === 'dec8').xp, lbSunAllTime.find(r => r.user_id === 'dec8').xp);
    assert.equal(lbMonAllTimeBefore.find(r => r.user_id === 'dec8').xp, 40);

    // Leader runs failed code at Mon 00:02 IST -> still streak 0, weekly leaderboard still empty
    db.recordRun('leader', '2026-12-14T00:02:00+05:30', 'java', false);
    assert.equal(db.computeISTWeeklyStreak('leader', '2026-12-14T00:02:00+05:30'), 0);

    // Leader runs clean code at Mon 00:05 IST -> streak becomes 1; This Week XP uses 1 * 20 (NOT 6 * 20!)
    db.recordRun('leader', '2026-12-14T00:05:00+05:30', 'java', true);
    assert.equal(db.userStats.get('leader').currentStreak, 1);

    const lbMonWeeklyAfter = db.getLeaderboard({ language: 'all', timeframe: 'weekly', nowIso: '2026-12-14T00:05:00+05:30' });
    assert.equal(lbMonWeeklyAfter[0].user_id, 'leader');
    assert.equal(lbMonWeeklyAfter[0].current_streak, 1);
    assert.equal(lbMonWeeklyAfter[0].xp, 10 + 20); // 1 clean run + 1 day streak = 30 XP

    // All Time grows by +10 for the 1 clean run only (6 * 10 = 60, no weekly streak bonus added)
    const lbMonAllTimeAfter = db.getLeaderboard({ language: 'all', timeframe: 'alltime', nowIso: '2026-12-14T00:05:00+05:30' });
    assert.equal(lbMonAllTimeAfter.find(r => r.user_id === 'leader').current_streak, 1);
    assert.equal(lbMonAllTimeAfter.find(r => r.user_id === 'leader').xp, 60);

    // ── 6. 60s leaderboardCache boundary test (Sun 23:59:30 -> Mon 00:00:01 IST) ──
    invalidateLeaderboardCache();
    let rpcCalls = 0;

    // Reset seed without Mon run to test clean boundary transition across 31 seconds
    const cacheDb = new SeededWeeklyStreakStore();
    cacheDb.seedUser('leader', 'Leader');
    for (let d = 9; d <= 13; d++) {
      const dd = String(d).padStart(2, '0');
      cacheDb.recordRun('leader', `2026-12-${dd}T15:00:00+05:30`, 'java', true);
    }

    const sun235930 = new Date('2026-12-13T23:59:30+05:30');
    const sun235940 = new Date('2026-12-13T23:59:40+05:30');
    const mon000001 = new Date('2026-12-14T00:00:01+05:30'); // only 31s later!

    const w1 = await getLeaderboardWithCache({
      language: 'all',
      timeframe: 'weekly',
      now: sun235930,
      fetchFresh: async () => {
        rpcCalls += 1;
        return cacheDb.getLeaderboard({ language: 'all', timeframe: 'weekly', nowIso: sun235930 });
      },
    });
    assert.equal(w1.cached, false);
    assert.equal(w1.cacheKey, 'all:weekly:2026-12-07:2026-12-13');
    assert.equal(w1.data[0].current_streak, 5);
    assert.equal(w1.data[0].xp, 150);

    // 10s later (same IST day & week) -> served from 60s cache
    const w2 = await getLeaderboardWithCache({
      language: 'all',
      timeframe: 'weekly',
      now: sun235940,
      fetchFresh: async () => {
        rpcCalls += 1;
        return cacheDb.getLeaderboard({ language: 'all', timeframe: 'weekly', nowIso: sun235940 });
      },
    });
    assert.equal(w2.cached, true);
    assert.equal(rpcCalls, 1);

    // 21s later at Mon 00:00:01 IST (still inside 60s TTL!) -> cache key changed, weekly resets cleanly
    const w3 = await getLeaderboardWithCache({
      language: 'all',
      timeframe: 'weekly',
      now: mon000001,
      fetchFresh: async () => {
        rpcCalls += 1;
        return cacheDb.getLeaderboard({ language: 'all', timeframe: 'weekly', nowIso: mon000001 });
      },
    });
    assert.equal(w3.cached, false);
    assert.equal(w3.cacheKey, 'all:weekly:2026-12-14:2026-12-14');
    assert.equal(rpcCalls, 2);
    assert.equal(w3.data.length, 0);
    assert.equal(leaderboardCache.has('all:weekly:2026-12-14:2026-12-14'), true);

    // All Time cached transition also resets streak pill (5 -> 0) while keeping XP identical (50 -> 50)
    const a1 = await getLeaderboardWithCache({
      language: 'all',
      timeframe: 'alltime',
      now: sun235930,
      fetchFresh: async () => cacheDb.getLeaderboard({ language: 'all', timeframe: 'alltime', nowIso: sun235930 }),
    });
    assert.equal(a1.data[0].xp, 50);
    assert.equal(a1.data[0].current_streak, 5);

    const a2 = await getLeaderboardWithCache({
      language: 'all',
      timeframe: 'alltime',
      now: mon000001,
      fetchFresh: async () => cacheDb.getLeaderboard({ language: 'all', timeframe: 'alltime', nowIso: mon000001 }),
    });
    assert.equal(a2.cached, false);
    assert.equal(a2.cacheKey, 'all:alltime:2026-12-14:2026-12-14');
    assert.equal(a2.data[0].xp, 50);
    assert.equal(a2.data[0].current_streak, 0);

    logPass('3-6. Sun 23:59 -> Mon 00:01 boundary, All Time XP unchanged, last-week = 0 & 60s cache reset');
  }

  // ── 7. Static SQL migration assertions ──────────────────────────────────
  {
    const sql = fs.readFileSync('./weekly_streak_migration.sql', 'utf8');
    assert.match(sql, /AT TIME ZONE 'Asia\/Kolkata'/);
    assert.match(sql, /DATE_TRUNC\('week',/);
    assert.match(sql, /clean_runs > 0/);
    assert.match(sql, /LEAST\(v_streak, 7\)/);
    assert.match(sql, /udr\.run_date >= v_week_start\s+AND udr\.run_date <= v_today/);
    assert.match(sql, /WHEN p_timeframe = 'weekly' AND v_lang = 'all'/);
    assert.doesNotMatch(sql, /TRUNCATE/i);
    assert.match(sql, /REVOKE ALL ON FUNCTION public\.get_leaderboard\(TEXT, TEXT\) FROM PUBLIC, anon;/);
    // Ensure database_fixes_migration.sql was NOT edited (original file untouched)
    const origSql = fs.readFileSync('./database_fixes_migration.sql', 'utf8');
    assert.match(origSql, /INTERVAL '6 days'/);
    assert.equal(
      getLeaderboardCacheKey('all', 'weekly', new Date('2026-12-14T00:00:01+05:30')),
      'all:weekly:2026-12-14:2026-12-14'
    );
    logPass('7. SQL migration static invariants & database_fixes_migration.sql untouched');
  }

  console.log('\nALL WEEKLY IST STREAK TESTS PASSED (7/7 suites).');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
