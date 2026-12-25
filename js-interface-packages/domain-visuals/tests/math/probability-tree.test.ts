import test from 'node:test';
import assert from 'node:assert/strict';
import { checkDomainVisualData, checkDrawnFigure, validateDomainVisualProfile } from '../../src/contracts/index.js';
import { ProbabilityTreeView, probabilityTreeProfile, type ProbabilityTreeNode, type ProbabilityTreeViewProps } from '../../src/index.js';
import { assertCleanText, MEDIA, THEMES, markup, readFigure } from './read-figure.js';

const render = (props: ProbabilityTreeViewProps) => markup(ProbabilityTreeView, { latexMode: 'svg-foreign-object', ...props });
const pathsOf = (input: unknown) => {
  const result = checkDomainVisualData(probabilityTreeProfile, input);
  return result.ok ? [] : result.issues.map((issue) => issue.path);
};
const { typical, edge } = probabilityTreeProfile.samples;
const node = (id: string, probability?: string, extra: Partial<ProbabilityTreeNode> = {}): ProbabilityTreeNode => ({ id, label: id, probability, ...extra });
const tree = (...children: ProbabilityTreeNode[]) => ({ root: { id: 'r', label: 'Ω', children } });
const LONGEST: ProbabilityTreeViewProps = {
  root: {
    id: 'r',
    label: 'Ω',
    children: ['0.5', '0.3', '0.2'].map((p, i) =>
      node(`Máy ${i + 1}`, p, { children: [node(`d${i}`, '97%', { label: 'Đạt chuẩn' }), node(`h${i}`, '3%', { label: 'Phế phẩm' })] }),
    ),
  },
};

test('Hồ sơ cây xác suất đủ và khớp với chính nó', () => {
  assert.deepEqual(validateDomainVisualProfile(probabilityTreeProfile), []);
});

test('Tổng nhánh khác 1, tích sai, xác suất ngoài [0; 1] và khóa cũ bị nêu đúng chỗ', () => {
  const wrongJoint = tree(node('A', '0.6', { children: [node('x', '0.7', { label: 'P(A∩B)=0.40' }), node('y', '0.3')] }), node('B', '0.4'));
  const cases: readonly (readonly [unknown, string])[] = [
    [tree(node('A', '0.6'), node('B', '0.5')), 'root.children'],
    [tree(node('A', '0.6'), node('B')), 'root.children'],
    [wrongJoint, 'root.children[0].children[0].label'],
    [tree(node('A', '1.2'), node('B', '-0.2')), 'root.children[0].probability'],
    [tree(node('A', 'p'), node('B', 'p')), 'root.children'],
    [tree(node('A', '0.6'), node('A', '0.4')), 'root.children[1].id'],
    [tree(node('A', '1', { highlight: true } as never)), 'root.children[0].highlight'],
  ];
  for (const [input, path] of cases) {
    assert.ok(pathsOf(input).includes(path), `${path}: ${pathsOf(input).join(', ')}`);
    const html = render(input as ProbabilityTreeViewProps);
    assert.match(html, /role="alert"/);
    assert.doesNotMatch(html, /<svg/);
  }
  for (const input of [tree(node('A', '1/3'), node('B', '2/3')), tree(node('A', '0.333'), node('B', '0.333'), node('C', '0.333')), tree(node('A', 'p'), node('B', '1-p')), tree(node('6'), node('5'))]) {
    assert.deepEqual(pathsOf(input), [], JSON.stringify(input));
  }
});

test('Nhãn dài nhất không bị cắt, mỗi xác suất nằm trên đúng nhánh, cả hai hướng', () => {
  for (const orientation of ['horizontal', 'vertical'] as const) {
    for (const data of [typical, edge, LONGEST]) {
      for (const theme of THEMES) {
        for (const media of MEDIA) {
          const props = { ...data, orientation, theme, ...media };
          const svg = render(props);
          assertCleanText(svg, media.medium, `${orientation} ${theme} ${media.medium}`);
          assert.deepEqual(checkDrawnFigure(probabilityTreeProfile, props, readFigure(svg)), []);
        }
      }
    }
  }
});

test('Hướng dọc đặt gốc ở trên; hướng ngang đặt gốc bên trái', () => {
  const first = (orientation: 'horizontal' | 'vertical') => readFigure(render({ ...typical, orientation })).segments[0];
  assert.ok(first('horizontal').x2 > first('horizontal').x1);
  assert.ok(first('vertical').y2 > first('vertical').y1);
});

test('Xác suất viết bằng dấu phẩy; mô tả nêu xác suất đồng thời; vẽ sạch mọi mốc', () => {
  const svg = markup(ProbabilityTreeView, typical);
  assert.match(svg, />0,6</);
  assert.match(svg, />P\(A∩B\)=0,42</);
  assert.match(probabilityTreeProfile.describe(typical), /A rồi .*0,42/);
  for (const progress of [0, 0.25, 0.75, 1]) assert.doesNotMatch(render({ ...typical, progress }), /NaN|Infinity|undefined/);
});

test('rev-120 K1-06: mọi nhánh ghi tên biến cố; xác suất đồng thời ở lá ghi bằng outcome', () => {
  assert.deepEqual(pathsOf(tree(node('A', '0.6', { label: 'P(A∩B)=0.6' }), node('B', '0.4', { label: '0,4' }))), [
    'root.children[0].label',
    'root.children[1].label',
  ]);
  assert.deepEqual(pathsOf(tree(node('A', '0.6', { children: [node('x', '0.7', { outcome: 'P(A∩B)=0.40' }), node('y', '0.3')] }), node('Ā', '0.4'))), [
    'root.children[0].children[0].outcome',
  ]);
  const svg = render(typical);
  const labels = readFigure(svg).boxes.flatMap((box) => (box.part === 'node-label' ? [box.text] : []));
  assert.equal(labels.filter((text) => text === 'B').length, 2);
  assert.equal(labels.filter((text) => text === 'Bˉ').length, 2);
  assert.equal(readFigure(svg).boxes.filter((box) => box.part === 'outcome').length, 4);
  assert.match(probabilityTreeProfile.describe(typical), /A rồi B̄: 0,18/);
});
