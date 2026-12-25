import test from 'node:test';
import assert from 'node:assert/strict';
import { SummaryStatsPanelView, summaryStatsPanelProfile } from '../../src/charts/summary-stats-panel/index.js';
import { assertFigureContract, rejectedPaths, render } from './drawn-figure.js';

const DATA = [2, 4, 4, 4, 5, 5, 7, 9];
const rejected = (input: unknown) => rejectedPaths(SummaryStatsPanelView, summaryStatsPanelProfile, input);
const panel = (label: string, value: number, extra: object = {}) => ({ data: DATA, divisor: 'n', stats: [{ label, value }], ...extra });

test('SummaryStats: hồ sơ, mẫu, tiến trình và dữ liệu sai theo hợp đồng', () => {
  assertFigureContract(SummaryStatsPanelView, summaryStatsPanelProfile, [
    { stats: [{ label: 'n', value: 1 }] },
    { divisor: 'n-1', columns: 6, stats: Array.from({ length: 12 }, (_, i) => ({ label: `Chỉ số của nhóm ${i + 1}`, value: 1234567.891, unit: 'kg' })) },
  ]);
});

test('SummaryStats: đại lượng tính lại từ số liệu, phân biệt chia n và n − 1', () => {
  assert.deepEqual(rejected(panel('Trung bình', 5)), []);
  assert.deepEqual(rejected(panel('Trung bình', 5.2)), ['stats[0].value']);
  assert.deepEqual(rejected(panel('Trung vị', 4.5)), []);
  assert.deepEqual(rejected(panel('Trung vị', 4)), ['stats[0].value']);
  assert.deepEqual(rejected(panel('Độ lệch chuẩn', 2)), []);
  assert.deepEqual(rejected(panel('Độ lệch chuẩn', 2.14)), ['stats[0].value']);
  assert.deepEqual(rejected(panel('Độ lệch chuẩn', 2.14, { divisor: 'n-1' })), []);
  assert.deepEqual(rejected(panel('Phương sai', 4.57, { divisor: 'n-1' })), []);
  assert.deepEqual(rejected(panel('n', 9)), ['stats[0].value']);
  assert.deepEqual(rejected({ data: DATA, stats: [{ label: 'Độ lệch chuẩn', value: 2 }] }), ['divisor']);
  assert.deepEqual(rejected({ data: DATA, stats: [{ label: 'x̄', measure: 'mean', value: 6 }] }), ['stats[0].value']);
});

test('SummaryStats: không có số liệu vẫn bắt được bộ số tự mâu thuẫn', () => {
  const stats = (...pairs: [string, number][]) => ({ divisor: 'n', stats: pairs.map(([label, value]) => ({ label, value })) });
  assert.deepEqual(rejected(stats(['Độ lệch chuẩn', 2], ['Phương sai', 9])), ['stats[1].value']);
  assert.deepEqual(rejected(stats(['Phương sai', -1])), ['stats[0].value']);
  assert.deepEqual(rejected(stats(['Trung bình', 11], ['Lớn nhất', 10])), ['stats[0].value']);
  assert.deepEqual(rejected(stats(['Cỡ mẫu', 2.5])), ['stats[0].value']);
});

test('SummaryStats: số dùng dấu phẩy và ghi rõ mẫu số', () => {
  const html = render(SummaryStatsPanelView, { divisor: 'n-1', stats: [{ label: 'Độ lệch chuẩn', value: 1.25 }] });
  assert.match(html, />1,25</);
  assert.match(html, />Phương sai, độ lệch chuẩn chia cho n − 1/);
});

test('SummaryStats: dòng phụ và nhãn công thức vẫn dùng được', () => {
  const html = render(SummaryStatsPanelView, {
    subtitle: 'n = 120 mẫu',
    latexMode: 'svg-foreign-object',
    stats: [{ label: '\\bar{x}', value: 7.45 }],
  });
  assert.match(html, /n = 120 mẫu/);
  assert.match(html, /dv-katex/);
});

test('SummaryStats: phép kiểm không phụ thuộc một cách đặt tên (K1-02)', () => {
  const paths = (label: string, value: number) => rejected(panel(label, value));
  for (const label of ['Số trung bình', 'x̄', '\\bar{x}', '\\overline{x}', '$\\bar x$', 'Trung bình cộng', 'Giá trị trung bình', 'Trung bình mẫu']) {
    assert.deepEqual(paths(label, 99), ['stats[0].value'], label);
    assert.deepEqual(paths(label, 5), [], label);
  }
  for (const label of ['s', 's_x', 'σ', '\\sigma', 'Độ lệch chuẩn mẫu', 'Độ lệch chuẩn (s)', 'SD']) {
    assert.deepEqual(paths(label, -5), ['stats[0].value'], label);
    assert.deepEqual(paths(label, 2), [], label);
  }
  for (const label of ['Phương sai mẫu', 's²', 's^2', '\\sigma^{2}', 'Phương sai của mẫu số liệu']) {
    assert.deepEqual(paths(label, -3), ['stats[0].value'], label);
    assert.deepEqual(paths(label, 4), [], label);
  }
  for (const [label, value] of [['Me', 4.5], ['M_e', 4.5], ['Số trung vị', 4.5], ['Giá trị nhỏ nhất', 2], ['Giá trị lớn nhất', 9], ['N', 8]] as const) {
    assert.deepEqual(paths(label, value), [], label);
    assert.deepEqual(paths(label, value + 40.5), ['stats[0].value'], label);
  }
  // Không có số liệu gốc vẫn chặn độ phân tán âm.
  assert.deepEqual(rejected({ divisor: 'n', stats: [{ label: 's', value: -5 }] }), ['stats[0].value']);
  // Có số liệu gốc: số nào không nhận ra đại lượng thì phải nói rõ, không được vẽ lặng lẽ.
  assert.deepEqual(paths('Chỉ số A', 99), ['stats[0].measure']);
  assert.deepEqual(rejected(panel('Chỉ số A', 99, { stats: [{ label: 'Chỉ số A', value: 99, measure: 'other' }] })), []);
  assert.deepEqual(rejected(panel('Chỉ số A', 99, { stats: [{ label: 'Chỉ số A', value: 99, measure: 'mean' }] })), ['stats[0].value']);
});
