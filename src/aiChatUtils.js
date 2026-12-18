/**
 * Utilities for the AI Explanation bottom chatbot:
 *   1. Build a concise system prompt that answers only what was asked without dumping corrected programs.
 *   2. Conditionally attach editor code only when the question actually refers to the user's code/errors.
 *   3. Reject clearly off-topic non-coding questions locally without spending LLM tokens.
 */

export const CHAT_HISTORY_LIMIT = 4;
export const CHAT_MAX_CODE_CHARS = 4000;
export const CHAT_CODING_ONLY_REFUSAL =
  'I can only answer coding and programming questions (concepts, syntax, debugging, and algorithms). Please ask a coding-related question!';

const CODE_REF_RE =
  /\b((?:my|this|that|the|above|current|editor)\s+(?:current\s+|whole\s+|full\s+|new\s+|updated\s+|editor\s+)?(?:code|program|solution|function|loop|output)|explain\s+(?:my|it)|i\s+(?:changed|updated|edited|modified)|explain\s+this|fix\s+this|what\s+does\s+this\s+do|in\s+this\s+file|line\s*\d+|this\s+line|that\s+line|my\s+output|this\s+output|my\s+error|this\s+error|why\s+(?:is|does|am\s+i|doesn't|won't|didn't)\s+(?:it|my|this)|what(?:'s|\s+is)\s+wrong\s+(?:here|with\s+(?:my|this))|not\s+working)\b/i;

const SHORT_FOLLOWUP_RE =
  /^(?:why|how\s+come|what\s+about\s+that|which\s+line|where|explain\s+more|meaning\s*\??)\b/i;

const CODING_SIGNAL_RE =
  /\b(c|c\+\+|cpp|python|java|javascript|js|ts|typescript|sql|html|css|bash|code|coding|program|programming|function|method|class|object|struct|union|enum|pointer|reference|variable|constant|loop|for|while|do\s+while|if|else|switch|case|break|continue|return|array|list|tuple|dict|dictionary|set|map|hashmap|hashset|string|char|int|integer|float|double|boolean|bool|void|static|public|private|protected|final|const|null|none|nullptr|nan|inf|recursion|recursive|iterative|algorithm|complexity|big[\s-]?o|time\s+complexity|space\s+complexity|binary|sort|search|tree|graph|linked\s+list|stack|queue|heap|hash|syntax|compile|compiler|compilation|runtime|error|bug|debug|warning|exception|traceback|crash|segfault|segmentation|overflow|underflow|division\s+by\s+zero|stdio|printf|scanf|cin|cout|println|system\.out|import|include|define|malloc|calloc|free|lambda|generator|decorator|regex|async|await|thread|api|json|file|stdin|stdout|input|output|line\s*\d*|ide|memory|bit|bitwise|operator|modulo|condition|cast|typecasting|scope|closure|oop|inheritance|polymorphism|encapsulation|abstraction|interface|constructor)\b|[;{}()[\]]|->|::|==|!=|<=|>=|\+\+|--|#include\b/i;

const CLEARLY_NON_CODING_RE =
  /\b(movie|movies|film|actor|actress|hero|heroine|song|songs|lyrics|music|cricket|football|soccer|ipl|fifa|world\s+cup|match\s+score|anime|manga|recipe|cook|cooking|biryani|pizza|pasta|restaurant|weather|forecast|temperature\s+outside|horoscope|zodiac|astrology|diet|workout|gym|prime\s+minister|president|capital\s+of|who\s+won|who\s+is\s+the\s+pm|write\s+(?:me\s+)?(?:(?:a|an)\s+)?(?:poem|essay|story|love\s+letter|speech|leave\s+letter)|joke|riddle|girlfriend|boyfriend|dating|marriage|news\s+today|stock\s+price|bitcoin)\b/i;

/**
 * Concise tutor prompt that answers only what was asked and refuses unsolicited full-code rewrites.
 * @param {string} language
 * @returns {string}
 */
