import test from 'node:test';
import assert from 'node:assert/strict';
import { checkDomainVisualData, checkDrawnFigure, validateDomainVisualProfile } from '../../src/contracts/index.js';
import { CoordinatePlaneView, coordinatePlaneProfile, type CoordinatePlaneData, type CoordinatePlaneViewProps } from '../../src/index.js';
import { assertCleanText, MEDIA, THEMES, markup, readFigure, visibleParts } from './read-figure.js';

const { typical, edge } = coordinatePlaneProfile.samples;
const render = (props: CoordinatePlaneViewProps) => markup(CoordinatePlaneView, { latexMode: 'svg-foreign-object', ...props });
const pathsOf = (input: unknown) => {
  const result = checkDomainVisualData(coordinatePlaneProfile, input);
  return result.ok ? [] : result.issues.map((issue) => issue.path);
};
const textsOf = (svg: string, part: string) => readFigure(svg).boxes.flatMap((box) => (box.part === part ? [box.text] : []));
const pathsDrawn = (svg: string) =>
  Array.from(svg.matchAll(/data-part="curve" d="([^"]+)"/g), ([, d]) =>
    d
      .split('M ')
      .filter(Boolean)
      .map((branch) => Array.from(branch.matchAll(/([-\d.]+) ([-\d.]+)/g), ([, x, y]) => ({ x: +x, y: +y }))),
  );

const V_SHAPE = [{ x: -2, y: 4 }, { x: 0, y: 0 }, { x: 2, y: 4 }];
const CROWDED: CoordinatePlaneData = {
  xMin: -5,
  xMax: 5,
  yMin: -4,
  yMax: 4,
  curves: ['\\sin x', 'x^2 - 3', '-\\frac{x}{2} + 1', '\\sqrt{x+4}', '\\frac{1}{x}', '2^x'].map((expression) => ({
    kind: 'curve',
    label: `y = ${expression}`,
    expression,
  })),
  points: [{ x: 2, y: 1, label: 'M(2; 1)' }, { x: 0, y: 1, label: 'N(0; 1)' }],
};
const MEASURED: CoordinatePlaneData = {
  xMin: 0,
  xMax: 10,
  yMin: 0,
  yMax: 0.5,
  curves: [{ kind: 'data', label: 'v(t)', points: [{ x: 0, y: 0 }, { x: 3, y: 0.3 }, { x: 6, y: 0.35 }, { x: 10, y: 0.2 }] }],
};
const AWAY: CoordinatePlaneData = {
  xMin: 1990,
  xMax: 2030,
  yMin: 12000,
  yMax: 48000,
  curves: [{ kind: 'data', points: [{ x: 1990, y: 13000 }, { x: 2020, y: 44000 }] }],
};
const SAMPLES = { typical, edge, CROWDED, MEASURED, AWAY };

test('Hồ sơ mặt phẳng tọa độ đủ và khớp với chính nó', () => {
  assert.deepEqual(validateDomainVisualProfile(coordinatePlaneProfile), []);
  for (const [name, data] of Object.entries(SAMPLES)) assert.deepEqual(pathsOf(data), [], name);
});

test('Parabol y = x² cong thật: mọi điểm trên đường đã vẽ thỏa phương trình, kể cả giữa hai điểm mẫu', () => {
  const svg = render(typical);
  const { segments, boxes } = readFigure(svg);
  const axisX = segments.find((line) => line.part === 'y-axis')!.x1;
  const axisY = segments.find((line) => line.part === 'x-axis')!.y1;
  const one = (part: string) => boxes.find((box) => box.part === part && box.text === '1')!;
  const unitX = one('x-tick').x + one('x-tick').width / 2 - axisX;
  const unitY = axisY - one('y-tick').y - one('y-tick').height / 2;
  const [[branch]] = pathsDrawn(svg);
  assert.ok(branch.length > 150);
  branch.forEach((point, i) => {
    const middle = i > 0 ? { x: (point.x + branch[i - 1].x) / 2, y: (point.y + branch[i - 1].y) / 2 } : point;
    for (const { x, y } of [point, middle]) assert.ok(Math.abs((axisY - y) / unitY - ((x - axisX) / unitX) ** 2) < 0.02);
  });
});

