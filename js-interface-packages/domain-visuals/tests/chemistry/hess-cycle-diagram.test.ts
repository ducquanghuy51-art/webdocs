import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { HessCycleDiagramView, hessCycleDiagramProfile } from '../../src/chemistry/hess-cycle-diagram/index.js';
import { findRoute, hessEquation, routeEnthalpy } from '../../src/chemistry/hess-cycle-diagram/model.js';
import { checkDomainVisualData, checkDrawnFigure, validateDomainVisualProfile } from '../../src/contracts/domain-visual.js';
import { partsOf, readDrawing, visibleText } from './read-drawing.js';

const { typical, edge } = hessCycleDiagramProfile.samples;
const draw = (props: React.ComponentProps<typeof HessCycleDiagramView>) => renderToStaticMarkup(React.createElement(HessCycleDiagramView, props));
const paths = (input: unknown) => {
  const result = checkDomainVisualData(hessCycleDiagramProfile, input);
  return result.ok ? [] : result.issues.map((issue) => issue.path);
};
const states = ['A', 'B', 'C'];

test('Hồ sơ chu trình Hess đủ 9 phần và khớp với chính nó', () => {
  assert.deepEqual(validateDomainVisualProfile(hessCycleDiagramProfile), []);
});

test('Tổng ΔH theo đường vòng bằng ΔH đi thẳng; đi ngược mũi tên thì đổi dấu', () => {
  assert.deepEqual(hessEquation(typical), ['ΔH₁', '= ΔH₂ + ΔH₃', '= −110,5 + (−283,0)', '= −393,5 kJ']);
  const [direct, ...others] = edge.steps;
  const route = findRoute(others, direct.from, direct.to);
  assert.deepEqual(route?.map(({ sign }) => sign), [-1, 1, 1]);
  assert.ok(Math.abs((routeEnthalpy(route!) ?? NaN) - -890.3) < 1e-9);
  // Bước chưa ghi số thì đẳng thức cho ra số còn thiếu.
  const unknown = { ...typical, steps: typical.steps.map((step, i) => (i === 0 ? { ...step, enthalpy: undefined } : step)) };
  assert.equal(hessEquation(unknown)?.at(-1), '= −393,5 kJ');
});

test('Hai đường không khớp, chỉ số sai và bước lặp đều bị nêu tên', () => {
  const triangle = (h3: number) => ({ states, steps: [{ from: 0, to: 1, label: 'ΔH₁', enthalpy: -110.5 }, { from: 1, to: 2, label: 'ΔH₂', enthalpy: -283.2 }, { from: 0, to: 2, label: 'ΔH₃', enthalpy: h3 }] });
  assert.deepEqual(paths(triangle(-393.7)), []);
  assert.deepEqual(paths(triangle(-393.6)), []);
  assert.deepEqual(paths(triangle(-393.2)), ['steps[2].enthalpy']);
  assert.deepEqual(paths(triangle(393.7)), ['steps[2].enthalpy']);
  // Chiều thuận và chiều nghịch phải trái dấu nhau.
  assert.deepEqual(paths({ states, steps: [{ from: 0, to: 1, label: 'x', enthalpy: 44 }, { from: 1, to: 0, label: 'y', enthalpy: 44 }] }), ['steps[1].enthalpy']);
  assert.deepEqual(paths({ states, steps: [{ from: 0, to: 3, label: 'ΔH' }] }), ['steps[0].to']);
  assert.deepEqual(paths({ states, steps: [{ from: 1, to: 1, label: 'ΔH' }] }), ['steps[0].to']);
  assert.deepEqual(paths({ states, steps: [0, 1, 2].map(() => ({ from: 0, to: 1, label: 'ΔH' })) }), ['steps[2]']);
  assert.deepEqual(paths({ states, steps: [{ from: 0, to: 1, label: 'ΔH', enthalpy: '-393.5 kJ' }] }), ['steps[0].enthalpy']);
  assert.deepEqual(paths({ states, steps: [{ from: 0, to: 1, label: 'ΔH', highlight: true }] }), ['steps[0].highlight']);
  assert.match(draw(triangle(-393.2)), /role="alert"/);
});

