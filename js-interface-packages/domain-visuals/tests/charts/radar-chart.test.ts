import test from 'node:test';
import assert from 'node:assert/strict';
import { RadarChartView, radarChartProfile } from '../../src/charts/radar-chart/index.js';
import { checkDrawnFigure } from '../../src/contracts/index.js';
import { assertFigureContract, measure, rejectedPaths, render } from './drawn-figure.js';

const DATA = { axes: ['A', 'B', 'C', 'D'], series: [{ label: 'X', values: [100, 50, 25, 0] }] };

test('Radar: hồ sơ, mẫu, tiến trình và dữ liệu sai theo hợp đồng', () => {
  assertFigureContract(RadarChartView, radarChartProfile, [DATA, { axes: ['A', 'B', 'C'], series: [{ label: 'X', values: [1, 2, 3] }] }]);
});

test('Radar: khoảng cách đỉnh tới tâm tỉ lệ với giá trị, đúng hướng trục', () => {
  const drawing = measure(render(RadarChartView, DATA));
  const { x1, y1 } = drawing.segments.find((segment) => segment.part === 'spoke')!;
  const distances = drawing.boxes
    .filter((box) => box.part === 'vertex')
    .map((box) => Math.hypot(box.x + box.width / 2 - x1, box.y + box.height / 2 - y1));
  assert.deepEqual(distances.map((d) => Number((d / distances[0]).toFixed(2))), [1, 0.5, 0.25, 0]);
});

test('Radar: sáu chuỗi phân biệt bằng kiểu nét, không chỉ bằng màu', () => {
  const html = render(RadarChartView, radarChartProfile.samples.edge);
  const dashes = [...html.matchAll(/<path data-part="area"[^>]*>/g)].map((m) => m[0].match(/stroke-dasharray="([^"]*)"/)?.[1] ?? '');
  assert.equal(new Set(dashes).size, 6);
});

test('Radar: giá trị âm, vượt vành, thiếu trục, màu tự do đều bị nêu', () => {
  const rejected = (series: object, extra: object = {}) => rejectedPaths(RadarChartView, radarChartProfile, { axes: ['A', 'B', 'C'], series: [series], ...extra });
  assert.deepEqual(rejected({ label: 'X', values: [1, 500, 2] }), ['series[0].values[1]']);
  assert.deepEqual(rejected({ label: 'X', values: [1, -4, 2] }), ['series[0].values[1]']);
  assert.deepEqual(rejected({ label: 'X', values: [1, 2] }), ['series[0].values']);
  assert.deepEqual(rejected({ label: 'X', values: [1, 2, 3], color: '#f00' }), ['series[0].color']);
  assert.deepEqual(rejected({ label: 'X', values: [1, 2, 3] }, { maxValue: 0 }), ['maxValue']);
});

test('Radar: phép kiểm hình bắt được đỉnh vẽ lệch', () => {
  const drawing = measure(render(RadarChartView, DATA));
  let seen = 0;
  const boxes = drawing.boxes.map((box) => (box.part === 'vertex' && ++seen === 2 ? { ...box, x: box.x + 8 } : box));
  assert.deepEqual(checkDrawnFigure(radarChartProfile, DATA, { ...drawing, boxes }).map((i) => i.path), ['series[0].values[1]']);
});

test('Radar: bỏ trống maxValue thì thang theo số liệu, đa giác không co thành chấm (K1-18)', () => {
  const ticks = (values: number[]) =>
    measure(render(RadarChartView, { axes: ['A', 'B', 'C'], series: [{ label: 'X', values }] }))
      .boxes.filter((box) => box.part === 'scale-tick')
      .map((box) => box.text);
  assert.deepEqual(ticks([0.4, 3.7, 2]), ['1', '2', '3', '4']);
  assert.deepEqual(ticks([88, 92, 74]), ['25', '50', '75', '100']);
  assert.deepEqual(ticks([0, 0, 0]), ['0,25', '0,5', '0,75', '1']);
  assert.deepEqual(rejectedPaths(RadarChartView, radarChartProfile, { axes: ['A', 'B', 'C'], series: [{ label: 'X', values: [1, 2, 320] }] }), ['series[0].values[2]']);
});
