import test from 'node:test';
import assert from 'node:assert/strict';
import { SpringOscillatorView, springOscillatorProfile as profile } from '../../src/physics/index.js';
import { checkDrawnFigure } from '../../src/contracts/index.js';
import { assertCleanFigure, assertProfileHolds, markup, readFigure, rejectedPaths } from './read-figure.js';

const draw = (data: object) => readFigure(markup(SpringOscillatorView, data));
const base = { amplitude: 0.1, period: 2 };

test('hồ sơ đủ, dữ liệu sai hiện thông báo, mốc tiến trình đúng', () => {
  assertProfileHolds(SpringOscillatorView, profile);
  assert.deepEqual(rejectedPaths(profile, { amplitude: 0, period: 2 }), ['amplitude']);
  assert.deepEqual(rejectedPaths(profile, { amplitude: 0.1, period: -2 }), ['period']);
  assert.deepEqual(rejectedPaths(profile, { ...base, time: -1 }), ['time']);
});

test('chu kì ghi ra khớp T = 2π√(m/k) của nhãn khối lượng và độ cứng', () => {
  assert.deepEqual(rejectedPaths(profile, { ...base, massLabel: 'm = 0,5 kg', springConstantLabel: 'k = 5 N/m' }), []);
  assert.deepEqual(rejectedPaths(profile, { ...base, period: 1, massLabel: 'm = 0.5 kg', springConstantLabel: 'k = 5 N/m' }), ['period']);
  assert.deepEqual(rejectedPaths(profile, { ...base, period: 0.628, massLabel: 'm = 250 g', springConstantLabel: 'k = 25 N/m' }), []);
});

test('li độ của vật, điểm trên đồ thị và đường cong khớp x = A cos(2πt/T)', () => {
  for (const time of [0, 0.3, 1, 1.7, 3.9, 4, 7.25]) {
    const data = { ...base, time };
    const figure = draw(data);
    assert.deepEqual(checkDrawnFigure(profile, data, figure), [], `t = ${time}`);
    if (time === 0.3) {
      const moved = figure.segments.map((s) => (s.part === 'position' ? { ...s, x1: s.x1 + 4, x2: s.x2 + 4 } : s));
      assert.ok(checkDrawnFigure(profile, data, { ...figure, segments: moved }).some(({ path }) => path === 'position'));
    }
  }
});

test('số viết kiểu Việt', () => {
  const text = draw({ ...base, time: 0.3 }).boxes.map(({ text }) => text).join(' | ');
  assert.match(text, /0,059/);
  assert.doesNotMatch(text, /\d\.\d/);
});

test('chữ đủ cỡ, không đè, không tràn, kể cả khung thấp của template', () => {
  for (const data of [profile.samples.typical, profile.samples.edge]) assertCleanFigure(SpringOscillatorView, profile, data);
  const labels = { massLabel: 'm = 0.5 kg', springConstantLabel: 'k = 5 N/m' };
  assertCleanFigure(SpringOscillatorView, profile, { ...base, ...labels }, { width: 560, height: 230, progress: 0.66 });
  assertCleanFigure(SpringOscillatorView, profile, { ...base, ...labels }, { width: 580, height: 240 });
});

test('K2-04: cửa sổ đồ thị đã trượt thì ghi mốc ở gốc trục thời gian', () => {
  for (const [data, origin] of [[profile.samples.edge, '4T'], [{ amplitude: 0.05, period: 1, time: 7.25 }, '6T']] as const) {
    const figure = draw(data);
    const axis = figure.segments.find(({ part }) => part === 'time-axis')!;
    const mark = figure.boxes.find(({ part, text }) => part === 'time-label' && text === origin);
    assert.ok(mark, `thiếu mốc ${origin} ở gốc trục`);
    assert.ok(Math.abs(mark.x - axis.x1) < 8, 'mốc phải nằm ở gốc trục');
    assert.deepEqual(checkDrawnFigure(profile, data, figure), []);
    const bare = figure.boxes.filter((box) => box !== mark);
    assert.ok(checkDrawnFigure(profile, data, { ...figure, boxes: bare }).some(({ path }) => path === 'time-mark'));
  }
});

test('K2-20: biên độ có đơn vị, li độ và trục x ghi đơn vị đó', () => {
  const data = { amplitude: 4, period: 2, time: 0, unit: 'cm' };
  assert.deepEqual(rejectedPaths(profile, data), []);
  const text = draw(data).boxes.map((box) => box.text.replace(/\u00a0/g, ' ')).join('|');
  assert.match(text, /x = 4 cm/);
  assert.match(text, /x \(cm\)/);
  for (const sample of [profile.samples.typical, profile.samples.edge]) assert.ok(sample.unit, 'mẫu phải ghi đơn vị');
});
