import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { compilationHistoryStore, MAX_ENTRIES } from '../compilationHistory.js';
import { LANGUAGE_META } from '../constants.js';
import { highlightCode } from '../highlight.js';
import DOMPurify from 'dompurify';
import styles from './CompilationHistoryPanel.module.css';

// ── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(ts) {
  const d = new Date(ts);
  return d.toLocaleString('en-US', {
    month: 'numeric', day: 'numeric', year: 'numeric',
    hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true,
  });
}

// Strip ANSI / VT100 escape sequences (fixes garbage like Ø[?9001h in stored output)
function stripAnsi(str) {
  if (!str) return str;
  return str
    .replace(/\x1b\[[\x30-\x3f]*[\x20-\x2f]*[\x40-\x7e]/g, '') // CSI sequences
    .replace(/\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)/g, '')          // OSC sequences
    .replace(/\x1b[^\[\]]/g, '')                                 // other ESC sequences
    .replace(/\x1b/g, '');                                       // stray ESC chars
}

// Keep output to a sane preview length
const MAX_PREVIEW_CHARS = 600;

// ── C syntax highlighter (regex-based, no lib) ───────────────────────────────

function escapeHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Use RegExp constructors to avoid oxc/Vite JSX parse issues with complex regex literals
const C_KEYWORDS = new RegExp(
  '\\b(auto|break|case|const|continue|default|do|else|enum|extern|for|goto|if|inline|register|restrict|return|sizeof|static|struct|switch|typedef|union|volatile|while)\\b',
  'g'
);
const C_TYPES = new RegExp(
  '\\b(char|double|float|int|long|short|signed|unsigned|void)\\b',
  'g'
);
const C_PREPROC = new RegExp(
  '(^\\s*#(?:include|define|undef|ifdef|ifndef|endif|elif|pragma|error|warning)[^\\n]*)',
  'gm'
);
// After escapeHtml, double-quotes become &quot; so match that
const C_STRING = new RegExp(
  '(&quot;(?:[^&]|&(?!quot;))*&quot;)',
  'g'
);
const C_NUMBER = new RegExp(
  '\\b(0x[0-9a-fA-F]+|\\d+(?:\\.\\d+)?(?:[eE][+\\-]?\\d+)?[uUlLfF]*)\\b',
  'g'
);
// Block comments (/* */) only — line comments handled separately line-by-line
const C_BLOCK_COMMENT = new RegExp(
  '(/\\*(?:[^*]|\\*(?!/))*\\*/)',
  'g'
);
const C_LINE_COMMENT = new RegExp(
  '(//[^\\n]*)',
  'g'
);
const C_FUNC = new RegExp(
  '\\b([a-zA-Z_][a-zA-Z0-9_]*)(?=\\s*\\()',
  'g'
);

function highlightC(rawLine) {
  let s = escapeHtml(rawLine);
  // 1. Block comments first (rare in a single line but handle it)
  s = s.replace(C_BLOCK_COMMENT, m => `<span class="hl-comment">${m}</span>`);
  // 2. Line comments — everything after // is comment, stop other replacements
  const lcIdx = s.indexOf('//');
  let commentSuffix = '';
  if (lcIdx !== -1) {
    commentSuffix = `<span class="hl-comment">${s.slice(lcIdx)}</span>`;
    s = s.slice(0, lcIdx);
  }
  // 3. Strings
  s = s.replace(C_STRING,   m => `<span class="hl-string">${m}</span>`);
  // 4. Preprocessor directives
  s = s.replace(C_PREPROC,  m => `<span class="hl-preproc">${m}</span>`);
  // 5. Types (before keywords so "unsigned int" both get styled)
  s = s.replace(C_TYPES,    m => `<span class="hl-type">${m}</span>`);
  // 6. Keywords
  s = s.replace(C_KEYWORDS, m => `<span class="hl-keyword">${m}</span>`);
  // 7. Numbers
  s = s.replace(C_NUMBER,   m => `<span class="hl-number">${m}</span>`);
  // 8. Function names
  s = s.replace(C_FUNC,     (_, fn) => `<span class="hl-func">${fn}</span>`);
  return s + commentSuffix;
}

// ── Status badge ─────────────────────────────────────────────────────────────

