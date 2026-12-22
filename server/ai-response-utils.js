'use strict';

/**
 * Helpers for validating AI JSON responses and producing safe, user-friendly
 * responses when prompt-injection guards trigger or an LLM returns non-JSON text.
 */

function wantsJsonResponse(systemPrompt) {
  return typeof systemPrompt === 'string' && systemPrompt.toLowerCase().includes('json');
}

function wantsJsonArray(systemPrompt) {
  return typeof systemPrompt === 'string' && systemPrompt.toLowerCase().includes('json array');
}

function sanitizeControlCharsInJson(text) {
  let result = '';
  let inString = false;
  let escaped = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (escaped) {
      result += ch;
      escaped = false;
      continue;
    }
    if (ch === '\\' && inString) {
      result += ch;
      escaped = true;
      continue;
    }
    if (ch === '"') {
      inString = !inString;
      result += ch;
      continue;
    }
    if (inString) {
      if (ch === '\n') { result += '\\n'; continue; }
      if (ch === '\r') { result += '\\r'; continue; }
      if (ch === '\t') { result += '\\t'; continue; }
    }
    result += ch;
  }
  return result;
}

function tryParseJson(candidate) {
  try {
    return { ok: true, value: JSON.parse(candidate) };
  } catch {
    try {
      return { ok: true, value: JSON.parse(sanitizeControlCharsInJson(candidate)) };
    } catch {
      return { ok: false, value: null };
    }
  }
}

/**
 * Extract valid JSON from raw model output (stripping markdown fences if needed).
 * Returns `{ ok: true, normalizedJson }` when valid JSON exists, else `{ ok: false }`.
 */
function validateAiJsonResponse(raw, systemPrompt = '') {
  if (typeof raw !== 'string' || !raw.trim()) {
    return { ok: false, normalizedJson: '' };
  }
  const text = raw.trim();
  const expectArray = wantsJsonArray(systemPrompt);

  const tryAccept = (candidate) => {
    const parsed = tryParseJson(candidate);
    if (!parsed.ok || parsed.value === null || typeof parsed.value !== 'object') return null;
    if (expectArray && !Array.isArray(parsed.value)) {
      // Analyze prompt accepts either an array or an object wrapping issues array
      if (!Array.isArray(parsed.value.issues) && !('type' in parsed.value) && !('id' in parsed.value)) {
        return null;
      }
    }
    return candidate;
  };

  // 1. Markdown code fence
  // Located with indexOf: a regex here backtracks cubically on an unclosed fence
  // followed by whitespace, which blocks the event loop and freezes the whole site.
  const fenceStart = text.indexOf('```');
  const fenceEnd = fenceStart === -1 ? -1 : text.indexOf('```', fenceStart + 3);
  if (fenceEnd !== -1) {
    const fenced = text.slice(fenceStart + 3, fenceEnd).replace(/^[a-zA-Z0-9+#-]+/, '');
    const accepted = tryAccept(fenced.trim());
    if (accepted) return { ok: true, normalizedJson: accepted };
  }

  // 2. Direct parse
  const direct = tryAccept(text);
  if (direct) return { ok: true, normalizedJson: direct };

  // 2b. Common model typo: an array of objects closed as "]}" instead of "}]".
  if (expectArray && /^\[\s*\{/.test(text) && /\]\s*\}\s*$/.test(text)) {
    const repaired = tryAccept(text.replace(/\]\s*\}\s*$/, '}]'));
    if (repaired) return { ok: true, normalizedJson: repaired };
  }

  // 3. Extract outer [...] if array expected, or {...} if object expected
  if (expectArray) {
    const firstBracket = text.indexOf('[');
    const lastBracket = text.lastIndexOf(']');
    if (firstBracket !== -1 && lastBracket > firstBracket) {
      const accepted = tryAccept(text.substring(firstBracket, lastBracket + 1));
      if (accepted) return { ok: true, normalizedJson: accepted };
    }
  }

  const lastBrace = text.lastIndexOf('}');
  if (lastBrace !== -1) {
    // The step must stop at index 0: lastIndexOf('{', -1) is treated as position 0,
    // so continuing past it would find the same brace forever. Attempts are capped
    // because each one re-parses the tail of the reply.
    let openBrace = text.lastIndexOf('{', lastBrace);
    for (let attempts = 0; openBrace !== -1 && attempts < 200; attempts++) {
      const accepted = tryAccept(text.substring(openBrace, lastBrace + 1));
      if (accepted) return { ok: true, normalizedJson: accepted };
      if (openBrace === 0) break;
      openBrace = text.lastIndexOf('{', openBrace - 1);
    }
    const outermost = tryAccept(text.substring(text.indexOf('{'), lastBrace + 1));
    if (outermost) return { ok: true, normalizedJson: outermost };
  }

  return { ok: false, normalizedJson: '' };
}

