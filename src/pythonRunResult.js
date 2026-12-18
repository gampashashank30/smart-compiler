/**
 * Read the result of the student's most recent Run of exactly this Python code
 * from run history, so AI analysis can label crashes from what really happened.
 *
 * @param {string} code  current editor code
 * @param {Array<{code:string,status:string,errorType:string|null,killed:boolean,stdout?:string,output?:string}>} entries  newest first
 * @returns {{ok:true}|{exception:string,line:number|null}|null}  null = no usable run
 */
export function lastPythonRunFor(code, entries) {
  if (typeof code !== 'string' || !Array.isArray(entries)) return null;
  const current = code.trimEnd();
  const entry = entries.find(e => e && typeof e.code === 'string' && e.code.trimEnd() === current);
  if (!entry || entry.killed || entry.errorType === 'compile-error') return null;
  if (entry.status === 'success') return { ok: true };
  return parsePythonTraceback(entry.stdout ?? entry.output ?? '');
}

/**
 * Pull the exception class and the student's line out of a Python traceback.
 * @param {string} text
 * @returns {{exception:string,line:number|null}|null}
 */
export function parsePythonTraceback(text) {
  const t = String(text || '').replace(new RegExp(String.fromCharCode(27) + '\\[[0-9;]*m', 'g'), '');
  const start = t.lastIndexOf('Traceback (most recent call last):');
  if (start < 0) return null;
  const tb = t.slice(start);

  // Deepest frame in the student's own file (main.py); library frames are skipped.
  let line = null;
  for (const m of tb.matchAll(/File "[^"]*main\.py", line (\d+)/g)) line = Number(m[1]);

  // The final "ExceptionName: message" line.
  const lines = tb.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  for (let i = lines.length - 1; i > 0; i--) {
    const m = lines[i].match(/^([A-Za-z_][\w.]*?)(?::\s|:$|$)/);
    if (m && /^[A-Z]/.test(m[1].split('.').pop()) && !/^(File|Traceback)$/.test(m[1])) {
      const exception = m[1].split('.').pop();
      if (/^[A-Z][A-Za-z0-9_]{0,39}$/.test(exception)) return { exception, line };
    }
  }
  return null;
}
