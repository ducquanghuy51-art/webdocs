import test from 'node:test';
import assert from 'node:assert/strict';
import { DiscretePMFChartView, discretePMFChartProfile } from '../../src/charts/discrete-pmf-chart/index.js';
import { checkDrawnFigure } from '../../src/contracts/index.js';
import { assertFigureContract, measure, rejectedPaths, render } from './drawn-figure.js';

const points = (...probabilities: number[]) => probabilities.map((probability, k) => ({ k, probability }));
const BASE = points(0.1, 0.3, 0.4, 0.2);

test('PMF: hồ sơ, mẫu, tiến trình và dữ liệu sai theo hợp đồng', () => {
  assertFigureContract(DiscretePMFChartView, discretePMFChartProfile, [
    { points: points(1) },
    { points: [{ k: 'Sấp', probability: 0.5 }, { k: 'Ngửa', probability: 0.5 }] },
    { points: Array.from({ length: 41 }, (_, k) => ({ k, probability: k < 40 ? 0.0244 : 0.024 })), showCumulative: true },
  ]);
});

test('PMF: que đúng vị trí theo k, hàm tích lũy là bậc thang trên trục 0..1', () => {
  const data = { points: [{ k: 0, probability: 0.25 }, { k: 1, probability: 0.25 }, { k: 4, probability: 0.5 }], showCumulative: true };
  const drawing = measure(render(DiscretePMFChartView, data));
  const x = drawing.segments.filter((s) => s.part === 'stem').map((s) => s.x1);
  assert.ok(Math.abs((x[2] - x[1]) / (x[1] - x[0]) - 3) < 1e-6, 'khoảng cách theo giá trị k');
  const zero = drawing.segments.find((s) => s.part === 'stem')!.y1;
  const steps = drawing.segments.filter((s) => s.part === 'cdf');
  assert.ok(steps.every((s) => s.y1 === s.y2), 'đoạn nằm ngang');
  const height = steps.map((s) => zero - s.y1);
  assert.deepEqual(height.map((h) => Number((h / height[3]).toFixed(3))), [0, 0.25, 0.5, 1]);
});

test('PMF: số dùng dấu phẩy, E[X] và Var(X) hiện đúng', () => {
  const html = render(DiscretePMFChartView, { points: BASE, expectedValue: 1.7, variance: 0.81 });
  assert.match(html, /E\[X\] = 1,7 · Var\(X\) = 0,81/);
  assert.match(html, />0,4</);
});

test('PMF: xác suất, tổng, kỳ vọng và phương sai sai đều bị nêu', () => {
  const rejected = (input: unknown) => rejectedPaths(DiscretePMFChartView, discretePMFChartProfile, input);
  assert.deepEqual(rejected({ points: points(-0.2, 1.2) }), ['points[0].probability', 'points[1].probability']);
  assert.deepEqual(rejected({ points: points(0.5, 0.4) }), ['points']);
  assert.deepEqual(rejected({ points: points(0.333, 0.333, 0.333) }), []);
  assert.deepEqual(rejected({ points: points(0.6, 0.3), tailProbability: 0.1 }), []);
  assert.deepEqual(rejected({ points: BASE, expectedValue: 2 }), ['expectedValue']);
  assert.deepEqual(rejected({ points: BASE, variance: 0.9 }), ['variance']);
  assert.deepEqual(rejected({ points: [{ k: 'a', probability: 1 }], expectedValue: 1 }), ['expectedValue']);
  assert.deepEqual(rejected({ points: [{ k: 2, probability: 0.5 }, { k: 1, probability: 0.5 }] }), ['points[1].k']);
  assert.deepEqual(rejected({ points: BASE, accentColor: '#38bdf8' }), ['accentColor']);
});

test('PMF: phép kiểm hình bắt được que vẽ sai chiều cao', () => {
  const data = { points: BASE };
  const drawing = measure(render(DiscretePMFChartView, data));
  let seen = 0;
  const boxes = drawing.boxes.map((box) => (box.part === 'marker' && ++seen === 2 ? { ...box, y: box.y - 9 } : box));
  assert.ok(checkDrawnFigure(discretePMFChartProfile, data, { ...drawing, boxes }).some((i) => i.path === 'points[1].probability'));
});

test('PMF: nhãn công thức KaTeX vẫn dùng được', () => {
  const html = render(DiscretePMFChartView, { points: BASE, expectedValue: 1.7, latexMode: 'svg-foreign-object' });
  assert.match(html, /dv-katex/);
});

test('PMF: giá trị cùng xác suất được mô tả là bằng nhau (K1-17)', () => {
  const describe = (...p: number[]) => discretePMFChartProfile.describe({ points: points(...p) });
  assert.match(describe(0.25, 0.25, 0.25, 0.25), /Mọi giá trị có xác suất bằng nhau/);
  assert.doesNotMatch(describe(0.25, 0.25, 0.25, 0.25), /lớn nhất/);
  assert.match(describe(0.1, 0.4, 0.4, 0.1), /lớn nhất là 1 và 2 \(bằng nhau\)/);
});

test('PMF: không làm tròn hai lần xác suất nhỏ; nửa thì làm tròn lên (K1-19)', () => {
  const html = render(DiscretePMFChartView, { points: points(0.0025, 0.0225, 0.975) });
  assert.match(html, />0,0025</);
  assert.match(html, />0,023</);
  assert.doesNotMatch(html, />0,003<|>0,022</);
});
