import test from 'node:test';
import assert from 'node:assert/strict';
import { checkDomainVisualData, checkDrawnFigure, validateDomainVisualProfile } from '../../src/contracts/index.js';
import { VectorField2DView, vectorField2DProfile, type VectorField2DViewProps } from '../../src/index.js';
import { assertCleanText, MEDIA, THEMES, markup, readFigure } from './read-figure.js';

const render = (props: VectorField2DViewProps) => markup(VectorField2DView, { latexMode: 'svg-foreign-object', ...props });
const pathsOf = (input: unknown) => {
  const result = checkDomainVisualData(vectorField2DProfile, input);
  return result.ok ? [] : result.issues.map((issue) => issue.path);
};
const lengths = (svg: string) =>
  readFigure(svg)
    .segments.filter((segment) => segment.part === 'vector')
    .map(({ x1, y1, x2, y2 }) => Math.hypot(x2 - x1, y2 - y1));

test('Hồ sơ trường vectơ đủ và khớp với chính nó', () => {
  assert.deepEqual(validateDomainVisualProfile(vectorField2DProfile), []);
});

test('Dữ liệu sai nêu đúng trường và không vẽ', () => {
  const cases: readonly (readonly [object, string])[] = [
    [{ field: ['1/x', 'y'], density: 9 }, 'field'],
    [{ field: ['z', 'y'] }, 'field'],
    [{}, 'field'],
    [{ field: ['x', 'y'], xMin: 2, xMax: 2 }, 'xMax'],
    [{ field: ['x', 'y'], density: 80 }, 'density'],
  ];
  for (const [input, path] of cases) {
    assert.deepEqual(pathsOf(input), [path], JSON.stringify(input));
    const html = render(input as VectorField2DViewProps);
    assert.match(html, /role="alert"/);
    assert.doesNotMatch(html, /<svg/);
  }
});

test('Độ dài mũi tên tỉ lệ độ lớn, hướng đúng, kể cả khi hai trục khác tỉ lệ', () => {
  const data: VectorField2DViewProps[] = [
    { field: ['-y', 'x'], density: 9 },
    { field: ['x', '-y'], xMin: -10, xMax: 10, yMin: -5, yMax: 5 },
    { field: (x, y) => [1, x + y], xMin: 0, xMax: 20, yMin: 0, yMax: 2 },
  ];
  for (const item of data) {
    const svg = render(item);
    assert.deepEqual(checkDrawnFigure(vectorField2DProfile, item, readFigure(svg)), [], String(item.field));
    const found = lengths(svg);
    assert.ok(Math.max(...found) / Math.min(...found) > 2, 'độ dài không được chuẩn hóa bằng nhau');
  }
});

test('Có chú giải tỉ lệ; ba mức khác nhau cả về độ dày, không chỉ màu', () => {
  const svg = render({ field: ['-y', 'x'], density: 9 });
  assert.match(svg, /độ lớn \|F\| = 2</);
  assert.match(svg, /\|F\| ≤ 1,26</);
  const widths = new Set([...svg.matchAll(/data-part="vector"[^>]*stroke-width="([\d.]+)"/g)].map((m) => m[1]));
  assert.equal(widths.size, 3);
  assert.doesNotMatch(svg, />[^<]*\d\.\d[^<]*<\/text>/);
});

test('Vẽ sạch ở mọi mốc, 4 theme và 3 phương tiện', () => {
  const { typical, edge } = vectorField2DProfile.samples;
  for (const progress of [0, 0.25, 0.75, 1]) assert.doesNotMatch(render({ ...typical, progress }), /NaN|Infinity|undefined/);
  for (const theme of THEMES) {
    for (const media of MEDIA) {
      for (const data of [typical, edge]) assertCleanText(render({ ...data, theme, ...media }), media.medium, `${theme} ${media.medium}`);
    }
  }
});

test('rev-120 K1-23: tên trường không lộ dấu *', () => {
  for (const latexMode of ['none', 'svg-foreign-object'] as const) {
    const data = { field: ['1000*x', '1000*y'] as const, density: 7 };
    const svg = markup(VectorField2DView, { ...data, latexMode });
    assert.doesNotMatch(svg.replace(/<annotation[\s\S]*?<\/annotation>/g, ''), /\*|∗/, latexMode);
    assert.doesNotMatch(vectorField2DProfile.describe(data), /\*/);
  }
});
