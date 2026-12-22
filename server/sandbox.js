'use strict';
/**
 * sandbox.js — starts compilers and student programs through sc-sandbox, which
 * gives each one its own throwaway user and hard limits (see sandbox/sc-sandbox.c).
 *
 * The helper only exists in the Docker image. Elsewhere (local development on
 * Windows/macOS) programs are started directly, without isolation.
 */
const childProcess = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const HELPER = '/usr/local/bin/sc-sandbox';
const SLOTS = 200;
const enabled = process.platform === 'linux' && fs.existsSync(HELPER);

/**
 * Folder that holds one subfolder per program. It is our own folder with mode 711, so a
 * program can use its subfolder but cannot list other students' (the parent may be a
 * mounted volume whose permissions we cannot change).
 */
const tmpRoot = (() => {
  const base = process.env.COMPILER_TMP_DIR || (enabled ? '/data/compiler-tmp' : os.tmpdir());
  if (!enabled) return base;
  const root = path.join(base, `sc-runs-${process.getuid()}`);
  fs.mkdirSync(root, { recursive: true });
  fs.chmodSync(root, 0o711);
  return root;
})();

const freeSlots = Array.from({ length: SLOTS }, (_, i) => i);

if (enabled) {
  // Kill programs left over from a server process that was restarted.
  try { childProcess.execFileSync(HELPER, ['sweep'], { timeout: 30_000 }); } catch (err) {
    console.error('[sandbox] Startup sweep failed:', err.message);
  }
  console.log('[sandbox] Student programs run isolated with resource limits');
} else {
  console.warn('[sandbox] Helper not installed — programs run WITHOUT isolation (local development only)');
}

/** Returns a function that kills everything in the slot, cleans up and frees it (safe to call repeatedly). */
function makeReaper(slot, dir) {
  let done = false;
  return () => {
    if (done) return;
    done = true;
    const args = dir ? ['reap', String(slot), dir] : ['reap', String(slot)];
    childProcess.execFile(HELPER, args, { timeout: 10_000 }, () => {
      if (dir) fs.rm(dir, { recursive: true, force: true }, () => {});
      freeSlots.push(slot);
    });
  };
}

function takeSlot() {
  const slot = freeSlots.shift();
  if (slot === undefined) throw new Error('Server is busy. Please try again in a moment.');
  return slot;
}

function runEnv(options, cleanDir) {
  const home = cleanDir || '/tmp';
  // The server's own folder is off limits to programs, so never start them there.
  return { ...options, cwd: options.cwd || '/tmp', env: { ...options.env, TMPDIR: home, HOME: home } };
}

/**
 * Like child_process.spawn.
 * @param {'native'|'java'|'compile'} profile
 * @param {string|null} cleanDir  directory to delete once the program has ended
 */
function spawn(profile, cmd, args, options, cleanDir = null) {
  if (!enabled) return childProcess.spawn(cmd, args, options);
  const slot = takeSlot();
  const reap = makeReaper(slot, cleanDir);
  const proc = childProcess.spawn(HELPER, ['run', String(slot), profile, cmd, ...args], runEnv(options, cleanDir));
  const directKill = proc.kill.bind(proc);
  // The program runs as another user, so only the helper is allowed to kill it.
  proc.kill = (signal) => { directKill(signal); reap(); return true; };
  proc.once('exit', reap);
  proc.once('error', reap);
  return proc;
}

/** Like nodePty.spawn; stop the program with pty.sandboxKill(). */
function spawnPty(nodePty, profile, cmd, args, options, cleanDir = null) {
  if (!enabled) return nodePty.spawn(cmd, args, options);
  const slot = takeSlot();
  const reap = makeReaper(slot, cleanDir);
  let pty;
  try {
    pty = nodePty.spawn(HELPER, ['run', String(slot), profile, cmd, ...args], runEnv(options, cleanDir));
  } catch (err) {
    reap();
    throw err;
  }
  pty.sandboxKill = reap;
  pty.onExit(reap);
  return pty;
}

module.exports = { enabled, tmpRoot, spawn, spawnPty };
