import test from 'node:test';
import assert from 'node:assert/strict';
import { buildVariationModel } from '../../../../js-compute-packages/fastcalc/dist/index.js';
import { checkDomainVisualData, checkDrawnFigure, validateDomainVisualProfile } from '../../src/contracts/index.js';
import {
  adaptVariationModelToProps,
  VariationTableView,
  variationTableProfile,
  type VariationTableData,
  type VariationTableViewProps,
} from '../../src/index.js';
import { formatNumberVi, parseMathValue, toLatexMath, toPlainMath } from '../../src/math/shared/math-text.js';
import { MEDIA, THEMES, markup, readFigure, visibleParts } from './read-figure.js';

const { typical, edge } = variationTableProfile.samples;
const render = (props: VariationTableViewProps) => markup(VariationTableView, { latexMode: 'svg-foreign-object', ...props });
const pathsOf = (input: unknown) => {
  const result = checkDomainVisualData(variationTableProfile, input);
  return result.ok ? [] : result.issues.map((issue) => issue.path);
};

const HYPERBOLA: VariationTableData = {
  xValues: ['-∞', '1', '+∞'],
  derivativeSigns: ['-', '||', '-'],
  yValues: ['2', '-∞ || +∞', '2'],
};
/** y = √(x² − 1): không xác định trên cả khoảng (−1; 1). */
const GAP: VariationTableData = {
  xValues: ['-∞', '-1', '1', '+∞'],
  derivativeSigns: ['-', '||', '+'],
  yValues: ['+∞', '0', '0', '+∞'],
};
const LONGEST: VariationTableData = {
  xValues: ['-∞', '-\\sqrt{3}', '-1.25', '0', '0,5', '\\sqrt{3}', '\\frac{17}{6}', '+∞'],
  derivativeSigns: ['+', '0', '-', '0', '-', '||', '-', '0', '+', '||', '+', '0', '-'],
  yValues: ['-∞', '12.75', '0', '-∞ || +∞', '-1.375', '12.5', '12.75', '-∞'],
};
const SAMPLES = { typical, edge, HYPERBOLA, GAP, LONGEST };

test('Hồ sơ bảng biến thiên đủ và khớp với chính nó', () => {
  assert.deepEqual(validateDomainVisualProfile(variationTableProfile), []);
  assert.deepEqual(Object.values(SAMPLES).map(pathsOf), [[], [], [], [], []]);
});

test('Dữ liệu sai bị nêu đúng trường và không vẽ thành hình', () => {
  const cases: readonly (readonly [string, unknown, readonly string[]])[] = [
    ['thiếu một dấu', { ...typical, derivativeSigns: ['+', '-'] }, ['derivativeSigns']],
    ['thiếu một giá trị', { ...typical, yValues: ['-∞', '2', '+∞'] }, ['yValues']],
    ['dấu + mà giá trị giảm', { ...typical, yValues: ['+∞', '2', '-2', '+∞'] }, ['yValues[1]']],
    ['dấu − mà giá trị tăng', { ...typical, yValues: ['-∞', '-7/3', '13/6', '+∞'] }, ['yValues[2]']],
    ['mốc không tăng dần', { ...typical, xValues: ['-∞', '1/2', '0,25', '+∞'] }, ['xValues[2]']],
    ['vô cực nằm giữa', { ...typical, xValues: ['-∞', '+∞', '1', '2'] }, ['xValues[1]', 'xValues[2]', 'yValues[3]']],
    ['dấu + tại mốc', { ...typical, derivativeSigns: ['+', '+', '-', '0', '+'] }, ['derivativeSigns[1]']],
    ['f(1) = +∞', { ...HYPERBOLA, yValues: ['2', '+∞', '2'] }, ['yValues[1]', 'yValues[1]']],
    ['đạo hàm 0 nơi hàm không xác định', { ...HYPERBOLA, derivativeSigns: ['-', '0', '-'] }, ['derivativeSigns[1]']],
    ['thiếu giới hạn phải', { ...HYPERBOLA, yValues: ['2', '-∞ ||', '2'] }, ['yValues[1]']],
    ['tên cũ', { ...typical, extrema: [] }, ['extrema']],
    ['mốc nhấn không có', { ...typical, highlightColumn: 4 }, ['highlightColumn']],
    ['không có dữ liệu', {}, ['yValues', 'derivativeSigns', 'xValues']],
  ];
  for (const [name, input, expected] of cases) {
    assert.deepEqual(pathsOf(input), expected, name);
    const html = render(input as VariationTableViewProps);
    assert.match(html, /role="alert"/, name);
    assert.doesNotMatch(html, /<svg/, name);
  }
});

