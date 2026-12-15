// Shared code-verification, language-detection, and execution-diagnostic utilities
// used by all AI Tutor panels (C, Python, Java).

const DEFAULT_TUTOR_STDIN = '5\n3\n2\n0\n';
const MAX_ISSUES = 5;

/**
 * Strip comments and string literals so wrong-language heuristics do not
 * misfire on comments or printed examples.
 */
function stripCommentsAndStrings(code, language) {
  let out = String(code || '');
  if (language === 'Python') {
    out = out
      .replace(/"""[\s\S]*?"""/g, '""')
      .replace(/'''[\s\S]*?'''/g, "''")
      .replace(/#.*$/gm, '');
  } else {
    out = out
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\/\/.*$/gm, '');
  }
  return out
    .replace(/"(?:[^"\\]|\\.)*"/g, '""')
    .replace(/'(?:[^'\\]|\\.)*'/g, "''");
}

/**
 * Detect whether the user wrote code in a clearly wrong programming language
 * for the selected tutor course. Returns the detected language name or null.
 *
 * @param {'C'|'Python'|'Java'} expectedLang
 * @param {string} code
 * @returns {string|null}
 */
export function detectWrongLanguage(expectedLang, code) {
  const raw = String(code || '');
  const stripped = stripCommentsAndStrings(raw, expectedLang);
  const lines = stripped.split(/\r?\n/).map(l => l.trim()).filter(Boolean);

  const looksLikeC =
    /#include\s*<[\w./]+>/.test(raw) ||
    (/(?:^|[^\w.])printf\s*\(/.test(stripped) && !/System\.out\.printf/.test(stripped)) ||
    /\bscanf\s*\(/.test(stripped);

  const looksLikeJava =
    /\bpublic\s+class\s+\w+/.test(stripped) ||
    /System\.out\.print(?:ln|f)?\s*\(/.test(stripped) ||
    /\bpublic\s+static\s+void\s+main\b/.test(stripped);

  const looksLikePythonImport =
    /^\s*from\s+\w+(?:\.\w+)*\s+import\b/m.test(stripped) ||
    /^\s*import\s+(?!java\.|javax\.|org\.|com\.)[a-zA-Z_][\w.]*(?:\s+as\s+\w+)?\s*$/m.test(stripped);

  const looksLikePythonBlock =
    /^\s*def\s+\w+\s*\(/m.test(stripped) ||
    /^\s*elif\b/m.test(stripped) ||
    /^\s*(?:def|class|elif|except|finally)\b[^;\n]*:\s*$/m.test(stripped) ||
    /^\s*(?:if|for|while)\s+[^();\n]+:\s*$/m.test(stripped) ||
    /(?:^|[^\w.])print\s*\(/.test(stripped);

  const looksLikeJS =
    /\bconsole\.log\s*\(/.test(stripped) ||
    /^\s*(?:const|let|var)\s+\w+\s*=/m.test(stripped) ||
    /=>/.test(stripped);

  if (expectedLang === 'C') {
    if (looksLikeJava) return 'Java';
    if (looksLikeJS) return 'JavaScript';
    const hasStandalonePrint = /(?:^|[^\w.])print\s*\(/.test(stripped);
    const hasPyForIn = /^\s*for\s+\w+\s+in\s+/m.test(stripped);
    const hasPyColonHeader = lines.some(l =>
      /^(?:def|class|elif|except|finally)\b.*:$/.test(l) ||
      /^(?:if|for|while)\s+[^();]+:$/.test(l)
    );
    if (hasStandalonePrint || hasPyForIn || looksLikePythonImport || /^\s*def\s+\w+\s*\(/m.test(stripped) || /^\s*elif\b/m.test(stripped) || hasPyColonHeader) {
      return 'Python';
    }
    return null;
  }

  if (expectedLang === 'Python') {
    if (looksLikeC || /\bint\s+main\s*\(/.test(stripped)) return 'C';
    if (looksLikeJava) return 'Java';
    if (/\bconsole\.log\s*\(/.test(stripped) || /^\s*(?:const|let|var)\s+\w+\s*=/m.test(stripped)) return 'JavaScript';
    return null;
  }

  if (expectedLang === 'Java') {
    if (looksLikePythonImport || looksLikePythonBlock) return 'Python';
    if (looksLikeC || (/\bint\s+main\s*\(/.test(stripped) && !/\bclass\s+\w+/.test(stripped))) return 'C';
    if (looksLikeJS) return 'JavaScript';
    return null;
  }

  return null;
}

/**
 * Provide user stdin when given, or supply harmless sample stdin if the code
 * reads from stdin (so verification does not fail with EOFError / NoSuchElementException).
 */
export function inferTutorStdin(code, userStdin = '', expectedLang = 'C') {
  if (typeof userStdin === 'string' && userStdin.trim().length > 0) {
    return { stdin: userStdin, usedSample: false };
  }

  const stripped = stripCommentsAndStrings(code, expectedLang);
  let needsStdin = false;

  if (expectedLang === 'C') {
    needsStdin = /\b(?:scanf|fscanf|fgets\s*\([^)]*stdin|getchar|gets)\b/.test(stripped);
  } else if (expectedLang === 'Python') {
    needsStdin = /(?:^|[^\w.])input\s*\(|sys\.stdin/.test(stripped);
  } else if (expectedLang === 'Java') {
    needsStdin = /\bScanner\s*\(|System\.in\b|BufferedReader\s*\(/.test(stripped);
  }

  return needsStdin
    ? { stdin: DEFAULT_TUTOR_STDIN, usedSample: true }
    : { stdin: '', usedSample: false };
}

/**
 * Extract line numbers and concise error messages from gcc, javac, or python stderr.
 * @param {string} stderr
 * @param {'C'|'Python'|'Java'} language
 * @returns {Array<{ line: number|null, description: string }>}
 */
export function parseCompilerIssues(stderr, language = 'C') {
  const text = String(stderr || '').trim();
  if (!text) {
    return [{ line: null, description: `${language} execution failed with no diagnostic details.` }];
  }

  const issues = [];
  const seen = new Set();
  const lines = text.split(/\r?\n/);

  if (language === 'Python') {
    let lastLineNum = null;
    for (const rawLine of lines) {
      const fileMatch = rawLine.match(/File\s+"[^"]+",\s+line\s+(\d+)/i);
      if (fileMatch) {
        lastLineNum = parseInt(fileMatch[1], 10);
        continue;
      }
      const errMatch = rawLine.trim().match(/^([A-Za-z_]*Error|Exception|IndentationError|TabError|SyntaxError):\s*(.+)$/);
      if (errMatch) {
        const desc = `${errMatch[1]}: ${errMatch[2]}`;
        const key = `${lastLineNum ?? 'null'}:${desc}`;
        if (!seen.has(key)) {
          seen.add(key);
          issues.push({ line: lastLineNum, description: desc });
        }
      }
    }
  } else {
    for (const rawLine of lines) {
      const m = rawLine.match(/(?:^|\s)[^\s:]+:(\d+):(?:\d+:)?\s*((?:fatal\s+)?error:\s*.+)$/i);
      if (m) {
        const lineNum = parseInt(m[1], 10);
        const desc = m[2].trim();
        const key = `${lineNum}:${desc}`;
        if (!seen.has(key)) {
          seen.add(key);
          issues.push({ line: lineNum, description: desc });
        }
      }
    }
  }

  if (issues.length === 0) {
    const compact = lines
      .map(l => l.trim())
      .filter(l => l && !/^\^+$/.test(l) && !/^~+$/.test(l))
      .slice(0, 3)
      .join(' | ')
      .slice(0, 260);
    issues.push({ line: null, description: compact || text.slice(0, 260) });
  }

  return issues.slice(0, MAX_ISSUES);
}

/**
 * Format a standardized execution summary string for the Tutor terminal preview box.
 */
export function formatTutorTerminalOutput(result, usedSample = false) {
  if (!result) return '';
  if (result.compileError) {
    return `[COMPILE ERROR]\n${result.stderr || 'Compilation failed.'}`;
  }
  const parts = [];
  if (usedSample) {
    parts.push('[INFO] Sample stdin supplied automatically for interactive input');
  }
  if (result.stdout) parts.push(result.stdout);
  if (result.stderr) parts.push(`[STDERR]\n${result.stderr}`);
  if (result.killed) parts.push('[TIMEOUT] Program exceeded the 10s execution time limit.');
  if (!result.stdout && !result.stderr && !result.killed) {
    parts.push('(Program completed with no output)');
  }
  return parts.join('\n');
}

/**
 * Verify student code for a Tutor topic by compiling and executing it FIRST,
 * then consulting the AI logic judge only when compilation and runtime succeed.
 */
export async function verifyTutorCode({
  language,
  code,
  stdin = '',
  topic,
  compileFn,
  callAiFn,
  parseJsonFn,
  systemPrompt,
  analyticsStore,
}) {
  if (!code || !code.trim()) {
    return {
      terminalOutput: '',
      result: {
        correct: false,
        feedback: `Please write your ${language} solution in the editor before verifying.`,
        issues: [{ line: null, description: 'Code editor is empty.' }],
      },
    };
  }

  const { stdin: effectiveStdin, usedSample } = inferTutorStdin(code, stdin, language);

  // Step 1: Real compiler & sandbox execution FIRST — never trust AI alone to say code compiles/runs
  const execResult = await compileFn(code, effectiveStdin);
  const terminalOutput = formatTutorTerminalOutput(execResult, usedSample);

  const isInfraFailure =
    !execResult ||
    (execResult.engine === 'unknown' && !execResult.compileError && execResult.exitCode === -1);

  if (isInfraFailure) {
    return {
      terminalOutput,
      result: {
        correct: false,
        feedback: `Could not verify compilation because the compiler service did not respond (${execResult?.stderr || 'unknown error'}).`,
        issues: [{ line: null, description: execResult?.stderr || 'Please check your login session and compiler server connection.' }],
      },
    };
  }

  if (execResult.compileError) {
    return {
      terminalOutput,
      result: {
        correct: false,
        feedback: `Your ${language} code failed to compile/parse. Fix the syntax or compiler error(s) below and verify again.`,
        issues: parseCompilerIssues(execResult.stderr, language),
      },
    };
  }

  if (execResult.killed) {
    return {
      terminalOutput,
      result: {
        correct: false,
        feedback: 'Your program timed out during execution (likely an infinite loop or missing exit condition).',
        issues: [{ line: null, description: 'Execution exceeded the time limit before finishing.' }],
      },
    };
  }

  if (!execResult.success || execResult.exitCode !== 0) {
    return {
      terminalOutput,
      result: {
        correct: false,
        feedback: `Your ${language} code compiled, but failed at runtime (exit code ${execResult.exitCode}). Fix the runtime error(s) below and try again.`,
        issues: parseCompilerIssues(execResult.stderr, language),
      },
    };
  }

  // Step 2: Only after real compilation + clean exitCode === 0, check AI token quota & ask AI to judge logic + output
  const stats = analyticsStore.getStats();
  if (analyticsStore.isLimitReached()) {
    return {
      terminalOutput,
      result: {
        correct: false,
        feedback: `Your code compiled and ran cleanly, but AI logic verification could not run because you have used ${stats.ai_tokens_used}/${stats.token_limit} AI tokens.`,
        issues: [],
      },
    };
  }

  const userPrompt = `
Concept: ${topic.title}
Reference Solution:
"""
${topic.referenceSolution}
"""

Student's Submitted Code:
"""
${code}
"""

Verified Sandbox Execution Result:
- Compile/Syntax Check: PASSED
- Exit Code: ${execResult.exitCode}
${effectiveStdin ? `- Program Stdin Used: ${JSON.stringify(effectiveStdin)}\n` : ''}- Actual Program Output (stdout):
"""
${execResult.stdout || '(no output)'}
"""
`;

  const responseString = await callAiFn(systemPrompt, userPrompt);
  const parsed = parseJsonFn(responseString);

  // Defense-in-depth invariant: AI can never mark uncompilable or crashing code correct
  const canPass = Boolean(parsed?.correct) && Boolean(execResult.success) && !execResult.compileError && execResult.exitCode === 0;

  return {
    terminalOutput,
    result: {
      correct: canPass,
      feedback: parsed?.feedback || (canPass ? 'Code verified and executed cleanly.' : 'Logic check did not pass.'),
      issues: canPass ? [] : (Array.isArray(parsed?.issues) ? parsed.issues : []),
    },
  };
}
