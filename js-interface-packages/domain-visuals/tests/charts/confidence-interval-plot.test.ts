import test from 'node:test';
import assert from 'node:assert/strict';
import { ConfidenceIntervalPlotView, confidenceIntervalPlotProfile } from '../../src/charts/confidence-interval-plot/index.js';
import { checkDrawnFigure } from '../../src/contracts/index.js';
import { assertFigureContract, measure, rejectedPaths, render } from './drawn-figure.js';

const ITEM = { label: 'A', estimate: 0.1, lower: -0.05, upper: 0.25 };

test('ConfidenceIntervalPlot: hồ sơ, mẫu, tiến trình và dữ liệu sai theo hợp đồng', () => {
  assertFigureContract(ConfidenceIntervalPlotView, confidenceIntervalPlotProfile, [
    { intervals: [ITEM] },
    {
      referenceValue: 12,
      confidenceLabel: 'Khoảng tin cậy 90% theo Student',
      intervals: Array.from({ length: 20 }, (_, index) => ({ label: `Trường THPT số ${index + 1}`, estimate: 6 + index, lower: 4.25 + index, upper: 7.75 + index })),
    },
  ]);
});

test('ConfidenceIntervalPlot: cột số thẳng hàng, dấu phẩy; độ tin cậy chỉ ghi khi biết', () => {
  const texts = (props: object, part: string) =>
    measure(render(ConfidenceIntervalPlotView, { intervals: [ITEM, { label: 'B', estimate: 1, lower: 0.5, upper: 1.5 }], ...props }))
      .boxes.filter((box) => box.part === part)
      .map((box) => box.text);
  assert.deepEqual(texts({}, 'value'), ['0,10 [−0,05; 0,25]', '1,00 [0,50; 1,50]']);
  assert.deepEqual(texts({}, 'header'), ['Khoảng tin cậy']);
  assert.deepEqual(texts({ confidenceLevel: 0.99 }, 'header'), ['KTC 99%']);
});

test('ConfidenceIntervalPlot: dữ liệu sai được nêu đúng trường', () => {
  const rejected = (item: object, props: object = {}) =>
    rejectedPaths(ConfidenceIntervalPlotView, confidenceIntervalPlotProfile, { intervals: [{ ...ITEM, ...item }], ...props });
  assert.deepEqual(rejected({ lower: 0.2 }), ['intervals[0].lower']);
  assert.deepEqual(rejected({ upper: 0 }), ['intervals[0].upper']);
  assert.deepEqual(rejected({ standardError: 0.0765 }), ['confidenceLevel']);
  assert.deepEqual(rejected({}, { domain: [0, 1] }), ['domain']);
  assert.deepEqual(rejected({}, { confidenceLevel: 95 }), ['confidenceLevel']);
  // Khoảng tính theo z trong khi mẫu nhỏ phải dùng t: 2,262 thay vì 1,960.
  const small = { estimate: 10, lower: 8.04, upper: 11.96, standardError: 1 };
  assert.deepEqual(rejected(small, { confidenceLevel: 0.95 }), []);
  assert.deepEqual(rejected({ ...small, degreesOfFreedom: 9 }, { confidenceLevel: 0.95 }), ['intervals[0].lower', 'intervals[0].upper']);
  assert.deepEqual(rejected({ ...small, lower: 7.738, upper: 12.262, degreesOfFreedom: 9 }, { confidenceLevel: 0.95 }), []);
});

test('ConfidenceIntervalPlot: phép kiểm hình bắt được ước lượng vẽ lệch', () => {
  const data = { intervals: [ITEM] };
  const drawing = measure(render(ConfidenceIntervalPlotView, data));
  const boxes = drawing.boxes.map((box) => (box.part === 'estimate' ? { ...box, x: box.x + 6 } : box));
  assert.deepEqual(checkDrawnFigure(confidenceIntervalPlotProfile, data, { ...drawing, boxes }).map((item) => item.path), ['intervals[0].estimate']);
});

test('ConfidenceIntervalPlot: đầu cột không được trái độ tin cậy (K1-11)', () => {
  const rejected = (confidenceLabel: string, confidenceLevel = 0.99) =>
    rejectedPaths(ConfidenceIntervalPlotView, confidenceIntervalPlotProfile, { intervals: [ITEM], confidenceLevel, confidenceLabel });
  for (const label of ['KTC 95%', 'Khoảng tin cậy 95 %', 'KTC 95\\%', 'CI 95', 'Độ tin cậy 0,95', 'α = 5%']) {
    assert.deepEqual(rejected(label), ['confidenceLabel'], label);
  }
  for (const label of ['KTC 99%', 'Độ tin cậy 0,99', 'α = 1%', 'KTC của trung bình']) assert.deepEqual(rejected(label), [], label);
  assert.deepEqual(rejected('KTC 97,5%', 0.975), []);
});