test('Hình đã vẽ: mũi tên đúng chiều, đúng khoảng, không chạm chữ; nhãn không bị cắt', () => {
  for (const [name, data] of Object.entries(SAMPLES)) {
    for (const theme of THEMES) {
      for (const frame of MEDIA) {
        for (const width of [560, 720]) {
          const drawing = readFigure(render({ ...data, ...frame, theme, width }));
          assert.deepEqual(checkDrawnFigure(variationTableProfile, data, drawing), [], `${name}/${theme}/${frame.medium}/${width}`);
        }
      }
    }
  }
});

test('Phép kiểm hình bắt được mũi tên vẽ ngược và mũi tên cắt chữ', () => {
  const drawing = readFigure(render(typical));
  const [first, ...rest] = drawing.segments;
  const flipped = { ...first, y1: first.y2, y2: first.y1 };
  const paths = (segments: typeof drawing.segments) =>
    checkDrawnFigure(variationTableProfile, typical, { ...drawing, segments }).map((issue) => issue.message);
  assert.match(paths([flipped, ...rest])[0], /Dấu "\+" nhưng mũi tên/);
  const value = drawing.boxes.find((box) => box.part === 'value')!;
  assert.match(paths([{ ...first, x1: value.x + 2, y1: value.y + 2 }, ...rest]).join(), /chạm chữ/);
  assert.match(paths(rest)[0], /Cần 3 mũi tên, hình có 2/);
});

test('Chữ không đè nhau và không dưới cỡ nhỏ nhất, kể cả bảng dài nhất ở khung hẹp', () => {
  const floors = { slide: 12, book: 11, video: 16 };
  for (const theme of THEMES) {
    for (const frame of MEDIA) {
      const svg = render({ ...LONGEST, ...frame, theme, width: 560, height: 210 });
      for (const [, size] of svg.matchAll(/font-size:([\d.]+)px/g)) assert.ok(+size >= floors[frame.medium], `${size}px`);
      const { boxes } = readFigure(svg);
      boxes.forEach((a, i) =>
        boxes.slice(i + 1).forEach((b) => {
          const x = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
          const y = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
          assert.ok(x <= 0.5 || y <= 0.5, `${theme}/${frame.medium}: "${a.text}" đè "${b.text}"`);
        }),
      );
    }
  }
});

test('Hàng đạo hàm gióng đúng mốc; hai cách ghi dấu cho cùng một bảng', () => {
  const full = readFigure(render(typical));
  const short = readFigure(render({ ...typical, derivativeSigns: ['+', '-', '+'] }));
  assert.deepEqual(short.boxes, full.boxes);
  const centers = (part: string) => full.boxes.filter((box) => box.part === part).map((box) => box.x + box.width / 2);
  const marks = centers('x-value');
  const zeros = centers('point-sign');
  assert.equal(zeros.length, 2);
  zeros.forEach((x, i) => assert.ok(Math.abs(x - marks[i + 1]) < 0.01));
  assert.deepEqual(full.boxes.filter((box) => box.part === 'sign').map((box) => box.text), ['+', '−', '+']);
});

test('Điểm không xác định: hai gạch qua cả hai hàng, giới hạn đứng hai bên; khoảng không xác định gạch chéo', () => {
  const barsOf = (svg: string) =>
    Array.from(
      svg.matchAll(/<g data-part="point-sign"><line stroke="[^"]*" stroke-width="[^"]*" x1="([\d.]+)" y1="([\d.]+)" x2="[\d.]+" y2="([\d.]+)"/g),
      (match) => match.slice(1).map(Number),
    );
  const svg = render(HYPERBOLA);
  const { boxes, height } = readFigure(svg);
  const [[x, from, to]] = barsOf(svg);
  assert.equal(to, height - 20);
  assert.ok(from < boxes.find((box) => box.part === 'sign')!.y);
  const values = boxes.filter((box) => box.part === 'value');
  assert.deepEqual(values.map((box) => box.text), ['2', '−∞', '+∞', '2']);
  assert.ok(values[1].x + values[1].width < x && values[2].x > x);

  const gap = render(GAP);
  assert.ok(gap.includes('data-part="undefined-interval"'));
  // f xác định tại ±1 nên hai gạch chỉ ở hàng đạo hàm.
  for (const [, , bottom] of barsOf(gap)) assert.ok(bottom < height - 60);
  assert.ok(render(typical).indexOf('undefined-interval') === -1);
});

