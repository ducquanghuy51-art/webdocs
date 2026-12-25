import test from 'node:test';
import assert from 'node:assert/strict';
import { checkDomainVisualData, checkDrawnFigure, validateDomainVisualProfile } from '../../src/contracts/index.js';
import { RiemannSumView, riemannSumProfile, type RiemannRule, type RiemannSumViewProps } from '../../src/index.js';
import { assertCleanText, MEDIA, THEMES, markup, readFigure } from './read-figure.js';

const render = (props: RiemannSumViewProps) => markup(RiemannSumView, { latexMode: 'svg-foreign-object', ...props });
const pathsOf = (input: unknown) => {
  const result = checkDomainVisualData(riemannSumProfile, input);
  return result.ok ? [] : result.issues.map((issue) => issue.path);
};
const square = (x: number) => x * x;
const BASE = { fn: square, a: 0, b: 2, n: 4 };

test('Hồ sơ tổng Riemann đủ và khớp với chính nó', () => {
  assert.deepEqual(validateDomainVisualProfile(riemannSumProfile), []);
});

test('Dữ liệu sai nêu đúng trường và không vẽ', () => {
  const cases: readonly (readonly [object, string])[] = [
    [{ ...BASE, exactValue: 3 }, 'exactValue'],
    [{ ...BASE, a: 2, b: 0 }, 'b'],
    [{ ...BASE, n: 0 }, 'n'],
    [{ ...BASE, n: 2.5 }, 'n'],
    [{ ...BASE, n: 500 }, 'n'],
    [{ ...BASE, fn: 'x + y' }, 'fn'],
    [{ a: 0, b: 1, n: 2 }, 'fn'],
    [{ ...BASE, fn: (x: number) => 1 / x }, 'fn'],
    [{ ...BASE, rule: 'simpson' }, 'rule'],
  ];
  for (const [input, path] of cases) {
    assert.deepEqual(pathsOf(input), [path], JSON.stringify(input));
    const html = render(input as RiemannSumViewProps);
    assert.match(html, /role="alert"/);
    assert.doesNotMatch(html, /<svg/);
  }
});

test('Tổng trái, phải, trung điểm, hình thang đúng số và hình khớp giá trị hàm', () => {
  // x² trên [0; 2], n = 4: tính tay.
  const expected: Readonly<Record<RiemannRule, string>> = { left: '1,75', right: '3,75', midpoint: '2,625', trapezoid: '2,75' };
  for (const [rule, sum] of Object.entries(expected)) {
    const data = { ...BASE, rule: rule as RiemannRule };
    const svg = markup(RiemannSumView, data);
    assert.match(svg, new RegExp(`S₄ ≈ ${sum}<`), rule);
    assert.deepEqual(checkDrawnFigure(riemannSumProfile, data, readFigure(render(data))), [], rule);
  }
});

test('Đoạn đổi dấu và hàm viết bằng biểu thức vẽ đúng phía trục', () => {
  const data = { fn: 'x - 1', a: 0, b: 3, n: 3, rule: 'trapezoid' as const, exactValue: 1.5 };
  const svg = render(data);
  assert.deepEqual(checkDrawnFigure(riemannSumProfile, data, readFigure(svg)), []);
  const { segments } = readFigure(svg);
  const zero = segments.find((segment) => segment.part === 'interval')!.y1;
  const tops = segments.filter((segment) => segment.part === 'sum-top');
  assert.ok(tops[0].y1 > zero && tops[2].y2 < zero, 'đầu trái nằm dưới trục, đầu phải nằm trên trục');
  assert.match(svg, /gạch chéo: phần âm/);
});

test('Cận là bội của π được viết bằng π; số thập phân dùng dấu phẩy', () => {
  const svg = markup(RiemannSumView, { fn: 'sin x', a: -Math.PI / 2, b: Math.PI, n: 6, exactValue: 1 });
  assert.match(svg, />−π\/2</);
  assert.match(svg, />π</);
  assert.doesNotMatch(svg, />[^<]*\d\.\d[^<]*<\/text>/);
});

test('Vẽ sạch ở mọi mốc, 4 theme và 3 phương tiện', () => {
  const { typical, edge } = riemannSumProfile.samples;
  for (const progress of [0, 0.25, 0.75, 1]) assert.doesNotMatch(render({ ...typical, progress }), /NaN|Infinity|undefined/);
  for (const theme of THEMES) {
    for (const media of MEDIA) {
      for (const data of [typical, edge, { fn: 'x^3 - 4x', a: -2.5, b: 2.5, n: 10, exactValue: 0 }]) {
        assertCleanText(render({ ...data, theme, ...media }), media.medium, `${theme} ${media.medium} ${data.n}`);
      }
    }
  }
});

test('rev-120 K1-23: không lộ dấu * và số lớn được tách nhóm', () => {
  for (const latexMode of ['none', 'svg-foreign-object'] as const) {
    const data = { fn: '1000*x^3', a: 0, b: 10, n: 4, rule: 'right' as const };
    const svg = markup(RiemannSumView, { ...data, latexMode });
    assert.doesNotMatch(svg.replace(/<annotation[\s\S]*?<\/annotation>/g, ''), /\*|∗/, latexMode);
    assert.doesNotMatch(riemannSumProfile.describe(data), /\*/);
  }
  const plain = markup(RiemannSumView, { fn: '1000*x^3', a: 0, b: 10, n: 4, rule: 'right' });
  assert.ok(plain.includes('3\u202f906\u202f250'), 'tổng S₄ phải tách nhóm ba chữ số');
});
