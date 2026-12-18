// src/braceMatch.js — Matching-brace finder for the editor's overlay layer.
//
// Pure functions, no DOM. Given the editor text and the caret offset, this
// returns the positions of the bracket next to the caret and its partner, so
// EditorPanel can draw two small highlight boxes without re-highlighting or
// re-sanitizing the whole document.
//
// Brackets inside strings, char literals, and comments are ignored, so a `{`
// in "a { b" or // } never matches real code braces.

const PAIRS = { '(': ')', '[': ']', '{': '}' };
const OPEN = new Set(['(', '[', '{']);
const CLOSE = new Set([')', ']', '}']);
const CLOSE_TO_OPEN = { ')': '(', ']': '[', '}': '{' };

/**
 * Build a mask the same length as `text`: 1 where the character is real code,
 * 0 where it is inside a string, char literal, or comment. Single pass, O(n).
 */
export function computeCodeMask(text, lang = 'c') {
  const n = text.length;
  const mask = new Uint8Array(n); // default 0 = not code
  const isPython = String(lang).toLowerCase() === 'python';
  let i = 0;

  while (i < n) {
    const c = text[i];
    const d = text[i + 1];

    // Line comments
    if (!isPython && c === '/' && d === '/') {
      while (i < n && text[i] !== '\n') i++;
      continue;
    }
    if (isPython && c === '#') {
      while (i < n && text[i] !== '\n') i++;
      continue;
    }
    // Block comments (C / Java)
    if (!isPython && c === '/' && d === '*') {
      i += 2;
      while (i < n && !(text[i] === '*' && text[i + 1] === '/')) i++;
      i += 2;
      continue;
    }
    // Triple-quoted strings (Python)
    if (isPython && (text.startsWith('"""', i) || text.startsWith("'''", i))) {
      const q = text.slice(i, i + 3);
      i += 3;
      while (i < n && !text.startsWith(q, i)) i++;
      i += 3;
      continue;
    }
    // Single/double-quoted strings and char literals (stop at newline for safety)
    if (c === '"' || c === "'") {
      const q = c;
      i++;
      while (i < n && text[i] !== q && text[i] !== '\n') {
        if (text[i] === '\\') i++; // skip escaped char
        i++;
      }
      i++; // consume closing quote (or run past end — harmless)
      continue;
    }

    mask[i] = 1;
    i++;
  }
  return mask;
}

function scanForward(text, from, mask, open) {
  const close = PAIRS[open];
  let depth = 0;
  for (let i = from; i < text.length; i++) {
    if (!mask[i]) continue;
    if (text[i] === open) depth++;
    else if (text[i] === close) {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function scanBackward(text, from, mask, close) {
  const open = CLOSE_TO_OPEN[close];
  let depth = 0;
  for (let i = from; i >= 0; i--) {
    if (!mask[i]) continue;
    if (text[i] === close) depth++;
    else if (text[i] === open) {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

/**
 * Find the bracket adjacent to the caret and its match.
 * Prefers the bracket just BEFORE the caret (editor convention), then the one
 * AT the caret.
 *
 * @returns {{ a: number, b: number } | null}
 *   a/b are the two bracket offsets (a ≤ b). If the bracket has no partner,
 *   b is -1 (caller can render `a` as an unmatched/error box).
 */
export function findMatchingBrace(text, caret, lang = 'c') {
  if (typeof text !== 'string' || !text) return null;
  if (caret < 0 || caret > text.length) return null;

  const mask = computeCodeMask(text, lang);

  for (const idx of [caret - 1, caret]) {
    if (idx < 0 || idx >= text.length) continue;
    if (!mask[idx]) continue;
    const ch = text[idx];

    if (OPEN.has(ch)) {
      const match = scanForward(text, idx, mask, ch);
      return match === -1 ? { a: idx, b: -1 } : { a: idx, b: match };
    }
    if (CLOSE.has(ch)) {
      const match = scanBackward(text, idx, mask, ch);
      return match === -1 ? { a: idx, b: -1 } : { a: match === -1 ? idx : match, b: idx };
    }
  }
  return null;
}

/**
 * Convert a character offset into { row, visualCol } for pixel positioning.
 * Tabs advance to the next multiple of `tabSize`, matching the editor's
 * tab-size so the box lands on the glyph even on tab-indented lines.
 */
export function offsetToRowCol(text, offset, tabSize = 4) {
  let row = 0;
  let lineStart = 0;
  for (let i = 0; i < offset; i++) {
    if (text[i] === '\n') {
      row++;
      lineStart = i + 1;
    }
  }
  let visualCol = 0;
  for (let i = lineStart; i < offset; i++) {
    visualCol += text[i] === '\t' ? tabSize - (visualCol % tabSize) : 1;
  }
  return { row, visualCol };
}

/**
 * Find the first unbalanced bracket in the whole program (ignoring strings,
 * char literals and comments). Used as a deterministic safety net so the AI
 * can never call code with a missing/extra brace "clean".
 *
 * @returns {null | { kind: 'missing-close' | 'extra-close' | 'mismatch',
 *                    char: string, line: number }}  line is 1-based
 */
export function findUnbalancedBracket(text, lang = 'c') {
  if (typeof text !== 'string' || !text) return null;
  const mask = computeCodeMask(text, lang);
  const lineAt = (idx) => {
    let line = 1;
    for (let k = 0; k < idx; k++) if (text.charCodeAt(k) === 10) line++;
    return line;
  };
  const stack = [];
  for (let i = 0; i < text.length; i++) {
    if (!mask[i]) continue;
    const c = text[i];
    if (OPEN.has(c)) {
      stack.push(i);
    } else if (CLOSE.has(c)) {
      if (stack.length === 0) return { kind: 'extra-close', char: c, line: lineAt(i) };
      const top = stack.pop();
      if (text[top] !== CLOSE_TO_OPEN[c]) return { kind: 'mismatch', char: c, line: lineAt(i) };
    }
  }
  if (stack.length > 0) {
    const top = stack[stack.length - 1];
    return { kind: 'missing-close', char: PAIRS[text[top]], line: lineAt(top) };
  }
  return null;
}
