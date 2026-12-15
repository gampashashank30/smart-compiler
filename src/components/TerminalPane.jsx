import { useEffect, useRef, useCallback, forwardRef, useImperativeHandle, useState } from 'react';
import { Terminal } from '@xterm/xterm';
import { FitAddon } from '@xterm/addon-fit';
import '@xterm/xterm/css/xterm.css';
import styles from './TerminalPane.module.css';
import { classifyCompileError, extractLineHint, classifyError, classifyErrorDetails, extractRawMessage, extractLineHintForLanguage, hasFatalRuntimeOutput } from '../bugTracker.js';
import { toLocalDateStr } from '../analytics.js';
import { compilationHistoryStore } from '../compilationHistory.js';
import { LANGUAGE_META } from '../constants.js';

/** Dispatch a bugtracker:record custom event — handled by App.jsx → bugTrackerStore */
function dispatchBugEvent(payload) {
  window.dispatchEvent(new CustomEvent('bugtracker:record', { detail: payload }));
}

/**
 * Strip ALL ANSI / VT100 escape sequences from a string.
 * Covers: CSI (ESC [ ... final), OSC (ESC ] ... ST/BEL), DCS/PM/APC,
 * private-mode sequences (ESC [ ? ... ), and lone ESC chars.
 */
function stripAnsi(str) {
  return str
    // CSI sequences: ESC [ <params> <final>  (covers ?, ;, digits, letters)
    .replace(/\x1b\[[\x30-\x3f]*[\x20-\x2f]*[\x40-\x7e]/g, '')
    // OSC sequences: ESC ] ... BEL  or  ESC ] ... ESC \\'
    .replace(/\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)/g, '')
    // DCS / PM / APC sequences
    .replace(/\x1b[P_^][^\x1b]*\x1b\\/g, '')
    // Single-char ESC sequences (ESC + one char that isn't [ ] P _ ^)
    .replace(/\x1b[^\[\]P_^]/g, '')
    // Lone ESC chars
    .replace(/\x1b/g, '');
}

/**
 * TerminalPane — xterm.js connected to the server's node-pty via WebSocket.
 *
 * Data flow (PTY mode — like OnlineGDB):
 *   User keystroke → term.onData → ws {type:'stdin'} → server → ptyProc.write()
 *                                                             ↓ PTY echo + program output
 *   xterm.js ← term.write() ← ws {type:'output'} ← ptyProc.onData ← PTY master
 *
 * Key design decisions:
 *   • NO local echo — the server's PTY echoes characters back through the output stream.
 *     This ensures echo is perfectly interleaved with program output (no race conditions).
 *   • term.onData sends RAW bytes — Ctrl+C (\x03), Ctrl+D (\x04), backspace (\x7f),
 *     and arrow keys are all forwarded as-is. The PTY line discipline handles them.
 *   • convertEol: true — handles both \n (fallback) and \r\n (PTY) correctly.
 *   • Resize events are forwarded so the PTY stays in sync with xterm.js dimensions.
 *
 * Exposed ref methods:
 *   .connect(wsUrl, code, stdin)  — open WebSocket + send run command
 *   .kill()                       — force-kill the running process
 *   .clear()                      — clear terminal screen
 *   .focus()                      — focus the terminal
 */
