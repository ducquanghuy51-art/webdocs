import test from 'node:test';
import assert from 'node:assert/strict';
import { computeDomain } from '../../../../js-compute-packages/fastcalc/dist/index.js';
import { checkDomainVisualData, checkDrawnFigure, validateDomainVisualProfile } from '../../src/contracts/index.js';
import { adaptDomainToNumberLineProps, NumberLineView, numberLineProfile, type NumberLineData, type NumberLineViewProps } from '../../src/index.js';
import { assertCleanText, MEDIA, THEMES, markup, readFigure, visibleParts } from './read-figure.js';

const { typical, edge } = numberLineProfile.samples;
const render = (props: NumberLineViewProps) => markup(NumberLineView, { latexMode: 'svg-foreign-object', ...props });
const pathsOf = (input: unknown) => {
  const result = checkDomainVisualData(numberLineProfile, input);
  return result.ok ? [] : result.issues.map((issue) => issue.path);
};
const ticksOf = (svg: string) => readFigure(svg).boxes.flatMap((box) => (box.part === 'tick-label' ? [box.text] : []));

const CROWDED: NumberLineData = {
  min: -3,
  max: 3,
  intervals: [
    { start: -2, end: 1.5, startInclusive: true, label: 'A = [-2; 3/2)' },
    { start: -1, end: 3, endInclusive: true, label: 'B = (-1; 3]' },
  ],
  points: [{ value: 0.5, label: '\\frac{1}{2}' }, { value: 0.7, label: 'x_0 = 0,7', hollow: true }],
};
const SAMPLES: Readonly<Record<string, NumberLineData>> = {
  typical,
  edge,
  CROWDED,
  bare: { min: -4, max: 4 },
  chosen: { min: 0, max: 7, ticks: [0, 0.5, 1.5, 3.1416, 6.2832] },
};

test('Hồ sơ trục số đủ và khớp với chính nó', () => {
  assert.deepEqual(validateDomainVisualProfile(numberLineProfile), []);
  for (const [name, data] of Object.entries(SAMPLES)) assert.deepEqual(pathsOf(data), [], name);
});

test('Vạch chia tròn số, có số 0, viết dấu phẩy thập phân', () => {
  // Trước đây trục [−5; 5] chia thành −3.33, −1.67, 1.67, 3.33.
  assert.deepEqual(ticksOf(render(typical)), ['−5', '−4', '−3', '−2', '−1', '0', '1', '2', '3', '4', '5']);
  assert.deepEqual(ticksOf(render({ min: 0, max: 1, width: 400 })), ['0', '0,2', '0,4', '0,6', '0,8', '1']);
  assert.deepEqual(ticksOf(render(SAMPLES.chosen)), ['0', '0,5', '1,5', '3,142', '6,283']);
});

test('Dữ liệu sai bị nêu đúng trường và không vẽ thành hình', () => {
  const interval = (change: object) => ({ min: -5, max: 5, intervals: [{ start: -2, end: 3, ...change }] });
  const cases: readonly (readonly [string, unknown, readonly string[]])[] = [
    ['ngược hai đầu trục', { min: 5, max: -5 }, ['max']],
    ['thiếu max', { min: 5 }, ['max']],
    ['đầu mút ngoài trục', interval({ start: -9 }), ['intervals[0].start']],
    ['ngược khoảng', interval({ start: 3, end: -2 }), ['intervals[0].end']],
    ['nhãn sai ngoặc', numberLineProfile.samples.invalid.input, ['intervals[0].label']],
    ['nhãn sai số', interval({ label: '(-2; 4)' }), ['intervals[0].label']],
    ['nhãn ngăn bằng dấu phẩy', interval({ label: '(-2, 3)' }), ['intervals[0].label']],
    ['đóng ở vô cực', interval({ end: undefined, endInclusive: true }), ['intervals[0].endInclusive']],
    ['điểm ngoài trục', { min: 0, max: 1, points: [{ value: 2 }] }, ['points[0].value']],
    ['nhãn điểm sai số', { min: 0, max: 2, points: [{ value: 1.5, label: '\\sqrt{2}' }] }, ['points[0].label']],
    ['vạch quá sát', { min: 0, max: 10, ticks: [0, 0.1] }, ['ticks[1]']],
    ['tên lạ', { min: 0, max: 1, color: 'red' }, ['color']],
  ];
  for (const [name, input, expected] of cases) {
    assert.deepEqual(pathsOf(input), expected, name);
    const html = render(input as NumberLineViewProps);
    assert.match(html, /role="alert"/, name);
    assert.doesNotMatch(html, /<svg/, name);
  }
});

