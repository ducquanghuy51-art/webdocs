import test from 'node:test';
import assert from 'node:assert/strict';
import { createCarnotCycle } from '../../../../js-compute-packages/fastthermodynamics/dist/index.js';
import { checkDrawnFigure, type DrawnSegment } from '../../src/contracts/index.js';
import { ThermoCycleDiagramView, adaptThermoCycleToProps, thermoCycleDiagramProfile, type ThermoCycleDiagramData } from '../../src/index.js';
import { cycleWork, legsOf } from '../../src/physics/thermo-cycle-diagram/model.js';
import { assertCleanFigure, assertProfileHolds, markup, readFigure, rejectedPaths } from './read-figure.js';

const { typical, edge } = thermoCycleDiagramProfile.samples;
const rejected = (input: unknown) => rejectedPaths(thermoCycleDiagramProfile, input);
const REVERSED: ThermoCycleDiagramData = { states: [...typical.states].reverse(), pressureUnit: 'atm', volumeUnit: 'L' };
const ISOTHERM: ThermoCycleDiagramData = {
  states: [
    { label: '(1)', volume: 2, pressure: 6 },
    { label: '(2)', volume: 6, pressure: 2 },
    { label: '(3)', volume: 2, pressure: 2 },
  ],
  pressureUnit: '10⁵ Pa',
  volumeUnit: 'L',
};
const TRIANGLE: ThermoCycleDiagramData = {
  states: [
    { label: '1', volume: 2, pressure: 4 },
    { label: '2', volume: 6, pressure: 4 },
    { label: '3', volume: 6, pressure: 1 },
  ],
  cycleLabel: 'Chu trình tam giác',
};

test('Hồ sơ chu trình P–V đủ chín phần và khớp với chính nó', () => {
  assertProfileHolds(ThermoCycleDiagramView, thermoCycleDiagramProfile);
});

test('Quá trình không khớp số liệu và chu trình không có diện tích bị nêu đúng trường', () => {
  const [a, b, c, d] = typical.states;
  const cases: readonly (readonly [string, unknown, readonly string[]])[] = [
    ['một trạng thái', { states: [a] }, ['states']],
    ['áp suất âm', { states: [a, b, { ...c, pressure: -1 }] }, ['states[2].pressure']],
    ['thiếu thể tích', { states: [a, b, { ...c, volume: undefined }] }, ['states[2].volume']],
    ['đi rồi về theo đúng đường cũ', { states: [a, b] }, ['states']],
    ['ba trạng thái trên một đường đẳng nhiệt', { states: [{ label: 'A', volume: 1, pressure: 6 }, { label: 'B', volume: 2, pressure: 3 }, { label: 'C', volume: 3, pressure: 2 }] }, ['states']],
    ['đẳng áp mà áp suất đổi', { states: [a, { ...b, nextProcess: 'isobaric' }, c, d] }, ['states[1].nextProcess']],
    ['đẳng tích mà thể tích đổi', { states: [{ ...a, nextProcess: 'isochoric' }, b, c, d] }, ['states[0].nextProcess']],
    ['đoạn nhiệt với γ = 1', { states: [{ ...ISOTHERM.states[0], nextProcess: 'adiabatic' }, ...ISOTHERM.states.slice(1)] }, ['states[0].nextProcess']],
    ['tên chu trình quá dài', { ...typical, cycleLabel: 'Chu trình Carnot thuận nghịch của khí lí tưởng' }, ['cycleLabel']],
  ];
  for (const [name, input, paths] of cases) assert.deepEqual(rejected(input), paths, name);
});

test('Loại quá trình suy từ số liệu; công bằng diện tích có dấu', () => {
  assert.deepEqual(legsOf(typical).map(({ kind }) => kind), ['isobaric', 'isochoric', 'isobaric', 'isochoric']);
  assert.deepEqual(legsOf(ISOTHERM).map(({ kind }) => kind), ['isothermal', 'isobaric', 'isochoric']);
  assert.equal(cycleWork(typical), 5);
  assert.equal(cycleWork(REVERSED), -5);
  assert.ok(Math.abs(cycleWork(ISOTHERM) - (12 * Math.log(3) - 8)) < 1e-12);
});

test('Mẫu Carnot khớp hiệu suất 1 − T₂/T₁ và γ = 5/3', () => {
  const [hot, expansion] = legsOf(edge);
  const heat = hot.from.pressure * hot.from.volume * Math.log(hot.to.volume / hot.from.volume);
  assert.ok(Math.abs(cycleWork(edge) / heat - (1 - 400 / 600)) < 1e-3);
  assert.ok(Math.abs(expansion.exponent! - 5 / 3) < 1e-3);
});

