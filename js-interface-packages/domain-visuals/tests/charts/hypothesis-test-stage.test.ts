import test from 'node:test';
import assert from 'node:assert/strict';
import { HypothesisTestStageView, hypothesisTestStageProfile } from '../../src/charts/hypothesis-test-stage/index.js';
import { checkDrawnFigure } from '../../src/contracts/index.js';
import { assertFigureContract, measure, rejectedPaths, render } from './drawn-figure.js';

const textOf = (props: object, part: string) =>
  measure(render(HypothesisTestStageView, props)).boxes.filter((box) => box.part === part).map((box) => box.text).join(' ');

test('HypothesisTestStage: hồ sơ, mẫu, tiến trình và dữ liệu sai theo hợp đồng', () => {
  assertFigureContract(HypothesisTestStageView, hypothesisTestStageProfile, [
    { statisticValue: 0 },
    { statisticValue: 40, tails: 'right-tailed' },
    { statisticValue: -0.6, degreesOfFreedom: 1 },
  ]);
});

test('HypothesisTestStage: kết luận theo p tính lại, đúng phía của kiểm định', () => {
  const conclusion = (props: object) => textOf(props, 'conclusion');
  assert.match(conclusion({ statisticValue: 2.3 }), /p = 0,0214 < α = 0,05 .*Bác bỏ H₀/);
  assert.match(conclusion({ statisticValue: 1.8 }), /p = 0,0719 ≥ α = 0,05 .*Không bác bỏ H₀/);
  assert.match(conclusion({ statisticValue: 1.8, tails: 'right-tailed' }), /p = 0,0359 < .*→ Bác bỏ H₀/);
  assert.match(conclusion({ statisticValue: 1.8, tails: 'left-tailed' }), /p = 0,9641 ≥ .*Không bác bỏ H₀/);
  // Cùng thống kê, mẫu nhỏ thì phân phối Student cho kết luận khác.
  assert.match(conclusion({ statisticValue: 2.1, degreesOfFreedom: 5 }), /p = 0,0898 ≥ .*Không bác bỏ H₀/);
  assert.match(conclusion({ statisticValue: 9 }), /p < 0,0001/);
  // 1,95997 cho p = 0,049999…: làm tròn bốn chữ số sẽ ra "0,0500 < 0,05".
  assert.doesNotMatch(conclusion({ statisticValue: 1.95997 }), /p = 0,0500 </);
});

test('HypothesisTestStage: số miền bác bỏ và mốc trên trục theo số phía', () => {
  assert.equal(textOf({ statisticValue: 1 }, 'critical-value'), '−1,96 1,96');
  assert.equal(textOf({ statisticValue: 1, tails: 'left-tailed' }, 'critical-value'), '−1,64');
  assert.equal(textOf({ statisticValue: 1, tails: 'right-tailed', criticalValue: 1.645 }, 'critical-value'), '1,645');
});

test('HypothesisTestStage: giả thuyết không in lệnh LaTeX ra mặt chữ', () => {
  const plain = render(HypothesisTestStageView, { statisticValue: 1, h0: 'μ = 0' });
  assert.match(plain, /H₀: μ = 0/);
  assert.doesNotMatch(plain, /H_0|\\;/);
  assert.match(render(HypothesisTestStageView, { statisticValue: 1, h0: '\\mu_1 = \\mu_2' }), /dv-katex/);
  assert.doesNotMatch(render(HypothesisTestStageView, { statisticValue: 1, h0: 'điểm trung bình là 7', latexMode: 'svg-foreign-object' }), /katex[^]*điểm/);
});

test('HypothesisTestStage: dữ liệu sai được nêu đúng trường', () => {
  const rejected = (input: object) => rejectedPaths(HypothesisTestStageView, hypothesisTestStageProfile, { statisticValue: 2.3, ...input });
  assert.deepEqual(rejected({ pValue: 0.014 }), ['pValue']);
  assert.deepEqual(rejected({ criticalValue: 1.645 }), ['criticalValue']);
  assert.deepEqual(rejected({ criticalValue: 1.645, tails: 'left-tailed' }), ['criticalValue']);
  assert.deepEqual(rejected({ criticalValue: -1.645, tails: 'left-tailed' }), []);
  assert.deepEqual(rejected({ criticalValue: 1.96, degreesOfFreedom: 9 }), ['criticalValue']);
  assert.deepEqual(rejected({ statisticLabel: 't' }), ['degreesOfFreedom']);
  assert.deepEqual(rejected({ statisticLabel: 'χ²' }), ['statisticLabel']);
  assert.deepEqual(rejected({ statisticLabel: 'z', degreesOfFreedom: 9 }), ['statisticLabel']);
  assert.deepEqual(rejected({ tails: 'two' }), ['tails']);
  assert.deepEqual(rejected({ alpha: 5 }), ['alpha']);
});

test('HypothesisTestStage: phép kiểm hình bắt được miền tô không bắt đầu ở giá trị tới hạn', () => {
  const data = { statisticValue: 2.3 };
  const drawing = measure(render(HypothesisTestStageView, data));
  let seen = 0;
  const boxes = drawing.boxes.map((box) => (box.part === 'rejection-region' && ++seen === 2 ? { ...box, x: box.x + 4, width: box.width - 4 } : box));
  assert.ok(checkDrawnFigure(hypothesisTestStageProfile, data, { ...drawing, boxes }).some((item) => item.path === 'rejection-region'));
});

test('HypothesisTestStage: tails phải cùng phía với đối thuyết H₁ (K1-01)', () => {
  const rejected = (input: object) =>
    rejectedPaths(HypothesisTestStageView, hypothesisTestStageProfile, { h0: 'μ = 5', statisticValue: -1.8, ...input });
  // Bỏ trống tails là hai phía, trái với H₁ một phía.
  for (const h1 of ['μ < 5', '\\mu < 5', '\\mu \\lt 5', 'p＜0,5', '5 > μ']) assert.deepEqual(rejected({ h1 }), ['tails'], h1);
  assert.deepEqual(rejected({ h1: 'μ > 0', tails: 'left-tailed', statisticValue: -3 }), ['tails']);
  assert.deepEqual(rejected({ h1: 'μ ≠ 5', tails: 'right-tailed' }), ['tails']);
  assert.deepEqual(rejected({ h1: '\\mu \\neq 5', tails: 'left-tailed' }), ['tails']);
  // Đối thuyết không được chứa dấu bằng.
  for (const h1 of ['μ ≤ 5', '\\mu \\geq 5', 'μ = 5']) assert.deepEqual(rejected({ h1 }), ['h1'], h1);
  for (const [h1, tails] of [['μ < 5', 'left-tailed'], ['\\mu > 5', 'right-tailed'], ['p != 0,5', 'two-tailed'], ['μ ≠ 5', undefined], ['μ < 5 hoặc μ > 5', undefined]] as const) {
    assert.deepEqual(rejected({ h1, ...(tails ? { tails } : {}) }), [], h1);
  }
  // Câu chữ không có dấu so sánh thì không suy được phía.
  assert.deepEqual(rejected({ h1: 'thời gian chờ đã giảm', tails: 'left-tailed' }), []);
});
