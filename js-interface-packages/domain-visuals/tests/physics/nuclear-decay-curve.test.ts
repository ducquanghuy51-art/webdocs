import test from 'node:test';
import assert from 'node:assert/strict';
import { NuclearDecayCurveView, nuclearDecayCurveProfile as profile } from '../../src/physics/index.js';
import { checkDrawnFigure } from '../../src/contracts/index.js';
import { assertCleanFigure, assertProfileHolds, markup, readFigure, rejectedPaths } from './read-figure.js';

const draw = (data: object) => readFigure(markup(NuclearDecayCurveView, data));

test('hồ sơ đủ, dữ liệu sai hiện thông báo, mốc tiến trình đúng', () => {
  assertProfileHolds(NuclearDecayCurveView, profile);
  assert.deepEqual(rejectedPaths(profile, { halfLife: 0 }), ['halfLife']);
  assert.deepEqual(rejectedPaths(profile, { halfLife: 1, initialAmount: -5 }), ['initialAmount']);
  assert.deepEqual(rejectedPaths(profile, { halfLife: 1, maxHalfLives: 2.5 }), ['maxHalfLives']);
});

test('đường cong đi qua N0/2^k tại đúng k chu kì bán rã', () => {
  for (const data of [profile.samples.typical, profile.samples.edge]) {
    const figure = draw(data);
    assert.deepEqual(checkDrawnFigure(profile, data, figure), []);
    const moved = figure.segments.map((s) => (s.part === 'curve' ? { ...s, y2: s.y2 - 4 } : s));
    assert.ok(checkDrawnFigure(profile, data, { ...figure, segments: moved }).some(({ path }) => path === 'curve'));
  }
});

test('trục thời gian ghi đúng bội số của chu kì bán rã, số viết kiểu Việt', () => {
  const text = draw({ halfLife: 5.27, timeUnit: 'năm' }).boxes.map(({ text }) => text).join(' | ');
  for (const value of [/5,27/, /10,54/, /15,81/, /12,5/, /năm/]) assert.match(text, value);
  assert.doesNotMatch(text, /\d\.\d/);
});

test('chữ đủ cỡ, không đè, không tràn', () => {
  for (const data of [profile.samples.typical, profile.samples.edge]) assertCleanFigure(NuclearDecayCurveView, profile, data);
  assertCleanFigure(NuclearDecayCurveView, profile, { halfLife: 8.02, maxHalfLives: 2 }, { title: 'Phân rã của iốt 131 trong y học hạt nhân' });
});

test('K2-10: số rất lớn viết a·10ⁿ, không viết kiểu máy', () => {
  const data = { halfLife: 4.5e9, initialAmount: 6.02e23, unit: 'hạt', timeUnit: 'năm' };
  const html = markup(NuclearDecayCurveView, data);
  const text = draw(data).boxes.map((box) => box.text).join('|');
  assert.doesNotMatch(text, /\de\s?\+|\d{7}/);
  assert.match(text, /6,02·1023/);
  assert.match(text, /3,01·1023/);
  assert.match(text, /4,5·109/);
  assert.match(html, /6,02·10²³/, 'mô tả trợ năng giữ số mũ');
});

test('K2-23: đại lượng t, T trong số mũ in nghiêng', () => {
  const svg = markup(NuclearDecayCurveView, profile.samples.typical);
  const formula = Array.from(svg.matchAll(/<text data-part="formula"[^>]*>[\s\S]*?<\/text>/g), ([found]) => found).find((found) => found.includes('>/</tspan>'))!;
  for (const symbol of ['t', 'T']) assert.match(formula, new RegExp(`<tspan[^>]*font-style="italic"[^>]*>${symbol}</tspan>`), symbol);
  const katex = markup(NuclearDecayCurveView, { ...profile.samples.typical, latexMode: 'svg-foreign-object' });
  assert.match(katex, /2\^\{-t\/T\}/);
});
