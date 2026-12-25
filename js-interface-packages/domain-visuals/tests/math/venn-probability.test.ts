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

test('rev-120 K1-09: số phần tử kèm đơn vị và nhãn phép hợp đều được kiểm', () => {
  const counts = (a: string, b: string, both: string) => ({ sets: [{ label: 'Toán', value: a }, { label: 'Văn', value: b }], intersectionLabel: both });
  assert.deepEqual(pathsOf(counts('25 học sinh', '20 học sinh', '30 học sinh')), ['intersectionLabel']);
  assert.deepEqual(pathsOf({ ...counts('25 em', '20 em', '2 em'), universeLabel: '40 HS' }), ['universeLabel']);
  assert.deepEqual(pathsOf({ ...counts('25', '20', '10'), universeLabel: 'n(Ω) = 40' }), []);
  assert.deepEqual(pathsOf(two('P(A)=0,5', 'P(B)=0,4', 'P(A∪B)=0,99')), ['intersectionLabel']);
  assert.deepEqual(pathsOf(two('P(A)=0,5', 'P(B)=0,4', 'P(A \\cup B) = 0,3')), ['intersectionLabel']);
  assert.deepEqual(pathsOf(two('P(A)=0,5', 'P(B)=0,4', 'P(A|B)=0,3')), ['intersectionLabel']);
});

test('rev-120 K1-10: biến cố con được vẽ nằm trọn trong biến cố chứa nó', () => {
  for (const data of [two('P(A)=0,3', 'P(B)=0,4', 'P(A∩B)=0,3'), two('P(A)=0,4', 'P(B)=0,3', 'P(A∩B)=0,3'), two('25 em', '10 em', '10 em')]) {
    const found = circles(render(data));
    assert.equal(found.length, 2);
    const [big, small] = [...found].sort((a, b) => b.r - a.r);
    assert.ok(Math.hypot(big.x - small.x, big.y - small.y) + small.r < big.r - 2, JSON.stringify(found));
    assert.match(vennProbabilityProfile.describe(data), /nằm trong/);
  }
  const [a, b] = circles(render(two('P(A)=0,3', 'P(B)=0,4', 'P(A∩B)=0,2')));
  assert.ok(Math.hypot(a.x - b.x, a.y - b.y) + Math.min(a.r, b.r) > Math.max(a.r, b.r));
});
