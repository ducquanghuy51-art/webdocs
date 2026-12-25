import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { cycles } from '../checks/imports.mjs';
import { colorsIn } from '../checks/theme.mjs';
import { compare, prune, readExceptions, total, writeExceptions } from '../lib/exceptions.mjs';

const allowed = { 'a.tsx': { '#111': 2 }, 'b.tsx': { '#222': 1 } };

test('danh sách: lỗi mới, lỗi tăng và dòng đã hết lỗi đều bị nêu', () => {
  assert.deepEqual(compare(allowed, allowed), { fresh: [], stale: [] });
  const { fresh, stale } = compare({ 'a.tsx': { '#111': 3 }, 'c.tsx': { '#333': 1 } }, allowed);
  assert.deepEqual(fresh.map(({ item, now, limit }) => [item, now, limit]), [['a.tsx', 3, 2], ['c.tsx', 1, 0]]);
  assert.deepEqual(stale.map(({ item, now, limit }) => [item, now, limit]), [['b.tsx', 0, 1]]);
});

test('danh sách: prune chỉ làm ngắn, không nhận lỗi mới', () => {
  assert.deepEqual(prune({ 'a.tsx': { '#111': 1 }, 'c.tsx': { '#333': 9 } }, allowed), { 'a.tsx': { '#111': 1 } });
  assert.deepEqual(prune({ 'a.tsx': { '#111': 5 }, 'b.tsx': { '#222': 1 } }, allowed), allowed);
});

test('danh sách: ghi ra có thứ tự, mỗi mục một dòng, đọc lại như cũ', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'verify-interface-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  assert.equal(readExceptions(dir, 'x'), null);
  writeExceptions(dir, 'x', { b: { z: 1, y: 2 }, a: { k: 3 }, empty: {} });
  assert.equal(fs.readFileSync(path.join(dir, 'x.json'), 'utf8'), '{\n  "a": {"k":3},\n  "b": {"y":2,"z":1}\n}\n');
  assert.equal(total(readExceptions(dir, 'x')), 6);
});

test('màu: nhận mọi cách viết, bỏ qua mã neo', () => {
  assert.deepEqual(colorsIn('1px solid #ABCDEF'), ['#abcdef']);
  assert.deepEqual(colorsIn('rgba(0, 0, 0, .5)'), ['rgba(0,0,0,.5)']);
  assert.deepEqual(colorsIn('p-2 bg-white text-slate-800/60'), ['bg-white', 'text-slate-800/60']);
  assert.deepEqual(colorsIn('url(#fade) href="#abc" var(--ink) rgb(var(--x)) text-sm'), []);
});

test('chu trình: gộp đúng nhóm, tệp chỉ đứng ngoài thì không tính', () => {
  const graph = new Map([['a', new Set(['b'])], ['b', new Set(['c'])], ['c', new Set(['a', 'd'])], ['d', new Set()], ['e', new Set(['a'])]]);
  assert.deepEqual(cycles(graph).map((group) => group.sort()), [['a', 'b', 'c']]);
});
