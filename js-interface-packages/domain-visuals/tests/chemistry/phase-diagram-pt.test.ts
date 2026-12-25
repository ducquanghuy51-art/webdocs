import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PhaseDiagramPTView, phaseDiagramPTProfile } from '../../src/chemistry/phase-diagram-pt/index.js';
import { arcPoint, phaseAt, phaseBoundaries } from '../../src/chemistry/phase-diagram-pt/model.js';
import { checkDomainVisualData, checkDrawnFigure, validateDomainVisualProfile } from '../../src/contracts/domain-visual.js';
import { partCenter, partsOf, readDrawing, visibleText } from './read-drawing.js';

const draw = (props: React.ComponentProps<typeof PhaseDiagramPTView>) => renderToStaticMarkup(React.createElement(PhaseDiagramPTView, props));
const paths = (input: unknown) => {
  const result = checkDomainVisualData(phaseDiagramPTProfile, input);
  return result.ok ? [] : result.issues.map((issue) => issue.path);
};
const water = { substance: 'H₂O', triplePoint: { t: 0.35, p: 0.2 }, criticalPoint: { t: 0.85, p: 0.75 } };

test('Hồ sơ giản đồ pha đủ 9 phần và khớp với chính nó', () => {
  assert.deepEqual(validateDomainVisualProfile(phaseDiagramPTProfile), []);
});

test('Đường nóng chảy của nước dốc âm, của CO₂ dốc dương, kể cả khi không khai độ dốc', () => {
  for (const substance of ['H₂O', 'H2O', '\\mathrm{H_2O}', 'Nước']) assert.ok(phaseBoundaries({ ...water, substance }).meltingTop.x < 0.35, substance);
  assert.ok(phaseBoundaries({ ...water, substance: 'CO₂' }).meltingTop.x > 0.35);
  const drawing = readDrawing(draw(water));
  const melting = drawing.segments.find(({ part }) => part === 'melting');
  assert.ok(melting && (melting.x2 - melting.x1) * (melting.y2 - melting.y1) > 0);
});

test('Đi ngang và đi dọc giản đồ thì gặp các pha theo đúng thứ tự', () => {
  const boundaries = phaseBoundaries(water);
  const phases = (points: readonly (readonly [number, number])[]) => points.map(([x, y]) => phaseAt(boundaries, { x, y }));
  assert.deepEqual(phases([[0.1, 0.6], [0.5, 0.6], [0.95, 0.6]]), ['solid', 'liquid', 'gas']);
  assert.deepEqual(phases([[0.1, 0.1], [0.34, 0.1]]), ['solid', 'gas']);
  assert.deepEqual(phases([[0.95, 0.9]]), ['supercritical']);
  // Nước đá ngay dưới điểm ba: nén thì chảy lỏng.
  assert.deepEqual(phases([[0.34, 0.21], [0.34, 0.9]]), ['solid', 'liquid']);
  // Tại điểm ba, đường thăng hoa dốc hơn đường hóa hơi.
  const slope = (arc: typeof boundaries.sublimation, from: number, to: number) => {
    const [a, b] = [arcPoint(arc, from), arcPoint(arc, to)];
    return (b.y - a.y) / (b.x - a.x);
  };
  assert.ok(slope(boundaries.sublimation, 0.999, 1) > slope(boundaries.vaporization, 0, 0.001));
});

test('Dữ liệu trái bản chất bị nêu đúng tên trường', () => {
  assert.deepEqual(paths({ ...water, meltingTopT: 0.45 }), ['meltingTopT']);
  assert.deepEqual(paths({ ...water, substance: 'CO₂', meltingTopT: 0.3 }), ['meltingTopT']);
  assert.deepEqual(paths({ triplePoint: water.triplePoint, criticalPoint: water.criticalPoint, meltingTopT: 0.9 }), ['meltingTopT']);
  assert.deepEqual(paths({ ...water, criticalPoint: { t: 0.3, p: 0.1 } }), ['criticalPoint.t', 'criticalPoint.p']);
  assert.deepEqual(paths({ ...water, state: { t: 0.7, p: 0.2, label: 'Lỏng' } }), ['state']);
  assert.deepEqual(paths({ ...water, triplePoint: { t: 35, p: 0.2 } }), ['triplePoint.t']);
  assert.deepEqual(paths({ ...water, state: { t: 0.7, p: 0.2, label: 'Khí' } }), []);
  assert.match(draw({ ...water, meltingTopT: 0.45 }), /role="alert"/);
});

