import test from 'node:test';
import assert from 'node:assert/strict';
import { checkDomainVisualData, validateDomainVisualProfile } from '../../src/contracts/index.js';
import { VennProbabilityView, vennProbabilityProfile, type VennProbabilityViewProps } from '../../src/index.js';
import { assertCleanText, MEDIA, THEMES, markup } from './read-figure.js';

const render = (props: VennProbabilityViewProps) => markup(VennProbabilityView, { latexMode: 'svg-foreign-object', ...props });
const pathsOf = (input: unknown) => {
  const result = checkDomainVisualData(vennProbabilityProfile, input);
  return result.ok ? [] : result.issues.map((issue) => issue.path);
};
const { typical, edge } = vennProbabilityProfile.samples;
const two = (a: string, b: string, both?: string) => ({ sets: [{ label: 'A', value: a }, { label: 'B', value: b }], intersectionLabel: both });
const circles = (svg: string) =>
  [...svg.matchAll(/<circle data-part="set" cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g)].map(([, x, y, r]) => ({ x: +x, y: +y, r: +r }));

test('Hồ sơ biểu đồ Venn đủ và khớp với chính nó', () => {
  assert.deepEqual(validateDomainVisualProfile(vennProbabilityProfile), []);
});

test('Miền âm, giao lớn hơn biến cố, xác suất ngoài [0; 1] và màu tự do bị nêu đúng chỗ', () => {
  const cases: readonly (readonly [unknown, string])[] = [
    [two('P(A)=0.8', 'P(B)=0.7', 'P(A∩B)=0.2'), 'intersectionLabel'],
    [two('P(A)=0.5', 'P(B)=0.4', 'P(A∩B)=0.45'), 'intersectionLabel'],
    [two('P(A)=1.5', 'P(B)=0.4'), 'sets[0].value'],
    [{ ...two('0.8', '0.7', '0.1'), sets: [...two('0.8', '0.7').sets, { label: 'C', value: '0.9' }] }, 'intersectionLabel'],
    [{ sets: [typical.sets[0], { label: 'B', color: 'red' }] }, 'sets[1].color'],
    [{ sets: [typical.sets[0]] }, 'sets'],
    [{ ...typical, highlightIntersection: false }, 'highlightIntersection'],
  ];
  for (const [input, path] of cases) {
    assert.ok(pathsOf(input).includes(path), `${path}: ${pathsOf(input).join(', ')}`);
    const html = render(input as VennProbabilityViewProps);
    assert.match(html, /role="alert"/);
    assert.doesNotMatch(html, /<svg/);
  }
  // Số phần tử lớn hơn 1 là hợp lệ.
  assert.deepEqual(pathsOf(two('20', '15', '5')), []);
  assert.deepEqual(pathsOf(two('P(A)=60%', 'P(B)=50%', 'P(A∩B)=10%')), []);
});

test('P(A∪B) được tính lại và ghi bằng dấu phẩy', () => {
  const svg = markup(VennProbabilityView, typical);
  assert.match(svg, />P\(A∪B\) = 0,5 \+ 0,4 − 0,15 = 0,75</);
  assert.match(svg, />P\(A∩B\)=0,15</);
  assert.doesNotMatch(markup(VennProbabilityView, edge), /P\(Toán∪/);
});

test('Hình tròn giao nhau khi có phần chung, tách rời khi xác suất giao bằng 0', () => {
  const [a, b] = circles(render(typical));
  assert.ok(Math.abs(a.x - b.x) < a.r + b.r);
  const [c, d] = circles(render(two('P(A)=0.5', 'P(B)=0.4', 'P(A∩B)=0')));
  assert.ok(Math.abs(c.x - d.x) > c.r + d.r);
  assert.equal(circles(render(edge)).length, 3);
});

test('Ba biến cố phân biệt bằng kiểu nét; phần giao gạch chéo tắt được', () => {
  const svg = render(edge);
  const dashes = [...svg.matchAll(/<circle [^>]*fill="none"[^>]*>/g)].map(([tag]) => /stroke-dasharray="([^"]*)"/.exec(tag)?.[1] ?? 'liền');
  assert.equal(new Set(dashes).size, 3);
  assert.match(svg, /data-part="intersection"/);
  assert.doesNotMatch(render({ ...edge, emphasizeIntersection: false }), /data-part="intersection"/);
});

test('Nhãn không đè, không tràn ở mọi mốc, 4 theme và 3 phương tiện', () => {
  for (const progress of [0, 0.25, 0.75, 1]) assert.doesNotMatch(render({ ...edge, progress }), /NaN|Infinity|undefined/);
  for (const theme of THEMES) {
    for (const media of MEDIA) {
      for (const data of [typical, edge]) assertCleanText(render({ ...data, theme, ...media }), media.medium, `${theme} ${media.medium}`);
    }
  }
});
