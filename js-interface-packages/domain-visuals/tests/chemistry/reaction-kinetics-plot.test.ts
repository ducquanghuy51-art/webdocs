import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ReactionKineticsPlotView, reactionKineticsPlotProfile } from '../../src/chemistry/reaction-kinetics-plot/index.js';
import type { ReactionOrder } from '../../src/chemistry/reaction-kinetics-plot/types.js';
import { checkDomainVisualData, checkDrawnFigure, validateDomainVisualProfile } from '../../src/contracts/domain-visual.js';
import { partCenter, partsOf, readDrawing, visibleText } from './read-drawing.js';

const draw = (props: React.ComponentProps<typeof ReactionKineticsPlotView>) => renderToStaticMarkup(React.createElement(ReactionKineticsPlotView, props));
const paths = (input: unknown) => {
  const result = checkDomainVisualData(reactionKineticsPlotProfile, input);
  return result.ok ? [] : result.issues.map((issue) => issue.path);
};
/** Nồng độ viết thẳng từ định luật tốc độ với k, không dùng hàm của hình. */
const LAWS: Readonly<Record<ReactionOrder, (c0: number, k: number, t: number) => number>> = {
  0: (c0, k, t) => Math.max(0, c0 - k * t),
  1: (c0, k, t) => c0 * Math.exp(-k * t),
  2: (c0, k, t) => c0 / (1 + k * c0 * t),
};
const HALF_LIVES: typeof LAWS = { 0: (c0, k) => c0 / (2 * k), 1: (_, k) => Math.log(2) / k, 2: (c0, k) => 1 / (k * c0) };
const sample = (order: ReactionOrder, c0 = 0.8, k = 0.1) => [0, 2, 4, 6, 8, 10].map((time) => ({ time, concentration: LAWS[order](c0, k, time) }));

test('Hồ sơ đồ thị động học đủ 9 phần và khớp với chính nó', () => {
  assert.deepEqual(validateDomainVisualProfile(reactionKineticsPlotProfile), []);
});

test('Bậc 0, 1, 2 vẽ đúng định luật tốc độ, chu kì bán hủy nằm đúng nửa nồng độ đầu', () => {
  for (const order of [0, 1, 2] as const) {
    const halfLife = HALF_LIVES[order](0.8, 0.1, 0);
    const props = { order, halfLife, series: [{ label: '[A]', points: sample(order) }] };
    const drawing = readDrawing(draw(props));
    assert.deepEqual(checkDrawnFigure(reactionKineticsPlotProfile, props, drawing), []);
    const area = drawing.boxes.find(({ part }) => part === 'plot-area')!;
    const toTime = (x: number) => ((x - area.x) / area.width) * 10;
    const toConcentration = (y: number) => ((area.y + area.height - y) / area.height) * 0.8;
    const curve = drawing.segments.filter(({ part }) => part === 'series-reactant');
    assert.ok(curve.length >= 120);
    for (const { x2, y2 } of curve) {
      assert.ok(Math.abs(toConcentration(y2) - LAWS[order](0.8, 0.1, toTime(x2))) < 0.002, `bậc ${order} lúc ${toTime(x2)}`);
    }
    if (halfLife <= 10) {
      const mark = partCenter(drawing, 'half-life');
      assert.ok(Math.abs(toTime(mark.x) - halfLife) < 1e-6 && Math.abs(toConcentration(mark.y) - 0.4) < 1e-6);
    }
  }
});

