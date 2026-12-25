import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { TitrationBenchView, titrationBenchProfile } from '../../src/chemistry/titration-bench/index.js';
import { equivalenceVolumeMl, titrationPh } from '../../src/chemistry/titration-bench/model.js';
import type { TitrationSetup } from '../../src/chemistry/titration-bench/types.js';
import { checkDomainVisualData, checkDrawnFigure, validateDomainVisualProfile } from '../../src/contracts/domain-visual.js';
import { partCenter, partsOf, readDrawing, visibleText } from './read-drawing.js';

const draw = (props: React.ComponentProps<typeof TitrationBenchView>) => renderToStaticMarkup(React.createElement(TitrationBenchView, props));
const paths = (input: unknown) => {
  const result = checkDomainVisualData(titrationBenchProfile, input);
  return result.ok ? [] : result.issues.map((issue) => issue.path);
};
const near = (actual: number, expected: number, tolerance: number) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} phải gần ${expected}`);

const strong: TitrationSetup = { kind: 'strong-acid-strong-base', analyteVolumeMl: 25, analyteConcentrationM: 0.1, titrantConcentrationM: 0.1 };
const acetic: TitrationSetup = { ...strong, kind: 'weak-acid-strong-base', pKa: 4.76 };
const measured = [[0, 1], [10, 1.37], [20, 1.95], [24, 2.69], [24.9, 3.7], [25, 7], [25.1, 10.3], [26, 11.29], [40, 12.36]].map(
  ([volumeMl, ph]) => ({ volumeMl, ph }),
);

test('Hồ sơ đường chuẩn độ đủ 9 phần và khớp với chính nó', () => {
  assert.deepEqual(validateDomainVisualProfile(titrationBenchProfile), []);
});

test('pH tính từ nồng độ khớp các giá trị giải tay', () => {
  near(titrationPh(strong, 0), 1, 1e-3);
  near(titrationPh(strong, 12.5), -Math.log10(1.25 / 37.5), 1e-3);
  near(titrationPh(strong, 25), 7, 1e-6);
  near(titrationPh(strong, 50), 14 + Math.log10(2.5 / 75), 1e-3);
  near(titrationPh(acetic, 0), 2.88, 0.01);
  near(titrationPh(acetic, 12.5), 4.76, 0.01); // nửa đường: pH = pKa
  near(titrationPh(acetic, 25), 8.73, 0.01);
  // Đổi vai acid và base thì đường đối xứng qua pH = 7.
  const ammonia: TitrationSetup = { ...strong, kind: 'weak-base-strong-acid', pKa: 14 - 4.76 };
  for (const volume of [0, 5, 12.5, 24.9, 25, 30]) near(titrationPh(ammonia, volume) + titrationPh(acetic, volume), 14, 1e-9);
  assert.equal(equivalenceVolumeMl({ ...strong, titrantConcentrationM: 0.05 }), 50);
});

test('Từ chối đường gần thẳng, đường đổi chiều và điểm tương đương lệch khỏi đường', () => {
  const flat = [{ volumeMl: 0, ph: 1 }, { volumeMl: 25, ph: 7 }, { volumeMl: 50, ph: 13 }];
  assert.deepEqual(paths({ points: flat, equivalencePoint: { volumeMl: 25, ph: 7 } }), ['points']);
  assert.deepEqual(paths({ points: measured, equivalencePoint: { volumeMl: 25, ph: 7 } }), []);
  assert.deepEqual(paths({ points: measured, equivalencePoint: { volumeMl: 10, ph: 7 } }), ['equivalencePoint.ph', 'points']);
  assert.deepEqual(paths({ points: measured, equivalencePoint: { volumeMl: 45, ph: 12 } }), ['equivalencePoint.volumeMl']);
  assert.deepEqual(paths({ points: [...flat, { volumeMl: 50, ph: 9 }] }), ['points[3].volumeMl', 'points[3].ph']);
  assert.deepEqual(paths({ setup: strong, equivalencePoint: { volumeMl: 30, ph: 9 } }), ['equivalencePoint.volumeMl', 'equivalencePoint.ph']);
  assert.deepEqual(paths({}), ['points']);
  assert.deepEqual(paths({ setup: { ...acetic, pKa: undefined } }), ['setup.pKa']);
  assert.deepEqual(paths({ setup: { ...strong, maxTitrantVolumeMl: 20 } }), ['setup.maxTitrantVolumeMl']);
  assert.match(draw({ points: flat, equivalencePoint: { volumeMl: 25, ph: 7 } }), /role="alert".*bước nhảy pH/);
});

test('Đường vẽ ra có bước nhảy, đi qua mọi số liệu mà không vượt quá chúng', () => {
  for (const props of [{ setup: strong }, { setup: acetic }, { points: measured, equivalencePoint: { volumeMl: 25, ph: 7 } }, titrationBenchProfile.samples.edge]) {
    const drawing = readDrawing(draw(props));
    assert.deepEqual(checkDrawnFigure(titrationBenchProfile, props, drawing), []);
    const curve = drawing.segments.filter(({ part }) => part === 'curve');
    assert.ok(curve.length > 100);
    const direction = Math.sign(curve.at(-1)!.y2 - curve[0].y1);
    assert.ok(curve.every(({ y1, y2 }) => (y2 - y1) * direction >= -0.011), 'pH chỉ đi một chiều');
    // Riêng đoạn rộng 2% quanh điểm tương đương đã chiếm trên một phần tư chiều cao của cả đường.
    const mark = partCenter(drawing, 'equivalence');
    const span = Math.abs(curve.at(-1)!.y2 - curve[0].y1);
    const jump = curve.filter(({ x1, x2 }) => Math.abs((x1 + x2) / 2 - mark.x) < 3).reduce((sum, { y1, y2 }) => sum + Math.abs(y2 - y1), 0);
    assert.ok(jump > span * 0.25, `bước nhảy ${jump.toFixed(0)} trên ${span.toFixed(0)}`);
  }
  const drawing = readDrawing(draw({ points: measured }));
  assert.equal(drawing.boxes.filter(({ part }) => part === 'data-point').length, measured.length);
});

test('Hiện dần theo tiến trình đúng như hồ sơ; số viết bằng dấu phẩy, không lộ mã LaTeX', () => {
  for (const milestone of [0, 25, 75, 100] as const) {
    const parts = partsOf(draw({ setup: strong, progress: milestone / 100 }));
    for (const part of ['axes', 'curve', 'equivalence', 'equivalence-label']) {
      assert.equal(parts.has(part), titrationBenchProfile.reveal[milestone].includes(part), `${part} ở mốc ${milestone}`);
    }
  }
  for (const latexMode of ['none', 'svg-foreign-object'] as const) {
    const text = visibleText(draw({ setup: acetic, latexMode }));
    assert.match(text, /Điểm tương đương V = 25 mL; pH = 8,73/);
    assert.doesNotMatch(text, /\\|NaN|undefined/);
  }
  assert.match(titrationBenchProfile.describe({ setup: acetic }), /acid yếu bằng base mạnh: pH tăng từ 2,88 .* pH = 8,73/);
});
