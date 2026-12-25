import test from 'node:test';
import assert from 'node:assert/strict';
import { checkDrawnFigure } from '../../src/contracts/index.js';
import { ElectricCircuitView, adaptEmCircuitToProps, electricCircuitProfile, type ElectricCircuitData } from '../../src/index.js';
import { ElectricCircuitRenderer } from '../../src/renderers/index.js';
import { seriesCurrent } from '../../src/physics/electric-circuit/model.js';
import { assertCleanFigure, assertProfileHolds, markup, readFigure, rejectedPaths, visibleParts } from './read-figure.js';

const { typical, edge } = electricCircuitProfile.samples;
const [source, r1] = typical.elements;
const rejected = (input: unknown) => rejectedPaths(electricCircuitProfile, input);

/** Nguồn ở cạnh dưới, khóa đóng, nhãn là chữ thường. */
const SOURCE_BELOW: ElectricCircuitData = {
  elements: [
    { id: 'd', kind: 'resistor', label: 'Bóng đèn', value: '4Ω' },
    { id: 'k', kind: 'switch', label: 'K' },
    { id: 'e1', kind: 'source', label: 'Nguồn', value: '12V' },
    { id: 'e2', kind: 'source', label: 'ξ₂', value: '1.5V' },
  ],
  currentLabel: 'I = 3,375 A',
};
const OPEN: ElectricCircuitData = { elements: [source, r1, { id: 'k', kind: 'switch', label: 'K', state: 'open' }] };

test('Hồ sơ mạch điện đủ chín phần và khớp với chính nó', () => {
  assertProfileHolds(ElectricCircuitView, electricCircuitProfile);
});

test('Mạch sai vật lí hoặc sai đơn vị bị nêu đúng trường', () => {
  const capacitor = { id: 'c', kind: 'capacitor', label: 'C', value: '10 µF' };
  const cases: readonly (readonly [string, unknown, readonly string[]])[] = [
    ['không có nguồn', { elements: [r1, { ...r1, id: 'r9' }] }, ['elements']],
    ['đoản mạch', { elements: [source, { id: 'k', kind: 'switch', label: 'K' }] }, ['elements']],
    ['chỉ có nguồn', { elements: [source] }, ['elements']],
    ['trùng id', { elements: [source, r1, r1] }, ['elements[2].id']],
    ['điện trở ghi vôn', { elements: [source, { ...r1, value: '4 V' }] }, ['elements[1].value']],
    ['tụ điện ghi henry', { elements: [source, { ...capacitor, value: '2 H' }] }, ['elements[1].value']],
    ['điện trở bằng 0', { elements: [source, { ...r1, value: '0 Ω' }] }, ['elements[1].value']],
    ['sai định luật Ohm', { ...typical, currentLabel: 'I = 3 A' }, ['currentLabel']],
    ['mạch hở mà có dòng', { ...OPEN, currentLabel: 'I = 3 A' }, ['currentLabel']],
    ['dòng một chiều qua tụ', { elements: [source, r1, capacitor], currentLabel: 'I = 3 A' }, ['currentLabel']],
    ['điện trở có trạng thái', { elements: [source, { ...r1, state: 'open' }] }, ['elements[1].state']],
    ['loại phần tử lạ', { elements: [source, { ...r1, kind: 'lamp' }] }, ['elements[1].kind']],
    ['nhãn quá dài', { elements: [source, { ...r1, label: 'Biến trở con chạy loại hai mươi ôm' }, r1, { ...r1, id: 'x' }].map((e, i) => ({ ...e, id: `${i}` })) }, ['elements']],
  ];
  for (const [name, input, paths] of cases) assert.deepEqual(rejected(input), paths, name);
});

test('Cường độ dòng điện tính lại từ số trên hình, kể cả tiền tố và làm tròn', () => {
  assert.equal(seriesCurrent(typical)?.value, 2);
  assert.equal(seriesCurrent(SOURCE_BELOW)?.value, 13.5 / 4);
  const milli = { elements: [source, { ...r1, value: '4,7 kΩ' }], currentLabel: 'I = 2,55 mA' };
  assert.deepEqual(rejected(milli), []);
  assert.deepEqual(rejected({ ...milli, currentLabel: 'I = 2,6 A' }), ['currentLabel']);
  assert.equal(seriesCurrent(edge), undefined);
});

test('Mạch khép kín, dòng điện ra khỏi cực dương, chữ không đè và không tràn', () => {
  for (const sample of [typical, edge, SOURCE_BELOW, OPEN]) {
    assertCleanFigure(ElectricCircuitView, electricCircuitProfile, sample, { title: 'Mạch điện' });
  }
});

