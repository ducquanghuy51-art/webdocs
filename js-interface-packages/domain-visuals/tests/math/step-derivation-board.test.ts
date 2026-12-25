import test from 'node:test';
import assert from 'node:assert/strict';
import { checkDomainVisualData, validateDomainVisualProfile } from '../../src/contracts/index.js';
import { StepDerivationBoardView, stepDerivationBoardProfile, type StepDerivationBoardViewProps } from '../../src/index.js';
import { breakFormula } from '../../src/math/step-derivation-board/breaks.js';
import { assertCleanText, MEDIA, THEMES, markup, readFigure } from './read-figure.js';

const render = (props: StepDerivationBoardViewProps) => markup(StepDerivationBoardView, { latexMode: 'svg-foreign-object', ...props });
const pathsOf = (input: unknown) => {
  const result = checkDomainVisualData(stepDerivationBoardProfile, input);
  return result.ok ? [] : result.issues.map((issue) => issue.path);
};
const steps = (...expressions: string[]) => ({ steps: expressions.map((expression) => ({ expression })) });

test('Hồ sơ bảng biến đổi đủ và khớp với chính nó', () => {
  assert.deepEqual(validateDomainVisualProfile(stepDerivationBoardProfile), []);
});

test('Bước tính sai, nghiệm sai và dữ liệu thiếu bị nêu đúng chỗ, không vẽ', () => {
  const cases: readonly (readonly [unknown, string])[] = [
    [steps('2x + 3 = 7', '2x = 4', 'x = 3'), 'steps[2].expression'],
    [steps('x^2 - 5x + 6 = 0', 'x = 4'), 'steps[1].expression'],
    [steps('2 + 3 = 6'), 'steps[0].expression'],
    [{ steps: [] }, 'steps'],
    [{ steps: [{ expression: 'a', color: 'red' }] }, 'steps[0].color'],
    [{ ...steps('a'), activeStep: 1 }, 'activeStep'],
  ];
  for (const [input, path] of cases) {
    assert.deepEqual(pathsOf(input), [path], JSON.stringify(input));
    const html = render(input as StepDerivationBoardViewProps);
    assert.match(html, /role="alert"/);
    assert.doesNotMatch(html, /<svg/);
  }
  for (const input of [steps('x^2 - 5x + 6 = 0', 'x = 2', 'x = 3'), steps('f(x) = x^2', 'x = 3'), steps('\\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2}')]) {
    assert.deepEqual(pathsOf(input), [], JSON.stringify(input));
  }
});

test('Công thức dài ngắt trước dấu quan hệ, không cắt trong ngoặc hay phân số', () => {
  const fits = (line: string) => line.length <= 24;
  const lines = breakFormula('(x + 1)^2 = x^2 + 2x + 1 = \\frac{a + b}{c} + d', fits);
  assert.ok(lines.length > 1);
  assert.equal(lines.join(' '), '(x + 1)^2 = x^2 + 2x + 1 = \\frac{a + b}{c} + d');
  for (const line of lines) assert.equal((line.match(/\{/g) ?? []).length, (line.match(/\}/g) ?? []).length, line);
});

test('Công thức và lý do dài nhất nằm trọn trong khung ở 4 theme và 3 phương tiện', () => {
  const { typical, edge } = stepDerivationBoardProfile.samples;
  for (const theme of THEMES) {
    for (const media of MEDIA) {
      for (const data of [typical, edge]) {
        const svg = render({ ...data, theme, ...media });
        assertCleanText(svg, media.medium, `${theme} ${media.medium}`);
        const { width, boxes } = readFigure(svg);
        assert.ok(boxes.every((box) => box.x + box.width <= width));
      }
    }
  }
  // Chữ thường (không KaTeX) cũng không dưới cỡ sàn.
  const plain = markup(StepDerivationBoardView, { ...edge, medium: 'video' });
  for (const [, size] of plain.matchAll(/font-size="([\d.]+)"/g)) assert.ok(Number(size) >= 16);
});

test('Lộ dần theo progress và vẽ sạch', () => {
  const { typical } = stepDerivationBoardProfile.samples;
  const opacities = (progress: number) => [...render({ ...typical, progress }).matchAll(/<g opacity="([\d.]+)"/g)].map((m) => Number(m[1]));
  assert.deepEqual(opacities(0), [0, 0, 0]);
  assert.deepEqual(opacities(1), [1, 1, 1]);
  assert.doesNotMatch(render({ ...typical, progress: 0.5 }), /NaN|Infinity|undefined/);
});

