// API utility — Groq (AI) + C execution

// ─── Groq / AI ──────────────────────────────────────────────────────────────
// The Groq API key lives on the SERVER (process.env.GROQ_API_KEY).
// The frontend calls our own /api/ai endpoint — never Groq directly.
// This keeps the key off the frontend bundle and works without rebuilding.

import { analyticsStore, toLocalDateStr } from './analytics.js';
import { supabase } from './supabaseClient.js';

async function getAuthToken() {
  const { data: { session } } = await supabase.auth.getSession();
  let token = session?.access_token || '';

  // In local development or guest mode, fallback to mock session or dummy token so API calls work consistently
  if (!token) {
    try {
      const mockStr = localStorage.getItem('supabase-mock-session');
      if (mockStr) {
        token = JSON.parse(mockStr)?.access_token || '';
      }
    } catch {}
  }
  if (!token && typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    token = 'dummy-access-token';
  }
  return token;
}

/**
 * Call the AI API via the server-side proxy (/api/ai)
 * @param {string} systemPrompt
 * @param {string} userMessage
 * @param {object} [opts]  - { model?: string, messages?: Array<{role,content}> }
 * @returns {Promise<string>}
 */
export async function callClaude(systemPrompt, userMessage, opts = {}) {
  // Enforce the token limit per user (refresh from DB first if local cache says over-limit)
  if (analyticsStore.isLimitReached()) {
    await analyticsStore.refreshQuota();
    if (analyticsStore.isLimitReached()) {
      throw new Error('AI Limit Reached: You have used all of your free AI tokens. Upgrade to continue.');
    }
  }

  // Attach the Supabase JWT so the server can verify the user is logged in
  const token = await getAuthToken();

  const body = {
    systemPrompt,
    userMessage,
    ...(opts.model        ? { model:        opts.model        } : {}),
    ...(opts.messages     ? { messages:     opts.messages     } : {}),
    ...(opts.analysisMeta ? { analysisMeta: opts.analysisMeta } : {}),
  };

  const response = await fetch('/api/ai', {
    method:  'POST',
    headers: {
      'Content-Type':  'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errText = await response.text();
    let parsedErr = null;
    try { parsedErr = JSON.parse(errText); } catch {}
    if (response.status === 429) {
      await analyticsStore.refreshQuota();
      if (parsedErr?.error === 'Token limit reached' || analyticsStore.isLimitReached()) {
        throw new Error('AI Limit Reached: You have used all of your free AI tokens. Upgrade to continue.');
      }
      throw new Error('Could not check this right now. Please try again in a moment.');
    }
    if (response.status === 401) {
      throw new Error('Please log in again to continue.');
    }
    const safeMsg = typeof parsedErr?.error === 'string' && parsedErr.error.length < 160
      ? parsedErr.error
      : 'Could not check this right now. Please try again.';
    throw new Error(safeMsg);
  }

  const data = await response.json();

  // Reload the authoritative token count from DB so the local counter stays accurate.
  if (data.usage?.total_tokens) {
    analyticsStore.recordTokens(data.usage.total_tokens);
  }

  return data.content ?? '';
}



/**
 * Parse JSON safely from AI response.
 * Strips markdown code fences if the model wraps the JSON.
 */
/**
 * Fix raw control characters (newlines, tabs, carriage returns) that some LLMs
 * mistakenly place inside JSON string values — which makes JSON.parse throw
 * "Bad control character in string literal".
 * Uses a simple state machine to track when we're inside a string.
 */
function sanitizeRawControlChars(text) {
  let result = '';
  let inString = false;
  let escaped  = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];

    if (escaped) {
      // Previous char was a backslash inside a string — emit as-is, clear flag
      result  += ch;
      escaped  = false;
      continue;
    }

    if (ch === '\\' && inString) {
      // Start of an escape sequence — emit backslash and set flag
      result  += ch;
      escaped  = true;
      continue;
    }

    if (ch === '"') {
      // Toggle string-mode on every unescaped double-quote
      inString = !inString;
      result   += ch;
      continue;
    }

    if (inString) {
      // Inside a JSON string — raw control chars are illegal; escape them
      if (ch === '\n') { result += '\\n';  continue; }
      if (ch === '\r') { result += '\\r';  continue; }
      if (ch === '\t') { result += '\\t';  continue; }
    }

    result += ch;
  }

  return result;
}

