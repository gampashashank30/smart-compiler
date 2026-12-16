/**
 * unescapeStructuralNewlines
 *
 * Some LLMs double-escape every newline so structural line breaks (between
 * C statements) arrive as the two-character sequence backslash-n.
 *
 * This function converts ONLY structural \n sequences (outside C string
 * literals) back to real newlines. C-string escapes like printf("hello\n")
 * are left intact so the code compiles and runs correctly.
 *
 * @param {string} code - Raw code string possibly containing \\n sequences
 * @returns {string}    - Code with structural newlines restored
 */
export function unescapeStructuralNewlines(code) {
  let result  = '';
  // Current quote char when inside a string/char literal ('"' or "'"), else null.
  // Single quotes matter: a Java/C char literal like '"' must not be treated as
  // the start of a double-quoted string, or every escape after it gets corrupted.
  let quote   = null;
  let i       = 0;

  while (i < code.length) {
    const ch   = code[i];
    const next = code[i + 1];

    if (quote) {
      if (ch === '\\') {
        // Any escape sequence inside a string — copy both chars as-is
        result += ch + (next ?? '');
        i += 2;
        continue;
      }
      // Single-line literals can never span a real line break: resync state so
      // one stray quote (e.g. an apostrophe in a comment) can't flip the rest of the file.
      if (ch === quote || ch === '\n') {
        quote = null;
      }
      result += ch;
      i++;
    } else {
      if (ch === '"' || ch === "'") {
        quote = ch; // opening quote
        result += ch;
        i++;
        continue;
      }
      // Outside a string: convert \n sequence → real newline
      if (ch === '\\' && next === 'n') {
        result += '\n';
        i += 2;
        continue;
      }
      // Outside a string: convert \t sequence → real tab
      if (ch === '\\' && next === 't') {
        result += '\t';
        i += 2;
        continue;
      }
      result += ch;
      i++;
    }
  }

  return result;
}

/**
 * sanitizeAiCode
 *
 * Cleans up AI-generated C code before injecting it into the editor.
 * Handles the most common LLM output artifacts:
 *   1. Markdown code fences (```c ... ```)
 *   2. Literal \n sequences that the JSON serialiser produced INSIDE C string
 *      literals — e.g. printf("Hello\n") arriving as two display lines because
 *      JSON parse left the \n as two characters instead of a real newline.
 *
 * Strategy:
 *   - Always run the state-machine unescaper when ANY literal \\n sequence is
 *     detected, regardless of whether real newlines already exist.
 *   - The state-machine preserves \\n INSIDE C double-quoted strings (they are
 *     valid C escape sequences and must stay as-is for compilation).
 *   - It converts \\n OUTSIDE strings → real newlines (structural line breaks).
 *
 * @param {string} rawCode - Raw code string from the AI
 * @returns {string}       - Clean, editor-ready code
 */
export function sanitizeAiCode(rawCode) {
  if (!rawCode) return '';

  // 1. Strip accidental markdown fences
  let code = rawCode
    .replace(/^```[\w]*\n?/m, '')
    .replace(/\n?```$/m, '')
    .trim();

  // 2. If there are ANY literal \n sequences (two characters: backslash + n),
  //    run the state-machine unescaper.
  //    This correctly handles the mixed case where the JSON layer left some
  //    real newlines (between top-level statements) but also left literal \n
  //    inside printf("...") string literals — the old guard
  //    `!code.includes('\n')` skipped this step when real newlines existed,
  //    causing the printf closing `");` to appear on its own line.
  if (code.includes('\\n')) {
    code = unescapeStructuralNewlines(code);
  }

  // 3. LAST-RESORT FALLBACK: If the entire program arrived as a single line
  //    (no real newlines at all), inject newlines around C structural tokens.
  //    This handles the case where the AI ignores formatting instructions and
  //    collapses everything onto one line separated only by spaces.
  if (!code.includes('\n') && code.length > 40) {
    code = reconstructNewlinesFromFlatCode(code);
  }

  return code;
}

/**
 * reconstructNewlinesFromFlatCode
 *
 * Last-resort formatter for single-line C code output from AI.
 * Injects newlines around structural C tokens: { } ; preprocessor directives.
 * Preserves content inside string literals so printf("a; b") stays intact.
 *
 * @param {string} code - Flat single-line C code
 * @returns {string}    - Code with newlines restored
 */