test('Trên hình, mỗi mũi tên nối đúng hai trạng thái, không ô nào đè nhau, bước nhấn mạnh nét dày hơn', () => {
  const many = { states: ['A', 'B', 'C', 'D', 'E', 'F'], steps: [...states, 'D', 'E'].map((_, i) => ({ from: i, to: i + 1, label: `ΔH${'₁₂₃₄₅'[i]}` })).concat({ from: 0, to: 2, label: 'ΔH' }) };
  for (const sample of [typical, edge, many, { ...many, width: 440, height: 360 }]) {
    const drawing = readDrawing(draw(sample));
    assert.deepEqual(checkDrawnFigure(hessCycleDiagramProfile, sample, drawing), []);
    const boxes = drawing.boxes.filter(({ part }) => part === 'state');
    boxes.forEach((a, i) => {
      assert.ok(a.x >= 0 && a.y >= 0 && a.x + a.width <= drawing.width && a.y + a.height <= drawing.height);
      boxes.slice(i + 1).forEach((b) => assert.ok(a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y));
    });
    const reversed = { ...drawing, segments: drawing.segments.map((s) => ({ ...s, x1: s.x2, y1: s.y2, x2: s.x1, y2: s.y1 })) };
    assert.ok(checkDrawnFigure(hessCycleDiagramProfile, sample, reversed).length > 0);
  }
  const widths = [...draw(typical).matchAll(/data-part="step"[^>]*stroke-width="([\d.]+)"/g)].map(([, width]) => Number(width));
  assert.ok(widths[0] > widths[1] * 1.5 && widths[1] === widths[2]);
});

test('Số có dấu phẩy, không lộ mã LaTeX; hiện dần đúng hồ sơ', () => {
  for (const latexMode of ['none', 'svg-foreign-object'] as const) {
    const text = visibleText(draw({ ...typical, latexMode }));
    assert.match(text, /393,5/);
    assert.doesNotMatch(text, /\\|NaN|undefined|\d\.\d/);
  }
  for (const milestone of [0, 25, 75, 100] as const) {
    const parts = partsOf(draw({ ...typical, progress: milestone / 100 }));
    for (const part of hessCycleDiagramProfile.reveal[100]) {
      assert.equal(parts.has(part), hessCycleDiagramProfile.reveal[milestone].includes(part), `${part} ở mốc ${milestone}`);
    }
  }
});

test('K2-14: mọi trạng thái phải cùng số nguyên tử mỗi nguyên tố và cùng điện tích', () => {
  const steps = [{ from: 0, to: 1, label: 'ΔH₁' }, { from: 0, to: 2, label: 'ΔH₂' }, { from: 2, to: 1, label: 'ΔH₃' }];
  const rejected = (list: readonly string[]) => paths({ states: list, steps });
  assert.deepEqual(rejected(['C(s) + O₂(g)', 'CO₂(g)', 'CO(g) + O₂(g)']), ['states[2]']);
  assert.deepEqual(rejected(['Na⁺(g) + Cl⁻(g)', 'NaCl(s)', 'Na(g) + Cl(g) + e⁻']), ['states[2]']);
  assert.deepEqual(rejected(['C (than chì) + O₂(g)', 'CO₂(g)', 'CO(g) + 1/2O₂(g)']), []);
  assert.deepEqual(rejected(['CuSO₄·5H₂O(s)', 'CuSO₄(s) + 5H₂O(l)', 'Cu²⁺(aq) + SO₄²⁻(aq) + 5 H₂O(l)']), []);
  assert.deepEqual(rejected(['Na(s) + 0,5Cl₂(g)', 'NaCl(s)', 'Na⁺(g) + e⁻ + Cl(g)']), []);
  // Tên chữ thì không đoán thành phần.
  assert.deepEqual(rejected(['Chất đầu', 'Sản phẩm', 'Trung gian']), []);
});
