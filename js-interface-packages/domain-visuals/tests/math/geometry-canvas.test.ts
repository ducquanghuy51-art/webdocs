import test from 'node:test';
import assert from 'node:assert/strict';
import { checkDomainVisualData, checkDrawnFigure, validateDomainVisualProfile } from '../../src/contracts/index.js';
import { GeometryCanvasView, geometryCanvasProfile, type GeometryCanvasData, type GeometryCanvasViewProps } from '../../src/index.js';
import { assertCleanText, MEDIA, THEMES, markup, readFigure, visibleParts } from './read-figure.js';

const { typical, edge } = geometryCanvasProfile.samples;
const render = (props: GeometryCanvasViewProps) => markup(GeometryCanvasView, { latexMode: 'svg-foreign-object', ...props });
const pathsOf = (input: unknown) => {
  const result = checkDomainVisualData(geometryCanvasProfile, input);
  return result.ok ? [] : result.issues.map((issue) => issue.path);
};
const circlesOf = (svg: string, part: string) =>
  Array.from(svg.matchAll(new RegExp(`data-part="${part}" cx="([\\d.]+)" cy="([\\d.]+)" r="([\\d.]+)"`, 'g')), ([, x, y, r]) => ({ x: +x, y: +y, r: +r }));

const LONGEST: GeometryCanvasData = {
  points: [
    { id: 'A', x: 1.5, y: 4 },
    { id: 'B', x: 0, y: 0 },
    { id: 'C', x: 6, y: 0 },
    { id: 'Ma', x: 3, y: 0, label: 'M_a' },
    { id: 'Mb', x: 3.75, y: 2, label: 'M_b' },
    { id: 'Mc', x: 0.75, y: 2, label: 'M_c' },
    { id: 'H', x: 1.5, y: 1.6875 },
    { id: 'Ha', x: 1.5, y: 0, label: 'H_a' },
  ],
  segments: [
    { from: 'A', to: 'B', label: '\\frac{\\sqrt{73}}{2}' },
    { from: 'B', to: 'C', label: '6' },
    { from: 'C', to: 'A' },
    { from: 'A', to: 'Ha', dashed: true },
  ],
  circles: [{ cx: 2.25, cy: 1.15625, r: 1.3787 }],
  angles: [{ from: 'A', at: 'Ha', to: 'C' }, { from: 'A', at: 'C', to: 'B', label: '41,6°' }],
};
const SAMPLES: Readonly<Record<string, GeometryCanvasData>> = {
  typical,
  edge,
  LONGEST,
  onePoint: { points: [{ id: 'A', x: 50, y: 50 }] },
  circleOnly: { points: [], circles: [{ cx: 0, cy: 0, r: 3 }] },
};

test('Hồ sơ hình học phẳng đủ và khớp với chính nó', () => {
  assert.deepEqual(validateDomainVisualProfile(geometryCanvasProfile), []);
  for (const [name, data] of Object.entries(SAMPLES)) assert.deepEqual(pathsOf(data), [], name);
});

test('Dữ liệu sai bị nêu đúng trường và không vẽ thành hình', () => {
  const triangle = (extra: object) => ({ ...typical, ...extra });
  const cases: readonly (readonly [string, unknown, readonly string[]])[] = [
    ['đoạn nối điểm không có', triangle({ segments: [{ from: 'A', to: 'D' }] }), ['segments[0].to']],
    ['đoạn nối điểm với chính nó', triangle({ segments: [{ from: 'A', to: 'A' }] }), ['segments[0].to']],
    ['trùng id', { points: [{ id: 'A', x: 0, y: 0 }, { id: 'A', x: 1, y: 0 }] }, ['points[1].id']],
    ['hai điểm trùng chỗ', { points: [{ id: 'A', x: 0, y: 0 }, { id: 'B', x: 0, y: 0 }] }, ['points[1]']],
    ['độ dài sai tỉ lệ', geometryCanvasProfile.samples.invalid.input, ['segments[1].label']],
    ['số đo góc sai', triangle({ angles: [{ from: 'B', at: 'A', to: 'C', label: '60°' }] }), ['angles[0].label']],
    ['bán kính âm', triangle({ circles: [{ cx: 0, cy: 0, r: -1 }] }), ['circles[0].r']],
    ['màu tự do', triangle({ polygons: [{ points: ['A', 'B', 'C'], fill: '#f00' }] }), ['polygons[0].fill']],
    ['đa giác hai đỉnh', triangle({ polygons: [{ points: ['A', 'B'] }] }), ['polygons[0].points']],
    ['không có gì để vẽ', { points: [] }, ['points']],
  ];
  for (const [name, input, expected] of cases) {
    assert.deepEqual(pathsOf(input), expected, name);
    const html = render(input as GeometryCanvasViewProps);
    assert.match(html, /role="alert"/, name);
    assert.doesNotMatch(html, /<svg/, name);
  }
});