function reconstructNewlinesFromFlatCode(code) {
  let result = '';
  let inStr  = false;   // inside a double-quoted C string literal
  let i      = 0;

  while (i < code.length) {
    const ch   = code[i];
    const next = code[i + 1] ?? '';

    // ── Inside a string literal — copy verbatim ────────────────────────────
    if (inStr) {
      if (ch === '\\') {
        // Escape sequence — copy both chars as-is
        result += ch + next;
        i += 2;
        continue;
      }
      if (ch === '"') {
        inStr = false; // closing quote
      }
      result += ch;
      i++;
      continue;
    }

    // ── Outside a string literal ───────────────────────────────────────────
    if (ch === '"') {
      inStr = true;
      result += ch;
      i++;
      continue;
    }

    // Opening brace → newline before {, newline after {
    if (ch === '{') {
      // Trim trailing spaces before {
      result = result.trimEnd();
      result += '\n{\n';
      i++;
      continue;
    }

    // Closing brace → newline before }, newline after }
    if (ch === '}') {
      result = result.trimEnd();
      result += '\n}';
      // Add newline after } unless next non-space char is ; (struct/array end)
      if (next !== ';') {
        result += '\n';
      }
      i++;
      continue;
    }

    // Semicolon → newline after ;
    if (ch === ';') {
      result += ';\n';
      // Skip following spaces — the newline replaces them
      i++;
      while (i < code.length && code[i] === ' ') i++;
      continue;
    }

    // Preprocessor directive (#include, #define, etc.) → newline after
    if (ch === '#') {
      // Collect the whole directive until a space that precedes another #
      let directive = '';
      while (i < code.length && code[i] !== '\n') {
        // Stop before the next preprocessor directive
        if (code[i] === ' ' && code[i + 1] === '#') break;
        directive += code[i];
        i++;
      }
      result += directive.trimEnd() + '\n';
      // Skip spaces between directives
      while (i < code.length && code[i] === ' ') i++;
      continue;
    }

    result += ch;
    i++;
  }

  // Clean up: collapse 3+ blank lines into 1, trim
  return result
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/* ══════════════════════════════════════════════════════════════════════════
   CORRECTED-CODE EXTRACTION & VALIDATION
   The "Show corrected code" feature asks the AI for plain-text blocks:
     <<<CODE ... CODE>>>   <<<NOTES ... NOTES>>>
   (see CORRECTION_SYSTEM_PROMPT). Code is NOT wrapped in a quoted string, so
   no escaping is involved and the model cannot split it into fragments.
   ══════════════════════════════════════════════════════════════════════════ */

// Conversational filler models sometimes put before the code ("Yes", "Sure, here is…").
const CHATTER_LINE_RE = /^\s*(yes|yeah|sure|ok(ay)?|certainly|of course|absolutely|here(?:'s| is| are)|below is|the (?:corrected|fixed) (?:code|program)|corrected (?:code|program))\b[^\n]*$/i;

// What the first real line of a program may look like, per language.
const CODE_START_RE = {
  java:   /^\s*(import\s|package\s|public\s|private\s|protected\s|final\s|abstract\s|class\s|interface\s|enum\s|record\s|@|\/\/|\/\*)/,
  c:      /^\s*(#|\/\/|\/\*|(?:static\s+|const\s+|unsigned\s+|signed\s+|extern\s+)*(?:int|void|char|float|double|long|short|struct|typedef|enum|union|bool|size_t)\b)/,
  python: /^\s*(import\s|from\s|def\s|class\s|#|@|if\s|for\s|while\s|try:|with\s|print\(|[A-Za-z_][\w.]*\s*(=|\())/,
};

function normLang(language) {
  const l = String(language || '').toLowerCase();
  return l === 'java' ? 'java' : l === 'python' ? 'python' : 'c';
}

/**
 * Remove markdown fences and conversational lines around a code block.
 * Leaves the program body itself untouched (no escape processing).
 */
export function stripCodeChatter(code, language) {
  if (!code) return '';
  const lang = normLang(language);
  let lines = String(code).replace(/\r\n?/g, '\n').split('\n');

  // Drop fence lines anywhere at the edges
  const isFence = l => /^\s*```/.test(l);
  while (lines.length && (isFence(lines[0]) || !lines[0].trim() || CHATTER_LINE_RE.test(lines[0]))) lines.shift();
  while (lines.length && (isFence(lines[lines.length - 1]) || !lines[lines.length - 1].trim())) lines.pop();

  // For Java/C, anything before the first line that looks like code is prose.
  if (lang !== 'python') {
    const startRe = CODE_START_RE[lang];
    const first = lines.findIndex(l => startRe.test(l));
    if (first > 0 && lines.slice(0, first).every(l => !/[;{}]/.test(l))) {
      lines = lines.slice(first);
    }
    // …and anything after the final closing brace that has no code punctuation is prose.
    let lastBrace = -1;
    for (let i = lines.length - 1; i >= 0; i--) { if (/^\s*}/.test(lines[i])) { lastBrace = i; break; } }
    if (lastBrace !== -1 && lastBrace < lines.length - 1 &&
        lines.slice(lastBrace + 1).every(l => !/[;{}#]/.test(l))) {
      lines = lines.slice(0, lastBrace + 1);
    }
  }
  return lines.join('\n');
}

/**
 * Parse the marker-based correction reply.
 * @returns {{ code: string, notes: string[] } | null} null if no CODE block found.
 */
export function extractCorrection(raw, language) {
  if (typeof raw !== 'string') return null;
  const text = raw.replace(/\r\n?/g, '\n');

  // Accept a missing closing marker (reply cut off) only so validation can reject it
  const codeMatch = text.match(/<<<\s*CODE\s*\n([\s\S]*?)(?:\n\s*CODE\s*>>>|$)/i);
  if (!codeMatch) return null;
  const truncated = !/CODE\s*>>>/i.test(text);

  const notesMatch = text.match(/<<<\s*NOTES\s*\n([\s\S]*?)(?:\n\s*NOTES\s*>>>|$)/i);
  const notes = notesMatch
    ? notesMatch[1].split('\n').map(l => l.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, '').trim()).filter(Boolean).slice(0, 3)
    : [];

  return { code: stripCodeChatter(codeMatch[1], language), notes, truncated };
}

/** Mask string/char literals and comments so structural checks only see code. */
function maskLiteralsAndComments(code, lang) {
  let out = '';
  let i = 0;
  while (i < code.length) {
    const ch = code[i], nx = code[i + 1];
    if (lang !== 'python' && ch === '/' && nx === '/') { while (i < code.length && code[i] !== '\n') i++; continue; }
    if (lang !== 'python' && ch === '/' && nx === '*') { const e = code.indexOf('*/', i + 2); i = e === -1 ? code.length : e + 2; out += ' '; continue; }
    if (lang === 'python' && ch === '#') { while (i < code.length && code[i] !== '\n') i++; continue; }
    if (ch === '"' || ch === "'") {
      const q = ch; i++;
      while (i < code.length && code[i] !== q && code[i] !== '\n') { if (code[i] === '\\') i++; i++; }
      i++; out += q + q; continue;
    }
    out += ch; i++;
  }
  return out;
}

/** Simple `name = literal;` assignments → Map(name → { val, line }) (first occurrence wins, line is 1-based). */
function literalAssignments(code) {
  const map = new Map();
  const re = /\b([A-Za-z_]\w*)\s*=\s*(-?\d+(?:\.\d+)?[lLfFdD]?|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)'|true|false|True|False|None|null)\s*(?=[;,\n)])/g;
  let m;
  while ((m = re.exec(code))) {
    if (!map.has(m[1])) map.set(m[1], { val: m[2], line: code.slice(0, m.index).split('\n').length });
  }
  return map;
}

/**
 * Check that AI-corrected code is safe to show/apply.
 * @param {number[]} [opts.issueLines] - lines the analysis flagged; values there MAY change
 *   (e.g. `String label = 42;` → `"42"` is the fix, not a meaning change).
 * @returns {{ ok: boolean, problems: string[] }}
 */
export function validateCorrectedCode(code, language, originalCode = '', { issueLines = [] } = {}) {
  const lang = normLang(language);
  const problems = [];
  const src = String(code || '');
  const orig = String(originalCode || '');

  if (!src.trim()) return { ok: false, problems: ['The corrected program was empty.'] };
  if (CHATTER_LINE_RE.test(src.split('\n')[0])) problems.push('The corrected program starts with non-code text.');

  const masked = maskLiteralsAndComments(src, lang);
  if (lang !== 'python') {
    const count = (s, c) => s.split(c).length - 1;
    if (count(masked, '{') !== count(masked, '}')) problems.push('The corrected program has unbalanced { } braces (it looks cut off).');
    if (count(masked, '(') !== count(masked, ')')) problems.push('The corrected program has unbalanced ( ) parentheses.');
  }
  if (lang === 'java') {
    if (!/\bclass\s+\w+/.test(masked)) problems.push('The corrected program has no class.');
    if (/\bstatic\s+void\s+main\s*\(/.test(orig) && !/\bstatic\s+void\s+main\s*\(/.test(src)) problems.push('The corrected program lost the main method.');
  }
  if (lang === 'c' && /\bmain\s*\(/.test(orig) && !/\bmain\s*\(/.test(src)) problems.push('The corrected program lost the main function.');

  // Too short compared with the original → truncated
  const nonBlank = s => s.split('\n').filter(l => l.trim()).length;
  const origLines = nonBlank(orig);
  if (origLines >= 8 && nonBlank(src) < Math.ceil(origLines * 0.6)) {
    problems.push(`The corrected program is much shorter than yours (${nonBlank(src)} vs ${origLines} lines), so it looks cut off.`);
  }

  // Meaning change: a starting value the student wrote was silently replaced
  if (orig) {
    const before = literalAssignments(orig);
    const after = literalAssignments(src);
    const origText = orig.replace(/\s+/g, '');
    const flagged = new Set(issueLines.filter(n => Number.isInteger(n)));
    for (const [name, { val, line }] of before) {
      if (flagged.has(line)) continue;
      const now = after.get(name)?.val;
      if (now !== undefined && now !== val && !origText.includes(`${name}=${now}`)) {
        problems.push(`The fix changed the value of "${name}" from ${val} to ${now}, which changes what your program means.`);
      }
    }
  }

  return { ok: problems.length === 0, problems };
}