/**
 * Parse JSON safely from AI response.
 * Strips markdown code fences if the model wraps the JSON,
 * then falls back to sanitization if the first parse attempt fails.
 */
export function parseJSON(raw) {
  const text = raw.trim();

  // Stage 1: Try to extract from markdown code fences first
  const fenceRegex = /```(?:[a-zA-Z0-9+#-]+)?\s*([\s\S]*?)\s*```/;
  const fenceMatch = text.match(fenceRegex);
  if (fenceMatch) {
    const content = fenceMatch[1].trim();
    try {
      return JSON.parse(content);
    } catch (_) {
      try {
        return JSON.parse(sanitizeRawControlChars(content));
      } catch (_) {
        // If code fence contents failed to parse, fall through to other strategies
      }
    }
  }

  // Stage 2: Try to extract a JSON array [...] FIRST.
  // This must come before the object search because when the response contains
  // a JSON array like [{...},{...}], searching for the last '}' would extract
  // only the last object element, destroying the array structure.
  const firstBracket = text.indexOf('[');
  const lastBracket  = text.lastIndexOf(']');
  if (firstBracket !== -1 && lastBracket !== -1 && lastBracket > firstBracket) {
    // Only try array extraction if '[' appears before any '{', OR if the text
    // starts with '[' — so we don't accidentally grab an array that's nested
    // inside a larger object when the outer object is what we actually want.
    const firstBrace = text.indexOf('{');
    if (firstBrace === -1 || firstBracket <= firstBrace) {
      const content = text.substring(firstBracket, lastBracket + 1);
      try {
        return JSON.parse(content);
      } catch (_) {
        try {
          return JSON.parse(sanitizeRawControlChars(content));
        } catch (_) {
          // Fall through to object search
        }
      }
    }
  }

  // Stage 3: Try to extract the JSON object {...}
  // Search from right-to-left (last to first) to find the start of the JSON block.
  const lastBrace = text.lastIndexOf('}');
  if (lastBrace !== -1) {
    let searchIndex = text.length;
    while (true) {
      const braceIndex = text.lastIndexOf('{', searchIndex);
      if (braceIndex === -1) break;
      const content = text.substring(braceIndex, lastBrace + 1);
      try {
        return JSON.parse(content);
      } catch (_) {
        try {
          return JSON.parse(sanitizeRawControlChars(content));
        } catch (_) {
          // Continue searching leftwards
        }
      }
      searchIndex = braceIndex - 1;
    }
  }

  // Stage 4: Object search failed — try the full array range now (covers nested arrays inside objects)
  if (firstBracket !== -1 && lastBracket !== -1 && lastBracket > firstBracket) {
    const content = text.substring(firstBracket, lastBracket + 1);
    try {
      return JSON.parse(content);
    } catch (_) {
      try {
        return JSON.parse(sanitizeRawControlChars(content));
      } catch (_) {
        // Fall through
      }
    }
  }

  // Stage 5: Fallback to direct parse of the entire string
  try {
    return JSON.parse(text);
  } catch (_) {
    return JSON.parse(sanitizeRawControlChars(text));
  }
}

// ─── C Code Execution — via smart-compiler backend ──────────────────────────
// The backend (server/index.js) decides whether to use Docker or Piston.
// The frontend never needs to know which engine ran the code.
// In dev: Vite proxies /api → http://localhost:3001 (see vite.config.js)
// In prod: same path, served from the same origin or a configured API_URL.
const COMPILE_URL = '/api/compile';

/**
 * Compile and execute C code via the smart-compiler backend.
 *
 * @param {string} code   - Full C source code
 * @param {string} stdin  - Program input (may be empty string)
 * @returns {Promise<{
 *   success: boolean,
 *   stdout: string,
 *   stderr: string,
 *   exitCode: number,
 *   signal: string|null,
 *   killed: boolean,
 *   compileError: boolean,
 *   timeMs: number,
 *   engine: 'docker'|'piston'
 * }>}
 */
