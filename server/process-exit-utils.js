'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');

const SIGNAL_NUMBERS = {
  SIGHUP: 1,
  SIGINT: 2,
  SIGQUIT: 3,
  SIGILL: 4,
  SIGTRAP: 5,
  SIGABRT: 6,
  SIGBUS: 7,
  SIGFPE: 8,
  SIGKILL: 9,
  SIGSEGV: 11,
  SIGTERM: 15,
};

const NUMBER_TO_SIGNAL = Object.fromEntries(
  Object.entries(SIGNAL_NUMBERS).map(([name, num]) => [num, name])
);

const DOCKER_C_DIV_ZERO_FLAGS =
  '-Werror=div-by-zero -fsanitize=integer-divide-by-zero,float-divide-by-zero -fsanitize-undefined-trap-on-error';

/**
 * Normalize a child process / node-pty signal (name, number, 0, null, undefined).
 * node-pty passes `0` when no signal occurred — treat 0 as null.
 * @param {string|number|null|undefined} sig
 * @returns {string|null}
 */
function normalizeSignal(sig) {
  if (sig === null || sig === undefined || sig === '' || sig === 0 || sig === '0') {
    return null;
  }
  if (typeof sig === 'number') {
    return NUMBER_TO_SIGNAL[sig] || `SIG${sig}`;
  }
  const s = String(sig).trim();
  if (/^\d+$/.test(s)) {
    const n = parseInt(s, 10);
    return n === 0 ? null : (NUMBER_TO_SIGNAL[n] || `SIG${n}`);
  }
  return s.toUpperCase().startsWith('SIG') ? s.toUpperCase() : s.toUpperCase();
}

/**
 * Detect uncaught fatal runtime/crash output across C, Python, and Java
 * (without matching normal user prints from caught try/except or try/catch blocks).
 * @param {string} [text]
 * @returns {boolean}
 */
function hasUncaughtFatalOutput(text = '') {
  if (!text || typeof text !== 'string') return false;
  return (
    /Floating point exception/i.test(text) ||
    /runtime error:\s*division by zero/i.test(text) ||
    /UndefinedBehaviorSanitizer/i.test(text) ||
    /Segmentation fault(?:\s*\(core dumped\))?/i.test(text) ||
    /Illegal instruction(?:\s*\(core dumped\))?/i.test(text) ||
    /^Traceback \(most recent call last\):/m.test(text) ||
    /^(?:ZeroDivisionError|ArithmeticError|OverflowError|MemoryError|RecursionError|NameError|TypeError|ValueError|IndexError|KeyError|AttributeError|SyntaxError|IndentationError|ImportError|ModuleNotFoundError|FileNotFoundError):/m.test(text) ||
    /Exception in thread\s+"[^"]+"\s+java\.[\w.$]*(?:Exception|Error)/m.test(text) ||
    /\berror:\s*division by zero\b/i.test(text)
  );
}

/**
 * Normalise exitCode / signal / killed / runtime output across all execution engines.
 * Ensures signal-terminated or crashing programs (like C SIGFPE/SIGILL division by zero
 * where node-pty may emit exitCode: 0 alongside signal: 8/4) NEVER resolve as success.
 */
