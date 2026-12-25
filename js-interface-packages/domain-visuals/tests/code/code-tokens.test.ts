import test from 'node:test';
import assert from 'node:assert/strict';
import { tokenizeCodeLine } from '../../src/index.js';
import { tokenizeCode } from '../../src/code/shared/code-tokens.js';

test('Phase 7 Code 3/3: tokenizeCodeLine', () => {
  const toks = tokenizeCodeLine('const x = sum(1, 2); // total');
  assert.ok(toks.some((t) => t.kind === 'keyword' && t.text === 'const'));
  assert.ok(toks.some((t) => t.kind === 'function' && t.text === 'sum'));
  assert.ok(toks.some((t) => t.kind === 'number' && t.text === '1'));
  assert.ok(toks.some((t) => t.kind === 'comment' && t.text.includes('total')));
});

test('K2-24: biểu thức chính quy có "/*" không mở chú thích sang các dòng sau', () => {
  for (const language of ['js', 'ts', undefined]) {
    const lines = tokenizeCode(['const re = /\\/*/g;', 'const a = 1;', 'return /[/*]+/.test(s) ? a / 2 / b : (x) / 3; // hết'], language);
    assert.deepEqual(lines[0].find(({ text }) => text === '/\\/*/g'), { kind: 'string', text: '/\\/*/g' }, String(language));
    assert.ok(lines[1].some(({ kind, text }) => kind === 'keyword' && text === 'const'), String(language));
    assert.ok(lines[2].some(({ text }) => text === '/[/*]+/'));
    assert.ok(lines[2].some(({ kind, text }) => kind === 'number' && text === '2'));
    assert.ok(lines[2].some(({ kind, text }) => kind === 'number' && text === '3'));
    assert.equal(lines[2].at(-1)?.kind, 'comment');
  }
  assert.ok(tokenizeCode(['<p>a</p> <br />', '/* c */'], 'tsx')[1][0].kind === 'comment');
  assert.ok(tokenizeCode(['<p>a</p>'], 'tsx')[0].every(({ kind }) => kind !== 'string'));
});
