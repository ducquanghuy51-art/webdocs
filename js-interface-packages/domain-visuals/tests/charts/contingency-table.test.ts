import test from 'node:test';
import assert from 'node:assert/strict';
import { ContingencyTableView, contingencyTableProfile } from '../../src/charts/contingency-table/index.js';
import { assertFigureContract, measure, rejectedPaths, render } from './drawn-figure.js';

const table = (counts: number[][], extra: object = {}) => ({
  rowLabels: counts.map((_, r) => `H${r}`),
  columnLabels: counts[0].map((_, c) => `C${c}`),
  counts,
  ...extra,
});
const COUNTS = [
  [10, 20],
  [30, 40],
];
const rejected = (input: unknown) => rejectedPaths(ContingencyTableView, contingencyTableProfile, input);

test('Contingency: hồ sơ, mẫu, tiến trình và dữ liệu sai theo hợp đồng', () => {
  assertFigureContract(ContingencyTableView, contingencyTableProfile, [
    table(Array.from({ length: 10 }, (_, r) => Array.from({ length: 8 }, (_, c) => 1000000 + r * c))),
    table([[0]]),
    table(COUNTS, { showMarginals: false }),
  ]);
});

test('Contingency: tổng hàng, cột, chung được cộng đúng trên hình', () => {
  const texts = (part: string) =>
    measure(render(ContingencyTableView, table(COUNTS))).boxes.filter((box) => box.part === part).map((box) => box.text);
  assert.deepEqual(texts('row-total'), ['30', '70']);
  assert.deepEqual(texts('column-total'), ['40', '60']);
  assert.deepEqual(texts('total'), ['100']);
});

test('Contingency: kỳ vọng sai, ô thiếu, tần số âm đều bị nêu', () => {
  assert.deepEqual(rejected(table(COUNTS, { expected: [[12, 18], [28, 42]] })), []);
  assert.deepEqual(rejected(table(COUNTS, { expected: [[12, 18], [28, 24]] })), ['expected[1][1]']);
  assert.deepEqual(rejected(table([[1, 2], [3]])), ['counts[1]']);
  assert.deepEqual(rejected(table([[1.5, -2]])), ['counts[0][0]', 'counts[0][1]']);
  assert.deepEqual(rejected(table(COUNTS, { highlightCell: [0, 2] })), ['highlightCell[1]']);
});

test('Contingency: ô được nhấn có khung riêng, số kỳ vọng dùng dấu phẩy', () => {
  const html = render(ContingencyTableView, table([[30, 10], [25, 15]], { highlightCell: [0, 1], expected: [[27.5, 12.5], [27.5, 12.5]] }));
  assert.equal(measure(html).boxes.filter((box) => box.part === 'highlight').length, 1);
  assert.match(html, />\(27,5\)</);
});
