import test from 'node:test';
import assert from 'node:assert/strict';
import { HistogramView, histogramProfile } from '../../src/charts/histogram/index.js';
import { checkDrawnFigure } from '../../src/contracts/index.js';
import { assertAxisNames, assertFigureContract, measure, partsIn, rejectedPaths, render } from './drawn-figure.js';

const bins = (edges: number[], counts: number[]) => counts.map((count, index) => ({ from: edges[index], to: edges[index + 1], count }));
const boxesOf = (html: string, part: string) => measure(html).boxes.filter((box) => box.part === part);

test('Histogram: hồ sơ, mẫu, tiến trình và dữ liệu sai theo hợp đồng', () => {
  assertFigureContract(HistogramView, histogramProfile, [
    { bins: bins([0, 1], [5]) },
    { bins: bins(Array.from({ length: 31 }, (_, i) => 100 + i * 2.5), Array.from({ length: 30 }, (_, i) => i * 40)), showOgive: true },
    { bins: bins([150, 160, 170], [4, 9]).map((bin, i) => ({ ...bin, label: ['Dưới trung bình', 'Trên trung bình'][i] })), showPolygon: true },
  ]);
});

test('Histogram: lớp rộng khác nhau thì diện tích tỉ lệ với tần số, có ghi tần số và tên trục', () => {
  const html = render(HistogramView, { bins: bins([0, 10, 15, 35], [20, 20, 40]) });
  const [a, b, c] = boxesOf(html, 'bin').map((box) => ({ ...box, area: box.width * box.height }));
  assert.ok(Math.abs(a.area / b.area - 1) < 0.01);
  assert.ok(Math.abs(c.area / a.area - 2) < 0.01);
  assert.ok(Math.abs(b.height / a.height - 2) < 0.01, 'lớp hẹp bằng nửa thì cột cao gấp đôi');
  assert.deepEqual(boxesOf(html, 'count').map((box) => box.text), ['20', '20', '40']);
  assert.match(html, /Tần số \/ độ rộng lớp/);
});

test('Histogram: đường tích lũy bắt đầu từ 0% ở mút trái, đạt 100% ở mút phải của lớp cuối', () => {
  const html = render(HistogramView, { bins: bins([0, 2, 4, 6], [1, 2, 1]), showOgive: true });
  const points = html.match(/data-part="ogive" d="([^"]+)"/)![1].match(/-?[\d.]+/g)!.map(Number);
  const boxes = boxesOf(html, 'bin');
  const base = boxes[0].y + boxes[0].height;
  const shares = points.filter((_, i) => i % 2 === 1).map((y) => (base - y) / (base - points[points.length - 1]));
  assert.deepEqual(points.filter((_, i) => i % 2 === 0).map(Math.round), [boxes[0].x, ...boxes.map((box) => box.x + box.width)].map(Math.round));
  [0, 0.25, 0.75, 1].forEach((share, i) => assert.ok(Math.abs(shares[i] - share) < 0.01));
  assert.ok(boxesOf(html, 'tick').some((box) => box.text === '100%'), 'phải có trục phần trăm');
});

test('Histogram: đường gấp khúc đi qua trung điểm cạnh trên của từng cột', () => {
  const html = render(HistogramView, { bins: bins([0, 2, 4, 6], [3, 8, 5]), showPolygon: true });
  const points = html.match(/data-part="polygon" d="([^"]+)"/)![1].match(/-?[\d.]+/g)!.map(Number);
  boxesOf(html, 'bin').forEach((box, i) => {
    assert.ok(Math.abs(points[2 * i] - (box.x + box.width / 2)) < 0.01);
    assert.ok(Math.abs(points[2 * i + 1] - box.y) < 0.01);
  });
  assert.ok(partsIn(html).includes('legend'));
});

test('Histogram: dữ liệu sai được nêu đúng trường', () => {
  const rejected = (input: unknown) => rejectedPaths(HistogramView, histogramProfile, input);
  assert.deepEqual(rejected({ bins: [...bins([0, 2], [3]), ...bins([1, 3], [3])] }), ['bins[1].from']);
  assert.deepEqual(rejected({ bins: bins([0, 2, 1], [3, 4]) }), ['bins[1].to']);
  assert.deepEqual(rejected({ bins: bins([0, 2, 4], [3, -4]) }), ['bins[1].count']);
  assert.deepEqual(rejected({ bins: bins([0, 2, 4], [0, 0]) }), ['bins']);
  assert.deepEqual(rejected({ bins: [{ label: '0-2', count: 3 }] }), ['bins[0].from', 'bins[0].to']);
  assert.deepEqual(rejected({ bins: bins([0, 2], [3]), highlightBins: [1] }), ['highlightBins[0]']);
  assert.deepEqual(rejected({ bins: bins([0, 0.1, 0.2, 0.30000000000000004], [1, 2, 3]) }), []);
});

test('Histogram: phép kiểm hình bắt được cột cao theo tần số thay vì theo mật độ', () => {
  const data = { bins: bins([0, 10, 20, 40], [20, 10, 20]) };
  const drawing = measure(render(HistogramView, data));
  const boxes = drawing.boxes.map((box, i, all) => (box.part === 'bin' && box.width > 200 ? { ...box, height: box.height * 2 } : all[i]));
  assert.ok(checkDrawnFigure(histogramProfile, data, { ...drawing, boxes }).some((item) => item.path === 'bins[2].count'));
});

test('Histogram: ghi tên và đơn vị hai trục, mặc định ghi "Tần số" (K1-07)', () => {
  const titles = (props: object) => boxesOf(render(HistogramView, { bins: bins([0, 2, 4], [3, 5]), ...props }), 'axis-title').map((box) => box.text).join(' ');
  assert.match(titles({}), /Tần số/);
  assert.match(titles({ xLabel: 'Thời gian (giờ)', yLabel: 'Số học sinh' }), /Số học sinh.*Thời gian \(giờ\)/);
  const uneven = boxesOf(render(HistogramView, { bins: bins([0, 10, 15], [3, 5]), yLabel: 'Số người' }), 'axis-title').map((box) => box.text).join(' ');
  assert.match(uneven, /Số người \/ độ rộng lớp/);
  assert.deepEqual(rejectedPaths(HistogramView, histogramProfile, { bins: bins([0, 1], [1]), xLabel: 3 }), ['xLabel']);
  assertAxisNames(HistogramView, histogramProfile);
});
