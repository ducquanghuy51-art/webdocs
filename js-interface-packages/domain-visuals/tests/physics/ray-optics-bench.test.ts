import test from 'node:test';
import assert from 'node:assert/strict';
import { checkDrawnFigure } from '../../src/contracts/index.js';
import { RayOpticsBenchView, rayOpticsBenchProfile, type RayOpticsBenchData } from '../../src/index.js';
import { imageOf } from '../../src/physics/ray-optics-bench/model.js';
import { assertCleanFigure, assertProfileHolds, markup, readFigure, rejectedPaths, visibleParts } from './read-figure.js';

const { typical, edge } = rayOpticsBenchProfile.samples;
const rejected = (input: unknown) => rejectedPaths(rayOpticsBenchProfile, input);
const DIVERGING: RayOpticsBenchData = { focalLength: -20, objectDistance: 30, objectHeight: 5, unit: 'cm' };
const AT_FOCUS: RayOpticsBenchData = { focalLength: 20, objectDistance: 20, objectHeight: 5, unit: 'cm' };
const FAR: RayOpticsBenchData = { focalLength: 20, objectDistance: 23, objectHeight: 5, unit: 'cm' };

test('Hồ sơ thấu kính đủ chín phần và khớp với chính nó', () => {
  assertProfileHolds(RayOpticsBenchView, rayOpticsBenchProfile);
});

test('Dữ liệu sai quang học bị nêu đúng trường', () => {
  const cases: readonly (readonly [string, object, readonly string[]])[] = [
    ['tiêu cự 0', { focalLength: 0 }, ['focalLength']],
    ['hội tụ mà tiêu cự âm', { focalLength: -100, lensKind: 'converging' }, ['focalLength']],
    ['phân kỳ mà tiêu cự dương', { lensKind: 'diverging' }, ['focalLength']],
    ['vật sau thấu kính', { objectDistance: -30 }, ['objectDistance']],
    ['vật không có chiều cao', { objectHeight: 0 }, ['objectHeight']],
    ['vật sát thấu kính', { objectDistance: 5 }, ['objectDistance']],
  ];
  for (const [name, change, paths] of cases) assert.deepEqual(rejected({ ...typical, ...change }), paths, name);
});

test('Ảnh thỏa 1/f = 1/d + 1/d′ ở mọi trường hợp', () => {
  for (const data of [typical, edge, DIVERGING, FAR]) {
    const { distance, magnification, virtual } = imageOf(data);
    assert.ok(Math.abs(1 / data.objectDistance + 1 / distance! - 1 / data.focalLength) < 1e-12);
    assert.equal(virtual, magnification! > 0);
  }
  assert.equal(imageOf(edge).distance, -15);
  assert.equal(imageOf(edge).magnification, 2.5);
  assert.equal(imageOf(DIVERGING).distance, -12);
  assert.equal(imageOf(AT_FOCUS).distance, undefined);
});

test('Tia đi đúng qua F′, O và B′; chữ không đè và không tràn ở mọi theme và môi trường', () => {
  const samples: readonly RayOpticsBenchData[] = [
    typical,
    edge,
    DIVERGING,
    AT_FOCUS,
    FAR,
    { focalLength: 20, objectDistance: 17.5, objectHeight: 5 },
    { focalLength: 30, objectDistance: 60, objectHeight: 20 },
    { focalLength: 10, objectDistance: 40, objectHeight: 20 },
    { focalLength: 100, objectDistance: 160, objectHeight: -45 },
    { focalLength: 100, objectDistance: 30, objectHeight: 45 },
    { focalLength: -10, objectDistance: 40, objectHeight: 45 },
  ];
  for (const sample of samples) assertCleanFigure(RayOpticsBenchView, rayOpticsBenchProfile, sample);
  assertCleanFigure(RayOpticsBenchView, rayOpticsBenchProfile, DIVERGING, { title: 'Thấu kính phân kỳ' });
});

test('Phép đo hình bắt được những chỗ hình cũ vẽ sai', () => {
  const check = (data: RayOpticsBenchData, edit: (segments: ReturnType<typeof readFigure>['segments']) => ReturnType<typeof readFigure>['segments']) => {
    const drawing = readFigure(markup(RayOpticsBenchView, data));
    return checkDrawnFigure(rayOpticsBenchProfile, data, { ...drawing, segments: edit(drawing.segments) }).map(({ path }) => path);
  };
  // Hình cũ kẹp ảnh xa vào mép khung nên B′ rời khỏi hai tia.
  assert.ok(check(typical, (all) => all.map((s) => (s.part === 'image' ? { ...s, x1: s.x1 - 40, x2: s.x2 - 40 } : s))).includes('image'));
  // Hình cũ đặt F′ của thấu kính phân kỳ ở bên phải.
  assert.ok(check(DIVERGING, (all) => {
    const [first, second] = all.filter(({ part }) => part === 'focus');
    return all.map((s) => (s === first ? second : s === second ? first : s));
  }).includes('focus'));
  // Hình cũ dừng tia (2) ở ảnh ảo, không cho đi qua quang tâm.
  assert.ok(check(edge, (all) => all.map((s) => (s.part === 'ray-central' ? { ...s, y2: s.y1 } : s))).includes('ray-central'));
});

test('Hai tia khác màu và khác nét; ảnh ảo nét đứt, ảnh thật nét liền', () => {
  const tag = (svg: string, part: string) => svg.match(new RegExp(`<line data-part="${part}"[^>]*>`))![0];
  const read = (line: string, name: string) => line.match(new RegExp(`${name}="([^"]*)"`))?.[1];
  for (const theme of ['editorial', 'modern', 'blueprint', 'chalkboard'] as const) {
    const real = markup(RayOpticsBenchView, { ...typical, theme });
    const [first, second] = [tag(real, 'ray-parallel'), tag(real, 'ray-central')];
    assert.notEqual(read(first, 'stroke'), read(second, 'stroke'));
    assert.equal(read(first, 'stroke-dasharray'), undefined);
    assert.ok(read(second, 'stroke-dasharray'));
    assert.equal(read(tag(real, 'image'), 'stroke-dasharray'), undefined);
    assert.ok(read(tag(markup(RayOpticsBenchView, { ...edge, theme }), 'image'), 'stroke-dasharray'));
  }
});

test('Ảnh ở vô cực hoặc quá xa thì ghi chú, không vẽ ảnh giả', () => {
  for (const [data, note] of [[AT_FOCUS, 'Ảnh ở vô cực'], [FAR, 'Ảnh ở ngoài khung hình']] as const) {
    const svg = markup(RayOpticsBenchView, data);
    assert.ok(readFigure(svg).boxes.some(({ part, text }) => part === 'note' && text === note));
    assert.ok(!visibleParts(svg).has('image'));
  }
});

test('Dòng số liệu và mô tả', () => {
  const svg = markup(RayOpticsBenchView, { ...typical, theme: 'editorial', latexMode: 'svg-foreign-object' });
  assert.ok(svg.includes('dv-katex'));
  assert.ok(svg.includes('f = 100') && svg.includes('d = 160') && svg.includes('266,7'));
  assert.match(rayOpticsBenchProfile.describe(edge), /ảnh ảo, cùng chiều và lớn hơn vật, độ phóng đại k = 2,5/);
  assert.match(rayOpticsBenchProfile.describe(typical), /ảnh thật, ngược chiều và lớn hơn vật/);
});
