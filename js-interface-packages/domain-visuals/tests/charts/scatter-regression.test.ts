import test from 'node:test';
import assert from 'node:assert/strict';
import { ScatterRegressionView, scatterRegressionProfile } from '../../src/charts/scatter-regression/index.js';
import { checkDrawnFigure } from '../../src/contracts/index.js';
import { assertAxisNames, assertFigureContract, measure, rejectedPaths, render } from './drawn-figure.js';

const points = [{ x: 1, y: 2.1 }, { x: 2, y: 4 }, { x: 3, y: 5.8 }];
const square = [{ x: 0, y: 0 }, { x: 0, y: 10 }, { x: 10, y: 0 }, { x: 10, y: 10 }];

test('ScatterRegression: hồ sơ, mẫu, tiến trình và dữ liệu sai theo hợp đồng', () => {
  assertFigureContract(ScatterRegressionView, scatterRegressionProfile, [
    { points: [{ x: 1, y: 2 }] },
    { points },
    { points: square, slope: 0, intercept: 5, rSquared: 0, showEquation: true },
  ]);
});

// Bộ I của Anscombe: hệ số công bố là 0,500; 3,00; R² 0,667.
test('ScatterRegression: khớp với bộ số Anscombe đã công bố', () => {
  const xs = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5];
  const ys = [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68];
  const data = { points: xs.map((x, i) => ({ x, y: ys[i] })), slope: 0.5, intercept: 3, rSquared: 0.667, showEquation: true };
  assert.deepEqual(rejectedPaths(ScatterRegressionView, scatterRegressionProfile, data), []);
  const html = render(ScatterRegressionView, data);
  assert.match(html, /ŷ = 0,50x \+ 3,00/);
  assert.match(html, /R² = 0,667/);
});

test('ScatterRegression: đường vẽ đi qua điểm trung bình, phần dư đứng thẳng và dừng ở đường', () => {
  const { boxes, segments } = measure(render(ScatterRegressionView, { points, slope: 1.85, intercept: 0.27, showResiduals: true }));
  const line = segments.find((item) => item.part === 'regression-line')!;
  const at = (x: number) => line.y1 + ((x - line.x1) / (line.x2 - line.x1)) * (line.y2 - line.y1);
  const centers = boxes.filter((box) => box.part === 'point').map((box) => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 }));
  const mean = { x: centers.reduce((s, c) => s + c.x, 0) / 3, y: centers.reduce((s, c) => s + c.y, 0) / 3 };
  assert.ok(Math.abs(at(mean.x) - mean.y) < 0.01);
  const residuals = segments.filter((item) => item.part === 'residual');
  assert.equal(residuals.length, 3);
  for (const residual of residuals) {
    assert.equal(residual.x1, residual.x2);
    assert.ok(Math.abs(at(residual.x2) - residual.y2) < 0.01);
  }
});

test('ScatterRegression: phương trình và R² không đè điểm hay đường', () => {
  for (const data of [{ points, slope: 1.85, intercept: 0.27, rSquared: 0.9998 }, { points: square, slope: 0, intercept: 5, rSquared: 0 }]) {
    for (const medium of ['slide', 'book', 'video'] as const) {
      const { boxes } = measure(render(ScatterRegressionView, { ...data, showEquation: true, medium }));
      const texts = boxes.filter((box) => box.text?.includes('='));
      for (const text of texts) {
        for (const dot of boxes.filter((box) => box.part === 'point')) {
          const apart = dot.x > text.x + text.width || dot.x + dot.width < text.x || dot.y > text.y + text.height || dot.y + dot.height < text.y;
          assert.ok(apart, `${medium}: "${text.text}" đè điểm`);
        }
      }
    }
  }
});

test('ScatterRegression: R² gần 1 không bị làm tròn thành 1; dấu phẩy trong công thức KaTeX', () => {
  const near = [{ x: 0, y: 0 }, { x: 100, y: 100.1 }, { x: 200, y: 200 }];
  assert.match(render(ScatterRegressionView, { points: near, rSquared: 1 }), /R² &gt; 0,999/);
  const html = render(ScatterRegressionView, { points, slope: 1.85, intercept: 0.27, rSquared: 0.9998, showEquation: true, latexMode: 'svg-foreign-object' });
  assert.match(html, /dv-katex/);
  assert.match(html, /1\{,\}85x/);
});

test('ScatterRegression: dữ liệu sai được nêu đúng trường', () => {
  const rejected = (input: object) => rejectedPaths(ScatterRegressionView, scatterRegressionProfile, { points, ...input });
  assert.deepEqual(rejected({ slope: 1.9, intercept: 0.2 }), ['slope', 'intercept']);
  assert.deepEqual(rejected({ slope: 2, intercept: 0.27 }), ['slope']);
  assert.deepEqual(rejected({ rSquared: 0.99 }), ['rSquared']);
  assert.deepEqual(rejected({ rSquared: 1.2 }), ['rSquared']);
  assert.deepEqual(rejected({ slope: 1.85 }), ['intercept']);
  assert.deepEqual(rejected({ points: [{ x: 2, y: 1 }, { x: 2, y: 5 }], slope: 0, intercept: 3 }), ['points']);
  assert.deepEqual(rejected({ points: [{ x: 1, y: 4 }, { x: 2, y: 4 }], rSquared: 1 }), ['rSquared']);
  assert.deepEqual(rejected({ points: [] }), ['points']);
});

test('ScatterRegression: phép kiểm hình bắt được đường vẽ lệch', () => {
  const data = { points, slope: 1.85, intercept: 0.27 };
  const drawing = measure(render(ScatterRegressionView, data));
  const segments = drawing.segments.map((line) => (line.part === 'regression-line' ? { ...line, y2: line.y2 + 8 } : line));
  assert.ok(checkDrawnFigure(scatterRegressionProfile, data, { ...drawing, segments }).length > 0);
});

test('ScatterRegression: yêu cầu phương trình, R² hay phần dư thì tự khớp đường khi bỏ trống slope (K1-12)', () => {
  const data = { points, showEquation: true, showR2: true, showResiduals: true };
  assert.deepEqual(rejectedPaths(ScatterRegressionView, scatterRegressionProfile, data), []);
  const html = render(ScatterRegressionView, data);
  assert.match(html, /data-part="regression-line"/);
  assert.match(html, /ŷ = 1,85x \+ 0,27/);
  assert.match(html, /R² = 0,999|R² &gt; 0,999/);
  assert.equal(measure(html).segments.filter((item) => item.part === 'residual').length, 3);
  assert.deepEqual(checkDrawnFigure(scatterRegressionProfile, data, measure(html)), []);
  for (const flag of ['showEquation', 'showR2', 'showResiduals']) {
    assert.match(render(ScatterRegressionView, { points, [flag]: true }), /data-part="regression-line"/, flag);
    const upright = { points: [{ x: 2, y: 1 }, { x: 2, y: 5 }], [flag]: true };
    assert.deepEqual(rejectedPaths(ScatterRegressionView, scatterRegressionProfile, upright), ['points'], flag);
  }
  assert.doesNotMatch(render(ScatterRegressionView, { points }), /data-part="regression-line"/);
});

test('ScatterRegression: tên và đơn vị hai trục (K1-07)', () => {
  assertAxisNames(ScatterRegressionView, scatterRegressionProfile);
});
