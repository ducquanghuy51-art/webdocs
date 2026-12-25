import test from 'node:test';
import assert from 'node:assert/strict';
import { checkDrawnFigure } from '../../src/contracts/index.js';
import { EnergyLevelView, energyLevelProfile, type EnergyLevelData } from '../../src/index.js';
import { HC, SCALE_NOTE } from '../../src/physics/energy-level/model.js';
import { assertCleanFigure, assertProfileHolds, markup, readFigure, rejectedPaths } from './read-figure.js';

const { typical, edge } = energyLevelProfile.samples;
const rejected = (input: unknown) => rejectedPaths(energyLevelProfile, input);
const issuesOf = (data: EnergyLevelData, drawing: ReturnType<typeof readFigure>) =>
  checkDrawnFigure(energyLevelProfile, data, drawing).map(({ path }) => path);
const CLOSE: EnergyLevelData = {
  levels: edge.levels.slice(0, 4),
  transitions: [{ fromIndex: 1, toIndex: 0, label: 'h\\nu' }, { fromIndex: 0, toIndex: 3 }],
};

test('Hồ sơ giản đồ mức năng lượng đủ chín phần và khớp với chính nó', () => {
  assertProfileHolds(EnergyLevelView, energyLevelProfile);
});

test('Mức trùng, chuyển dời lạ và photon sai năng lượng bị nêu đúng trường', () => {
  const { levels } = typical;
  const move = (fromIndex: number, toIndex: number, label?: string) => ({ levels, transitions: [{ fromIndex, toIndex, label }] });
  const cases: readonly (readonly [string, unknown, readonly string[]])[] = [
    ['không có mức nào', { levels: [] }, ['levels']],
    ['năng lượng không phải số', { levels: [{ label: 'n = 1', energyEv: Number.NaN }] }, ['levels[0].energyEv']],
    ['hai mức trùng nhau', { levels: [levels[0], levels[0]] }, ['levels[1].energyEv']],
    ['mức cuối không tồn tại', move(1, 7), ['transitions[0].toIndex']],
    ['đứng yên', move(1, 1), ['transitions[0].toIndex']],
    ['sai năng lượng photon', move(1, 0, 'hν = 12,1 eV'), ['transitions[0].label']],
    ['sai bước sóng', move(2, 1, '486 nm'), ['transitions[0].label']],
  ];
  for (const [name, input, paths] of cases) assert.deepEqual(rejected(input), paths, name);
  for (const label of ['10.2 eV', 'h\\nu', 'λ = 121,6 nm', '0,1216 µm']) assert.deepEqual(rejected(move(1, 0, label)), [], label);
});

test('Bước sóng của mẫu tính lại từ hiệu hai mức, lệch dưới 1%', () => {
  for (const { fromIndex, toIndex, label } of edge.transitions!) {
    const nm = (HC / Math.abs(edge.levels[fromIndex].energyEv - edge.levels[toIndex].energyEv)) * 1e9;
    assert.ok(Math.abs(nm / Number.parseFloat(label!.replace(',', '.')) - 1) < 0.01, `${label}: tính được ${nm} nm`);
  }
});

test('Vạch đúng thang năng lượng, chữ không đè và không tràn ở mọi theme và môi trường', () => {
  const samples: readonly EnergyLevelData[] = [typical, edge, CLOSE, { levels: edge.levels }, { levels: typical.levels.slice(0, 1) }];
  for (const sample of samples) {
    assertCleanFigure(EnergyLevelView, energyLevelProfile, sample);
    assertCleanFigure(EnergyLevelView, energyLevelProfile, sample, { title: 'Nguyên tử hydro' });
  }
});

test('Chỉ ghi chú không theo tỉ lệ khi các mức sát tới mức vạch chạm nhau', () => {
  assert.ok(!markup(EnergyLevelView, typical).includes(SCALE_NOTE));
  assert.ok(!markup(EnergyLevelView, CLOSE).includes(SCALE_NOTE));
  assert.ok(markup(EnergyLevelView, edge).includes(SCALE_NOTE));
});

test('Phép đo hình bắt được vạch lệch thang và mũi tên ngược chiều', () => {
  const drawing = readFigure(markup(EnergyLevelView, typical));
  const edit = (change: (segment: (typeof drawing.segments)[number], index: number) => object) =>
    issuesOf(typical, { ...drawing, segments: drawing.segments.map((segment, index) => ({ ...segment, ...change(segment, index) })) });
  assert.deepEqual(edit(() => ({})), []);
  const levels = drawing.segments.filter(({ part }) => part === 'level');
  // Vạch n = 2 dời lên giữa hình: cách đều ba mức là sai thang.
  const middle = (levels[0].y1 + levels[2].y1) / 2;
  assert.ok(edit((segment) => (segment === levels[1] ? { y1: middle, y2: middle } : {})).includes('level[1]'));
  assert.deepEqual(edit((s) => (s.part === 'emission' ? { part: 'absorption' } : {})), ['transitions[1]']);
});

test('Số có dấu phẩy; phát xạ nét liền, hấp thụ nét gạch', () => {
  const svg = markup(EnergyLevelView, { ...typical, theme: 'editorial' });
  assert.ok(svg.includes('data-design-spec="design-001-v2"'));
  assert.ok(svg.includes('−13,6'));
  assert.doesNotMatch(svg, /−13\.6/);
  assert.match(svg.match(/<line data-part="absorption"[^>]*>/)![0], /stroke-dasharray/);
  assert.doesNotMatch(svg.match(/<line data-part="emission"[^>]*>/)![0], /stroke-dasharray/);
  assert.ok(markup(EnergyLevelView, { ...typical, latexMode: 'svg-foreign-object' }).includes('dv-katex'));
  assert.match(energyLevelProfile.describe(typical), /hấp thụ từ n = 1 đến n = 2, photon 10,2 eV/);
});

test('K2-19: tần số ghi trên nhãn phải bằng ΔE/h', () => {
  const of = (label: string) => rejected({ levels: typical.levels, transitions: [{ fromIndex: 0, toIndex: 1, label }] });
  assert.deepEqual(of('f = 1·10¹⁵ Hz'), ['transitions[0].label']);
  assert.deepEqual(of('f = 2,47·10¹⁵ Hz'), []);
  assert.deepEqual(of('f = 2466 THz'), []);
  assert.deepEqual(of('f = 2,47×10^{15} Hz'), []);
  // Bước sóng viết lũy thừa 10 không bị đọc nhầm thành số mũ.
  assert.deepEqual(of('λ = 1,216·10⁻⁷ m'), []);
});
