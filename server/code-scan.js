'use strict';
/**
 * Blank out comments and string contents so keyword checks only see real code.
 * A single forward pass: regexes for this take quadratic time on unclosed quotes
 * or comments, which let one 100 KB submission block the server for seconds.
 *
 * @param {string} code
 * @param {'c'|'java'|'python'} language
 */
function stripCommentsAndStrings(code, language) {
  const python = language === 'python';
  const out = [];
  let i = 0;
  let from = 0;
  const skipTo = (end, replacement) => {
    out.push(code.slice(from, i), replacement);
    i = end;
    from = end;
  };
  const endOf = (needle, start) => {
    const at = code.indexOf(needle, start);
    return at === -1 ? code.length : at;
  };

  while (i < code.length) {
    const ch = code[i];
    if (python ? ch === '#' : ch === '/' && code[i + 1] === '/') {
      skipTo(endOf('\n', i), '');
    } else if (!python && ch === '/' && code[i + 1] === '*') {
      skipTo(Math.min(endOf('*/', i + 2) + 2, code.length), ' ');
    } else if (ch === '"' || ch === "'") {
      const quote = (python || language === 'java') && code.startsWith(ch.repeat(3), i) ? ch.repeat(3) : ch;
      let end = i + quote.length;
      let closed = false;
      while (end < code.length) {
        if (code[end] === '\\') { end += 2; continue; }
        if (code.startsWith(quote, end)) { closed = true; break; }
        if (quote.length === 1 && code[end] === '\n') break;
        end++;
      }
      // An unclosed quote is not a string: keep scanning the text after it as code.
      if (closed) skipTo(end + quote.length, ch + ch);
      else if (quote.length === 3) skipTo(code.length, code.slice(i));
      else { i = Math.max(i + 1, Math.min(end, code.length)); }
    } else {
      i++;
    }
  }
  out.push(code.slice(from));
  return out.join('');
}

module.exports = { stripCommentsAndStrings };
