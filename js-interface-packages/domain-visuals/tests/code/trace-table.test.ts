import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { TraceTableView } from '../../src/index.js';
import { TraceTableRenderer } from '../../src/renderers/index.js';

import { assertCodeProfile, markupOf, textsOf } from './code-figure.js';
import { rejectedPaths as rejected } from '../chemistry/drawn-figure.js';
import { traceTableProfile } from '../../src/code/trace-table/index.js';
const h = React.createElement;

test('TraceTableView renders safely via SSR renderToStaticMarkup (Wave 1)', () => {
  const html = renderToStaticMarkup(
    React.createElement(TraceTableView, {
      columns: ['i', 'sum'],
      steps: [{ step: 1, values: { i: 1, sum: 1 } }],
      progress: 1,
    }),
  );
  assert.ok(html.length > 40, 'TraceTableView rendered empty markup');
});

test('TraceTableRenderer renders cleanly at progress 0, 0.5, 1', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(TraceTableRenderer, {
        progress,
        columns: ['i', 'sum'],
        steps: [{ step: 1, values: { i: 1, sum: 1 } }],
      }),
    );
    assert.match(html, /<(svg|div|table)/, `TraceTableRenderer@${progress} must render valid markup`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `TraceTableRenderer@${progress} must not contain NaN/Infinity/undefined`);
  }
});

test('Phase 7 Code 3/3: TraceTableView', () => {
  const html = renderToStaticMarkup(
    React.createElement(TraceTableView, {
      theme: 'editorial',
      columns: ['i', 'sum'],
      steps: [
        { step: 1, values: { i: 0, sum: 0 } },
        { step: 2, values: { i: 1, sum: 1 } },
      ],
    }),
  );
  assert.ok(html.includes('data-active-step="true"'));
  assert.ok(html.includes('data-changed="true"'));
});

test('TraceTableView: hồ sơ đủ 9 phần, dữ liệu sai hiện thông báo', () => {
  assertCodeProfile(TraceTableView, traceTableProfile);
});

test('TraceTableView: số cột khớp số giá trị, bước không lặp hay lùi', () => {
  const columns = ['lo', 'hi'];
  const row = (step: number, values: object) => ({ step, values });
  assert.deepEqual(rejected(traceTableProfile, { columns, steps: [row(1, { lo: 0 })] }), ['steps[0].values.hi']);
  assert.deepEqual(rejected(traceTableProfile, { columns, steps: [row(1, { lo: 0, hi: 1, mid: 0 })] }), ['steps[0].values.mid']);
  assert.deepEqual(rejected(traceTableProfile, { columns, steps: [row(1, { lo: NaN, hi: 1 })] }), ['steps[0].values.lo']);
  assert.deepEqual(rejected(traceTableProfile, { columns, steps: [row(2, { lo: 0, hi: 1 }), row(2, { lo: 1, hi: 1 })] }), ['steps[1].step']);
  assert.deepEqual(rejected(traceTableProfile, { columns: ['lo', 'lo'], steps: [row(1, { lo: 0 })] }), ['columns[1]']);
  // Cột "Bước" đã có sẵn từ `step`; khai thêm thì bảng in hai lần.
  assert.deepEqual(rejected(traceTableProfile, { columns: ['step', 'lo'], steps: [row(1, { step: 1, lo: 0 })] }), ['columns[0]']);
});

test('TraceTableView: giá trị giữ nguyên, ô đổi phân biệt được khi in xám, đầu bảng lặp khi in', () => {
  const data = { columns: ['s'], steps: [{ step: 1, values: { s: '  a  <b> 🌍' } }, { step: 2, values: { s: '' } }] };
  for (const medium of ['video', 'slide', 'book'] as const) {
    const html = markupOf(TraceTableView, { ...data, medium });
    assert.deepEqual(textsOf(html, 'data-value'), ['  a  <b> 🌍', '']);
    assert.match(html, /white-space:pre-wrap/);
    assert.match(html, /data-changed="true"[^>]*box-shadow:inset/);
    assert.match(html, /display:table-header-group/);
    assert.match(html, /break-inside:avoid/);
  }
});

test('TraceTableView: hai bộ mẫu khớp kết quả chạy lại thuật toán', () => {
  const sorted = [2, 5, 8, 12, 16, 24, 31, 40];
  const search = [];
  for (let lo = 0, hi = sorted.length - 1; lo <= hi; ) {
    const mid = (lo + hi) >> 1;
    search.push({ lo, mid, hi, 'arr[mid]': sorted[mid] });
    if (sorted[mid] === 31) break;
    if (sorted[mid] < 31) lo = mid + 1;
    else hi = mid - 1;
  }
  assert.deepEqual(traceTableProfile.samples.typical.steps.map((row) => row.values), search);

  const edges = [['A', 'B', 4], ['A', 'C', 2], ['C', 'B', 1], ['B', 'D', 5]] as const;
  const distance: Record<string, number> = { A: 0 };
  const settled: string[] = [];
  const queue: [string, number][] = [['A', 0]];
  const expected: unknown[] = [[0, '∞', '∞', '∞', '{}']];
  while (queue.length > 0) {
    queue.sort((left, right) => left[1] - right[1]);
    const [node] = queue.shift()!;
    if (settled.includes(node)) continue;
    settled.push(node);
    for (const [from, to, weight] of edges) {
      const next = from === node ? to : to === node ? from : undefined;
      if (next && !settled.includes(next) && distance[node] + weight < (distance[next] ?? Infinity)) {
        distance[next] = distance[node] + weight;
        queue.push([next, distance[next]]);
      }
    }
    expected.push([...['A', 'B', 'C', 'D'].map((name) => distance[name] ?? '∞'), `{${settled.join(', ')}}`]);
  }
  const columns = ['d[A]', 'd[B]', 'd[C]', 'd[D]', 'đã chốt'];
  assert.deepEqual(traceTableProfile.samples.edge.steps.map((row) => columns.map((column) => row.values[column])), expected);
});
