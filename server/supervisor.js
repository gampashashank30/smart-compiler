'use strict';
/**
 * supervisor.js — production entry point. Runs index.js as a child process and
 * restarts it when it exits or freezes. Docker only restarts a container that
 * exits; a blocked event loop would otherwise keep the site down until someone
 * notices (this caused the Dec 22 outage).
 */
const { fork } = require('child_process');
const path = require('path');

const FREEZE_MS = Number(process.env.SC_FREEZE_MS) || 20_000;
const STARTUP_MS = 60_000;
const MAX_FAST_FAILURES = 5;
const FAST_FAILURE_MS = 30_000;

let child = null;
let lastBeat = 0;
let allowance = STARTUP_MS;
let fastFailures = 0;
let stopping = false;

function start() {
  const startedAt = Date.now();
  lastBeat = startedAt;
  allowance = STARTUP_MS;
  child = fork(path.join(__dirname, 'index.js'), { env: { ...process.env, SC_SUPERVISED: '1' } });
  child.on('message', (msg) => {
    if (msg !== 'heartbeat') return;
    lastBeat = Date.now();
    allowance = FREEZE_MS;
  });
  child.on('exit', (code, signal) => {
    child = null;
    if (stopping) process.exit(0);
    fastFailures = Date.now() - startedAt < FAST_FAILURE_MS ? fastFailures + 1 : 0;
    console.error(`[supervisor] Server exited (code=${code}, signal=${signal})`);
    if (fastFailures >= MAX_FAST_FAILURES) {
      console.error('[supervisor] Server keeps failing at startup — giving up so the container restarts.');
      process.exit(1);
    }
    setTimeout(start, 1000);
  });
}

setInterval(() => {
  const silentMs = Date.now() - lastBeat;
  if (!child || stopping || silentMs < allowance) return;
  console.error(`[supervisor] Server frozen for ${Math.round(silentMs / 1000)}s — restarting it.`);
  lastBeat = Date.now();
  child.kill('SIGKILL');
}, 1000);

for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => {
    stopping = true;
    if (!child) process.exit(0);
    child.kill(signal);
    setTimeout(() => { child?.kill('SIGKILL'); }, 8000).unref();
  });
}

start();