test('Hình đã vẽ: thang đều, dải tô khớp đầu mút, chữ không đè và không dưới cỡ nhỏ nhất', () => {
  for (const [name, data] of Object.entries(SAMPLES)) {
    for (const theme of THEMES) {
      for (const frame of MEDIA) {
        const svg = render({ ...data, ...frame, theme, width: 480 });
        const where = `${name}/${theme}/${frame.medium}`;
        assert.deepEqual(checkDrawnFigure(numberLineProfile, data, readFigure(svg)), [], where);
        assertCleanText(svg, frame.medium, where);
      }
    }
  }
  const drawing = readFigure(render(typical));
  const segments = drawing.segments.map((line) => (line.part === 'interval' ? { ...line, x2: line.x2 + 20 } : line));
  assert.deepEqual(checkDrawnFigure(numberLineProfile, typical, { ...drawing, segments }).map(({ path }) => path), ['interval[0]']);
});

/** Ngoặc đã vẽ: loại ngoặc và hoành độ của lưng ngoặc (chỗ đứng của đầu mút), tính từ chính đường nét. */
const bracketsOf = (svg: string) =>
  Array.from(svg.matchAll(/<path data-bracket="(.)" d="M ([\d.]+) [\d.]+ ([HQ]) ([\d.]+)/g), ([, mark, from, command, to]) => ({
    mark,
    // `[`, `]`: nét đứng ở hoành độ của H. `(`, `)`: đỉnh cung Bézier ở giữa hai hoành độ đầu và điều khiển.
    x: command === 'H' ? Number(to) : (Number(from) + Number(to)) / 2,
    opensRight: Number(from) > Number(to),
  }));
/** Đoạn gạch bỏ đã vẽ, lấy từ tọa độ các nét gạch. */
const hatchesOf = (svg: string) =>
  Array.from(svg.matchAll(/<path data-part="excluded" d="([^"]+)"/g), ([, d]) => {
    const xs = Array.from(d.matchAll(/[ML] ([\d.]+) /g), ([, x]) => Number(x));
    return { from: Math.min(...xs), to: Math.max(...xs), strokes: xs.length / 2 };
  });
const scaleOf = (svg: string, { min, max }: NumberLineData) => {
  const axis = readFigure(svg).segments.find((line) => line.part === 'scale')!;
  return (x: number) => min + ((x - axis.x1) / (axis.x2 - axis.x1)) * (max - min);
};

test('Đầu lấy là ngoặc vuông, đầu không lấy là ngoặc tròn, quay vào tập; không còn chấm ở đầu khoảng', () => {
  const marks = (data: NumberLineData) => {
    const svg = render(data);
    const value = scaleOf(svg, data);
    return bracketsOf(svg).map(({ mark, x, opensRight }) => {
      assert.equal(opensRight, mark === '[' || mark === '(', `${mark} quay sai phía`);
      return `${mark}${Math.round(value(x) * 100) / 100}`;
    });
  };
  assert.deepEqual(marks(typical), ['[-2', ')3']);
  assert.deepEqual(marks({ ...edge, points: [] }), [']-1.41', '[1', ']1.41', '(3']);
  // Điểm không lấy là cặp ngoặc tròn quay lưng vào nhau, không tô.
  assert.deepEqual(marks({ min: -3, max: 3, points: [{ value: 1, hollow: true }] }).map((mark) => mark.slice(0, 1)), [')', '(']);
  assert.doesNotMatch(render(typical), /<circle/);
  assert.equal((render({ min: 0, max: 2, points: [{ value: 1 }] }).match(/<circle data-part="point"/g) ?? []).length, 1);
});

test('Phần không thuộc tập bị gạch chéo, phần thuộc tập để trống, mỗi tầng một trục', () => {
  const spans = (data: NumberLineData) => {
    const svg = render(data);
    const value = scaleOf(svg, data);
    return hatchesOf(svg).map(({ from, to, strokes }) => {
      assert.ok(strokes >= 2);
      return [value(from), value(to)];
    });
  };
  const near = (found: readonly number[][], wanted: readonly (readonly [number, number])[]) => {
    assert.equal(found.length, wanted.length, JSON.stringify(found));
    found.forEach(([from, to], i) => assert.ok(Math.abs(from - wanted[i][0]) < 0.3 && Math.abs(to - wanted[i][1]) < 0.3, JSON.stringify(found)));
  };
  near(spans(typical), [[-5.4, -2], [3, 5.2]]);
  near(spans(edge), [[-Math.SQRT2, 1], [Math.SQRT2, 3]]);
  // Hai khoảng chồng nhau: mỗi tầng gạch phần ngoài khoảng của chính tầng đó.
  near(spans(CROWDED), [[-3.3, -2], [1.5, 3.1], [-3.3, -1], [3, 3.1]]);
  assert.deepEqual(hatchesOf(render({ min: -4, max: 4 })), []);
  assert.deepEqual(hatchesOf(render({ min: 0, max: 4, intervals: [{ end: 2, endInclusive: true }, { start: 2 }] })), []);
  assert.match(numberLineProfile.describe(typical), /gạch chéo/);
  assert.doesNotMatch(numberLineProfile.describe({ min: 0, max: 1 }), /gạch/);
});