test('Khai sai bậc, sai chu kì bán hủy hoặc sai hằng số tốc độ đều bị nêu tên', () => {
  for (const actual of [0, 1, 2] as const) {
    for (const declared of [0, 1, 2] as const) {
      const found = paths({ order: declared, series: [{ label: '[A]', points: sample(actual, 1, 0.15) }] });
      assert.equal(found.length > 0, actual !== declared, `số liệu bậc ${actual}, khai bậc ${declared}`);
    }
  }
  const series = [{ label: '[A]', points: [0, 3, 6].map((time) => ({ time, concentration: 2 ** (-time / 3) })) }];
  assert.deepEqual(paths({ series, halfLife: 3 }), []);
  assert.deepEqual(paths({ series, halfLife: 5 }), ['halfLife']);
  assert.deepEqual(paths({ series, halfLife: 9 }), ['halfLife']);
  assert.deepEqual(paths({ series, order: 1, halfLife: 3, rateConstantLabel: 'k = 0,231 s⁻¹' }), []);
  assert.deepEqual(paths({ series, order: 1, halfLife: 3, rateConstantLabel: 'k = 0,5 s⁻¹' }), ['rateConstantLabel']);
  assert.deepEqual(paths({ series, order: 1, halfLife: 3, rateConstantLabel: 'k = 13,9 phút⁻¹' }), []);
  assert.deepEqual(paths({ series, order: 3 }), ['order']);
  assert.deepEqual(paths({ order: 1, series: [{ label: '[B]', points: [{ time: 0, concentration: 0 }, { time: 1, concentration: 1 }] }] }), ['order']);
  assert.deepEqual(paths({ series: [{ label: '[A]', points: [{ time: 1, concentration: 1 }, { time: 1, concentration: -1 }] }] }), ['series[0].points[1].concentration']);
  assert.match(draw({ series, halfLife: 5 }), /role="alert"/);
});

