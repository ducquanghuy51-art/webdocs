import test from 'node:test';
import assert from 'node:assert/strict';
import { CollisionTrackView, collisionTrackProfile as profile } from '../../src/physics/index.js';
import { CollisionTrackRenderer } from '../../src/renderers/index.js';
import { assertCleanFigure, assertProfileHolds, markup, readFigure, rejectedPaths } from './read-figure.js';

const body = (mass: number, velocityBefore: number, velocityAfter: number, label = 'A') => ({ label, mass, velocityBefore, velocityAfter });
const draw = (data: object) => readFigure(markup(CollisionTrackView, data));

test('hồ sơ đủ, dữ liệu sai hiện thông báo, mốc tiến trình đúng', () => {
  assertProfileHolds(CollisionTrackView, profile);
  assert.deepEqual(rejectedPaths(profile, { bodies: [body(0, 3, 0), body(2, 0, 3)] }), ['bodies[0].mass']);
  assert.deepEqual(rejectedPaths(profile, { bodies: [body(2, 3, 0)] }), ['bodies']);
});

test('bảo toàn động lượng; đàn hồi giữ động năng; không đàn hồi phải mất động năng', () => {
  assert.deepEqual(rejectedPaths(profile, { bodies: [body(2, 3, 1), body(2, 0, 3)] }), ['bodies']);
  // Động lượng đúng (4 → 4) nhưng động năng tăng từ 11 lên 19.
  assert.deepEqual(rejectedPaths(profile, { bodies: [body(2, 3, -1), body(1, -2, 6)] }), ['bodies']);
  assert.deepEqual(rejectedPaths(profile, { elastic: true, bodies: [body(2, 3, 1.5), body(2, 0, 1.5)] }), ['elastic']);
  assert.deepEqual(rejectedPaths(profile, { elastic: false, bodies: [body(2, 3, 0), body(2, 0, 3)] }), ['elastic']);
  assert.deepEqual(rejectedPaths(profile, { elastic: false, bodies: [body(2, 3, 1.5), body(2, 0, 1.5)] }), []);
});

test('hai vật không đi xuyên qua nhau', () => {
  // Không va chạm: vật sau vẫn nhanh hơn vật trước sau va chạm.
  assert.deepEqual(rejectedPaths(profile, { bodies: [body(2, 3, 3), body(2, 0, 0)] }), ['bodies']);
  assert.deepEqual(rejectedPaths(profile, { bodies: [body(2, 0, 3), body(2, 3, 0)] }), ['bodies']);
});

test('mũi tên vận tốc đúng chiều, dài tỉ lệ độ lớn', () => {
  const figure = draw({ bodies: [body(2, 3, -1 / 3), body(1, -2, 14 / 3, 'B')] });
  const arrows = figure.segments.filter(({ part }) => part === 'velocity');
  const values = [3, -2, -1 / 3, 14 / 3];
  assert.equal(arrows.length, 4);
  // `Arrow` rút nét bớt 0,15 đầu mũi tên; cộng lại rồi mới so tỉ lệ.
  const head = 0.8 * 16;
  const scales = arrows.map((arrow, i) => {
    assert.equal(Math.sign(arrow.x2 - arrow.x1), Math.sign(values[i]));
    return (Math.abs(arrow.x2 - arrow.x1) + head * 0.15) / Math.abs(values[i]);
  });
  for (const scale of scales) assert.ok(Math.abs(scale - scales[0]) < 0.05 * scales[0], String(scales));
});

test('số viết kiểu Việt và thanh động lượng có dấu', () => {
  const html = markup(CollisionTrackRenderer, { bodies: [body(2, 0, -4), body(2, -4, 0, 'B')], elastic: true, showMomentumBar: true });
  assert.match(html, /data-testid="collision-momentum-bar"/);
  const figure = readFigure(html);
  for (const bar of figure.segments.filter(({ part }) => part === 'momentum')) assert.ok(bar.x2 < bar.x1, 'p âm phải vẽ về bên trái');
  const text = draw({ bodies: [body(2, 3, -1 / 3), body(1, -2, 14 / 3, 'B')] }).boxes.map(({ text }) => text).join(' | ');
  assert.match(text, /−0,33/);
});

test('chữ đủ cỡ, không đè, không tràn', () => {
  for (const data of [profile.samples.typical, profile.samples.edge]) {
    assertCleanFigure(CollisionTrackView, profile, data);
    assertCleanFigure(CollisionTrackView, profile, { ...data, showMomentumBar: true });
  }
});

test('K2-21: đại lượng có đơn vị, hai thanh động lượng có chú giải, dính nhau là va chạm mềm', () => {
  const data = profile.samples.edge;
  const figure = draw(data);
  const text = figure.boxes.map((box) => box.text.replace(/\u00a0/g, ' ')).join('|');
  assert.match(text, /m = 3500 kg/);
  assert.match(text, /v = 4 m\/s/);
  assert.match(text, /kg·m\/s/);
  assert.match(text, /ΣK:[^|]*J/);
  assert.deepEqual(figure.boxes.filter(({ part }) => part === 'momentum-legend').map(({ text: name }) => name), ['trước', 'sau']);
  assert.match(text, /Va chạm mềm/);
  assert.doesNotMatch(draw(profile.samples.typical).boxes.map((box) => box.text).join('|'), /mềm/);
});
