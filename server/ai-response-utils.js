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
  const fenceMatch = text.match(/```(?:[a-zA-Z0-9+#-]+)?\s*([\s\S]*?)\s*```/);
  if (fenceMatch) {
    const accepted = tryAccept(fenceMatch[1].trim());
    if (accepted) return { ok: true, normalizedJson: accepted };
  }

  // 2. Direct parse
  const direct = tryAccept(text);
  if (direct) return { ok: true, normalizedJson: direct };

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
    let searchIdx = text.length;
    while (true) {
      const openBrace = text.lastIndexOf('{', searchIdx);
      if (openBrace === -1) break;
      const accepted = tryAccept(text.substring(openBrace, lastBrace + 1));
      if (accepted) return { ok: true, normalizedJson: accepted };
      searchIdx = openBrace - 1;
    }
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

module.exports = {
  wantsJsonResponse,
  validateAiJsonResponse,
  buildBlockedGuardContent,
};
