import test from 'node:test';
import assert from 'node:assert/strict';
import { adaptDatasetToBoxGroup } from '../../src/adapters/index.js';
import { BoxPlotView, boxPlotProfile } from '../../src/charts/box-plot/index.js';
import { checkDrawnFigure } from '../../src/contracts/index.js';
import { assertAxisNames, assertFigureContract, measure, rejectedPaths, render } from './drawn-figure.js';

const GROUP = { label: 'Lớp A', min: 3, q1: 6, median: 9, q3: 12, max: 15 };

test('BoxPlot: hồ sơ, mẫu, tiến trình và dữ liệu sai theo hợp đồng', () => {
  const { edge } = boxPlotProfile.samples;
  const many = Array.from({ length: 12 }, (_, index) => ({ ...GROUP, label: `Trung học phổ thông ${index + 1}` }));
  assertFigureContract(BoxPlotView, boxPlotProfile, [
    { ...edge, orientation: 'horizontal', domain: [-20, 40] },
    { groups: many },
    { groups: many, orientation: 'horizontal' },
    { groups: [{ label: 'Không đổi', min: 5, q1: 5, median: 5, q3: 5, max: 5 }] },
  ]);
});

test('BoxPlot: năm số nằm đúng tỉ lệ, trung vị nằm trong hộp', () => {
  const { boxes, segments } = measure(render(BoxPlotView, { groups: [GROUP], domain: [0, 20] }));
  const axis = boxes.filter((box) => box.part === 'tick').map((box) => [Number(box.text), box.y + box.height / 2]);
  const [zero, twenty] = [axis[0][1], axis[axis.length - 1][1]];
  const toValue = (y: number) => ((zero - y) / (zero - twenty)) * axis[axis.length - 1][0];
  const box = boxes.find((item) => item.part === 'box')!;
  const whisker = segments.find((item) => item.part === 'whisker')!;
  const median = segments.find((item) => item.part === 'median')!;
  const drawn = [whisker.y1, box.y + box.height, median.y1, box.y, whisker.y2].map((y) => Number(toValue(y).toFixed(3)));
  assert.deepEqual(drawn, [3, 6, 9, 12, 15]);
});

test('BoxPlot: ghi rõ quy ước râu; ẩn điểm ngoại lai thì phải nói ra', () => {
  const note = (props: object) =>
    measure(render(BoxPlotView, { groups: [{ ...GROUP, outliers: [23] }], ...props })).boxes.filter((box) => box.part === 'note').map((box) => box.text).join(' ');
  assert.match(note({}), /không quá 1,5 lần khoảng tứ phân vị\.$/);
  assert.match(note({ showOutliers: false }), /không vẽ 1 điểm ngoại lai\.$/);
  assert.match(note({ groups: [GROUP] }), /nhỏ nhất và lớn nhất/);
});

test('BoxPlot: dữ liệu sai được nêu đúng trường', () => {
  const rejected = (group: object, props: object = {}) => rejectedPaths(BoxPlotView, boxPlotProfile, { groups: [{ ...GROUP, ...group }], ...props });
  assert.deepEqual(rejected({ median: 13 }), ['groups[0].q3']);
  assert.deepEqual(rejected({ min: 7 }), ['groups[0].q1']);
  assert.deepEqual(rejected({ max: 11 }), ['groups[0].max']);
  assert.deepEqual(rejected({ outliers: [18] }), ['groups[0].outliers[0]']);
  assert.deepEqual(rejected({ max: 25, outliers: [30] }), ['groups[0].max']);
  assert.deepEqual(rejected({ mean: 16 }), ['groups[0].mean']);
  assert.deepEqual(rejected({}, { domain: [4, 20] }), ['domain']);
  assert.deepEqual(rejected({}, { domain: [20, 0] }), ['domain']);
  assert.deepEqual(rejected({}, { highlightGroupId: 'Lớp Z' }), ['highlightGroupId']);
  assert.deepEqual(rejected({ outliers: [21.01, -3.01] }), []);
});

test('BoxPlot: phép kiểm hình bắt được trung vị vẽ lệch', () => {
  const data = { groups: [GROUP] };
  const drawing = measure(render(BoxPlotView, data));
  const segments = drawing.segments.map((line) => (line.part === 'median' ? { ...line, y1: line.y1 + 5, y2: line.y2 + 5 } : line));
  assert.deepEqual(checkDrawnFigure(boxPlotProfile, data, { ...drawing, segments }).map((item) => item.path), ['groups[0].median']);
});

test('BoxPlot: tên và đơn vị hai trục (K1-07)', () => {
  assertAxisNames(BoxPlotView, boxPlotProfile);
});

test('Tứ phân vị là trung vị của hai nửa mẫu, như sách giáo khoa', () => {
  const group = (values: number[]) => adaptDatasetToBoxGroup('S', { values });
  // Cỡ mẫu lẻ: bỏ trung vị khỏi hai nửa; nội suy sẽ cho 2,5 và 5,5.
  assert.deepEqual(group([7, 1, 6, 2, 5, 3, 4]), { label: 'S', min: 1, q1: 2, median: 4, q3: 6, max: 7 });
  // Cỡ mẫu chẵn: nội suy sẽ cho 4,75 và 8,25.
  assert.deepEqual(group([2, 4, 5, 6, 7, 8, 9, 25]), { label: 'S', min: 2, q1: 4.5, median: 6.5, q3: 8.5, max: 9, outliers: [25] });
  assert.deepEqual(group([3]), { label: 'S', min: 3, q1: 3, median: 3, q3: 3, max: 3 });
});
