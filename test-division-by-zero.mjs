/**
 * test-division-by-zero.mjs — Regression verification for division-by-zero,
 * signal crashes, and runtime errors across C, Python, and Java.
 *
 * Run with: node test-division-by-zero.mjs
 */
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const {
  normalizeSignal,
  hasUncaughtFatalOutput,
  normalizeProcessExit,
} = require('./server/process-exit-utils.js');
const { execute } = require('./server/executor.js');

import {
  classifyErrorDetails,
  hasFatalRuntimeOutput,
} from './src/bugTracker.js';

async function main() {
  // ── 1. Signal & node-pty exitCode:0 crash normalization ──────────────────
  assert.equal(normalizeSignal(0), null);
  assert.equal(normalizeSignal('0'), null);
  assert.equal(normalizeSignal(8), 'SIGFPE');
  assert.equal(normalizeSignal('SIGILL'), 'SIGILL');

  // node-pty Linux bug: exitCode=0 alongside signal=8 (SIGFPE) for C 10/0
  const fpe = normalizeProcessExit({ exitCode: 0, signal: 8, killed: false, stderr: '', stdout: '' });
  assert.equal(fpe.success, false);
  assert.equal(fpe.exitCode, 136);
  assert.equal(fpe.signal, 'SIGFPE');
  assert.match(fpe.crashDiagnostic, /Division by zero/i);

  // UBSan integer-divide-by-zero / float-divide-by-zero trap: signal=4 (SIGILL)
  const ill = normalizeProcessExit({ exitCode: 0, signal: 4, killed: false, stderr: '', stdout: '' });
  assert.equal(ill.success, false);
  assert.equal(ill.exitCode, 132);
  assert.equal(ill.signal, 'SIGILL');
  assert.match(ill.crashDiagnostic, /Division by zero/i);

  // Segfault with exitCode=0, signal=11 (SIGSEGV)
  const segv = normalizeProcessExit({ exitCode: 0, signal: 11, killed: false, stderr: '', stdout: '' });
  assert.equal(segv.success, false);
  assert.equal(segv.exitCode, 139);
  assert.equal(segv.signal, 'SIGSEGV');

  // Normal clean program exitCode=0, signal=0
  const ok = normalizeProcessExit({ exitCode: 0, signal: 0, killed: false, stderr: '', stdout: 'Hello\n' });
  assert.equal(ok.success, true);
  assert.equal(ok.exitCode, 0);
  assert.equal(ok.signal, null);
  console.log('PASS: 1. node-pty / signal normalization (SIGFPE, SIGILL, SIGSEGV, clean)');

  // ── 2. Uncaught runtime crash text across C, Python, and Java ───────────
  const pyTrace = 'Traceback (most recent call last):\n  File "main.py", line 1, in <module>\nZeroDivisionError: division by zero\n';
  assert.equal(hasUncaughtFatalOutput(pyTrace), true);
  assert.equal(hasFatalRuntimeOutput(pyTrace), true);
  assert.equal(normalizeProcessExit({ exitCode: 0, stdout: pyTrace }).success, false);

  const javaTrace = 'Exception in thread "main" java.lang.ArithmeticException: / by zero\n\tat Main.main(Main.java:3)\n';
  assert.equal(hasUncaughtFatalOutput(javaTrace), true);
  assert.equal(hasFatalRuntimeOutput(javaTrace), true);
  assert.equal(normalizeProcessExit({ exitCode: 0, stdout: javaTrace }).success, false);

  const cUbsan = 'main.c:3:18: runtime error: division by zero\n';
  assert.equal(hasUncaughtFatalOutput(cUbsan), true);
  assert.equal(hasFatalRuntimeOutput(cUbsan), true);
  assert.equal(normalizeProcessExit({ exitCode: 0, stderr: cUbsan }).success, false);

  // Caught try/except or try/catch must STILL succeed cleanly
  const handledJava = '10 / 2 = 5\nCaught division error: / by zero\nExecution cleanup completed.\n';
  const handledPy = 'Result: 5.0\nError: Cannot divide by zero!\n';
  assert.equal(hasUncaughtFatalOutput(handledJava), false);
  assert.equal(hasFatalRuntimeOutput(handledJava), false);
  assert.equal(normalizeProcessExit({ exitCode: 0, stdout: handledJava }).success, true);
  assert.equal(normalizeProcessExit({ exitCode: 0, stdout: handledPy }).success, true);
  console.log('PASS: 2. Uncaught crash detection vs. handled try/catch across C, Python, Java');

  // ── 3. Bug Tracker error classifiers across C, Python, and Java ─────────
  assert.equal(classifyErrorDetails('main.c:2:13: error: division by zero [-Werror=div-by-zero]', 'c').subtype, 'Zero Division Error');
  assert.equal(classifyErrorDetails('Runtime Error: Arithmetic exception / division by zero', 'c').subtype, 'Zero Division Error');
  assert.equal(classifyErrorDetails(pyTrace, 'python').subtype, 'Zero Division Error');
  assert.equal(classifyErrorDetails(javaTrace, 'java').subtype, 'Zero Division Error');
  console.log('PASS: 3. Bug Tracker Zero Division Error classification for C, Python, Java');

  // ── 4. Real local Python subprocess execution via executor.execute() ─────
  const pyDiv0 = await execute('print(10 / 0)', '', 'python');
  assert.equal(pyDiv0.success, false);
  assert.notEqual(pyDiv0.exitCode, 0);
  assert.match(pyDiv0.stderr, /ZeroDivisionError/);

  const pyFloatDiv0 = await execute('print(10.0 / 0.0)', '', 'python');
  assert.equal(pyFloatDiv0.success, false);
  assert.notEqual(pyFloatDiv0.exitCode, 0);
  assert.match(pyFloatDiv0.stderr, /ZeroDivisionError/);

  const pySafe = await execute('try:\n  print(10 / 0)\nexcept ZeroDivisionError:\n  print("Caught safely")', '', 'python');
  assert.equal(pySafe.success, true);
  assert.equal(pySafe.exitCode, 0);
  assert.equal(pySafe.stdout.trim(), 'Caught safely');
  console.log('PASS: 4. Live Python execution (int & float div-by-zero fail, handled succeeds)');

  console.log('\nALL DIVISION-BY-ZERO REGRESSION TESTS PASSED (4/4 suites).');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