test('rev-120 K1-04: hai bước liền nhau được thử số (phương trình, bất phương trình, đẳng thức)', () => {
  const wrong: readonly (readonly string[])[] = [
    ['-2x > 4', 'x > -2'],
    ['x^2 = x', 'x = 1'],
    ['(x+1)^2 = 4', 'x^2 + 1 = 4'],
    ['(a+b)^2 = a^2 + b^2'],
    ['2x + 4 = 0', 'x + 4 = 0'],
    ['x - 1 \\le 3', 'x < 4'],
    ['(x+1)^2', '= x^2 + 1'],
    ['y = (x+1)^2', 'y = x^2 + 1'],
    ['f(x) = (x-1)(x+1)', 'f(x) = x^2 + 1'],
    ['x^2 = 4', 'x = 2'],
    ['3 > 5'],
    ['x^2 = 4 \\Leftrightarrow x = 2'],
    ['x^2 - 5x + 6 = 0', 'x = 2 \\text{ hoặc } x = 4'],
  ];
  for (const list of wrong) assert.equal(pathsOf(steps(...list)).length > 0, true, list.join(' | '));
  assert.deepEqual(pathsOf(steps('-2x > 4', 'x > -2')), ['steps[1].expression']);
  const right: readonly (readonly string[])[] = [
    ['-2x > 4', 'x < -2'],
    ['x^2 = x', 'x^2 - x = 0', 'x(x - 1) = 0', 'x = 0', 'x = 1'],
    ['(x+1)^2 = 4', 'x = 1 \\text{ hoặc } x = -3'],
    ['x^2 = 4', 'x = \\pm 2'],
    ['x^2 - 5x + 6 = 0', 'x_1 = 2, x_2 = 3'],
    ['(x-2)(x-3) = 0', 'x - 2 = 0', 'x = 2', 'x - 3 = 0', 'x = 3'],
    ['x^2 > 4', 'x > 2', 'x < -2'],
    ['(a+b)^2 = a^2 + 2ab + b^2'],
    ['x^2 + y^2 = 2xy'],
    ['(x+1)^2', '= x^2 + 2x + 1'],
    ['\\frac{x-2}{x-1} > 0', '\\frac{x-2}{x-1} - 0 > 0'],
    ['\\Delta = 5^2 - 4 \\cdot 6', '\\Delta = 1'],
  ];
  for (const list of right) assert.deepEqual(pathsOf(steps(...list)), [], list.join(' | '));
  // Phép biến đổi hệ quả hoặc có điều kiện phải được lý do nêu ra.
  const reasoned = (...items: readonly (readonly [string, string?])[]) => ({ steps: items.map(([expression, reason]) => ({ expression, reason })) });
  assert.deepEqual(pathsOf(reasoned(['\\sqrt{x+2} = x'], ['x + 2 = x^2', 'Bình phương hai vế (phương trình hệ quả)'], ['x = 2', 'Loại x = -1'])), []);
  assert.deepEqual(pathsOf(reasoned(['x^2 = 4'], ['x = 2', 'Loại nghiệm âm vì x là độ dài'])), []);
});

test('rev-120 K1-04: bước không kiểm được thì mô tả nói rõ, không khẳng định đã kiểm', () => {
  const describe = (...list: string[]) => stepDerivationBoardProfile.describe(steps(...list));
  assert.match(describe('a^2 + b^2 = c^2', 'c = \\sqrt{a^2 + b^2}'), /Chưa kiểm được bằng số: bước 1, 2/);
  assert.match(describe('2x = 4', 'S = \\{2\\}'), /Chưa kiểm được bằng số: bước 2/);
  assert.doesNotMatch(describe('2x + 3 = 7', '2x = 4', 'x = 2'), /Chưa kiểm/);
  assert.match(stepDerivationBoardProfile.props.steps.fields.expression.validVi, /không kiểm được/);
});

test('rev-120 K1-15: chữ thường không lộ mã LaTeX và không mất ngoặc của phân số', () => {
  const svg = markup(StepDerivationBoardView, {
    ...steps(
      '\\frac{b}{a}x + \\frac{b^2}{4a^2}',
      'x_{1,2} = \\sqrt[3]{8} + \\int_0^1 x\\,dx + \\sum_{i=1}^{n} i',
    ),
    width: 1400,
  });
  const text = [...svg.matchAll(/<text data-part="expression"[^>]*>|<g data-part="expression"><text[^>]*>([^<]*)</g)].map((m) => m[1] ?? '').join(' ');
  assert.ok(text.includes('(b/a)x'), text);
  assert.ok(text.includes('b²/(4a²)'), text);
  assert.ok(text.includes('x₁,₂'), text);
  assert.ok(text.includes('∛8') && text.includes('∫₀¹') && text.includes('Σ'), text);
  assert.doesNotMatch(text, /\\|int|sum|sqrt|frac|\{|\}/);
});

test('rev-120 K1-16: hệ phương trình cases cao đủ chỗ, không đè lý do', () => {
  const svg = render({ steps: [{ expression: '\\begin{cases} x + y = 3 \\\\ x - y = 1 \\\\ 2x = 4 \\end{cases}', reason: 'Lý do nằm dưới hệ' }] });
  const box = readFigure(svg).boxes.find((item) => item.part === 'expression')!;
  const reasonY = Number(/data-part="reason" x="[\d.]+" y="([\d.]+)"/.exec(svg)![1]);
  const size = Number(/font-size:([\d.]+)px/.exec(svg)![1]);
  assert.ok(box.height >= size * 4.3, `${box.height} / ${size}`);
  assert.ok(box.y + box.height <= reasonY - size * 0.7, `${box.y + box.height} > ${reasonY}`);
});

test('Bài giải có tách trường hợp, đặt ẩn phụ, tính Δ không bị báo sai nhầm; chuỗi số trong một bước được tính lại', () => {
  const right: readonly (readonly string[])[] = [
    ['|x - 1| = 2', 'x - 1 = 2', 'x - 1 = -2', 'x = 3', 'x = -1'],
    ['2x^2 - 3x - 5 = 0', '\\Delta = (-3)^2 - 4 \\cdot 2 \\cdot (-5) = 49', 'x_1 = \\frac{5}{2}, x_2 = -1'],
    ['x^4 - 5x^2 + 4 = 0', 't^2 - 5t + 4 = 0', 't = 1 \\text{ hoặc } t = 4', 'x = \\pm 1 \\text{ hoặc } x = \\pm 2'],
    ['3(x - 1) \\ge 2x + 1', '3x - 3 \\ge 2x + 1', 'x \\ge 4'],
    ['x(x-1)(x-2) = 0', 'x = 0', 'x = 1', 'x = 2'],
  ];
  for (const list of right) assert.deepEqual(pathsOf(steps(...list)), [], list.join(' | '));
  assert.deepEqual(pathsOf(steps('x^2 = 1', '\\Delta = 25 - 24 = 2')), ['steps[1].expression']);
});
