import test from 'node:test';
import assert from 'node:assert/strict';
import { checkDomainVisualData, checkDrawnFigure, validateDomainVisualProfile } from '../../src/contracts/index.js';
import { GraphCanvasView, graphCanvasProfile, type GraphCanvasData, type GraphCanvasViewProps } from '../../src/index.js';
import { assertCleanText, MEDIA, THEMES, markup, readFigure, visibleParts } from './read-figure.js';

const { typical, edge } = graphCanvasProfile.samples;
const render = (props: GraphCanvasViewProps) => markup(GraphCanvasView, { latexMode: 'svg-foreign-object', ...props });
const pathsOf = (input: unknown) => {
  const result = checkDomainVisualData(graphCanvasProfile, input);
  return result.ok ? [] : result.issues.map((issue) => issue.path);
};

interface Spot {
  readonly x: number;
  readonly y: number;
}
const nodesOf = (svg: string) =>
  Array.from(svg.matchAll(/data-part="node" cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g), ([, x, y, r]) => ({ x: +x, y: +y, r: +r }));
/** Các điểm lấy trên từng cạnh đã vẽ, theo thứ tự dữ liệu. */
const edgesOf = (svg: string): readonly (readonly Spot[])[] =>
  Array.from(svg.matchAll(/<(?:line|path) data-part="edge"[^>]*>/g), ([tag]) => {
    const curve = / d="M (\S+) (\S+) Q (\S+) (\S+) (\S+) (\S+)"/.exec(tag)?.slice(1).map(Number);
    const read = (name: string) => Number(new RegExp(` ${name}="([^"]+)"`).exec(tag)?.[1]);
    const [ax, ay, bx, by] = curve ? [curve[0], curve[1], curve[4], curve[5]] : ['x1', 'y1', 'x2', 'y2'].map(read);
    const [cx, cy] = curve ? [curve[2], curve[3]] : [(ax + bx) / 2, (ay + by) / 2];
    return Array.from({ length: 51 }, (_, i) => {
      const t = i / 50;
      return { x: (1 - t) ** 2 * ax + 2 * t * (1 - t) * cx + t * t * bx, y: (1 - t) ** 2 * ay + 2 * t * (1 - t) * cy + t * t * by };
    });
  });

const COMPLETE: GraphCanvasData = {
  nodes: [...'ABCDE'].map((id, i) => ({ id, x: Math.sin((i * 2 * Math.PI) / 5), y: -Math.cos((i * 2 * Math.PI) / 5) })),
  edges: ['AB', 'AC', 'AD', 'AE', 'BC', 'BD', 'BE', 'CD', 'CE', 'DE'].map(([from, to], i) => ({ from, to, weight: i + 3 })),
};
const LONGEST: GraphCanvasData = {
  nodes: [
    { id: 'hn', x: 0, y: 0, label: 'Hà Nội', emphasis: true },
    { id: 'hp', x: 4, y: 1, label: 'Hải Phòng' },
    { id: 'tn', x: 0.5, y: -3, label: 'Thái Nguyên', emphasis: true },
    { id: 'nb', x: 1, y: 3.4, label: 'Ninh Bình' },
  ],
  edges: [
    { from: 'hn', to: 'hp', weight: '120 km' },
    { from: 'hn', to: 'tn', weight: '75,5 km', emphasis: true },
    { from: 'hn', to: 'nb', weight: '93 km' },
    { from: 'hp', to: 'nb', weight: '115 km', directed: true },
    { from: 'tn', to: 'hp', weight: '170 km', directed: true },
  ],
};
const SAMPLES: Readonly<Record<string, GraphCanvasData>> = { typical, edge, COMPLETE, LONGEST, oneNode: { nodes: [{ id: 'A', x: 50, y: 50 }], edges: [] } };

test('Hồ sơ đồ thị đủ và khớp với chính nó', () => {
  assert.deepEqual(validateDomainVisualProfile(graphCanvasProfile), []);
  for (const [name, data] of Object.entries(SAMPLES)) assert.deepEqual(pathsOf(data), [], name);
});

test('Dữ liệu sai bị nêu đúng trường và không vẽ thành hình', () => {
  const [S, M, T] = typical.nodes;
  const cases: readonly (readonly [string, unknown, readonly string[]])[] = [
    ['trọng số ghi nhầm vào label', { ...typical, edges: [{ from: 'S', to: 'M', label: '2' }] }, ['edges[0].label']],
    ['highlight cũ', { nodes: [{ ...S, highlight: true }], edges: [] }, ['nodes[0].highlight']],
    ['đỉnh không có', graphCanvasProfile.samples.invalid.input, ['edges[3].to']],
    ['khuyên', { ...typical, edges: [{ from: 'S', to: 'S' }] }, ['edges[0].to']],
    ['cạnh trùng', { ...typical, edges: [{ from: 'S', to: 'T' }, { from: 'T', to: 'S' }] }, ['edges[1]']],
    ['trùng id', { nodes: [S, { ...M, id: 'S' }], edges: [] }, ['nodes[1].id']],
    ['hai đỉnh trùng chỗ', { nodes: [S, { ...T, x: S.x, y: S.y }], edges: [] }, ['nodes[1]']],
    ['trọng số NaN', { ...typical, edges: [{ from: 'S', to: 'T', weight: NaN }] }, ['edges[0].weight']],
    ['không có đỉnh', { nodes: [], edges: [] }, ['nodes']],
  ];
  for (const [name, input, expected] of cases) {
    assert.deepEqual(pathsOf(input), expected, name);
    const html = render(input as GraphCanvasViewProps);
    assert.match(html, /role="alert"/, name);
    assert.doesNotMatch(html, /<svg/, name);
  }
});

