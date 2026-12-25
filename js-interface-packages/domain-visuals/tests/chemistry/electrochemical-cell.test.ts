import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ElectrochemicalCellView, electrochemicalCellProfile } from '../../src/chemistry/electrochemical-cell/index.js';
import { cellPotential, standardPotential } from '../../src/chemistry/electrochemical-cell/model.js';
import { checkDomainVisualData, checkDrawnFigure, validateDomainVisualProfile } from '../../src/contracts/domain-visual.js';
import { partCenter, partsOf, readDrawing, visibleText } from './read-drawing.js';

const draw = (props: React.ComponentProps<typeof ElectrochemicalCellView>) => renderToStaticMarkup(React.createElement(ElectrochemicalCellView, props));
const paths = (input: unknown) => {
  const result = checkDomainVisualData(electrochemicalCellProfile, input);
  return result.ok ? [] : result.issues.map((issue) => issue.path);
};
const zinc = { anodeLabel: 'Zn | Zn²⁺', cathodeLabel: 'Cu²⁺ | Cu' };

test('Hồ sơ pin điện hóa đủ 9 phần và khớp với chính nó', () => {
  assert.deepEqual(validateDomainVisualProfile(electrochemicalCellProfile), []);
});

test('Suất điện động bằng E° cực dương trừ E° cực âm, khớp số liệu bảng', () => {
  assert.equal(cellPotential({ ...zinc, anodePotentialV: -0.76, cathodePotentialV: 0.34 }), 1.1);
  assert.equal(standardPotential('Zn | Zn²⁺'), -0.76);
  assert.equal(standardPotential('Ag⁺ (1 M) | Ag(r)'), 0.8);
  // Không đoán khi điện cực không phải cặp ion–kim loại có trong bảng.
  for (const label of ['Fe²⁺, Fe³⁺ | Pt', 'Cu⁺ | Cu', 'H₂', 'constructor']) assert.equal(standardPotential(label), undefined, label);
  assert.deepEqual(paths({ ...zinc, anodePotentialV: -0.76, cathodePotentialV: 0.34, cellPotentialV: 1.1 }), []);
});

test('Cộng nhầm dấu, đảo cực, thiếu một thế điện cực hoặc ghi sai E° đều bị nêu tên', () => {
  assert.deepEqual(paths({ ...zinc, anodePotentialV: -0.76, cathodePotentialV: 0.34, cellPotentialV: 0.42 }), ['cellPotentialV']);
  assert.deepEqual(paths({ anodeLabel: 'Cu', cathodeLabel: 'Zn', cellPotentialV: 1.1 }), ['anodeLabel']);
  assert.deepEqual(paths({ anodeLabel: 'X', cathodeLabel: 'Y', anodePotentialV: 0.8, cathodePotentialV: 0.34 }), ['cathodePotentialV']);
  assert.deepEqual(paths({ ...zinc, cellPotentialV: -1.1 }), ['cellPotentialV']);
  assert.deepEqual(paths({ ...zinc, anodePotentialV: -0.76 }), ['cathodePotentialV']);
  assert.deepEqual(paths({ ...zinc, anodePotentialV: 0.76, cathodePotentialV: 1.86 }), ['anodePotentialV', 'cathodePotentialV']);
  // Nồng độ khác 1 M có thể đảo cực của hai kim loại có E° rất gần nhau.
  assert.deepEqual(paths({ anodeLabel: 'Pb | Pb²⁺', cathodeLabel: 'Sn²⁺ | Sn', cellPotentialV: 0.02 }), []);
  assert.deepEqual(paths({ anodeLabel: 'Zn', cathode: 'Cu' }), ['cathode', 'cathodeLabel']);
  assert.match(draw({ anodeLabel: 'Cu', cathodeLabel: 'Zn', cellPotentialV: 1.1 }), /role="alert"/);
});

test('Trên hình, electron đi từ cực âm sang cực dương và dấu hai cực đúng bên', () => {
  for (const sample of [electrochemicalCellProfile.samples.typical, electrochemicalCellProfile.samples.edge, { ...zinc, width: 400, height: 260 }]) {
    const svg = draw(sample);
    const drawing = readDrawing(svg);
    assert.deepEqual(checkDrawnFigure(electrochemicalCellProfile, sample, drawing), []);
    const [anode, meter, cathode] = ['anode', 'voltmeter', 'cathode'].map((part) => partCenter(drawing, part).x);
    assert.ok(anode < meter && meter < cathode);
    const flow = drawing.segments.filter(({ part }) => part === 'electron-flow');
    assert.equal(flow.length, 2);
    assert.ok(flow.every(({ x1, x2 }) => anode < x1 && x1 < x2 && x2 < cathode));
    const signs = [...svg.matchAll(/data-part="(anode|cathode)-sign"[^>]*>([^<])/g)].map(([, side, sign]) => `${side}${sign}`);
    assert.deepEqual(signs, ['anode−', 'cathode+']);
    const reversed = { ...drawing, segments: drawing.segments.map((s) => ({ ...s, x1: s.x2, x2: s.x1 })) };
    assert.deepEqual(checkDrawnFigure(electrochemicalCellProfile, sample, reversed).map(({ path }) => path), ['electron-flow']);
  }
});

test('Chữ tiếng Việt, số có dấu phẩy, không lộ mã LaTeX; hiện dần đúng hồ sơ', () => {
  const { typical } = electrochemicalCellProfile.samples;
  for (const latexMode of ['none', 'svg-foreign-object'] as const) {
    const text = visibleText(draw({ ...typical, latexMode }));
    for (const expected of ['cực âm (anot)', 'cực dương (catot)', 'Cầu muối', '1,10 V']) assert.ok(text.includes(expected), expected);
    assert.doesNotMatch(text, /Anode|Cathode|Salt|\\|\^|NaN|undefined/);
  }
  assert.match(visibleText(draw(typical)), /= 0,34 − \(−0,76\) = 1,10 V/);
  for (const milestone of [0, 25, 75, 100] as const) {
    const parts = partsOf(draw({ ...typical, progress: milestone / 100 }));
    for (const part of electrochemicalCellProfile.reveal[100]) {
      assert.equal(parts.has(part), electrochemicalCellProfile.reveal[milestone].includes(part), `${part} ở mốc ${milestone}`);
    }
  }
});