test('Hai khoảng chồng nhau nằm ở hai tầng; hai khoảng chung đầu mút cùng tầng', () => {
  const heights = (data: NumberLineData) => readFigure(render(data)).segments.flatMap((line) => (line.part === 'interval' ? [line.y1] : []));
  const [a, b] = heights(CROWDED);
  assert.ok(a - b > 12);
  assert.equal(new Set(heights({ min: 0, max: 4, intervals: [{ end: 2 }, { start: 2 }] })).size, 1);
});

test('Dải tô dài ra theo tiến trình; các phần hiện dần đúng như hồ sơ', () => {
  for (const [milestone, parts] of Object.entries(numberLineProfile.reveal)) {
    assert.deepEqual([...visibleParts(render({ ...edge, progress: Number(milestone) / 100 }))].sort(), [...parts].sort(), milestone);
  }
  const lengthAt = (progress: number) => {
    const { x1, x2 } = readFigure(render({ ...typical, progress })).segments.find((line) => line.part === 'interval')!;
    return x2 - x1;
  };
  assert.ok(Math.abs(lengthAt(0.5) / lengthAt(1) - 0.5) < 1e-6);
});

test('Tập xác định từ fastcalc: phía vô cực để trống đầu mút, dữ liệu vẽ được', () => {
  const domainOf = (expression: string) =>
    adaptDomainToNumberLineProps({ intervals: computeDomain(expression).intervals.map(([start, end]) => ({ start, end })) });
  const props = domainOf('sqrt(x - 1)');
  assert.deepEqual(pathsOf(props), []);
  assert.ok(Number.isFinite(props.min) && Number.isFinite(props.max));
  const unbounded = adaptDomainToNumberLineProps({ intervals: [{ start: 1, end: Infinity }] });
  assert.deepEqual(unbounded, { min: -4, max: 6, intervals: [{ start: 1, startInclusive: true }] });
});

test('Mô tả trợ năng nêu khoảng và điểm', () => {
  assert.equal(
    numberLineProfile.describe(edge),
    'Trục số từ −4 đến 5. Tô (−∞; −√2] và [1; √2] và (3; +∞); phần còn lại gạch chéo. Đánh dấu điểm x = −3.',
  );
});

test('rev-120 K1-08: nhãn bất đẳng thức phải khớp ngoặc vuông, tròn', () => {
  const one = (interval: object) => ({ min: -5, max: 5, intervals: [interval] });
  const closed = { start: -2, end: 3, startInclusive: true, endInclusive: true };
  const wrong = [
    one({ start: -2, startInclusive: false, label: 'x ≥ −2' }),
    one({ ...closed, label: '−2 < x < 3' }),
    one({ ...closed, label: '-2 \\le x \\le 4' }),
    one({ end: 1, endInclusive: true, label: 'x < 1' }),
    one({ start: 1, label: 'x < 1' }),
    one({ ...closed, label: 'S: -2 \\le x < 3' }),
    one({ ...closed, label: 'x \\in (-2; 3]' }),
    one({ ...closed, label: '3 > x > -2' }),
  ];
  for (const data of wrong) assert.deepEqual(pathsOf(data), ['intervals[0].label'], data.intervals[0] && JSON.stringify(data.intervals[0]));
  const right = [
    one({ start: -2, startInclusive: true, label: 'x ≥ −2' }),
    one({ start: -2, startInclusive: true, label: '-2 \\le x' }),
    one({ ...closed, label: '−2 ≤ x ≤ 3' }),
    one({ end: 1, label: 'S = (−∞; 1)' }),
    one({ ...closed, label: 'x \\in [-2; 3]' }),
    one({ end: 1, label: '1 > x' }),
    one({ ...closed, label: 'x ≥ m' }),
    one({ ...closed, label: 'Tập A' }),
  ];
  for (const data of right) assert.deepEqual(pathsOf(data), [], JSON.stringify(data.intervals[0]));
});

test('Hai đầu không lấy trùng chỗ tách thành ")(" đọc được, không chồng thành dấu X', () => {
  const data = { min: -4, max: 4, intervals: [{ end: 0 }, { start: 0 }] };
  for (const points of [[], [{ value: 0, hollow: true }]]) {
    const found = bracketsOf(render({ ...data, points }));
    const zero = readFigure(render(data)).segments.find((line) => line.part === 'interval')!.x2;
    for (const { mark, x } of found) assert.ok(Math.abs(x - zero - (mark === ')' ? -2.5 : 2.5)) < 1e-6, `${mark} ở ${x - zero}`);
  }
});
