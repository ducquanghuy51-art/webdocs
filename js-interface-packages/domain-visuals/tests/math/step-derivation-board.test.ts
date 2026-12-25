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