test('Mọi trọng số đều hiện; cạnh dừng ở viền hai đỉnh của nó và không chạm đỉnh khác', () => {
  for (const [name, data] of Object.entries(SAMPLES)) {
    for (const theme of THEMES) {
      for (const frame of MEDIA) {
        const svg = render({ ...data, ...frame, theme });
        const where = `${name}/${theme}/${frame.medium}`;
        const drawing = readFigure(svg);
        assert.deepEqual(checkDrawnFigure(graphCanvasProfile, data, drawing), [], where);
        assertCleanText(svg, frame.medium, where);
        const weights = drawing.boxes.filter((box) => box.part === 'edge-weight');
        assert.equal(weights.length, data.edges.filter(({ weight }) => weight !== undefined).length, where);
        const nodes = nodesOf(svg);
        const indexOf = (id: string) => data.nodes.findIndex((node) => node.id === id);
        edgesOf(svg).forEach((spots, index) => {
          const ends = [indexOf(data.edges[index].from), indexOf(data.edges[index].to)];
          ends.forEach((end, side) => {
            const spot = spots[side === 0 ? 0 : spots.length - 1];
            assert.ok(Math.abs(Math.hypot(spot.x - nodes[end].x, spot.y - nodes[end].y) - nodes[end].r) < 0.1, `${where}: đầu cạnh ${index}`);
          });
          for (const { x, y } of spots) {
            nodes.forEach((node, i) => {
              if (!ends.includes(i)) assert.ok(Math.hypot(x - node.x, y - node.y) > node.r + 3, `${where}: cạnh ${index} chạm đỉnh ${i}`);
            });
            for (const box of weights) {
              const hit = x > box.x + 1 && x < box.x + box.width - 1 && y > box.y + 1 && y < box.y + box.height - 1;
              assert.ok(!hit, `${where}: cạnh ${index} cắt trọng số "${box.text}"`);
            }
          }
        });
      }
    }
  }
});

test('Hai cung ngược chiều cong về hai phía; đồ thị giữ tỉ lệ 1:1', () => {
  const svg = render(edge);
  const [down, up] = [edgesOf(svg)[3][25], edgesOf(svg)[4][25]];
  const [, b] = nodesOf(svg);
  assert.ok((down.x - b.x) * (up.x - b.x) < 0);
  const [s, m, t] = nodesOf(render(typical));
  assert.ok(Math.abs((t.x - s.x) / (s.y - m.y) - 320 / 60) < 1e-3);
});

test('Đỉnh và cạnh nhấn mạnh khác cả độ sáng nền lẫn độ dày nét, không chỉ khác màu', () => {
  const widths = Array.from(render(typical).matchAll(/data-part="edge" stroke="[^"]+" stroke-width="([\d.]+)"/g), ([, width]) => +width);
  assert.ok(widths[0] > widths[2] * 1.5 && widths[0] === widths[1]);
});

test('Cạnh rõ dần theo tiến trình; các phần hiện đúng như hồ sơ', () => {
  for (const [milestone, parts] of Object.entries(graphCanvasProfile.reveal)) {
    assert.deepEqual([...visibleParts(render({ ...typical, progress: Number(milestone) / 100 }))].sort(), [...parts].sort(), milestone);
  }
  const opacity = (progress: number) => Number(/<g opacity="([\d.]+)"/.exec(render({ ...typical, progress }))![1]);
  assert.deepEqual([0, 0.5, 1].map(opacity), [0.25, 0.625, 1]);
});

test('Mô tả trợ năng nêu đỉnh, cạnh, trọng số và phần nhấn mạnh', () => {
  assert.equal(
    graphCanvasProfile.describe(typical),
    'Đồ thị gồm 3 đỉnh S, M, T. Các cạnh S–M (2), M–T (3), S–T (9). Nhấn mạnh S, M, T, S–M, M–T.',
  );
});

test('rev-120 K1-21: trọng số của cung vòng không nằm giữa các cung khác', () => {
  const svg = render(edge);
  const index = edge.edges.findIndex((item) => item.from === 'A' && item.to === 'C');
  const arcs = edgesOf(svg);
  const spots = nodesOf(svg);
  const lineY = spots[0].y;
  // v1→v3 vòng qua v2 về phía không có cung nào khác.
  assert.ok(Math.min(...arcs[index].map((spot) => spot.y)) < lineY - 20, 'cung phải vòng lên trên');
  const weight = readFigure(svg).boxes.find((box) => box.part === 'edge-weight' && box.text === '12')!;
  assert.ok(weight.y + weight.height < lineY, `${weight.y}`);
});
