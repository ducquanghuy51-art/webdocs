import test from 'node:test';
import assert from 'node:assert/strict';
import { WaveInterferenceView, waveInterferenceProfile as profile } from '../../src/physics/index.js';
import { checkDrawnFigure } from '../../src/contracts/index.js';
import { assertCleanFigure, assertProfileHolds, markup, readFigure, rejectedPaths } from './read-figure.js';

const draw = (data: object) => readFigure(markup(WaveInterferenceView, data));
const textOf = (data: object) => draw(data).boxes.map(({ text }) => text).join(' | ');

test('hồ sơ đủ, dữ liệu sai hiện thông báo, mốc tiến trình đúng', () => {
  assertProfileHolds(WaveInterferenceView, profile);
  assert.deepEqual(rejectedPaths(profile, { wavelength1: 0 }), ['wavelength1']);
  assert.deepEqual(rejectedPaths(profile, { amplitude2: -1 }), ['amplitude2']);
  assert.deepEqual(rejectedPaths(profile, { amplitude1: 0, amplitude2: 0 }), ['amplitude1']);
  assert.deepEqual(rejectedPaths(profile, { wavelength1: 40, wavelength2: 1 }), ['wavelength2']);
  assert.deepEqual(rejectedPaths(profile, { phase: 1 }), ['phase']);
});

test('sóng tổng hợp bằng tổng hai sóng thành phần tại mọi điểm, cùng một thang', () => {
  for (const data of [profile.samples.typical, profile.samples.edge]) {
    const figure = draw(data);
    assert.deepEqual(checkDrawnFigure(profile, data, figure), []);
    // Đẩy lệch một điểm của sóng tổng hợp thì phép kiểm phải bắt được.
    const moved = figure.segments.map((s) => (s.part === 'wave-sum' ? { ...s, y2: s.y2 + 3 } : s));
    assert.ok(checkDrawnFigure(profile, data, { ...figure, segments: moved }).some(({ path }) => path === 'wave-sum'));
  }
});

test('độ lệch pha, bước sóng và loại giao thoa ghi đúng, số viết kiểu Việt', () => {
  assert.match(textOf({ phaseShift: Math.PI / 2 }), /Δφ = π\/2/);
  assert.match(textOf({ phaseShift: Math.PI }), /triệt tiêu/);
  assert.match(textOf({ phaseShift: 2 * Math.PI }), /tăng cường/);
  assert.match(textOf({ phaseShift: 1.2345 }), /Δφ = 1,23\srad/);
  assert.match(textOf({ wavelength1: 2.5, wavelength2: 2.5 }), /λ1 = 2,5/);
  assert.match(textOf({ wavelength1: 3, wavelength2: 1 }), /Khác bước sóng/);
});

test('chữ đủ cỡ, không đè, không tràn ở cả bốn theme và mọi phương tiện', () => {
  for (const data of [profile.samples.typical, profile.samples.edge]) assertCleanFigure(WaveInterferenceView, profile, data);
  assertCleanFigure(WaveInterferenceView, profile, { phaseShift: Math.PI }, { title: 'Giao thoa triệt tiêu của hai sóng cùng biên độ' });
});

test('K2-22: khác bước sóng thì độ lệch pha ghi rõ là giá trị ban đầu', () => {
  assert.match(textOf(profile.samples.edge), /Δφ0 = −2\srad/);
  assert.doesNotMatch(textOf(profile.samples.typical), /Δφ0/);
});