test('Chu trình từ fastthermodynamics vẽ được, giữ loại quá trình và đơn vị', () => {
  const carnot = adaptThermoCycleToProps(createCarnotCycle('c', { Th: 600, Tc: 400, V1: 0.005, V2: 0.01, i: 3 }));
  assert.deepEqual(carnot.states.map(({ nextProcess }) => nextProcess), ['isothermal', 'adiabatic', 'isothermal', 'adiabatic']);
  assert.deepEqual(rejected(carnot), []);
  assertCleanFigure(ThermoCycleDiagramView, thermoCycleDiagramProfile, carnot);
  const missing = adaptThermoCycleToProps({ states: [{ label: 'A', p: 2 }, { label: 'B', p: 1, V: 3 }] });
  assert.deepEqual(rejected(missing), ['states[0].volume']);
});

test('Đường cong đúng phương trình, chữ không đè và không tràn ở mọi theme và môi trường', () => {
  for (const sample of [typical, edge, REVERSED, ISOTHERM, TRIANGLE]) {
    assertCleanFigure(ThermoCycleDiagramView, thermoCycleDiagramProfile, sample);
    assertCleanFigure(ThermoCycleDiagramView, thermoCycleDiagramProfile, sample, { title: 'Động cơ nhiệt' });
  }
});

test('Phép đo hình bắt được đường đẳng nhiệt vẽ thẳng, sai chiều và sai dấu công', () => {
  const drawing = readFigure(markup(ThermoCycleDiagramView, ISOTHERM));
  const issues = (change: Partial<typeof drawing>) =>
    checkDrawnFigure(thermoCycleDiagramProfile, ISOTHERM, { ...drawing, ...change }).map(({ path }) => path);
  assert.deepEqual(issues({}), []);
  // Hình cũ nối mọi trạng thái bằng đoạn thẳng.
  const process = drawing.segments.filter(({ part }) => part === 'process');
  const curve = process.slice(0, -2);
  const [first, last] = [curve[0], curve[curve.length - 1]];
  const straight = curve.map((_, i): DrawnSegment => {
    const at = (k: number) => [first.x1 + ((last.x2 - first.x1) * k) / curve.length, first.y1 + ((last.y2 - first.y1) * k) / curve.length];
    const [[x1, y1], [x2, y2]] = [at(i), at(i + 1)];
    return { part: 'process', x1, y1, x2, y2 };
  });
  const rest = drawing.segments.filter(({ part }) => part !== 'process');
  assert.ok(issues({ segments: [...rest, ...straight, ...process.slice(-2)] }).includes('process[0]'));
  const flipped = drawing.segments.map((s) => (s.part === 'direction' ? { ...s, x1: s.x2, y1: s.y2, x2: s.x1, y2: s.y1 } : s));
  assert.ok(issues({ segments: flipped }).includes('direction'));
  assert.deepEqual(issues({ boxes: drawing.boxes.map((box) => (box.part === 'work' ? { ...box, text: 'W < 0' } : box)) }), ['work']);
});

test('Vạch chia tròn số, dấu phẩy thập phân, lũy thừa 10 nằm ở tên trục', () => {
  const texts = (data: ThermoCycleDiagramData, part: string) =>
    readFigure(markup(ThermoCycleDiagramView, data)).boxes.filter((box) => box.part === part).map((box) => box.text!.replace(/\u00a0/g, ' '));
  assert.deepEqual(texts(typical, 'tick'), ['0', '1', '2', '3', '0', '1', '2', '3', '4']);
  assert.ok(texts(edge, 'tick').includes('0,5'));
  assert.deepEqual(texts(edge, 'axis-title'), ['P (106 Pa)', 'V (10−2 m3)']);
  const svg = markup(ThermoCycleDiagramView, { ...typical, theme: 'editorial', latexMode: 'svg-foreign-object' });
  assert.ok(svg.includes('data-design-spec="design-001-v2"') && svg.includes('dv-katex'));
  assert.match(thermoCycleDiagramProfile.describe(typical), /1 sang 2 đẳng áp.*khí sinh công/);
  assert.match(thermoCycleDiagramProfile.describe(REVERSED), /khí nhận công/);
});

test('K2-17: một khối khí chỉ có một γ; tên chu trình phải đúng các quá trình', () => {
  const twoGamma = {
    states: [
      { label: 'A', volume: 1, pressure: 8, nextProcess: 'adiabatic' },
      { label: 'B', volume: 2, pressure: 8 / 2 ** 1.67, nextProcess: 'isochoric' },
      { label: 'C', volume: 2, pressure: 1, nextProcess: 'adiabatic' },
      { label: 'D', volume: 1, pressure: 2 ** 1.1 },
    ],
    cycleLabel: 'Chu trình Otto',
  };
  assert.deepEqual(rejected(twoGamma), ['states[2].nextProcess']);
  assert.deepEqual(rejected({ ...typical, cycleLabel: 'Chu trình Carnot' }), ['cycleLabel']);
  assert.deepEqual(rejected({ ...edge, cycleLabel: 'Chu trình Otto' }), ['cycleLabel']);
  assert.deepEqual(rejected(edge), []);
});