test('Các phần hiện dần đúng như hồ sơ; mũi tên dài ra theo tiến trình', () => {
  for (const [milestone, parts] of Object.entries(variationTableProfile.reveal)) {
    assert.deepEqual([...visibleParts(render({ ...typical, progress: Number(milestone) / 100 }))].sort(), [...parts].sort(), milestone);
  }
  const lengthAt = (progress: number) => {
    const { x1, x2 } = readFigure(render({ ...typical, progress })).segments[0];
    return x2 - x1;
  };
  assert.ok(Math.abs(lengthAt(0.5) / lengthAt(1) - 0.5) < 1e-6);
});

test('Mô tả trợ năng nêu chiều biến thiên, cực trị và điểm không xác định', () => {
  assert.equal(
    variationTableProfile.describe(edge),
    'Bảng biến thiên. Hàm số f(x) đồng biến trên (−∞; 0) và (2; +∞); nghịch biến trên (0; 1) và (1; 2); ' +
      'đạt cực đại bằng −1 tại x = 0; đạt cực tiểu bằng 3 tại x = 2; không xác định tại x = 1 (giới hạn trái −∞, giới hạn phải +∞).',
  );
  assert.ok(render(edge).includes('aria-label="Bảng biến thiên. Hàm số f(x) đồng biến'));
});

test('Bảng dựng từ fastcalc khớp với bảng mẫu và qua mọi phép kiểm', () => {
  const adapt = (expression: string) => adaptVariationModelToProps(buildVariationModel(expression));
  assert.deepEqual(adapt('x^3-3*x'), typical);
  assert.deepEqual(adapt('(x^2-x+1)/(x-1)'), edge);
  for (const expression of ['x^4-2*x^2', '(2*x+1)/(x-1)', '1/x^2', 'x^3', 'sqrt(x^2-1)']) {
    assert.deepEqual(pathsOf(adapt(expression)), [], expression);
  }
});

test('Giá trị viết bằng chữ được đọc thành số và viết lại đúng chuẩn', () => {
  const numbers: Readonly<Record<string, number>> = {
    '-1': -1, '−7/3': -7 / 3, '0,5': 0.5, '1{,}5': 1.5, '-\\frac{1}{2}': -0.5, '2√3': 2 * Math.sqrt(3), '-\\infty': -Infinity,
    '\\frac{-1+\\sqrt{5}}{2}': (Math.sqrt(5) - 1) / 2, 'π/2': Math.PI / 2, '2^{-1}': 0.5, 'x²': NaN,
  };
  for (const [text, value] of Object.entries(numbers)) {
    const parsed = parseMathValue(text);
    if (Number.isNaN(value)) assert.equal(parsed, undefined);
    else assert.ok(parsed === value || Math.abs(parsed! - value) < 1e-12, `${text} → ${parsed}`);
  }
  assert.deepEqual(['m', '1/', ')', '\\sqrt{-1}', '∞-∞'].map(parseMathValue), Array(5).fill(undefined));
  assert.equal(toPlainMath("-\\frac{1}{2}f'(x) + 1.5"), '−1/2f′(x) + 1,5');
  assert.equal(toPlainMath('\\frac{-1+\\sqrt{5}}{2}'), '(−1+√5)/2');
  assert.equal(toLatexMath('-7/3'), '-\\dfrac{7}{3}');
  assert.equal(toLatexMath('1.5'), '1{,}5');
  assert.equal(formatNumberVi(-3.3300000001), '−3,33');
  // Khi không dùng KaTeX, mã LaTeX không được lộ ra hình.
  assert.doesNotMatch(markup(VariationTableView, LONGEST), /\\|sqrt|frac/);
});

test('Cột được nhấn và LaTeX trong giá trị', () => {
  assert.match(render({ ...typical, highlightColumn: 1 }), /data-part="highlight"[^>]*fill-opacity="0\.12"/);
  const html = render({ xValues: ['-\\infty', '\\frac{1}{2}', '+\\infty'], derivativeSigns: ['-', '+'], yValues: ['+\\infty', '-\\frac{1}{4}', '+\\infty'] });
  assert.ok(html.includes('class="katex"') && html.includes('mfrac'));
});