export function buildChatSystemPrompt(language = 'C') {
  return (
    `You are a concise ${language} programming tutor in a code editor.\n` +
    'Rules:\n' +
    '1. Answer ONLY coding/programming questions. If asked anything off-topic, refuse in 1 short sentence.\n' +
    '2. Answer ONLY the specific question asked — briefly and directly (2–5 sentences max).\n' +
    '3. NEVER output full programs or rewritten/corrected editor code unless the user explicitly asks you to write code. If they ask to fix their whole editor program, briefly explain the issue in words and tell them to click "Run Analysis" -> "Show corrected code" above.\n' +
    '4. Avoid filler or unsolicited code blocks (use at most a 1–3 line syntax example only if essential to answer the question).'
  );
}

/**
 * Decide whether the user's chat question needs the editor's code attached as context.
 * Standalone coding concepts (e.g. "what is a pointer?") omit editor code to save input tokens.
 * @param {string} question
 * @param {Array<{role: string, content: string}>} [recentMessages]
 * @returns {boolean}
 */
export function questionNeedsEditorCode(question, recentMessages = [], code = '') {
  const q = typeof question === 'string' ? question.trim() : '';
  if (!q) return false;
  if (CODE_REF_RE.test(q)) return true;
  if (mentionsCodeIdentifier(q, code)) return true;

  if (q.split(/\s+/).length <= 6 && SHORT_FOLLOWUP_RE.test(q) && Array.isArray(recentMessages) && recentMessages.length > 0) {
    const lastMsg = recentMessages[recentMessages.length - 1];
    if (lastMsg?.role === 'assistant' && /your code|line\s*\d+|I think there is an issue/i.test(lastMsg.content || '')) {
      return true;
    }
  }
  return false;
}

/**
 * True when the question names a distinctive identifier from the code (e.g. "totalScore", "max_val"):
 * camelCase, snake_case or containing a digit, so plain English words never match.
 * @param {string} question
 * @param {string} code
 * @returns {boolean}
 */
function mentionsCodeIdentifier(question, code) {
  if (typeof code !== 'string' || !code) return false;
  const words = question.match(/\b[A-Za-z_][A-Za-z0-9_]{2,}\b/g) || [];
  return words.some(w =>
    /[a-z][A-Z]|_|\d/.test(w) &&
    new RegExp(`\\b${w}\\b`).test(code)
  );
}

/**
 * Return true for clearly off-topic non-coding questions so we can decline locally with 0 LLM tokens.
 * Conservative by design: anything with programming/CS cues or follow-ups passes through to the AI.
 * @param {string} question
 * @returns {boolean}
 */
export function isClearlyNonCodingQuestion(question) {
  const q = typeof question === 'string' ? question.trim() : '';
  if (!q) return false;
  if (CODING_SIGNAL_RE.test(q) || CODE_REF_RE.test(q)) return false;
  return CLEARLY_NON_CODING_RE.test(q);
}

/**
 * Prepare the bounded chat payload (last 4 messages max, conditional capped editor code).
 * @param {{ question: string, code?: string, chatMessages?: Array<{role: string, content: string}> }} params
 * @returns {{ messages: Array<{role: string, content: string}>, includedCode: boolean }}
 */
export function buildBoundedChatMessages({ question, code = '', chatMessages = [] }) {
  const trimmedCode = typeof code === 'string' ? code.trim() : '';
  const recentPrior = Array.isArray(chatMessages)
    ? chatMessages
        .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
        .slice(-(CHAT_HISTORY_LIMIT - 1))
        .map(m => ({ role: m.role, content: m.content }))
    : [];

  const needsCode = Boolean(trimmedCode) && questionNeedsEditorCode(question, recentPrior, trimmedCode);
  let userContent = `Student question: ${question}`;
  if (needsCode) {
    const safeCode = trimmedCode.length > CHAT_MAX_CODE_CHARS
      ? `${trimmedCode.slice(0, CHAT_MAX_CODE_CHARS)}\n... [truncated]`
      : trimmedCode;
    userContent = `<student_code>\n${safeCode}\n</student_code>\n\n${userContent}`;
  }

  return {
    messages: [...recentPrior, { role: 'user', content: userContent }],
    includedCode: needsCode,
  };
}