function normalizeProcessExit({
  exitCode,
  signal,
  killed = false,
  stderr = '',
  stdout = '',
}) {
  const normSig = normalizeSignal(signal);
  const rawSigNum = normSig && SIGNAL_NUMBERS[normSig]
    ? SIGNAL_NUMBERS[normSig]
    : (typeof signal === 'number' && signal > 0 ? signal : null);
  const numericSigFromName = normSig && /^SIG(\d+)$/.test(normSig)
    ? parseInt(normSig.slice(3), 10)
    : null;
  const sigNum = rawSigNum || numericSigFromName || null;

  const rawExit = (exitCode === undefined || exitCode === null || exitCode === '' || Number.isNaN(Number(exitCode)))
    ? null
    : Number(exitCode);

  const isKilled = Boolean(killed || normSig === 'SIGKILL' || rawExit === 137);
  const fatalOutput = hasUncaughtFatalOutput(`${stderr || ''}\n${stdout || ''}`);

  let finalExitCode;
  if (isKilled) {
    finalExitCode = (rawExit !== null && rawExit !== 0) ? rawExit : 137;
  } else if (normSig || sigNum) {
    finalExitCode = (rawExit !== null && rawExit !== 0) ? rawExit : (sigNum ? 128 + sigNum : 1);
  } else if (rawExit !== null && rawExit !== 0) {
    finalExitCode = rawExit;
  } else if (fatalOutput) {
    finalExitCode = 1;
  } else if (rawExit === 0) {
    finalExitCode = 0;
  } else {
    finalExitCode = 1;
  }

  let crashDiagnostic = '';
  if (finalExitCode !== 0 && !isKilled) {
    if (normSig === 'SIGFPE' || normSig === 'SIGILL' || finalExitCode === 136 || finalExitCode === 132) {
      crashDiagnostic = 'Runtime Error: Arithmetic exception / division by zero';
    } else if (normSig === 'SIGSEGV' || finalExitCode === 139) {
      crashDiagnostic = 'Runtime Error: Segmentation fault (invalid memory access)';
    } else if (normSig === 'SIGABRT' || finalExitCode === 134) {
      crashDiagnostic = 'Runtime Error: Program aborted (SIGABRT)';
    } else if (normSig) {
      crashDiagnostic = `Runtime Error: Program terminated by signal ${normSig}`;
    }
  }

  const trimmedStderr = String(stderr || '').trim();
  const combinedStderr = crashDiagnostic && !trimmedStderr.toLowerCase().includes('division by zero') && !trimmedStderr.toLowerCase().includes('segmentation fault')
    ? [trimmedStderr, crashDiagnostic].filter(Boolean).join('\n')
    : trimmedStderr;

  return {
    exitCode: finalExitCode,
    signal: normSig,
    killed: isKilled,
    success: finalExitCode === 0 && !isKilled && !fatalOutput,
    crashDiagnostic,
    stderr: combinedStderr,
  };
}

let _cachedGccDivZeroFlags = null;

/**
 * Probe local GCC once to pick the strongest supported division-by-zero flags
 * without requiring libubsan at link time.
 * @param {Function} execFileAsync
 * @param {object} [cleanEnv]
 * @returns {Promise<string[]>}
 */
async function probeGccDivZeroFlags(execFileAsync, cleanEnv) {
  if (_cachedGccDivZeroFlags) return _cachedGccDivZeroFlags;

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sc-gcc-probe-'));
  const srcFile = path.join(tmpDir, 'probe.c');
  const outFile = path.join(tmpDir, process.platform === 'win32' ? 'probe.exe' : 'probe');
  fs.writeFileSync(srcFile, 'int main(void) { return 0; }\n', 'utf8');

  const candidates = [
    ['-Werror=div-by-zero', '-fsanitize=integer-divide-by-zero,float-divide-by-zero', '-fsanitize-undefined-trap-on-error'],
    ['-Werror=div-by-zero', '-fsanitize=integer-divide-by-zero,float-divide-by-zero', '-fsanitize-trap=integer-divide-by-zero,float-divide-by-zero'],
    ['-Werror=div-by-zero'],
  ];

  try {
    for (const flags of candidates) {
      try {
        await execFileAsync(
          'gcc',
          [srcFile, ...flags, '-o', outFile],
          { timeout: 5000, ...(cleanEnv ? { env: cleanEnv } : {}) }
        );
        _cachedGccDivZeroFlags = flags;
        return _cachedGccDivZeroFlags;
      } catch {
        // try next candidate
      }
    }
  } finally {
    try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {}
  }

  _cachedGccDivZeroFlags = ['-Werror=div-by-zero'];
  return _cachedGccDivZeroFlags;
}

module.exports = {
  SIGNAL_NUMBERS,
  DOCKER_C_DIV_ZERO_FLAGS,
  normalizeSignal,
  hasUncaughtFatalOutput,
  normalizeProcessExit,
  probeGccDivZeroFlags,
};
