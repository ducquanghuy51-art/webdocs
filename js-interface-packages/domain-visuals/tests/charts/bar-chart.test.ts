import test from 'node:test';
import assert from 'node:assert/strict';
import { BarChartView, barChartProfile } from '../../src/charts/bar-chart/index.js';
import { checkDrawnFigure } from '../../src/contracts/index.js';
import { assertAxisNames, assertFigureContract, measure, rejectedPaths, render } from './drawn-figure.js';

const bars = (...values: number[]) => values.map((value, index) => ({ label: `C${index + 1}`, value }));
const drawnBars = (values: number[]) =>
  measure(render(BarChartView, { bars: bars(...values) })).boxes.filter((box) => box.part === 'bar');

test('BarChart: hồ sơ, mẫu, tiến trình và dữ liệu sai theo hợp đồng', () => {
  const crowded = Array.from({ length: 20 }, (_, index) => ({
    label: `Trung học phổ thông số ${index + 1}`,
    value: 1200 + index * 87.5,
  }));
  assertFigureContract(BarChartView, barChartProfile, [{ bars: crowded, unit: 'học sinh' }, { bars: bars(0) }, { bars: bars(-3, -8) }]);
});

test('BarChart: cột cao tỉ lệ với giá trị, cột âm đi xuống từ vạch 0', () => {
  const [a, b, c] = drawnBars([10, 40, -20]);
  assert.ok(Math.abs(b.height / a.height - 4) < 0.02);
  assert.ok(Math.abs(c.height / a.height - 2) < 0.02);
  assert.ok(Math.abs(a.y + a.height - c.y) < 0.01, 'cột dương và cột âm chung vạch 0');
});

test('BarChart: trục chia vạch tròn từ 0, số viết bằng dấu phẩy', () => {
  const html = render(BarChartView, { bars: bars(42, 68, 55.5), unit: 'kg' });
  const ticks = measure(html).boxes.filter((box) => box.part === 'tick').map((box) => box.text);
  assert.deepEqual(ticks, ['0', '20', '40', '60', '80']);
  assert.match(html, />55,5\u00a0kg</);
  const small = measure(render(BarChartView, { bars: bars(1.2, 0.4) })).boxes.filter((box) => box.part === 'tick');
  assert.deepEqual(small.map((box) => box.text), ['0,0', '0,5', '1,0', '1,5']);
});

test('BarChart: quá sáu cột thì dùng một màu, không lặp màu', () => {
  const fills = (count: number) =>
    [...render(BarChartView, { bars: bars(...Array(count).fill(5)) }).matchAll(/data-part="bar"[^>]*fill="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(fills(6)).size, 6);
  assert.equal(new Set(fills(7)).size, 1);
});

test('BarChart: dữ liệu sai được nêu đúng trường', () => {
  const rejected = (input: unknown) => rejectedPaths(BarChartView, barChartProfile, input);
  assert.deepEqual(rejected({ bars: [] }), ['bars']);
  assert.deepEqual(rejected({ bars: [{ label: 'A', value: Number.NaN }] }), ['bars[0].value']);
  assert.deepEqual(rejected({ bars: [{ label: 'A', value: 1, color: '#f00' }] }), ['bars[0].color']);
  assert.deepEqual(rejected({ bars: bars(...Array(21).fill(1)) }), ['bars']);
});

test('BarChart: phép kiểm hình bắt được cột vẽ sai chiều cao', () => {
  const data = { bars: bars(10, 40) };
  const drawing = measure(render(BarChartView, data));
  const boxes = drawing.boxes.map((box) => (box.part === 'bar' && box.height < 100 ? { ...box, y: box.y - 9, height: box.height + 9 } : box));
  assert.deepEqual(checkDrawnFigure(barChartProfile, data, { ...drawing, boxes }).map((item) => item.path), ['bars[0].value']);
});

test('BarChart: tên và đơn vị hai trục (K1-07)', () => {
  assertAxisNames(BarChartView, barChartProfile);
});
