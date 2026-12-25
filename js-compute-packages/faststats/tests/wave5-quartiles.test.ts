import test from 'node:test';
import assert from 'node:assert/strict';
import {
  chartLayer,
  createFreq,
  createGrouped,
  createRaw,
  createSeries,
  fitViewport,
  statIQR,
  statOutliers,
  statQuantile,
  statSummary,
} from '../src/index.js';

// Sách giáo khoa: Q1, Q3 là trung vị của nửa dưới, nửa trên mẫu đã sắp xếp; cỡ lẻ thì bỏ trung vị.
// Giá trị mong đợi tính tay: [mẫu, Q1, Me, Q3]. Mẫu một phần tử không có hai nửa nên Q1 = Q3 = Me.
const CASES: readonly (readonly [readonly number[], number, number, number])[] = [
  [[5], 5, 5, 5],
  [[3, 1], 1, 2, 3],
  [[9, 1, 2], 1, 2, 9],
  [[1, 2, 3, 10], 1.5, 2.5, 6.5],
  [[1, 2, 3, 4, 5, 6, 7], 2, 4, 6],
  [[2, 4, 4, 4, 5, 5, 7, 9], 4, 4.5, 6],
  [[9, 8, 7, 6, 5, 4, 3, 2, 1], 2.5, 5, 7.5],
];

test('Tứ phân vị của statSummary và statIQR theo trung vị của hai nửa', () => {
  for (const [values, q1, median, q3] of CASES) {
    const ds = createRaw('q', [...values]);
    const summary = statSummary(ds);
    assert.deepEqual([summary.q1, summary.median, summary.q3, summary.iqr], [q1, median, q3, q3 - q1], `mẫu [${values}]`);
    assert.equal(statIQR(ds), q3 - q1, `IQR mẫu [${values}]`);
  }
});

test('Bảng tần số và dãy số dùng cùng định nghĩa tứ phân vị', () => {
  const freq = createFreq('f', [{ value: 1, freq: 3 }, { value: 2, freq: 2 }, { value: 8, freq: 2 }]);
  const series = createSeries('s', [1, 1, 1, 2, 2, 8, 8].map((y, t) => ({ t, y })));
  for (const ds of [freq, series]) {
    const { q1, q3 } = statSummary(ds);
    assert.deepEqual([q1, q3], [1, 8]);
  }
});

// Mẫu cỡ 7: Q1 = 10, Q3 = 14, hàng rào [4; 20] nên 19 không phải ngoại lai.
const FENCE_SAMPLE = [0, 10, 11, 12, 13, 14, 19];

test('Hàng rào ngoại lai dựng trên tứ phân vị sách giáo khoa', () => {
  const out = statOutliers(createRaw('o', FENCE_SAMPLE));
  assert.deepEqual([out.lowerFence, out.upperFence], [4, 20]);
  assert.deepEqual(out.outliers, [0]);
  assert.deepEqual(out.indices, [0]);
});

test('Biểu đồ hộp vẽ hộp, râu và ngoại lai theo cùng tứ phân vị', () => {
  const layer = chartLayer(createRaw('b', FENCE_SAMPLE), 'boxplot', fitViewport({ x: [0, 20], y: [0, 20] }), 'sgk-vietnam');
  const find = (id: string) => layer.primitives.find((p) => p.id === id);
  const box = find('b-box');
  assert.ok(box?.kind === 'polyline');
  assert.deepEqual([box.points[0]?.[0], box.points[1]?.[0]], [10, 14]);
  const lo = find('b-whisker-lo');
  const hi = find('b-whisker-hi');
  assert.ok(lo?.kind === 'line' && hi?.kind === 'line');
  assert.deepEqual([lo.from[0], hi.to[0]], [10, 19]);
  assert.equal(layer.primitives.filter((p) => p.kind === 'circle').length, 1);
});

test('Mẫu ghép nhóm: hàng rào dùng tứ phân vị công thức ghép nhóm, như statSummary', () => {
  const ds = createGrouped('g', [{ min: 0, max: 10, freq: 2 }, { min: 10, max: 20, freq: 6 }, { min: 20, max: 30, freq: 2 }]);
  // n = 10: Q1 = 10 + (2,5 − 2)/6·10, Q3 = 10 + (7,5 − 2)/6·10.
  const q1 = 10 + 5 / 6;
  const q3 = 10 + 55 / 6;
  const out = statOutliers(ds);
  assert.ok(Math.abs(out.lowerFence - (q1 - 1.5 * (q3 - q1))) < 1e-9);
  assert.ok(Math.abs(out.upperFence - (q3 + 1.5 * (q3 - q1))) < 1e-9);
  assert.deepEqual(out.outliers, []);
});

test('statQuantile là phân vị tổng quát, vẫn nội suy tuyến tính', () => {
  const ds = createRaw('p', [1, 2, 3, 10]);
  assert.equal(statQuantile(ds, 0.25), 1.75);
  assert.equal(statQuantile(ds, 0.75), 4.75);
});