function StatusBadge({ entry }) {
  if (entry.killed) {
    return (
      <span className={styles.badgeTLE}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <circle cx="6" cy="6" r="5.5" stroke="#d97706" strokeWidth="1"/>
          <path d="M6 3v3.5l2 1.5" stroke="#d97706" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Infinite Loop
      </span>
    );
  }
  if (entry.status === 'success') {
    return (
      <span className={styles.badgeSuccess}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <circle cx="6" cy="6" r="5.5" stroke="#059669" strokeWidth="1"/>
          <path d="M3.5 6l2 2 3-3" stroke="#059669" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Success
      </span>
    );
  }
  return (
    <span className={styles.badgeError}>
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <circle cx="6" cy="6" r="5.5" stroke="#ef4444" strokeWidth="1"/>
        <path d="M4 4l4 4M8 4l-4 4" stroke="#ef4444" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
      Error
    </span>
  );
}

// ── Infinite loop output display ──────────────────────────────────────────────

function InfiniteLoopOutput() {
  return (
    <div className={styles.tleOutput}>
      <div className={styles.tleHeader}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="6" stroke="#d97706" strokeWidth="1.3"/>
          <path d="M7 3.5v4l2.5 1.5" stroke="#d97706" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Program ran indefinitely (killed at 30s)
      </div>
      <div className={styles.tleDotsRow}>
        <span className={`${styles.tleDot} ${styles.tleDot1}`} />
        <span className={`${styles.tleDot} ${styles.tleDot2}`} />
        <span className={`${styles.tleDot} ${styles.tleDot3}`} />
      </div>
      <p className={styles.tleTip}>
        Common causes: missing loop increment, off-by-one in condition, or unintentional <code>while(1)</code>
      </p>
    </div>
  );
}

// ── Output display ────────────────────────────────────────────────────────────

function OutputSection({ entry, maximized }) {
  const [showAll, setShowAll] = useState(false);
  const stdout = stripAnsi(entry.stdout ?? entry.output ?? '');

  // Infinite loop — special display
  if (entry.killed) {
    return (
      <div className={styles.outputSection}>
        <div className={styles.outputLabelRow}>
          <span className={styles.outputLabel}>Output</span>
        </div>
        <InfiniteLoopOutput />
      </div>
    );
  }

  // Compile error — show GCC messages
  if (entry.errorType === 'compile-error') {
    const lines = stdout.split('\n').filter(Boolean);
    return (
      <div className={styles.outputSection}>
        <div className={styles.outputLabelRow}>
          <span className={styles.outputLabel}>Compiler Output</span>
          <span className={styles.outputLineCount}>{lines.length} lines</span>
        </div>
        <div className={styles.compileErrorBlock}>
          {lines.slice(0, maximized ? 999 : 12).map((line, i) => {
            let cls = styles.errLineNeutral;
            if (line.includes(': error:'))   cls = styles.errLineError;
            else if (line.includes(': warning:')) cls = styles.errLineWarning;
            else if (line.includes(': note:'))    cls = styles.errLineNote;
            return (
              <div key={i} className={`${styles.errLine} ${cls}`}>
                {line.includes(': error:') && <span className={styles.errPill}>error</span>}
                {line.includes(': warning:') && <span className={styles.warnPill}>warn</span>}
                {line}
              </div>
            );
          })}
          {!maximized && lines.length > 12 && (
            <button className={styles.showMoreBtn} onClick={() => setShowAll(v => !v)}>
              {showAll ? '▲ Show less' : `▼ ${lines.length - 12} more lines`}
            </button>
          )}
        </div>
      </div>
    );
  }

  // Runtime output — stdout
  if (!stdout) {
    return (
      <div className={styles.outputSection}>
        <div className={styles.outputLabelRow}>
          <span className={styles.outputLabel}>Output</span>
        </div>
        <div className={styles.outputEmpty}>No output produced</div>
      </div>
    );
  }

  const isLong = stdout.length > MAX_PREVIEW_CHARS;
  const displayText = (!maximized && isLong && !showAll)
    ? stdout.slice(0, MAX_PREVIEW_CHARS)
    : stdout;

  return (
    <div className={styles.outputSection}>
      <div className={styles.outputLabelRow}>
        <span className={styles.outputLabel}>Output</span>
        {entry.status === 'success' && (
          <span className={styles.outputSuccessTag}>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
              <path d="M2 5l2.5 2.5 4-4" stroke="#059669" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            exit 0
          </span>
        )}
        {entry.status === 'error' && entry.exitCode != null && (
          <span className={styles.outputErrorTag}>exit {entry.exitCode}</span>
        )}
      </div>
      <div className={`${styles.stdoutBlock} ${entry.status === 'error' ? styles.stdoutBlockError : ''}`}>
        {displayText.split('\n').map((line, i) => (
          <div key={i} className={styles.stdoutLine}>
            <span className={styles.stdoutText}>{line}</span>
          </div>
        ))}
        {!maximized && isLong && (
          <button className={styles.showMoreBtn} onClick={() => setShowAll(v => !v)}>
            {showAll ? '▲ Collapse' : `▼ Show full output (${stdout.split('\n').length} lines)`}
          </button>
        )}
      </div>
    </div>
  );
}

