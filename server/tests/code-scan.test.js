'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { stripCommentsAndStrings: strip } = require('../code-scan');
const { checkDangerousCode } = require('../executor');

test('ignores comments and strings', () => {
  assert.strictEqual(checkDangerousCode('// system("ls")\n/* fork() */ int main(){ printf("system(\\"x\\")"); }', 'c'), null);
  assert.strictEqual(checkDangerousCode('# os.system\nprint("os.system(1)")\n"""subprocess.run"""', 'python'), null);
});

test('still finds real calls, also after tricky quotes', () => {
  assert.ok(checkDangerousCode('int main(){ system("ls"); }', 'c'));
  assert.ok(checkDangerousCode('char c = \'"\'; int main(){ fork(); }', 'c'));
  assert.ok(checkDangerousCode('char *s = "/*"; int main(){ fork(); }', 'c'));
  assert.ok(checkDangerousCode('int a = \'; system("ls");', 'c'));
  assert.ok(checkDangerousCode('import os\nx = "#"; os.system("ls")', 'python'));
  assert.ok(checkDangerousCode('class A { void f() { new ProcessBuilder("ls"); } }', 'java'));
});

test('stays fast on hostile 100 KB input', () => {
  for (const unit of ['\\"', '"', "'", '/*', '//', '"""', "'''", '"\n', '\\']) {
    for (const lang of ['c', 'java', 'python']) {
      const start = Date.now();
      strip(unit.repeat(100000 / unit.length), lang);
      assert.ok(Date.now() - start < 300, `${JSON.stringify(unit)} ${lang}: ${Date.now() - start}ms`);
    }
  }
});