test('Hình giữ tỉ lệ 1:1: khoảng cách giữa các điểm và bán kính cùng một thang; hình lấp khung', () => {
  const svg = render(edge);
  const spots = circlesOf(svg, 'point');
  const world = edge.points;
  const scale = Math.hypot(spots[2].x - spots[1].x, spots[2].y - spots[1].y) / 5;
  world.forEach((a, i) =>
    world.slice(i + 1).forEach((b, j) => {
      const drawn = Math.hypot(spots[i].x - spots[i + 1 + j].x, spots[i].y - spots[i + 1 + j].y);
      assert.ok(Math.abs(drawn - Math.hypot(a.x - b.x, a.y - b.y) * scale) < 0.01, `${a.id}${b.id}`);
    }),
  );
  assert.ok(Math.abs(circlesOf(svg, 'circle')[0].r - 2.5 * scale) < 0.01);
  // Tọa độ nhỏ (0..4) từng vẽ thành chấm vài điểm ảnh.
  const xs = circlesOf(render(typical), 'point').map(({ x }) => x);
  assert.ok(Math.max(...xs) - Math.min(...xs) > 150);
});

test('Góc 90° vẽ ô vuông, góc khác vẽ cung nằm trong góc', () => {
  const paths = Array.from(render(edge).matchAll(/data-part="angle" d="([^"]+)"/g), ([, d]) => d);
  assert.deepEqual(paths.map((d) => (d.includes('A') ? 'cung' : 'vuông')), ['vuông', 'vuông', 'cung']);
});

test('Hình đã vẽ: đoạn đúng phương, chữ không đè nhau, không bị đoạn cắt, không dưới cỡ nhỏ nhất', () => {
  for (const [name, data] of Object.entries(SAMPLES)) {
    for (const theme of THEMES) {
      for (const frame of MEDIA) {
        for (const size of [{}, { width: 360, height: 240 }]) {
          const svg = render({ ...data, ...frame, ...size, theme });
          const where = `${name}/${theme}/${frame.medium}`;
          const drawing = readFigure(svg);
          assert.deepEqual(checkDrawnFigure(geometryCanvasProfile, data, drawing), [], where);
          assertCleanText(svg, frame.medium, where);
          for (const { x1, y1, x2, y2 } of drawing.segments) {
            for (const box of drawing.boxes) {
              for (let part = 0; part <= 1; part += 0.02) {
                const [x, y] = [x1 + (x2 - x1) * part, y1 + (y2 - y1) * part];
                const hit = x > box.x + 1 && x < box.x + box.width - 1 && y > box.y + 1 && y < box.y + box.height - 1;
                assert.ok(!hit, `${where}: đoạn cắt "${box.text}"`);
              }
            }
          }
        }
      }
    }
  }
  const drawing = readFigure(render(typical));
  const segments = drawing.segments.map((line) => ({ ...line, y1: line.y1 * 0.8, y2: line.y2 * 0.8 }));
  assert.equal(checkDrawnFigure(geometryCanvasProfile, typical, { ...drawing, segments }).length, 2);
});

test('Các phần hiện dần đúng như hồ sơ; đoạn thẳng dài ra theo tiến trình', () => {
  for (const [milestone, parts] of Object.entries(geometryCanvasProfile.reveal)) {
    assert.deepEqual([...visibleParts(render({ ...edge, progress: Number(milestone) / 100 }))].sort(), [...parts].sort(), milestone);
  }
  const lengthAt = (progress: number) => {
    const { x1, x2 } = readFigure(render({ ...typical, progress })).segments[0];
    return x2 - x1;
  };
  assert.ok(Math.abs(lengthAt(0.5) / lengthAt(1) - 0.5) < 1e-6);
});

test('Mô tả trợ năng nêu điểm, đoạn, đường tròn và số đo góc', () => {
  assert.equal(
    geometryCanvasProfile.describe(edge),
    'Hình học phẳng gồm các điểm A, B, C, H, O; đa giác ABC; các đoạn AB (3), AC (4), BC, AH; ' +
      'đường tròn tâm (2,5; 0) bán kính 2,5; góc BAC vuông; góc AHC vuông; góc ABC bằng 53,1°.',
  );
});

test('rev-120 K1-03: độ dài có đơn vị vẫn được đối chiếu tỉ lệ', () => {
  const triangle = (ab: string, ac: string, bc?: string) => ({
    points: [{ id: 'A', x: 0, y: 0 }, { id: 'B', x: 3, y: 0 }, { id: 'C', x: 0, y: 4 }],
    segments: [{ from: 'A', to: 'B', label: ab }, { from: 'A', to: 'C', label: ac }, { from: 'B', to: 'C', label: bc }],
  });
  assert.deepEqual(pathsOf(triangle('7 cm', '1 cm', 'a')), ['segments[1].label']);
  assert.deepEqual(pathsOf(triangle('AB = 3\\,\\text{cm}', 'AC = 5\\text{ cm}')), ['segments[1].label']);
  assert.deepEqual(pathsOf(triangle('3 m', '4 cm')), ['segments[1].label']);
  assert.deepEqual(pathsOf(triangle('3cm', '40 mm', '0,5 dm')), []);
  assert.deepEqual(pathsOf(triangle('3', '4 cm', '5 đơn vị')), []);
  assert.deepEqual(pathsOf(triangle('3a', '4a', '5 m')), []);
});
