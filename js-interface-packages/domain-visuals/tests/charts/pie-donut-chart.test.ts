import test from 'node:test';
import assert from 'node:assert/strict';
import { PieDonutChartView, pieDonutChartProfile } from '../../src/charts/pie-donut-chart/index.js';
import { percentages } from '../../src/charts/pie-donut-chart/percentages.js';
import { assertFigureContract, measure, rejectedPaths, render } from './drawn-figure.js';

const slices = (...values: number[]) => values.map((value, index) => ({ label: `N${index + 1}`, value }));

test('Pie: hồ sơ, mẫu, tiến trình và dữ liệu sai theo hợp đồng', () => {
  assertFigureContract(PieDonutChartView, pieDonutChartProfile, [
    { slices: slices(1) },
    { slices: slices(1), innerRadiusRatio: 0 },
    { slices: slices(5, 0, 5), centerLabel: 'Tổng cộng 10 học sinh của cả lớp chuyên' },
    { slices: slices(1000, 1, 1, 1, 1, 1) },
  ]);
});

test('Pie: phần trăm cộng đúng 100 theo số dư lớn nhất và viết bằng dấu phẩy', () => {
  // Lát bằng nhau thì ghi cùng một số (chủ dự án duyệt), lát không bằng nhau vẫn cộng đúng 100.
  assert.deepEqual(percentages([1, 1, 1]), [33.3, 33.3, 33.3]);
  assert.deepEqual(percentages([1, 1, 1, 1, 1, 1]), [16.7, 16.7, 16.7, 16.7, 16.7, 16.7]);
  assert.deepEqual(percentages([5, 0, 5, 5]), [33.3, 0, 33.3, 33.3]);
  for (const values of [[1, 2, 3, 1], [7, 11, 13], [1, 999999]]) {
    assert.equal(Math.round(percentages(values).reduce((a, b) => a + b, 0) * 10), 1000);
  }
  const html = render(PieDonutChartView, { slices: slices(1, 1, 1) });
  for (const name of ['N1', 'N2', 'N3']) assert.match(html, new RegExp(`>${name}: 33,3%<`));
});

test('Pie: góc lát tỉ lệ giá trị; một lát duy nhất vẫn là cả vòng tròn', () => {
  const sweeps = (html: string) => [...html.matchAll(/data-sweep="([\d.]+)"/g)].map((m) => Number(m[1]));
  assert.deepEqual(sweeps(render(PieDonutChartView, { slices: slices(1, 3) })), [90, 270]);
  for (const innerRadiusRatio of [0, 0.5]) {
    const html = render(PieDonutChartView, { slices: slices(7), innerRadiusRatio });
    const ring = measure(html).boxes.find((box) => box.part === 'slice')!;
    assert.deepEqual(sweeps(html), [360]);
    assert.equal((html.match(/data-part="slice"[^>]* d="([^"]+)"/)![1].match(/A /g) ?? []).length, innerRadiusRatio ? 4 : 2);
    assert.ok(ring.width > 0);
  }
});

test('Pie: số thứ tự của các lát nhỏ sát nhau không đè nhau', () => {
  const drawing = measure(render(PieDonutChartView, { slices: slices(1000, 1, 1, 1, 1, 1) }));
  const badges = drawing.boxes.filter((box) => box.part === 'badge' && box.text === undefined).slice(0, 6);
  for (const [i, a] of badges.entries()) {
    for (const b of badges.slice(i + 1)) assert.ok(Math.hypot(a.x - b.x, a.y - b.y) >= a.width, `đè: ${i}`);
  }
});

test('Pie: quá sáu nhóm, giá trị âm, tổng bằng 0 đều báo rõ', () => {
  const rejected = (input: unknown) => rejectedPaths(PieDonutChartView, pieDonutChartProfile, input);
  assert.deepEqual(rejected({ slices: slices(1, 1, 1, 1, 1, 1, 1) }), ['slices']);
  assert.match(render(PieDonutChartView, { slices: slices(1, 1, 1, 1, 1, 1, 1) }), /tối đa 6 nhóm/);
  assert.deepEqual(rejected({ slices: slices(-5, 10) }), ['slices[0].value']);
  assert.deepEqual(rejected({ slices: slices(0, 0) }), ['slices']);
});

test('Pie: các lát bằng nhau được mô tả là bằng nhau (K1-17)', () => {
  const describe = (...values: number[]) => pieDonutChartProfile.describe({ slices: slices(...values) });
  assert.match(describe(1, 1, 1), /Các thành phần bằng nhau/);
  assert.doesNotMatch(describe(1, 1, 1), /Lớn nhất/);
  assert.match(describe(2, 2, 1), /Lớn nhất là N1 và N2 \(bằng nhau\)/);
  assert.match(describe(3, 2, 1), /Lớn nhất là N1\./);
});