test('Phép đo hình bắt được nguồn ngược cực và dây hở', () => {
  for (const data of [typical, SOURCE_BELOW]) {
    const drawing = readFigure(markup(ElectricCircuitView, data));
    const check = (segments: typeof drawing.segments) =>
      checkDrawnFigure(electricCircuitProfile, data, { ...drawing, segments }).map(({ path }) => path);
    // Hình cũ đặt cực dương của nguồn ở phía dòng điện đi vào.
    const swapped = drawing.segments.map((segment) =>
      segment.part === 'plate-plus'
        ? { ...segment, part: 'plate-minus' }
        : segment.part === 'plate-minus'
          ? { ...segment, part: 'plate-plus' }
          : segment,
    );
    assert.ok(check(swapped).every((path) => path.startsWith('plate-plus')) && check(swapped).length > 0);
    assert.deepEqual(check(drawing.segments.filter((_, index) => index !== 0)), ['wire']);
  }
});

test('Khóa mở thì không có mũi tên dòng điện; dây dừng đúng ở ký hiệu, không cần miếng che', () => {
  assert.ok(!visibleParts(markup(ElectricCircuitView, OPEN)).has('current'));
  const svg = markup(ElectricCircuitView, { ...typical, theme: 'editorial', latexMode: 'svg-foreign-object' });
  assert.ok(svg.includes('marker-end="url(#ec-arrow-'));
  assert.ok(svg.includes('dv-katex'));
  const { segments } = readFigure(svg);
  for (const plate of segments.filter(({ part }) => part.startsWith('plate'))) {
    assert.ok(segments.some(({ part, x1, x2 }) => part === 'wire' && (Math.abs(x1 - plate.x1) < 0.01 || Math.abs(x2 - plate.x1) < 0.01)));
  }
});

test('Mô tả nêu phần tử, trạng thái khóa và dòng điện', () => {
  assert.match(electricCircuitProfile.describe(typical), /nguồn điện một chiều U 12.V, điện trở R1 4.Ω.*I = 2.A/);
  assert.match(electricCircuitProfile.describe(OPEN), /khóa K đang mở.*không có dòng điện/);
});

test('Bộ chuyển đổi không bịa giá trị khi thiếu số liệu', () => {
  assert.deepEqual(adaptEmCircuitToProps({}).elements.map(({ value }) => value), [undefined, undefined]);
  const props = adaptEmCircuitToProps({ voltageV: 12, resistanceOhm: 6 });
  assert.deepEqual(rejected({ elements: props.elements, currentLabel: 'I = 2 A' }), []);
});

test('ElectricCircuitRenderer không sinh số hỏng ở mọi tiến trình', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = markup(ElectricCircuitRenderer, { ...edge, progress });
    assert.match(html, /<svg/);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/);
  }
});

test('K2-09: không vẽ dòng ổn định qua tụ; kiểm dòng xoay chiều; cuộn thuần cảm không có dòng một chiều', () => {
  const capacitor = { id: 'c', kind: 'capacitor', label: 'C', value: '10 µF' } as const;
  const dcCapacitor = { elements: [source, r1, capacitor] };
  assert.doesNotMatch(markup(ElectricCircuitView, dcCapacitor), /data-part="current/);
  assert.deepEqual(checkDrawnFigure(electricCircuitProfile, dcCapacitor, readFigure(markup(ElectricCircuitView, dcCapacitor))), []);
  assert.deepEqual(rejected({ ...dcCapacitor, currentLabel: 'I' }), ['currentLabel']);
  assert.match(markup(ElectricCircuitView, { ...dcCapacitor, currentLabel: 'i' }), /data-part="current"/);

  const u = { id: 's', kind: 'ac-source', label: 'u', value: '220 V' } as const;
  const resistor = { id: 'r', kind: 'resistor', label: 'R', value: '100 Ω' } as const;
  assert.deepEqual(rejected({ elements: [u, resistor], currentLabel: 'I = 500 A' }), ['currentLabel']);
  assert.deepEqual(rejected({ elements: [u, resistor], currentLabel: 'I = 2,2 A' }), []);
  assert.deepEqual(rejected({ elements: [u, resistor], currentLabel: 'I_0 = 3,11 A' }), []);
  // Có L hoặc C thì Z ≥ R nên I không vượt U : R.
  assert.deepEqual(rejected({ elements: [u, resistor, capacitor], currentLabel: 'I = 500 A' }), ['currentLabel']);
  assert.deepEqual(rejected({ elements: [u, resistor, capacitor], currentLabel: 'I = 0,6 A' }), []);

  const coil = { id: 'l', kind: 'inductor', label: 'L', value: '1 H' } as const;
  assert.deepEqual(rejected({ elements: [source, coil], currentLabel: 'I = 3 A' }), ['currentLabel']);
  assert.doesNotMatch(markup(ElectricCircuitView, { elements: [source, coil] }), /data-part="current/);
});