test('Trên hình, đường hóa hơi dừng ở điểm tới hạn và mỗi tên vùng nằm trong đúng vùng', () => {
  for (const sample of [phaseDiagramPTProfile.samples.typical, phaseDiagramPTProfile.samples.edge, { ...water, width: 380, height: 260 }]) {
    const drawing = readDrawing(draw(sample));
    assert.deepEqual(checkDrawnFigure(phaseDiagramPTProfile, sample, drawing), []);
    const names = drawing.boxes.filter(({ part }) => part === 'region-label').map(({ text }) => text);
    for (const name of ['Rắn', 'Lỏng', 'Khí']) assert.equal(names.filter((text) => text === name).length, 1, name);
    // Phép đo phải thấy được lỗi: dời điểm tới hạn khỏi đầu đường.
    const moved = { ...drawing, boxes: drawing.boxes.map((box) => (box.part === 'critical-point' ? { ...box, x: box.x + 30 } : box)) };
    assert.ok(checkDrawnFigure(phaseDiagramPTProfile, sample, moved).some(({ path }) => path === 'criticalPoint'));
  }
  const drawing = readDrawing(draw(water));
  const [triple, critical] = [partCenter(drawing, 'triple-point'), partCenter(drawing, 'critical-point')];
  assert.ok(critical.x > triple.x && critical.y < triple.y);
});

test('Điểm trạng thái trùng tên vùng không ghi lại lần nữa; hiện dần đúng hồ sơ', () => {
  const text = visibleText(draw({ ...water, state: { t: 0.6, p: 0.6, label: 'Lỏng' } }));
  assert.equal(text.match(/Lỏng/g)?.length, 1);
  for (const expected of ['Điểm ba', 'Điểm tới hạn', 'Nhiệt độ T', 'Áp suất P']) assert.ok(text.includes(expected), expected);
  assert.doesNotMatch(text, /\\|NaN|undefined/);
  const { typical } = phaseDiagramPTProfile.samples;
  for (const milestone of [0, 25, 75, 100] as const) {
    const parts = partsOf(draw({ ...typical, progress: milestone / 100 }));
    for (const part of phaseDiagramPTProfile.reveal[100]) {
      assert.equal(parts.has(part), phaseDiagramPTProfile.reveal[milestone].includes(part), `${part} ở mốc ${milestone}`);
    }
  }
});

test('K2-16: số ghi ở điểm ba, điểm tới hạn phải đúng với chất; "Nước đá" phải nằm trong vùng rắn', () => {
  const { triplePoint, criticalPoint } = water;
  const at = (triple?: string, critical?: string, substance = 'H₂O') => paths({ substance, triplePoint: { ...triplePoint, label: triple }, criticalPoint: { ...criticalPoint, label: critical } });
  assert.deepEqual(at('Điểm ba (100 °C; 1 atm)'), ['triplePoint.label']);
  assert.deepEqual(at(undefined, 'Điểm tới hạn (0 °C; 0,006 atm)'), ['criticalPoint.label']);
  assert.deepEqual(at('Điểm ba (0,01 °C; 611 Pa)', 'Điểm tới hạn (374 °C; 221 bar)'), []);
  assert.deepEqual(at('Điểm ba (273,16 K; 0,006 atm)', 'Điểm tới hạn (647 K; 22,1 MPa)'), []);
  assert.deepEqual(at('Điểm ba (−56,6 °C; 5,2 bar)', 'Điểm tới hạn (31 °C; 73,8 bar)', 'CO₂'), []);
  assert.deepEqual(at('Điểm ba (−56,6 °C; 1 atm)', undefined, 'CO₂'), ['triplePoint.label']);
  // Chất không có trong bảng: ít nhất điểm ba phải thấp hơn điểm tới hạn.
  assert.deepEqual(at('Điểm ba (200 °C; 1 bar)', 'Điểm tới hạn (100 °C; 50 bar)', 'X'), ['criticalPoint.label']);
  const state = (label: string, t: number, p: number, substance = 'H₂O') => paths({ ...water, substance, state: { t, p, label } });
  assert.deepEqual(state('Nước đá', 0.5, 0.5), ['state']);
  assert.deepEqual(state('Nước đá', 0.15, 0.6), []);
  assert.deepEqual(state('Hơi nước', 0.7, 0.1), []);
  assert.deepEqual(state('Đá khô', 0.7, 0.1, 'CO₂'), ['state']);
});