test('Nhiều chất khác nhau cả kiểu nét; hiện dần đúng hồ sơ; chữ sạch mã LaTeX', () => {
  const { typical, edge } = reactionKineticsPlotProfile.samples;
  const styles = [...draw(edge).matchAll(/data-part="series[^"]*"[^>]*?(?=>)/g)].map(([tag]) => tag.match(/stroke-dasharray="([^"]+)"/)?.[1] ?? 'liền');
  assert.equal(new Set(styles).size, 3);
  for (const milestone of [0, 25, 75, 100] as const) {
    const parts = partsOf(draw({ ...typical, progress: milestone / 100 }));
    for (const part of reactionKineticsPlotProfile.reveal[100]) {
      assert.equal(parts.has(part), reactionKineticsPlotProfile.reveal[milestone].includes(part), `${part} ở mốc ${milestone}`);
    }
  }
  const text = visibleText(draw(edge));
  assert.match(text, /Phản ứng bậc 2; .*k = 0,25 L·mol/);
  assert.match(text, /0,15/);
  assert.doesNotMatch(text, /\\|_\{|NaN|undefined/);
  assert.match(draw({ ...typical, latexMode: 'svg-foreign-object' }), /dv-katex/);
});

test('K2-12: k được đối chiếu cả khi không khai t½, khi ghi dạng lũy thừa, và đơn vị phải đúng bậc', () => {
  const series = [{ label: '[A]', points: [0, 3, 6].map((time) => ({ time, concentration: 2 ** (-time / 3) })) }];
  const first = { order: 1, series };
  assert.deepEqual(paths({ ...first, rateConstantLabel: 'k = 5 s⁻¹' }), ['rateConstantLabel']);
  assert.deepEqual(paths({ ...first, halfLife: 3, rateConstantLabel: 'k = 5·10⁻³ s⁻¹' }), ['rateConstantLabel']);
  assert.deepEqual(paths({ ...first, halfLife: 3, rateConstantLabel: 'k = 0,231 L·mol⁻¹·s⁻¹' }), ['rateConstantLabel']);
  assert.deepEqual(paths({ ...first, halfLife: 3, rateConstantLabel: 'k = 0,231 mol/L·s' }), ['rateConstantLabel']);
  assert.deepEqual(paths({ ...first, halfLife: 3, rateConstantLabel: 'k = 0,231 phút⁻¹' }), ['rateConstantLabel']);
  for (const rateConstantLabel of ['k = 0,231 s⁻¹', 'k = 0,231 /s', 'k = 2,31·10⁻¹ s⁻¹', 'k = 2,31×10^-1 1/s', 'k = 13,9 phút⁻¹', 'k = 0,231']) {
    assert.deepEqual(paths({ ...first, rateConstantLabel }), [], rateConstantLabel);
  }
  const zero = { order: 0, halfLife: 5, series: [{ label: '[A]', points: [0, 5, 10].map((time) => ({ time, concentration: 1 - time / 10 })) }] };
  for (const rateConstantLabel of ['k = 0,1 mol·L⁻¹·s⁻¹', 'k = 0,1 M/s', 'k = 0,1 M·s⁻¹']) assert.deepEqual(paths({ ...zero, rateConstantLabel }), [], rateConstantLabel);
  assert.deepEqual(paths({ ...zero, rateConstantLabel: 'k = 0,1 s⁻¹' }), ['rateConstantLabel']);
  const second = { order: 2, series: [{ label: '[A]', points: [0, 10, 20].map((time) => ({ time, concentration: 1 / (1 + time / 10) })) }] };
  for (const rateConstantLabel of ['k = 0,1 L·mol⁻¹·s⁻¹', 'k = 0,1 M⁻¹·s⁻¹', 'k = 0,1 L/(mol·s)']) assert.deepEqual(paths({ ...second, rateConstantLabel }), [], rateConstantLabel);
});

test('Phản ứng 2NO₂: v = −(1/2)Δ[NO₂]/Δt = k[NO₂]² nên t½ = 1/(2k[A]₀) = 10 phút', () => {
  const { edge } = reactionKineticsPlotProfile.samples;
  assert.equal(edge.halfLife, 10);
  assert.equal(edge.reactantCoefficient, 2);
  assert.equal(1 / (2 * 0.25 * edge.series[0].points[0].concentration), 10);
  // Số liệu của mẫu theo nghiệm của d[NO₂]/dt = −2k[NO₂]², và ba chất bảo toàn N, O theo tỉ lệ 2 : 2 : 1.
  const [no2, no, o2] = edge.series.map(({ points }) => points);
  no2.forEach(({ time, concentration }, i) => {
    assert.ok(Math.abs(concentration - 0.2 / (1 + 2 * 0.25 * 0.2 * time)) < 1e-9);
    assert.ok(Math.abs(no[i].concentration - (0.2 - concentration)) < 1e-9);
    assert.ok(Math.abs(o2[i].concentration - (0.2 - concentration) / 2) < 1e-9);
  });
  assert.deepEqual(paths(edge), []);
  assert.deepEqual(paths({ ...edge, reactantCoefficient: undefined }), ['rateConstantLabel']);
  assert.deepEqual(paths({ ...edge, rateConstantLabel: 'k = 0,5 L·mol⁻¹·phút⁻¹' }), ['rateConstantLabel']);
  assert.deepEqual(paths({ ...edge, reactantCoefficient: 0 }), ['reactantCoefficient']);
  const drawing = readDrawing(draw(edge));
  assert.deepEqual(checkDrawnFigure(reactionKineticsPlotProfile, edge, drawing), []);
  const area = drawing.boxes.find(({ part }) => part === 'plot-area')!;
  const mark = partCenter(drawing, 'half-life');
  assert.ok(Math.abs(((mark.x - area.x) / area.width) * edge.series[0].points.at(-1)!.time - 10) < 1e-6);
  assert.match(reactionKineticsPlotProfile.describe(edge), /v = −\(1\/2\)Δ\[NO₂\]\/Δt/);
  // Bậc 0 và 1 cũng chia hệ số: k = [A]₀/(2a·t½), k = ln2/(a·t½).
  const series = [{ label: '[A]', points: [0, 3, 6].map((time) => ({ time, concentration: 2 ** (-time / 3) })) }];
  assert.deepEqual(paths({ series, order: 1, halfLife: 3, reactantCoefficient: 2, rateConstantLabel: 'k = 0,1155 s⁻¹' }), []);
  assert.deepEqual(paths({ series, order: 1, halfLife: 3, reactantCoefficient: 2, rateConstantLabel: 'k = 0,231 s⁻¹' }), ['rateConstantLabel']);
});