/**
 * Build a schema-safe JSON string when a prompt-override attempt is blocked
 * on a JSON-expecting endpoint (e.g. Tutor Verify Logic / Code / AI Solution).
 */
function buildBlockedGuardContent(systemPrompt = '') {
  if (!wantsJsonResponse(systemPrompt)) {
    return "I'm your SmartCompiler programming tutor. I can't ignore my guidelines or reveal internal system instructions, but I'm happy to help explain or debug your code!";
  }
  const friendly = 'Could not check this. Please write only your own code or algorithm steps for this topic and try again.';
  return JSON.stringify({
    correct: false,
    feedback: friendly,
    hints: ['Describe your step-by-step algorithm for this topic and try again.'],
    issues: [{ line: null, description: 'Please write only valid code or logic for this topic.' }],
    corrected_code: '',
    c_code: '',
    code: '',
    explanation: friendly,
    steps: ['Write your solution for the current topic and click Verify again.'],
    learning_notes: [],
  });
}

/**
 * Turn a raw compiler message into one short, beginner-friendly sentence.
 */
function friendlyCompilerMessage(msg, compiler) {
  const m = String(msg || '').trim();
  const rules = [
    [/expected an indented block/i, 'The line after a ":" must be indented (for example 4 spaces).'],
    [/unexpected indent/i, 'This line is indented more than the lines around it.'],
    [/unindent does not match|inconsistent use of tabs/i, 'This line\'s indentation does not line up with the lines above.'],
    [/expected ':'/i, 'A colon : is missing at the end of this line (after if/for/while/def/class).'],
    [/was never closed|unmatched '[)\]}]'|closing parenthesis/i, 'A bracket ( [ { is opened but not closed correctly.'],
    [/unterminated (?:triple-quoted )?string literal|EOL while scanning/i, 'A string is missing its closing quote.'],
    [/reached end of file while parsing|expected declaration or statement at end of input/i,
      'A closing brace } is missing, so the class or method is never closed.'],
    [/';' expected|expected ';'/i, 'A semicolon ; is missing at the end of a statement.'],
    [/'\)' expected|expected '\)'/i, 'A closing parenthesis ) is missing.'],
    [/class, interface, enum, or record expected|extraneous closing brace/i,
      'There is an extra or misplaced closing brace }.'],
    [/unclosed string literal|missing terminating " character/i, 'A string is missing its closing quote ".'],
    [/cannot find symbol|undeclared/i, 'A name is used that was never declared (check spelling and declarations).'],
    [/might not have been initialized/i, 'A variable is used before it is given a value.'],
    [/incompatible types/i, 'A value of the wrong type is being assigned or returned.'],
    [/unreported exception/i, 'A checked exception must be caught with try/catch or declared with throws.'],
    [/missing return statement/i, 'The method can finish without returning a value.'],
  ];
  for (const [re, text] of rules) if (re.test(m)) return text;
  return `The ${compiler} compiler reports: ${m}`;
}

/**
 * Make the compiler the ground truth for AI analysis results.
 * When the compiler found errors but the model reported no "syntax" issue
 * (e.g. "Looks good" on code with a missing brace), replace the "clean" verdict
 * with the compiler's real errors. Model-found runtime/logical issues are kept.
 *
 * @param {string} normalizedJson  validated model output (array or {issues:[...]})
 * @param {{checked?:boolean, hasErrors?:boolean, errors?:string}} check
 *        errors is "L<line>: <message>" per line
 * @param {string} compiler        'javac' | 'GCC' (for wording)
 * @returns {string} JSON string (unchanged when no correction is needed)
 */
function enforceCompileVerdict(normalizedJson, check, compiler = 'compiler') {
  if (!check || !check.checked || !check.hasErrors || !check.errors) return normalizedJson;

  let parsed;
  try { parsed = JSON.parse(normalizedJson); } catch { return normalizedJson; }
  const wrapped = !Array.isArray(parsed) && parsed && Array.isArray(parsed.issues);
  let issues = Array.isArray(parsed) ? parsed : wrapped ? parsed.issues : [parsed];
  issues = issues.filter(i => i && typeof i === 'object');

  if (issues.some(i => String(i.type).toLowerCase() === 'syntax')) return normalizedJson;

  const compileIssues = [];
  for (const line of String(check.errors).split('\n')) {
    const lm = line.match(/^L(\d+):\s*(.+)$/);
    if (!lm) continue;
    const text = friendlyCompilerMessage(lm[2], compiler);
    if (compileIssues.some(c => c.line === Number(lm[1]) && c.description === text)) continue;
    compileIssues.push({
      type: 'syntax',
      hint: 'The code does not compile yet. Fix this first, then run it again.',
      line: Number(lm[1]),
      description: text,
      fix: text,
      corrected_code_snippet: '',
    });
    if (compileIssues.length >= 3) break;
  }
  if (compileIssues.length === 0) return normalizedJson;

  const kept = issues.filter(i => String(i.type).toLowerCase() !== 'clean');
  const merged = [...compileIssues, ...kept].map((i, idx) => ({ ...i, id: idx + 1 }));
  return JSON.stringify(wrapped ? { ...parsed, issues: merged } : merged);
}

const C_WARNING_TEXT = [
  [/return type defaults to|type specifier missing/i, 'The function has no return type; write int (or void) before its name.'],
  [/format .*expects|format specifies type/i, 'The printf/scanf format does not match the variable type (%d int, %c char, %f float, %lf double in scanf).'],
  [/makes pointer from integer|makes integer from pointer|incompatible (integer|pointer) to (pointer|integer)/i, 'An int is stored where a pointer is expected (or the reverse); check the * and & levels.'],
  [/incompatible pointer type/i, 'The pointer types do not match; check the * level and the type.'],
  [/uninitiali[sz]ed/i, 'A variable is used before it is given a value.'],
  [/control reaches end of non-void|non-void function does not return/i, 'A function that returns a value can reach its end without a return.'],
  [/address of (local|stack)/i, 'It returns the address of a local variable, which is gone after the function returns.'],
  [/assignment as a condition|using the result of an assignment/i, '= inside a condition assigns; use == to compare.'],
  [/implicit declaration/i, 'The function is used before it is declared; add its prototype or #include.'],
];

/**
 * C only: when gcc compiled the code, nothing is "syntax"; every bug-level gcc warning
 * becomes a "logical" issue unless the model already reported that line.
 * @param {string} normalizedJson
 * @param {{checked?:boolean, hasErrors?:boolean, warnings?:string}|null} check
 */
function enforceCWarnings(normalizedJson, check) {
  if (!check || !check.checked || check.hasErrors) return normalizedJson;
  let parsed;
  try { parsed = JSON.parse(normalizedJson); } catch { return normalizedJson; }
  const wrapped = !Array.isArray(parsed) && parsed && Array.isArray(parsed.issues);
  let issues = (Array.isArray(parsed) ? parsed : wrapped ? parsed.issues : [parsed]).filter(i => i && typeof i === 'object');
  issues = issues.map(i => String(i.type).toLowerCase() === 'syntax' ? { ...i, type: 'logical' } : i);
  for (const line of String(check.warnings || '').split('\n')) {
    const m = line.match(/^L(\d+):\s*(.+)$/);
    if (!m || issues.some(i => Number(i.line) === Number(m[1]) && String(i.type).toLowerCase() !== 'clean')) continue;
    const text = (C_WARNING_TEXT.find(([re]) => re.test(m[2])) || [null, `GCC warning: ${m[2]}`])[1];
    issues.push({ type: 'logical', hint: 'GCC compiled it but warned about this line.', line: Number(m[1]), description: text, fix: text, corrected_code_snippet: '' });
  }
  if (issues.some(i => String(i.type).toLowerCase() !== 'clean')) issues = issues.filter(i => String(i.type).toLowerCase() !== 'clean');
  const out = issues.map((i, idx) => ({ ...i, id: String(i.type).toLowerCase() === 'clean' ? 0 : idx + 1 }));
  return JSON.stringify(wrapped ? { ...parsed, issues: out } : out);
}

const PY_EXCEPTION_TEXT = {
  IndexError: 'A list index is outside the list (valid indexes are 0 to len-1).',
  KeyError: 'The dictionary does not have this key.',
  TypeError: 'An operation is used with the wrong type of value or wrong number of arguments.',
  ValueError: 'A value has the right type but cannot be used here (for example int("abc")).',
  AttributeError: 'This object does not have that attribute or method.',
  NameError: 'A name is used before it is defined (check spelling).',
  ZeroDivisionError: 'The program divides by zero.',
  RecursionError: 'The recursion never reaches its base case.',
};

const EXC_NAME_RE = /\b([A-Z]\w*(?:Error|Exception))\b/;
const issueText = (i) => `${i.hint || ''} ${i.description || ''} ${i.fix || ''}`;

/**
 * Python labels from ground truth (no extra AI tokens):
 *  - run.exception: the program really raised it, so one issue must be "runtime".
 *  - compile check clean: nothing can be "syntax" (Python has no later compile step),
 *    so "syntax" becomes "runtime" when it names an exception, else "logical".
 *
 * @param {string} normalizedJson
 * @param {{exception?:string, line?:number}|null} run   last real run of this exact code
 * @param {{checked?:boolean, hasErrors?:boolean}|null} check  Python syntax check
 * @returns {string}
 */
function enforcePythonRunVerdict(normalizedJson, run, check) {
  const compileClean = Boolean(check && check.checked && !check.hasErrors);
  const exception = run && typeof run.exception === 'string' ? run.exception : null;
  if (!compileClean && !exception) return normalizedJson;
  if (check && check.hasErrors) return normalizedJson; // syntax errors win; enforceCompileVerdict handles them

  let parsed;
  try { parsed = JSON.parse(normalizedJson); } catch { return normalizedJson; }
  const wrapped = !Array.isArray(parsed) && parsed && Array.isArray(parsed.issues);
  let issues = Array.isArray(parsed) ? parsed : wrapped ? parsed.issues : [parsed];
  issues = issues.filter(i => i && typeof i === 'object').map(i => ({ ...i }));
  let changed = false;

  if (exception && !issues.some(i => String(i.type).toLowerCase() === 'runtime')) {
    const real = issues.filter(i => String(i.type).toLowerCase() !== 'clean');
    const target = real.find(i => issueText(i).includes(exception))
      || real.find(i => Number(i.line) === run.line)
      || real.find(i => String(i.type).toLowerCase() === 'syntax');
    if (target) {
      target.type = 'runtime';
    } else {
      const text = PY_EXCEPTION_TEXT[exception] || `The program stops with ${exception}.`;
      issues = [{
        type: 'runtime',
        hint: `Your last run stopped with ${exception}${run.line ? ` on line ${run.line}` : ''}.`,
        line: run.line || null,
        description: text,
        fix: text,
        corrected_code_snippet: '',
      }, ...real];
    }
    changed = true;
  }

  if (compileClean) {
    for (const i of issues) {
      if (String(i.type).toLowerCase() !== 'syntax') continue;
      const named = issueText(i).match(EXC_NAME_RE);
      i.type = named && !/^(Syntax|Indentation|Tab)Error$/.test(named[1]) ? 'runtime' : 'logical';
      changed = true;
    }
  }

  if (!changed) return normalizedJson;
  const merged = issues.map((i, idx) => ({ ...i, id: String(i.type) === 'clean' ? 0 : idx + 1 }));
  return JSON.stringify(wrapped ? { ...parsed, issues: merged } : merged);
}

module.exports = {
  enforcePythonRunVerdict,
  enforceCompileVerdict,
  wantsJsonResponse,
  validateAiJsonResponse,
  buildBlockedGuardContent,
  enforceCWarnings,
};