test('Dữ liệu sai bị nêu đúng trường và không vẽ thành hình', () => {
  const curve = (item: object) => ({ ...typical, curves: [item] });
  const cases: readonly (readonly [string, unknown, readonly string[]])[] = [
    ['parabol chữ V không khai kind', curve({ label: 'y = x²', points: V_SHAPE }), ['curves[0].kind']],
    ['parabol khai data', curve({ kind: 'data', label: 'y = x²', points: V_SHAPE }), ['curves[0].kind']],
    ['đường cong ba điểm', curve({ kind: 'curve', points: V_SHAPE }), ['curves[0].points']],
    ['nhãn không phải phương trình của đường', curve({ kind: 'curve', label: 'y = x^2 + 1', expression: 'x^2' }), ['curves[0].label']],
    ['công thức không đọc được', curve({ kind: 'curve', expression: 'x^2 + a' }), ['curves[0].expression']],
    ['vừa điểm vừa công thức', curve({ kind: 'curve', expression: 'x', points: V_SHAPE }), ['curves[0].points']],
    ['màu tự do', curve({ kind: 'curve', expression: 'x', color: '#f00' }), ['curves[0].color']],
    ['đường ngoài khung', curve({ kind: 'curve', expression: 'x + 100' }), ['curves[0]']],
    ['điểm ngoài khung', { ...typical, points: [{ x: 9, y: 0 }] }, ['points[0]']],
    ['nhãn điểm sai tọa độ', { ...typical, points: [{ x: 1, y: 1, label: 'A(1; 2)' }] }, ['points[0].label']],
    ['ngược trục', { ...typical, xMin: 3, xMax: -3 }, ['xMax']],
  ];
  for (const [name, input, expected] of cases) {
    assert.deepEqual(pathsOf(input), expected, name);
    const html = render(input as CoordinatePlaneViewProps);
    assert.match(html, /role="alert"/, name);
    assert.doesNotMatch(html, /<svg/, name);
  }
  assert.deepEqual(pathsOf(curve({ kind: 'data', label: 'y = 2x', points: [{ x: -0.5, y: -1 }, { x: 2, y: 4 }] })), []);
});

test('Vạch chia tròn số và có số 0; chữ O thay số 0 khi hai trục nằm sát mép', () => {
  const svg = render(typical);
  assert.deepEqual(textsOf(svg, 'x-tick'), ['−3', '−2', '−1', '0', '1', '2', '3']);
  assert.deepEqual(textsOf(svg, 'y-tick'), ['−1', '0', '1', '2', '3', '4', '5']);
  const measured = render(MEASURED);
  assert.ok(textsOf(measured, 'y-tick').includes('0,1'));
  assert.deepEqual(textsOf(measured, 'origin'), ['O']);
  assert.deepEqual(textsOf(render(AWAY), 'origin'), []);
});

test('Hình đã vẽ: thang đều, đủ mọi nhãn, chữ không đè và không dưới cỡ nhỏ nhất', () => {
  for (const [name, data] of Object.entries(SAMPLES)) {
    for (const theme of THEMES) {
      for (const frame of MEDIA) {
        const svg = render({ ...data, ...frame, theme });
        const where = `${name}/${theme}/${frame.medium}`;
        assert.deepEqual(checkDrawnFigure(coordinatePlaneProfile, data, readFigure(svg)), [], where);
        assert.equal(textsOf(svg, 'curve-label').length, data.curves.filter((curve) => curve.label).length, where);
        assertCleanText(svg, frame.medium, where);
        const labels = readFigure(svg).boxes.filter((box) => /-label|origin/.test(box.part));
        for (const { x, y } of pathsDrawn(svg).flat(2)) {
          for (const box of labels) {
            const hit = x > box.x && x < box.x + box.width && y > box.y && y < box.y + box.height;
            assert.ok(!hit, `${where}: đường cắt qua "${box.text}"`);
          }
        }
      }
    }
  }
  const drawing = readFigure(render(typical));
  const boxes = drawing.boxes.map((box) => (box.part === 'x-tick' && box.text === '1' ? { ...box, x: box.x + 5 } : box));
  assert.deepEqual(checkDrawnFigure(coordinatePlaneProfile, typical, { ...drawing, boxes }).map(({ path }) => path), ['x-tick']);
});

test('Đồ thị ngắt nét ở tiệm cận đứng; các đường khác nhau cả kiểu nét', () => {
  const svg = render(edge);
  assert.equal(pathsDrawn(svg)[0].length, 2);
  const tangent = render({ ...edge, points: [], curves: [{ kind: 'curve', expression: '\\tan x' }] });
  assert.equal(pathsDrawn(tangent)[0].length, 4);
  const styles = Array.from(render(CROWDED).matchAll(/data-part="curve"[^>]*>/g), ([tag]) => /stroke-dasharray="([^"]+)"/.exec(tag)?.[1]);
  assert.equal(new Set(styles).size, 6);
});

