'use strict';
// Run with: cd server && npm test
const test = require('node:test');
const assert = require('node:assert');
const { validateAiJsonResponse: validate } = require('../ai-response-utils');

function timed(raw, prompt = 'Return JSON') {
  const start = Date.now();
  const result = validate(raw, prompt);
  assert.ok(Date.now() - start < 1000, `took ${Date.now() - start}ms`);
  return result;
}

test('accepts plain, fenced and embedded JSON', () => {
  assert.deepStrictEqual(timed('{"a":1}'), { ok: true, normalizedJson: '{"a":1}' });
  assert.deepStrictEqual(timed('```json\n{"a":1}\n```'), { ok: true, normalizedJson: '{"a":1}' });
  assert.deepStrictEqual(timed('Sure: ```\n[{"a":1}]\n``` ok', 'JSON array'), { ok: true, normalizedJson: '[{"a":1}]' });
  assert.deepStrictEqual(timed('Here you go {"a":{"b":2}} bye').ok, true);
});

test('broken JSON starting with a brace does not loop forever (Dec 22 outage)', () => {
  assert.strictEqual(timed('{"feedback": "use "x" here"}').ok, false);
  assert.strictEqual(timed('{}}').ok, false);
});

test('unclosed fence followed by whitespace is fast', () => {
  assert.strictEqual(timed('```json\n' + '\n'.repeat(100000) + 'x').ok, false);
});

test('many braces are fast', () => {
  assert.strictEqual(timed('{x'.repeat(20000) + '}').ok, false);
  const big = JSON.stringify({ list: Array.from({ length: 500 }, (_, i) => ({ i })) });
  assert.strictEqual(timed('Result: ' + big).normalizedJson, big);
});