const TerminalPane = forwardRef(function TerminalPane(
  { onStatusChange, onDone, selectedLanguage = 'c', activeFileName = '' },
  ref
) {
  const containerRef = useRef(null);
  const termRef = useRef(null);
  const fitRef = useRef(null);
  const wsRef = useRef(null);
  const runningRef = useRef(false);
  // Local echo buffer — chars we've shown immediately; stripped when server PTY echo arrives
  const localEchoRef = useRef('');
  // ── Stdout capture buffer for history ─────────────────────────────────
  // Accumulates clean (ANSI-stripped) program output during a run.
  // Reset at the start of every new connect() call.
  const outputBufRef = useRef('');
  // Track whether we're past the compile banner so we don't capture compile noise
  const capturingRef = useRef(false);
  // Track whether a compile-error was already handled (to suppress the 'done' footer)
  const hadCompileErrorRef = useRef(false);
  // Track whether the current WS run reached a terminal state (done/compile-error/error/killed)
  const finishedRef = useRef(true);

  // ── Initialise xterm.js once ─────────────────────────────────────────────
  useEffect(() => {
    if (termRef.current) return;

    const term = new Terminal({
      theme: {
        background: '#0d1117',
        foreground: '#e6edf3',
        cursor: '#58a6ff',
        cursorAccent: '#0d1117',
        black: '#484f58',
        red: '#ff7b72',
        green: '#3fb950',
        yellow: '#d29922',
        blue: '#58a6ff',
        magenta: '#bc8cff',
        cyan: '#39d353',
        white: '#b1bac4',
        brightBlack: '#6e7681',
        brightRed: '#ffa198',
        brightGreen: '#56d364',
        brightYellow: '#e3b341',
        brightBlue: '#79c0ff',
        brightMagenta: '#d2a8ff',
        brightCyan: '#56d364',
        brightWhite: '#f0f6fc',
        selectionBackground: '#264f78',
      },
      fontFamily: '"JetBrains Mono", "Fira Code", "Cascadia Code", "Courier New", monospace',
      fontSize: 14,
      lineHeight: 1.5,
      letterSpacing: 0,
      cursorBlink: true,
      cursorStyle: 'block',
      scrollback: 5000,
      convertEol: true,   // handles both \n (fallback) and \r\n (PTY) correctly
      allowTransparency: false,
    });

    const fit = new FitAddon();
    term.loadAddon(fit);
    term.open(containerRef.current);
    requestAnimationFrame(() => { try { fit.fit(); } catch { } });
    termRef.current = term;
    fitRef.current = fit;

    // Welcome banner
    term.writeln('\x1b[38;5;240m# Smart Compiler — Interactive Terminal\x1b[0m');
    term.writeln('\x1b[38;5;240m# Press ▶ Run or Ctrl+Enter to compile & run.\x1b[0m');
    term.writeln('\x1b[38;5;240m# Ctrl+C to interrupt  ·  Ctrl+D to send EOF\x1b[0m');
    term.writeln('');

    // ── Input: local echo + forward to server PTY ───────────────────────
    term.onData((data) => {
      if (!runningRef.current) return;
      const ws = wsRef.current;
      if (!ws || ws.readyState !== WebSocket.OPEN) return;

      for (const ch of data) {
        const code = ch.codePointAt(0);
        if (code === 0x7f) {
          // Backspace
          if (localEchoRef.current.length > 0) {
            localEchoRef.current = localEchoRef.current.slice(0, -1);
            term.write('\b \b');
          }
        } else if (ch === '\r') {
          term.write('\r\n');
          localEchoRef.current += '\r\n';
        } else if (code >= 32 && code !== 127) {
          term.write(ch);
          localEchoRef.current += ch;
        }
      }
      ws.send(JSON.stringify({ type: 'stdin', data }));
    });

    // ── Resize: keep PTY dimensions in sync ──────────────────────────────
    term.onResize(({ cols, rows }) => {
      const ws = wsRef.current;
      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'resize', cols, rows }));
      }
    });

    // Resize observer — refit when container size changes
    const ro = new ResizeObserver(() => { try { fit.fit(); } catch { } });
    ro.observe(containerRef.current);

    return () => {
      ro.disconnect();
      term.dispose();
      termRef.current = null;
      fitRef.current = null;
      if (wsRef.current) {
        try { wsRef.current.close(); } catch {}
        wsRef.current = null;
      }
    };
  }, []);

  // ── Connect to WebSocket and run code ────────────────────────────────────────
  const connect = useCallback((wsUrl, code, runLanguage = null) => {
    const term = termRef.current;
    if (!term) return;

    const lang = runLanguage || selectedLanguage || 'c';

    // Close any existing connection cleanly without triggering stale error/close callbacks
    if (wsRef.current) {
      const oldWs = wsRef.current;
      wsRef.current = null;
      oldWs.onopen = null;
      oldWs.onmessage = null;
      oldWs.onerror = null;
      oldWs.onclose = null;
      try { oldWs.close(); } catch { }
    }

    runningRef.current = false;
    finishedRef.current = false;
    localEchoRef.current = '';
    outputBufRef.current = '';
    capturingRef.current = false;
    hadCompileErrorRef.current = false;

    // Reset terminal and show compile banner
    term.write('\x1bc');
    term.writeln('\x1b[38;5;240m# ─────────────────────────────────────────────\x1b[0m');
    const langLabel = LANGUAGE_META[lang]?.label || lang.toUpperCase();
    term.writeln(`\x1b[38;5;33m# Preparing & running ${langLabel}...\x1b[0m`);
    term.writeln('');
    onStatusChange?.('compiling');

    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onopen = () => {
      if (wsRef.current !== ws) return;
      // Token was already sent via the WS ticket during the
      // HTTP upgrade — no need to resend it here.
      ws.send(JSON.stringify({
        type: 'run',
        code,
        language: lang,
        localDate: toLocalDateStr(),
        cols: term.cols,
        rows: term.rows,
      }));
    };

    ws.onmessage = (event) => {
      if (wsRef.current !== ws) return;
      let msg;
      try { msg = JSON.parse(event.data); } catch { return; }

      switch (msg.type) {

        case 'status':
          if (msg.data === 'running') {
            term.writeln('\x1b[38;5;240m# ─────────────────────────────────────────────\x1b[0m');
            term.writeln('');
            runningRef.current = true;
            capturingRef.current = true; // start capturing program stdout now
            onStatusChange?.('running');
            term.focus();
          }
          break;

        // ── Primary output path: raw PTY bytes (stdout + stderr + echo) ──
        case 'output': {
          const rawData = msg.data;

          // Capture into history BEFORE deduplication — PTY already echoes user input
          // naturally interleaved with program output, so this matches the console exactly.
          if (capturingRef.current) {
            const clean = stripAnsi(rawData)
              .replace(/\r\n/g, '\n')
              .replace(/\r/g, '\n')
              // Remove terminal control remnants (e.g. bracketed-paste sequences)
              .replace(/\[\?2004[hl]/g, '')
              .replace(/\[\d*[A-Z]/g, '') // cursor movement leftovers
              ;
            outputBufRef.current += clean;
          }

          // Deduplicate local echo for visual display only
          let output = rawData;
          if (localEchoRef.current) {
            let matchLen = 0;
            while (
              matchLen < localEchoRef.current.length &&
              matchLen < output.length &&
              output[matchLen] === localEchoRef.current[matchLen]
            ) { matchLen++; }
            if (matchLen > 0) {
              output = output.slice(matchLen);
              localEchoRef.current = localEchoRef.current.slice(matchLen);
            } else {
              localEchoRef.current = '';
            }
          }
          if (output) term.write(output);
          break;
        }

        // ── Compile error: format GCC output with colours ─────────────
        case 'compile-error': {
          term.writeln('\x1b[1;31m\u2717 Compile Error\x1b[0m');
          term.writeln('');
          const errorLines = msg.data.split('\n');
          let errorOutputText = '';
          for (const line of errorLines) {
            if (!line.trim()) { term.writeln(''); continue; }
            if (line.includes(': error:'))        { term.writeln(`\x1b[31m${line}\x1b[0m`); errorOutputText += line + '\n'; }
            else if (line.includes(': warning:')) { term.writeln(`\x1b[33m${line}\x1b[0m`); errorOutputText += line + '\n'; }
            else if (line.includes(': note:'))    { term.writeln(`\x1b[36m${line}\x1b[0m`); errorOutputText += line + '\n'; }
            else                                  { term.writeln(line); errorOutputText += line + '\n'; }
          }
          term.writeln('');
          localEchoRef.current = '';
          runningRef.current = false;
          capturingRef.current = false;
          hadCompileErrorRef.current = true;  // suppress done footer
          finishedRef.current = true;
          onStatusChange?.('idle');
          onDone?.({ success: false, compileError: true, language: lang });
          // ── Bug tracker ──
          const compileDetails = classifyErrorDetails(msg.data, lang);
          dispatchBugEvent({
            type:      'compile-error',
            subtype:   compileDetails.subtype,
            rawMessage: compileDetails.rawMessage,
            timestamp: Date.now(),
            timeMs:    null,
            exitCode:  null,
            lineHint:  extractLineHintForLanguage(msg.data, lang),
            stderr:    msg.data ?? '',
            language:  lang,
          });
          // ── Compilation history ──
          compilationHistoryStore.record({
            code,
            filename:  activeFileName || (lang === 'java' ? 'Main.java' : lang === 'python' ? 'main.py' : 'main.c'),
            language:  lang,
            status:    'error',
            exitCode:  null,
            timeMs:    null,
            output:    errorOutputText.trim(),
            stdout:    '',           // no stdout for compile errors
            errorType: 'compile-error',
            killed:    false,
          });
          break;
        }

        case 'engine':
          break;

        // ── Program finished ──────────────────────────────────────────
        case 'done': {
          // If a compile-error was already handled, the server sends an extra 'done'
          // as a state-machine reset. Skip the display to avoid a confusing footer.
          if (hadCompileErrorRef.current) {
            hadCompileErrorRef.current = false;
            break;
          }

          const capturedStdout = outputBufRef.current;
          localEchoRef.current = '';
          runningRef.current = false;
          capturingRef.current = false;
          outputBufRef.current = '';
          const { exitCode, timeMs, killed, signal, stderr } = msg;
          const combinedRuntimeOut = `${stderr || ''}\n${capturedStdout}`;
          const hasSignalCrash = Boolean(signal && signal !== 0 && signal !== '0');
          const hasFatalRuntime = !killed && hasFatalRuntimeOutput(combinedRuntimeOut);
          const effectiveExitCode = (exitCode === 0 && (hasSignalCrash || hasFatalRuntime)) ? 1 : exitCode;
          const isSuccess = (effectiveExitCode === 0) && !killed && !hasSignalCrash && !hasFatalRuntime;

          term.writeln('');
          term.writeln('');
          if (killed) {
            term.writeln('\x1b[1;33m\u23f1  Program killed \u2014 Time Limit Exceeded (30 s)\x1b[0m');
          } else if (isSuccess) {
            term.writeln('\x1b[1;32m\u2713  Program finished with exit code 0\x1b[0m');
          } else {
            const sigSuffix = hasSignalCrash ? ` (${signal})` : '';
            term.writeln(`\x1b[1;31m\u2717  Program finished with exit code ${effectiveExitCode ?? 1}${sigSuffix}\x1b[0m`);
          }
          term.writeln(`\x1b[38;5;240m   Elapsed: ${timeMs} ms\x1b[0m`);

          finishedRef.current = true;
          onStatusChange?.('idle');
          onDone?.({ success: isSuccess, exitCode: effectiveExitCode, timeMs, killed, signal: signal ?? null, language: lang });

          // ── Bug tracker ──
          // IMPORTANT: Check success FIRST — a slow interactive program that finishes
          // cleanly (exitCode 0, not killed, no signal/crash) must never be recorded as TLE.
          let runtimeSubtype;
          let rtRawMsg = extractRawMessage(stderr || capturedStdout);
          if (isSuccess) {
            // Program succeeded — regardless of how long it took
            runtimeSubtype = 'Successful Run';
            rtRawMsg = '';
          } else if (killed) {
            // Server explicitly killed the process (kill signal or timer)
            runtimeSubtype = 'Infinite Loop / TLE';
            rtRawMsg = 'Time Limit Exceeded';
          } else {
            const signalStr = String(signal ?? '').toUpperCase();
            if (lang === 'python') {
              const det = classifyErrorDetails(combinedRuntimeOut, 'python');
              runtimeSubtype = det.subtype;
              rtRawMsg = det.rawMessage || rtRawMsg;
            } else if (lang === 'java') {
              const det = classifyErrorDetails(combinedRuntimeOut, 'java');
              runtimeSubtype = det.subtype;
              rtRawMsg = det.rawMessage || rtRawMsg;
            } else if (
              signalStr === 'SIGFPE' ||
              signalStr === 'SIGILL' ||
              effectiveExitCode === 136 ||
              effectiveExitCode === 132 ||
              /division by zero|floating point exception|arithmetic exception|integer-divide-by-zero|float-divide-by-zero/i.test(combinedRuntimeOut)
            ) {
              runtimeSubtype = 'Zero Division Error';
              rtRawMsg = rtRawMsg || 'Runtime Error: Division by zero / arithmetic exception';
            } else if (
              /Segmentation fault/i.test(combinedRuntimeOut) ||
              effectiveExitCode === 139 ||
              signalStr === 'SIGSEGV'
            ) {
              runtimeSubtype = 'Segmentation Fault';
              rtRawMsg = rtRawMsg || 'Segmentation fault';
            } else {
              const det = classifyErrorDetails(combinedRuntimeOut, lang);
              runtimeSubtype = det.subtype === 'Compilation Error' ? 'Runtime Crash' : det.subtype;
              rtRawMsg = det.rawMessage || rtRawMsg || 'Runtime Crash';
            }
          }
          dispatchBugEvent({
            type:      'runtime',
            subtype:   runtimeSubtype,
            rawMessage: rtRawMsg,
            timestamp: Date.now(),
            timeMs:    timeMs ?? null,
            exitCode:  effectiveExitCode ?? null,
            lineHint:  extractLineHintForLanguage(combinedRuntimeOut, lang),
            stderr:    stderr ?? '',
            language:  lang,
          });

          // ── Compilation history — never mark crashing/invalid runs as Success ──
          const recordedOutput = capturedStdout.trim() || (!isSuccess ? (stderr || rtRawMsg || '').trim() : '');
          compilationHistoryStore.record({
            code,
            filename:  activeFileName || (lang === 'java' ? 'Main.java' : lang === 'python' ? 'main.py' : 'main.c'),
            language:  lang,
            status:    isSuccess ? 'success' : 'error',
            exitCode:  effectiveExitCode ?? null,
            timeMs:    timeMs ?? null,
            stdout:    recordedOutput,
            output:    recordedOutput,
            errorType: isSuccess ? null : (killed ? 'infinite-loop' : 'runtime'),
            killed:    killed ?? false,
          });
          break;
        }

        // ── Unexpected server error ───────────────────────────────────
        case 'error':
          term.writeln('');
          term.writeln(`\x1b[1;31m✗  Error: ${msg.data}\x1b[0m`);
          localEchoRef.current = '';
          runningRef.current = false;
          capturingRef.current = false;
          finishedRef.current = true;
          onStatusChange?.('idle');
          onDone?.({ success: false, error: msg.data, language: lang });
          break;

        default:
          break;
      }
    };

    ws.onerror = () => {
      if (wsRef.current !== ws) return;
      term.writeln('');
      term.writeln('\x1b[1;31m✗  WebSocket connection failed.\x1b[0m');
      term.writeln('\x1b[38;5;240m   Please wait a moment and try running again.\x1b[0m');
      runningRef.current = false;
      capturingRef.current = false;
      finishedRef.current = true;
      onStatusChange?.('idle');
    };

    ws.onclose = () => {
      if (wsRef.current !== ws) return;
      wsRef.current = null;
      if (!finishedRef.current) {
        term.writeln('');
        term.writeln('\x1b[38;5;240m[Connection closed]\x1b[0m');
        runningRef.current = false;
        capturingRef.current = false;
        finishedRef.current = true;
        onStatusChange?.('idle');
      }
    };
  }, [onStatusChange, onDone, selectedLanguage, activeFileName]);

  // ── Show pre-connect error (e.g. rate limit / auth ticket failure) ─────────
  const showError = useCallback((message) => {
    const term = termRef.current;
    if (!term) return;
    term.writeln('');
    term.writeln(`\x1b[1;31m✗  ${message}\x1b[0m`);
    finishedRef.current = true;
    runningRef.current = false;
    capturingRef.current = false;
    onStatusChange?.('idle');
  }, [onStatusChange]);

  // ── Kill running process ─────────────────────────────────────────────────
  const kill = useCallback(() => {
    const ws = wsRef.current;
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'kill' }));
    }
    const term = termRef.current;
    if (term && runningRef.current) {
      term.writeln('');
      term.writeln('\x1b[1;33m[Killed by user]\x1b[0m');
    }
    localEchoRef.current = '';
    runningRef.current = false;
    capturingRef.current = false;
    finishedRef.current = true;
    onStatusChange?.('idle');
  }, [onStatusChange]);

  // ── Clear terminal ───────────────────────────────────────────────────────
  const clear = useCallback(() => {
    const term = termRef.current;
    if (!term) return;
    term.write('\x1bc');
    term.writeln('\x1b[38;5;240m# Smart Compiler — Interactive Terminal\x1b[0m');
    term.writeln('\x1b[38;5;240m# Press ▶ Run or Ctrl+Enter to compile & run.\x1b[0m');
    term.writeln('\x1b[38;5;240m# Ctrl+C to interrupt  ·  Ctrl+D to send EOF\x1b[0m');
    term.writeln('');
  }, []);

  // ── Expose API to parent ─────────────────────────────────────────────────
  useImperativeHandle(ref, () => ({
    connect,
    showError,
    kill,
    clear,
    focus: () => termRef.current?.focus(),
  }), [connect, showError, kill, clear]);

  // ── Mobile stdin bar state ───────────────────────────────────────────────
  const [mobileInput, setMobileInput] = useState('');

  const handleMobileInputSend = useCallback(() => {
    const ws = wsRef.current;
    const term = termRef.current;
    if (!ws || ws.readyState !== WebSocket.OPEN || !runningRef.current) return;

    const line = mobileInput;
    setMobileInput('');

    // Echo the typed line + newline to the terminal display
    term.writeln(line);

    // Send to server PTY as if the user pressed Enter
    ws.send(JSON.stringify({ type: 'stdin', data: line + '\r' }));
  }, [mobileInput]);

  const handleMobileInputKeyDown = useCallback((e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleMobileInputSend();
    }
  }, [handleMobileInputSend]);

  const handleMobileCtrlC = useCallback(() => {
    const ws = wsRef.current;
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    ws.send(JSON.stringify({ type: 'stdin', data: '\x03' }));
  }, []);

  return (
    <div className={styles.wrapper}>
      <div ref={containerRef} className={styles.terminal} />
      {/* ── Mobile stdin input bar ─────────────────────────────────────────
          Only visible on mobile (≤768px). Gives touch users a native input
          field for interactive programs (scanf, gets, etc.) since xterm.js
          virtual keyboard handling is unreliable on mobile browsers.
          On desktop this is hidden via CSS — xterm.js handles all input.
      ──────────────────────────────────────────────────────────────────── */}
      <div className={styles.mobileInputBar}>
        <button
          className={styles.mobileCtrlC}
          onClick={handleMobileCtrlC}
          title="Send Ctrl+C (interrupt)"
          aria-label="Send Ctrl+C"
        >
          ⌃C
        </button>
        <input
          className={styles.mobileStdinInput}
          type="text"
          value={mobileInput}
          onChange={(e) => setMobileInput(e.target.value)}
          onKeyDown={handleMobileInputKeyDown}
          placeholder="Type stdin input…"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label="Terminal input"
        />
        <button
          className={styles.mobileInputSend}
          onClick={handleMobileInputSend}
          aria-label="Send input"
        >
          ↵
        </button>
      </div>
    </div>
  );
});

export default TerminalPane;

