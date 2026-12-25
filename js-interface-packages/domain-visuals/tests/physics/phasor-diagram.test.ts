import test from 'node:test';
import assert from 'node:assert/strict';
import { PhasorDiagramView, phasorDiagramProfile as profile } from '../../src/physics/index.js';
import { checkDrawnFigure } from '../../src/contracts/index.js';
import { assertCleanFigure, assertProfileHolds, markup, readFigure, rejectedPaths } from './read-figure.js';

const v = (label: string, magnitude: number, angleDeg: number) => ({ label, magnitude, angleDeg });
const rlc = [v('U_R', 80, 0), v('U_L', 90, 90), v('U_C', 30, -90), v('U', 100, 36.87)];
const draw = (data: object) => readFigure(markup(PhasorDiagramView, data));

test('hồ sơ đủ, dữ liệu sai hiện thông báo, mốc tiến trình đúng', () => {
  assertProfileHolds(PhasorDiagramView, profile);
  assert.deepEqual(rejectedPaths(profile, { phasors: [] }), ['phasors']);
  assert.deepEqual(rejectedPaths(profile, { phasors: [v('U', -1, 0)] }), ['phasors[0].magnitude']);
  assert.deepEqual(rejectedPaths(profile, { phasors: [{ ...v('U', 1, 0), color: 'red' }] }), ['phasors[0].color']);
});

test('vectơ tổng và góc pha khai sai thì báo', () => {
  assert.deepEqual(rejectedPaths(profile, { phasors: [...rlc.slice(0, 3), v('U', 200, 36.87)] }), ['phasors[3]']);
  assert.deepEqual(rejectedPaths(profile, { phasors: [v('U_R', 80, 0), v('U_L', 90, 60)] }), ['phasors[1].angleDeg']);
  assert.deepEqual(rejectedPaths(profile, { phasors: rlc, phaseAngleLabel: 'φ = 63,4°' }), ['phaseAngleLabel']);
  assert.deepEqual(rejectedPaths(profile, { phasors: [v('a', 1, 0), v('b', 1, 90), { ...v('c', 2, 45), resultant: true }] }), ['phasors[2]']);
});

test('góc và độ dài vẽ đúng, cung φ đi từ trục chuẩn tới đúng vectơ tổng (F-03)', () => {
  const data = { phasors: rlc, phaseAngleLabel: 'φ = 36,9°' };
  const figure = draw(data);
  assert.deepEqual(checkDrawnFigure(profile, data, figure), []);
  const arc = figure.segments.filter(({ part }) => part === 'phase-arc');
  assert.ok(arc.length >= 23);
  const axis = figure.segments.find(({ part }) => part === 'reference-axis')!;
  const tail = figure.segments.find(({ part }) => part === 'phasor')!;
  const end = arc[arc.length - 1];
  const angle = (Math.atan2(tail.y1 - end.y2, end.x2 - tail.x1) * 180) / Math.PI;
  assert.ok(Math.abs(angle - 36.87) < 0.5, `cung dừng ở ${angle}°`);
  assert.ok(axis.x2 > axis.x1);
});

test('chữ đủ cỡ, không đè, không tràn', () => {
  for (const data of [profile.samples.typical, profile.samples.edge]) assertCleanFigure(PhasorDiagramView, profile, data);
  assertCleanFigure(PhasorDiagramView, profile, { phasors: rlc, phaseAngleLabel: 'φ = 36,9°' }, { title: 'Giản đồ Fresnel của đoạn mạch RLC nối tiếp' });
});

test('K2-08: luật pha áp cho trục i thường, điện áp u thường và mạch song song', () => {
  assert.deepEqual(
    rejectedPaths(profile, { referenceLabel: 'i', phasors: [v('u_R', 4, 0), v('u_L', 3, -90), v('u_C', 1, 90)] }),
    ['phasors[1].angleDeg', 'phasors[2].angleDeg'],
  );
  const parallel = (l: number, c: number) => ({
    referenceLabel: 'U',
    phasors: [v('I_R', 4, 0), v('I_L', 3, l), v('I_C', 1, c)],
  });
  assert.deepEqual(rejectedPaths(profile, parallel(90, -90)), ['phasors[1].angleDeg', 'phasors[2].angleDeg']);
  assert.deepEqual(rejectedPaths(profile, parallel(-90, 90)), []);
  // Dòng tổng của mạch song song phải bằng tổng vectơ.
  const total = { ...parallel(-90, 90), phasors: [...parallel(-90, 90).phasors, v('I', 4.47, 26.6)] };
  assert.deepEqual(rejectedPaths(profile, total), ['phasors[3]']);
  assert.deepEqual(rejectedPaths(profile, { ...total, phasors: [...total.phasors.slice(0, 3), v('I', 4.47, -26.57)] }), []);
  // Trục chuẩn không phải đại lượng chung: vẫn kiểm góc giữa các đại lượng với nhau.
  assert.deepEqual(rejectedPaths(profile, { referenceLabel: 'U', phasors: [v('U_R', 4, -30), v('U_L', 3, -120)] }), ['phasors[1].angleDeg']);
  assert.deepEqual(rejectedPaths(profile, { referenceLabel: 'U', phasors: [v('U_R', 4, -30), v('U_L', 3, 60)] }), []);
});