export async function compileC(code, stdin = '') {
  const startTime = performance.now();
  const token = await getAuthToken();

  let response;
  try {
    response = await fetch(COMPILE_URL, {
      method:  'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ code, stdin, language: 'c', localDate: toLocalDateStr() }),
    });
  } catch (err) {
    // Network error — backend not running or no internet
    const msg = err.message.includes('fetch')
      ? 'Cannot connect to the compiler server. Make sure it is running:\n  cd server && npm install && node index.js'
      : `Network error: ${err.message}`;
    return {
      success: false, stdout: '', stderr: msg,
      exitCode: -1, signal: null, killed: false,
      compileError: false,
      timeMs: Math.round(performance.now() - startTime),
      engine: 'unknown',
    };
  }

  // Handle HTTP errors from the backend
  if (!response.ok) {
    let errorMsg = `Server error ${response.status}`;
    try {
      const body = await response.json();
      errorMsg = body.message || body.error || errorMsg;
    } catch { /* ignore parse error */ }

    return {
      success: false, stdout: '', stderr: errorMsg,
      exitCode: -1, signal: null, killed: false,
      compileError: false,
      timeMs: Math.round(performance.now() - startTime),
      engine: 'unknown',
    };
  }

  const result = await response.json();
  // Backend already returns the normalised result — pass it straight through
  return result;
}

/**
 * Execute Python code via the smart-compiler backend.
 *
 * @param {string} code   - Full Python source code
 * @param {string} stdin  - Program input (may be empty string)
 * @returns {Promise<ExecutionResult>}
 */
export async function compilePython(code, stdin = '') {
  const startTime = performance.now();
  const token = await getAuthToken();

  let response;
  try {
    response = await fetch(COMPILE_URL, {
      method:  'POST',
      headers: {
        'Content-Type':  'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ code, stdin, language: 'python', localDate: toLocalDateStr() }),
    });
  } catch (err) {
    const msg = err.message.includes('fetch')
      ? 'Cannot connect to the compiler server. Make sure it is running:\n  cd server && npm install && node index.js'
      : `Network error: ${err.message}`;
    return {
      success: false, stdout: '', stderr: msg,
      exitCode: -1, signal: null, killed: false,
      compileError: false,
      timeMs: Math.round(performance.now() - startTime),
      engine: 'unknown',
    };
  }

  if (!response.ok) {
    let errorMsg = `Server error ${response.status}`;
    try {
      const body = await response.json();
      errorMsg = body.message || body.error || errorMsg;
    } catch { /* ignore parse error */ }

    return {
      success: false, stdout: '', stderr: errorMsg,
      exitCode: -1, signal: null, killed: false,
      compileError: false,
      timeMs: Math.round(performance.now() - startTime),
      engine: 'unknown',
    };
  }

  const result = await response.json();
  return result;
}

/**
 * Compile and execute Java code via the smart-compiler backend.
 *
 * @param {string} code   - Full Java source code
 * @param {string} stdin  - Program input (may be empty string)
 * @returns {Promise<ExecutionResult>}
 */
export async function compileJava(code, stdin = '') {
  const startTime = performance.now();
  const token = await getAuthToken();

  let response;
  try {
    response = await fetch(COMPILE_URL, {
      method:  'POST',
      headers: {
        'Content-Type':  'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ code, stdin, language: 'java', localDate: toLocalDateStr() }),
    });
  } catch (err) {
    const msg = err.message.includes('fetch')
      ? 'Cannot connect to the compiler server. Make sure it is running:\n  cd server && npm install && node index.js'
      : `Network error: ${err.message}`;
    return {
      success: false, stdout: '', stderr: msg,
      exitCode: -1, signal: null, killed: false,
      compileError: false,
      timeMs: Math.round(performance.now() - startTime),
      engine: 'unknown',
    };
  }

  if (!response.ok) {
    let errorMsg = `Server error ${response.status}`;
    try {
      const body = await response.json();
      errorMsg = body.message || body.error || errorMsg;
    } catch { /* ignore parse error */ }

    return {
      success: false, stdout: '', stderr: errorMsg,
      exitCode: -1, signal: null, killed: false,
      compileError: false,
      timeMs: Math.round(performance.now() - startTime),
      engine: 'unknown',
    };
  }

  const result = await response.json();
  return result;
}

