import test from 'node:test';
import assert from 'node:assert/strict';
import { tokenizeCodeLine } from '../../src/index.js';

test('Phase 7 Code 3/3: tokenizeCodeLine', () => {
  const toks = tokenizeCodeLine('const x = sum(1, 2); // total');
  assert.ok(toks.some((t) => t.kind === 'keyword' && t.text === 'const'));
  assert.ok(toks.some((t) => t.kind === 'function' && t.text === 'sum'));
  assert.ok(toks.some((t) => t.kind === 'number' && t.text === '1'));
  assert.ok(toks.some((t) => t.kind === 'comment' && t.text.includes('total')));
});