// ── Maximize modal ────────────────────────────────────────────────────────────

function MaximizeModal({ entry, onClose, onLoadInEditor, onDelete }) {
  const [copied, setCopied] = useState(false);

  // ESC to close
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(entry.code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [entry.code]);

  const codeLines = entry.code.split('\n');

  return (
    <div className={styles.modalOverlay} onClick={onClose} role="dialog" aria-modal="true" aria-label="Compilation detail">
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        {/* Modal header */}
        <div className={styles.modalHeader}>
          <div className={styles.modalTitleRow}>
            <StatusBadge entry={entry} />
            <span className={styles.modalDate}>{formatDate(entry.timestamp)}</span>
            {entry.timeMs != null && (
              <span className={styles.modalTimeBadge}>⏱ {entry.timeMs} ms</span>
            )}
          </div>
          <div className={styles.modalActions}>
            <button className={styles.modalCopyBtn} onClick={handleCopy}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="5" y="5" width="9" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
                <path d="M3 11H2a1 1 0 01-1-1V2a1 1 0 011-1h8a1 1 0 011 1v1" stroke="currentColor" strokeWidth="1.4"/>
              </svg>
              {copied ? 'Copied!' : 'Copy Code'}
            </button>
            <button className={styles.modalLoadBtn} onClick={() => { onLoadInEditor(entry.code); onClose(); }}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2 2h5v2H4v8h8v-3h2v5H2V2z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
                <path d="M9 2h5v5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M14 2L8 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
              </svg>
              Load in Editor
            </button>
            <button
              className={styles.modalDeleteBtn}
              onClick={() => { onDelete(entry.id); onClose(); }}
              title="Delete this entry"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2 4h12M5 4V2h6v2M6 7v5M10 7v5M3 4l1 9h8l1-9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className={styles.modalCloseBtn} onClick={onClose} aria-label="Close">×</button>
          </div>
        </div>

        {/* Modal body: split — code left, output right */}
        <div className={styles.modalBody}>
          {/* Code pane */}
          <div className={styles.modalCodePane}>
            <div className={styles.modalPaneHeader}>
              <span className={styles.modalPaneTitle}>
                {entry.filename ? `Source Code (${entry.filename})` : 'Source Code'}
              </span>
              <span className={styles.modalLineCount}>{codeLines.length} lines</span>
            </div>
            <div className={styles.modalCodeScroll}>
              <div className={styles.modalCodeGutter}>
                {codeLines.map((_, i) => (
                  <div key={i} className={styles.modalGutterNum}>{i + 1}</div>
                ))}
              </div>
              <pre className={styles.modalCodePre}>{entry.code}</pre>
            </div>
          </div>

          {/* Divider */}
          <div className={styles.modalDivider} />

          {/* Output pane */}
          <div className={styles.modalOutputPane}>
            <div className={styles.modalPaneHeader}>
              <span className={styles.modalPaneTitle}>
                {entry.errorType === 'compile-error' ? 'Compiler Output' : 'Program Output'}
              </span>
            </div>
            <div className={styles.modalOutputScroll}>
              <OutputSection entry={entry} maximized={true} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Run summaries ─────────────────────────────────────────────────────────────

/** 'tle' | 'pass' | 'compile' | 'runtime' */
function runKind(entry) {
  if (entry.killed) return 'tle';
  if (entry.status === 'success') return 'pass';
  return entry.errorType === 'compile-error' ? 'compile' : 'runtime';
}

const KIND_LABEL = { pass: 'Passed', compile: 'Compile error', runtime: 'Runtime error', tle: 'Timed out' };

function outputText(entry) {
  return stripAnsi(entry.stdout ?? entry.output ?? '') || '';
}

/** One plain-language line describing what happened in this run. */
function summarizeRun(entry) {
  const kind = runKind(entry);
  const lines = outputText(entry).split('\n').map(l => l.trim()).filter(Boolean);
  if (kind === 'tle') return 'Program kept running and was stopped (possible infinite loop)';
  // Last line is usually the result ("Factorial of 5 is 120"); the first is often an input prompt.
  if (kind === 'pass') return lines[lines.length - 1] || 'Ran successfully with no output';
  if (kind === 'compile') {
    const err = lines.find(l => /\berror\b/i.test(l) && !/^\d+ errors?$/i.test(l))
      || lines.find(l => /\w+Error\b/.test(l)) || lines[0];
    if (!err) return 'Did not compile';
    return err
      .replace(/^.*?\.(?:java|c|cpp|h|py):\d+(?::\d+)?:\s*/i, '')
      .replace(/^(?:fatal\s+)?error:\s*/i, '')
      .replace(/^error:\s*/i, '') || err;
  }
  const exc = lines.find(l => /\b\w+(?:Exception|Error)\b/.test(l) && !/^\s*at\s/.test(l) && !/^File\s/.test(l));
  if (exc) {
    const m = exc.match(/([\w.]*?(\w+(?:Exception|Error)))(:\s*.*)?$/);
    if (m) return `${m[2]}${m[3] || ''}`.trim();
    return exc;
  }
  const sig = lines.find(l => /segmentation fault|floating point exception|aborted|core dumped/i.test(l));
  if (sig) return sig;
  return entry.exitCode != null ? `Exited with code ${entry.exitCode}` : 'Program failed';
}

/** Line number of the error in the student's code, when the output names one. */
function errorLineOf(entry) {
  const kind = runKind(entry);
  if (kind === 'pass' || kind === 'tle') return null;
  const text = outputText(entry);
  const m = text.match(/\.(?:java|c|cpp|py):(\d+)(?::\d+)?:\s*(?:fatal\s+)?error/i)
    || text.match(/\((?:\w+)\.java:(\d+)\)/)
    || text.match(/File "[^"]*", line (\d+)/)
    || text.match(/\.(?:java|c|cpp|py):(\d+)/i);
  if (!m) return null;
  const n = Number(m[1]);
  const total = (entry.code || '').split('\n').length;
  return n >= 1 && n <= total ? n : null;
}

function dayLabel(ts) {
  const d = new Date(ts);
  const today = new Date();
  const startOf = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const diffDays = Math.round((startOf(today) - startOf(d)) / 86400000);
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

function clockLabel(ts) {
  return new Date(ts).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

function durationLabel(ms) {
  if (ms == null) return null;
  return ms >= 1000 ? `${(ms / 1000).toFixed(ms >= 10000 ? 0 : 1)} s` : `${ms} ms`;
}

// ── Icons ────────────────────────────────────────────────────────────────────

function KindIcon({ kind }) {
  if (kind === 'pass') {
    return (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    );
  }
  if (kind === 'tle') {
    return (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.7"/>
        <path d="M8 4.8V8l2.2 1.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    );
  }
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

function Chevron({ open }) {
  return (
    <svg className={`${styles.rowChevron} ${open ? styles.rowChevronOpen : ''}`} width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// ── Code preview (with error line highlighted) ───────────────────────────────

function CodePreview({ entry, errorLine }) {
  const lines = (entry.code || '').split('\n');
  const scrollRef = useRef(null);
  useEffect(() => {
    if (!errorLine || !scrollRef.current) return;
    const row = scrollRef.current.querySelector(`[data-line="${errorLine}"]`);
    if (row) scrollRef.current.scrollTop = Math.max(0, row.offsetTop - 48);
  }, [errorLine]);
  return (
    <div className={styles.previewCode}>
      <div className={styles.previewCodeBar}>
        <span className={styles.previewFile}>
          {entry.filename || LANGUAGE_META[entry.language]?.defaultFile || 'main'}
        </span>
        <span className={styles.previewMeta}>
          {lines.length} lines{errorLine ? ` · error on line ${errorLine}` : ''}
        </span>
      </div>
      <div className={styles.previewCodeScroll} ref={scrollRef}>
        <table className={styles.codeTable}>
          <tbody>
            {lines.map((line, i) => (
              <tr key={i} data-line={i + 1} className={`${styles.codeLine} ${errorLine === i + 1 ? styles.codeLineError : ''}`}>
                <td className={styles.codeLineNum}>{i + 1}</td>
                <td
                  className={styles.codeLineContent}
                  dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(highlightCode(line, entry.language) || '\u00a0') }}
                />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── One run in the list ──────────────────────────────────────────────────────

function HistoryRow({ entry, open, onToggle, onLoadInEditor, onDelete }) {
  const [maximized, setMaximized] = useState(false);
  const [copied, setCopied] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const kind = runKind(entry);
  const summary = summarizeRun(entry);
  const errorLine = errorLineOf(entry);
  const duration = kind === 'tle' ? null : durationLabel(entry.timeMs);
  const lineCount = (entry.code || '').split('\n').length;
  const panelId = `history-run-${entry.id}`;

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(entry.code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }, [entry.code]);

  return (
    <li className={`${styles.row} ${styles['row_' + kind]} ${open ? styles.rowOpen : ''}`}>
      <button
        type="button"
        className={styles.rowHead}
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
      >
        <span className={`${styles.kindIcon} ${styles['kind_' + kind]}`} role="img" aria-label={KIND_LABEL[kind]} title={KIND_LABEL[kind]}><KindIcon kind={kind} /></span>
        <span className={styles.rowMain}>
          <span className={styles.rowSummary} title={summary}>{summary}</span>
          <span className={styles.rowMeta}>
            {errorLine && <>line {errorLine}<span className={styles.metaDot} /></>}
            {lineCount} lines
            {duration && <><span className={styles.metaDot} />{duration}</>}
          </span>
        </span>
        <span className={styles.rowTime} title={formatDate(entry.timestamp)}>{clockLabel(entry.timestamp)}</span>
        <Chevron open={open} />
      </button>

      {open && (
        <div className={styles.rowBody} id={panelId}>
          <CodePreview entry={entry} errorLine={errorLine} />
          <OutputSection entry={entry} maximized={false} />
          <div className={styles.rowActions}>
            <button type="button" className={styles.actPrimary} onClick={() => onLoadInEditor(entry.code)}>
              <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M3 3h6v2H5v10h10v-4h2v6H3V3z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/>
                <path d="M11 3h6v6M17 3l-7 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Load in Editor
            </button>
            <button type="button" className={styles.actGhost} onClick={handleCopy}>
              {copied ? 'Copied' : 'Copy code'}
            </button>
            <button type="button" className={styles.actGhost} onClick={() => setMaximized(true)}>
              Full view
            </button>
            <span className={styles.actSpacer} />
            <button
              type="button"
              className={`${styles.actDanger} ${confirmDelete ? styles.actDangerConfirm : ''}`}
              onClick={() => (confirmDelete ? onDelete(entry.id) : setConfirmDelete(true))}
              onBlur={() => setConfirmDelete(false)}
              aria-label={confirmDelete ? 'Confirm delete this run' : 'Delete this run'}
            >
              {confirmDelete ? 'Delete?' : (
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M2 4h12M5 4V2h6v2M6 7v5M10 7v5M3 4l1 9h8l1-9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
        </div>
      )}

      {maximized && (
        <MaximizeModal
          entry={entry}
          onClose={() => setMaximized(false)}
          onLoadInEditor={onLoadInEditor}
          onDelete={onDelete}
        />
      )}
    </li>
  );
}

// ── Main Panel ────────────────────────────────────────────────────────────────

export default function CompilationHistoryPanel({ onClose, onLoadInEditor, selectedLanguage = 'c' }) {
  const [entries, setEntries]       = useState(() => compilationHistoryStore.getAll(selectedLanguage));
  const [closing, setClosing]       = useState(false);
  const [search, setSearch]         = useState('');
  const [filter, setFilter]         = useState('all');
  const [sort,   setSort]           = useState('newest');
  const [confirmClear, setConfirmClear] = useState(false);
  // Every run is shown open (code visible); this tracks the ones the user collapsed.
  const [closedIds, setClosedIds]   = useState(() => new Set());
  const confirmTimerRef = useRef(null);

  // Sync entries when selectedLanguage changes
  useEffect(() => {
    setEntries(compilationHistoryStore.getAll(selectedLanguage));
  }, [selectedLanguage]);

  useEffect(() => {
    const unsub = compilationHistoryStore.subscribe(() => {
      setEntries(compilationHistoryStore.getAll(selectedLanguage));
    });
    return unsub;
  }, [selectedLanguage]);

  const handleClose = useCallback(() => {
    setClosing(true);
    setTimeout(onClose, 270);
  }, [onClose]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') handleClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleClose]);

  const handleDelete = useCallback((id) => {
    compilationHistoryStore.delete(id, selectedLanguage);
  }, [selectedLanguage]);

  const handleClearAll = useCallback(() => {
    if (!confirmClear) {
      setConfirmClear(true);
      clearTimeout(confirmTimerRef.current);
      confirmTimerRef.current = setTimeout(() => setConfirmClear(false), 3000);
      return;
    }
    compilationHistoryStore.clearAll(selectedLanguage);
    setConfirmClear(false);
  }, [confirmClear, selectedLanguage]);

  const handleLoadInEditor = useCallback((code) => {
    onLoadInEditor?.(code);
    handleClose();
  }, [onLoadInEditor, handleClose]);

  const toggleOpen = useCallback((id) => {
    setClosedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }, []);

  const filtered = useMemo(() => {
    let res = entries;
    if (filter === 'success') res = res.filter(e => e.status === 'success' && !e.killed);
    else if (filter === 'error') res = res.filter(e => e.status === 'error' || e.killed);
    if (search.trim()) {
      const q = search.toLowerCase();
      res = res.filter(e =>
        e.code.toLowerCase().includes(q) ||
        (e.stdout ?? e.output ?? '').toLowerCase().includes(q)
      );
    }
    if (sort === 'oldest') res = [...res].reverse();
    return res;
  }, [entries, filter, search, sort]);

  // Group consecutive runs by day (works for both sort orders).
  const groups = useMemo(() => {
    const out = [];
    for (const e of filtered) {
      const label = dayLabel(e.timestamp);
      const last = out[out.length - 1];
      if (last && last.label === label) last.items.push(e);
      else out.push({ label, items: [e] });
    }
    return out;
  }, [filtered]);

  const successCount = entries.filter(e => e.status === 'success' && !e.killed).length;
  const errorCount   = entries.filter(e => e.status === 'error' || e.killed).length;
  const passRate     = entries.length > 0 ? Math.round((successCount / entries.length) * 100) : 0;
  const langLabel    = LANGUAGE_META[selectedLanguage]?.label || selectedLanguage.toUpperCase();

  return (
    <>
      <div className={styles.backdrop} onClick={handleClose} aria-hidden="true" />

      <aside
        className={`${styles.panel} ${styles.panelV2} ${closing ? styles.panelClosing : ''}`}
        role="dialog"
        aria-label="Compilation History"
        aria-modal="true"
      >
        {/* ── Header ─────────────────────────────────────── */}
        <div className={styles.v2Header}>
          <div className={styles.v2TitleBlock}>
            <div className={styles.v2TitleRow}>
              <h2 className={styles.v2Title}>Run History</h2>
              <span className={styles.v2LangChip}>{langLabel}</span>
            </div>
            <span className={styles.v2Subtitle}>Every time you press Run, it is saved here on this device.</span>
          </div>
          <button
            className={styles.v2CloseBtn}
            onClick={handleClose}
            aria-label="Close"
            id="history-close-btn"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {entries.length > 0 && (
          <>
            {/* ── Summary ────────────────────────────────────── */}
            <div className={styles.v2Stats}>
              <div className={styles.v2Stat}>
                <span className={styles.v2StatVal}>{entries.length}</span>
                <span className={styles.v2StatLabel}>Runs</span>
              </div>
              <div className={styles.v2Stat}>
                <span className={`${styles.v2StatVal} ${styles.v2StatPass}`}>{successCount}</span>
                <span className={styles.v2StatLabel}>Passed</span>
              </div>
              <div className={styles.v2Stat}>
                <span className={`${styles.v2StatVal} ${styles.v2StatFail}`}>{errorCount}</span>
                <span className={styles.v2StatLabel}>Failed</span>
              </div>
              <div className={styles.v2RateBlock}>
                <div className={styles.v2RateTop}>
                  <span className={styles.v2StatLabel}>Pass rate</span>
                  <span className={styles.v2RateVal}>{passRate}%</span>
                </div>
                <div className={styles.v2RateTrack} role="img" aria-label={`${passRate}% of runs passed`}>
                  <div className={styles.v2RateFill} style={{ width: `${passRate}%` }} />
                </div>
              </div>
            </div>

            {/* ── Search + Filter + Sort ─────────────────────── */}
            <div className={styles.v2Toolbar}>
              <div className={styles.searchInputWrapper}>
                <svg className={styles.searchIcon} width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <input
                  className={styles.searchInput}
                  type="text"
                  placeholder="Search code or output..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  aria-label="Search compilations"
                />
                {search && (
                  <button className={styles.searchClear} onClick={() => setSearch('')} aria-label="Clear search">×</button>
                )}
              </div>
              <div className={styles.v2FilterRow}>
                <div className={styles.v2Segmented} role="group" aria-label="Filter runs">
                  {[
                    { key: 'all',     label: 'All',    count: entries.length },
                    { key: 'success', label: 'Passed', count: successCount },
                    { key: 'error',   label: 'Failed', count: errorCount },
                  ].map(f => (
                    <button
                      key={f.key}
                      type="button"
                      className={`${styles.v2Seg} ${filter === f.key ? styles.v2SegActive : ''}`}
                      aria-pressed={filter === f.key}
                      onClick={() => setFilter(f.key)}
                    >
                      {f.label}<span className={styles.v2SegCount}>{f.count}</span>
                    </button>
                  ))}
                </div>
                <select
                  className={styles.sortSelect}
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                  aria-label="Sort order"
                >
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                </select>
              </div>
            </div>
          </>
        )}

        {/* ── Body ───────────────────────────────────────── */}
        <div className={styles.panelBody}>
          {entries.length === 0 ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>
                <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
                  <circle cx="26" cy="26" r="22" fill="#f0fdf4" stroke="#a7f3d0" strokeWidth="1.5"/>
                  <circle cx="26" cy="26" r="16" fill="none" stroke="#10b981" strokeWidth="1.4"/>
                  <path d="M26 14v13l6 4" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="26" cy="26" r="2" fill="#10b981"/>
                </svg>
              </div>
              <p className={styles.emptyTitle}>No {langLabel} runs yet</p>
              <p className={styles.emptySub}>
                Write a {langLabel} program and press Run.<br/>
                Each run will appear here.
              </p>
            </div>
          ) : filtered.length === 0 ? (
            <div className={styles.emptyState}>
              <p className={styles.emptyTitle}>No matching runs</p>
              <p className={styles.emptySub}>Try a different search or filter.</p>
            </div>
          ) : (
            groups.map(g => (
              <section key={g.label + g.items[0].id} className={styles.v2Group} aria-label={g.label}>
                <h3 className={styles.v2GroupTitle}>
                  {g.label}<span className={styles.v2GroupCount}>{g.items.length} {g.items.length === 1 ? 'run' : 'runs'}</span>
                </h3>
                <ul className={styles.v2List}>
                  {g.items.map(entry => (
                    <HistoryRow
                      key={entry.id}
                      entry={entry}
                      open={!closedIds.has(entry.id)}
                      onToggle={() => toggleOpen(entry.id)}
                      onLoadInEditor={handleLoadInEditor}
                      onDelete={handleDelete}
                    />
                  ))}
                </ul>
              </section>
            ))
          )}
        </div>

        {/* ── Footer ─────────────────────────────────────── */}
        {entries.length > 0 && (
          <div className={styles.v2Footer}>
            <span className={styles.v2FooterText}>
              {entries.length} of {MAX_ENTRIES} saved
              {entries.length >= MAX_ENTRIES && ' · oldest runs are replaced first'}
            </span>
            <button
              className={`${styles.clearBtn} ${confirmClear ? styles.clearBtnConfirm : ''}`}
              onClick={handleClearAll}
              onBlur={() => { clearTimeout(confirmTimerRef.current); setConfirmClear(false); }}
              id="history-clear-btn"
            >
              {confirmClear ? 'Click again to clear all' : 'Clear all'}
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
