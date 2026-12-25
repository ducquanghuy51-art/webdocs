import test from 'node:test';
import assert from 'node:assert/strict';
import { LineChartView, lineChartProfile } from '../../src/charts/line-chart/index.js';
import { checkDrawnFigure } from '../../src/contracts/index.js';
import { assertFigureContract, measure, rejectedPaths, render } from './drawn-figure.js';

const line = (label: string, ...ys: number[]) => ({ label, points: ys.map((y, x) => ({ x, y })) });
const sine = Array.from({ length: 48 }, (_, index) => ({ x: index / 8, y: Math.sin(index / 8) }));

test('LineChart: hồ sơ, mẫu, tiến trình và dữ liệu sai theo hợp đồng', () => {
  assertFigureContract(LineChartView, lineChartProfile, [
    { series: [line('Một điểm', 5)] },
    { series: [{ label: 'y = sin x', kind: 'curve', points: sine }, line('Đo được', 0, 0.84, 0.91, 0.14)] },
    { series: [line('Dân số thành thị trung bình cả nước', 18_725_000, 22_300_000), line('Dân số nông thôn', 58_900_000, 60_100_000)] },
  ]);
});

test('LineChart: điểm nằm đúng tọa độ và các đoạn thẳng nối đúng thứ tự', () => {
  const html = render(LineChartView, { series: [{ label: 'A', points: [{ x: 0, y: 0 }, { x: 1, y: 10 }, { x: 4, y: 20 }] }] });
  const centers = measure(html).boxes.filter((box) => box.part === 'series-point').map((box) => [box.x + box.width / 2, box.y + box.height / 2]);
  assert.ok(Math.abs((centers[2][0] - centers[0][0]) / (centers[1][0] - centers[0][0]) - 4) < 0.01);
  assert.ok(Math.abs((centers[2][1] - centers[0][1]) / (centers[1][1] - centers[0][1]) - 2) < 0.01);
  const path = html.match(/data-part="series-line" d="([^"]+)"/)![1].match(/-?[\d.]+/g)!.map(Number);
  centers.flat().forEach((value, index) => assert.ok(Math.abs(value - path[index]) < 0.01));
});

test('LineChart: sáu chuỗi có sáu kiểu nét và sáu ký hiệu; quá sáu thì báo rõ', () => {
  const series = (count: number) => Array.from({ length: count }, (_, index) => line(`S${index}`, index, index + 1));
  const html = render(LineChartView, { series: series(6) });
  const lines = [...html.matchAll(/<path data-part="series-line"[^>]*>/g)].map(([tag]) => tag.match(/stroke-dasharray="([^"]+)"/)?.[1]);
  assert.equal(new Set(lines).size, 6);
  assert.deepEqual(rejectedPaths(LineChartView, lineChartProfile, { series: series(7) }), ['series']);
  assert.match(render(LineChartView, { series: series(7) }), /đang có 7; hãy gộp nhóm/);
});

test('LineChart: tên hai đường kết thúc gần nhau không đè nhau', () => {
  const boxes = measure(render(LineChartView, { series: [line('Xe máy', 0, 7.1), line('Ô tô', 0, 7.2)], medium: 'video' })).boxes;
  const [a, b] = boxes.filter((box) => box.part === 'series-label');
  assert.ok(Math.abs(a.y - b.y) >= a.height);
});

test('LineChart: dữ liệu sai được nêu đúng trường', () => {
  const rejected = (input: unknown) => rejectedPaths(LineChartView, lineChartProfile, input);
  assert.deepEqual(rejected({ series: [{ label: 'A', points: [] }] }), ['series[0].points']);
  assert.deepEqual(rejected({ series: [{ ...line('A', 1, 2), color: 'red' }] }), ['series[0].color']);
  assert.deepEqual(rejected({ series: [line('A', 1), line('A', 2)] }), ['series[1].label']);
  assert.deepEqual(rejected({ series: [{ ...line('A', 1, 2, 4), kind: 'curve' }] }), ['series[0].points']);
});

test('LineChart: phép kiểm hình bắt được điểm vẽ lệch', () => {
  const data = { series: [line('A', 0, 5, 10)] };
  const drawing = measure(render(LineChartView, data));
  let seen = 0;
  const boxes = drawing.boxes.map((box) => (box.part === 'series-point' && ++seen === 2 ? { ...box, y: box.y + 6 } : box));
  assert.deepEqual(checkDrawnFigure(lineChartProfile, data, { ...drawing, boxes }).map((item) => item.path), ['series[0].points[1].y']);
});