test('Đường vẽ dần theo tiến trình; các phần hiện dần đúng như hồ sơ', () => {
  for (const [milestone, parts] of Object.entries(coordinatePlaneProfile.reveal)) {
    assert.deepEqual([...visibleParts(render({ ...edge, progress: Number(milestone) / 100 }))].sort(), [...parts].sort(), milestone);
  }
  const widthAt = (progress: number) => {
    const [[branch]] = pathsDrawn(render({ ...typical, progress }));
    return branch[branch.length - 1].x - branch[0].x;
  };
  assert.ok(Math.abs(widthAt(0.5) / widthAt(1) - 0.5) < 1e-3);
});

test('Mô tả trợ năng nêu khung nhìn, đồ thị và điểm', () => {
  assert.equal(
    coordinatePlaneProfile.describe(edge),
    'Mặt phẳng tọa độ Oxy, x từ −4 đến 5, y từ −4 đến 6. Đồ thị y = (x + 1)/(x − 1) và y = |x|. Các điểm A(2,414; 2,414), B(0; −1).',
  );
});

test('rev-120 K1-05: nhãn viết theo SGK ((P): …, d: …, phương trình tổng quát) vẫn được đối chiếu', () => {
  const one = (expression: string, label: string) => ({ ...typical, curves: [{ kind: 'curve', expression, label }] });
  const wrong = [
    ['x^2', '(P): y = x^3'],
    ['2x + 1', 'd: y = x + 1'],
    ['x^2', '(C) y = x^2 + 1'],
    ['x^2', 'y = x^3 (P)'],
    ['2x + 1', 'Δ: x + y = 1'],
    ['2x + 1', 'd: 2x - y - 1 = 0'],
    ['x^2', 'Parabol (P): f(x) = -x^2'],
    ['x^2', '(P): y = x^2 = x^3'],
    ['x + 1', 'y = |x|'],
  ];
  for (const [expression, label] of wrong) assert.deepEqual(pathsOf(one(expression, label)), ['curves[0].label'], label);
  const right = [
    ['x^2', '(P): y = x^2'],
    ['2x + 1', 'd: 2x - y + 1 = 0'],
    ['2x + 1', 'y = 2x + 1 (d_1)'],
    ['x^2', '(C): y = f(x)'],
    ['x^2', 'y = ax^2'],
    ['x^2', '(P)'],
    ['x + 1', 'Đường thẳng d: y = x + 1'],
  ];
  for (const [expression, label] of right) assert.deepEqual(pathsOf(one(expression, label)), [], label);
});

test('rev-120 K1-14: chỗ khuyết được đánh dấu bằng chấm rỗng và nêu trong mô tả', () => {
  const data: CoordinatePlaneData = { xMin: -3, xMax: 3, yMin: -1, yMax: 5, curves: [{ kind: 'curve', expression: '(x^2-1)/(x-1)' }] };
  const svg = render(data);
  const holes = [...svg.matchAll(/data-part="hole" cx="([\d.]+)" cy="([\d.]+)"/g)];
  assert.equal(holes.length, 1);
  const { segments, boxes } = readFigure(svg);
  const axisX = segments.find((line) => line.part === 'y-axis')!.x1;
  const axisY = segments.find((line) => line.part === 'x-axis')!.y1;
  const center = (part: string, text: string, axis: 'x' | 'y') => {
    const box = boxes.find((item) => item.part === part && item.text === text)!;
    return axis === 'x' ? box.x + box.width / 2 : box.y + box.height / 2;
  };
  assert.ok(Math.abs(+holes[0][1] - center('x-tick', '1', 'x')) < 1 && axisX < +holes[0][1]);
  assert.ok(Math.abs(+holes[0][2] - center('y-tick', '2', 'y')) < 1 && axisY > +holes[0][2]);
  assert.match(coordinatePlaneProfile.describe(data), /không xác định tại x = 1/);
  // Tiệm cận đứng và đầu mút tập xác định không phải chỗ khuyết.
  for (const expression of ['1/x', '1/x^2', '\\sqrt{x}', '\\tan x', 'x^2']) {
    assert.doesNotMatch(render({ ...data, curves: [{ kind: 'curve', expression }] }), /data-part="hole"/, expression);
  }
  assert.match(render({ ...data, curves: [{ kind: 'curve', expression: '\\frac{\\sin x}{x}' }] }), /data-part="hole"/);
});

test('rev-120 K1-20: mẫu biên không đặt tên đường thẳng cho đường gấp khúc', () => {
  const bent = edge.curves.filter((curve) => curve.kind === 'data');
  for (const curve of bent) assert.doesNotMatch(curve.label ?? '', /^(d|Δ)$/);
  assert.equal(bent[0].label, 'y = |x|');
});

test('Nhãn ghi đúng công thức có chỗ khuyết được chấp nhận', () => {
  const label = 'y = (x^2-1)/(x-1)';
  assert.deepEqual(pathsOf({ ...typical, curves: [{ kind: 'curve', expression: '(x^2-1)/(x-1)', label }] }), []);
});
