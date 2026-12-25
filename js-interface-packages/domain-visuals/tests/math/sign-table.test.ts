import test from 'node:test';
import assert from 'node:assert/strict';
import { checkDomainVisualData, checkDrawnFigure, validateDomainVisualProfile } from '../../src/contracts/index.js';
import { SignTableView, signTableProfile, type SignTableData, type SignTableViewProps } from '../../src/index.js';
import { MEDIA, THEMES, markup, readFigure, visibleParts } from './read-figure.js';

const { typical, edge } = signTableProfile.samples;
const render = (props: SignTableViewProps) => markup(SignTableView, { latexMode: 'svg-foreign-object', ...props });
const pathsOf = (input: unknown) => {
  const result = checkDomainVisualData(signTableProfile, input);
  return result.ok ? [] : result.issues.map((issue) => issue.path);
};

const ONE: SignTableData = { xValues: ['-∞', '1', '+∞'], rows: [{ label: 'x - 1', signs: ['-', '+'], boundaries: ['0'] }] };
const UNDEFINED: SignTableData = {
  xValues: ['-∞', '-1', '1', '+∞'],
  rows: [{ label: '\\sqrt{x^2-1}', signs: ['+', '||', '+'], boundaries: ['0', '0'] }],
};
const LONGEST: SignTableData = {
  xValues: ['-∞', '-\\sqrt{3}', '-1.25', '0', '0,5', '\\sqrt{3}', '\\frac{17}{6}', '+∞'],
  rows: [
    { label: 'x^2 - 3', signs: ['+', '-', '-', '-', '-', '+', '+'], boundaries: ['0', '', '', '', '0', ''] },
    { label: '(x + 1,25)(6x - 17)', signs: ['+', '+', '-', '-', '-', '-', '+'], boundaries: ['', '0', '', '', '', '0'] },
    { label: 'x(2x - 1)', signs: ['+', '+', '+', '-', '+', '+', '+'], boundaries: ['', '', '0', '0', '', ''], role: 'denominator' },
    {
      label: '\\frac{(x^2 - 3)(x + 1,25)(6x - 17)}{x(2x - 1)}',
      signs: ['+', '-', '+', '-', '+', '-', '+'],
      boundaries: ['0', '0', '||', '||', '0', '0'],
      role: 'result',
    },
  ],
};
const SAMPLES = { typical, edge, ONE, UNDEFINED, LONGEST };

test('Hồ sơ bảng xét dấu đủ và khớp với chính nó', () => {
  assert.deepEqual(validateDomainVisualProfile(signTableProfile), []);
  for (const [name, data] of Object.entries(SAMPLES)) assert.deepEqual(pathsOf(data), [], name);
});

test('Dấu tính lại từ nhân tử: dữ liệu sai bị nêu đúng ô và không vẽ', () => {
  const row = (index: number, change: object) => ({
    ...typical,
    rows: typical.rows.map((item, i) => (i === index ? { ...item, ...change } : item)),
  });
  const named = (signs: readonly string[], coefficients = [1, 0, -4]) => ({
    xValues: ['-∞', '-2', '2', '+∞'],
    rows: [{ label: 'g(x)', signs, expression: { factors: [{ coefficients }] } }],
  });
  const cases: readonly (readonly [string, unknown, readonly string[]])[] = [
    ['năm dấu khi đã khai boundaries', row(0, { boundaries: ['0', ''] }), ['rows[0].signs[1]', 'rows[0].signs']],
    ['thiếu một dấu', row(0, { signs: ['-', '0', '+', '+'] }), ['rows[0].signs']],
    ['ngược dấu nhân tử', row(0, { signs: ['+', '0', '-', '-', '-'] }), ['rows[0].signs[0]', 'rows[0].signs[2]', 'rows[0].signs[4]', 'rows[0].signs[3]', 'rows[2].signs[0]', 'rows[2].signs[2]', 'rows[2].signs[4]']],
    ['nghiệm sai chỗ', { ...typical, xValues: ['-∞', '2', '3', '+∞'] }, ['rows[0].signs[0]', 'rows[0].signs[1]']],
    ['đổi dấu không qua số 0', row(0, { signs: ['-', '-', '+', '+', '+'] }), ['rows[0].signs[1]', 'rows[0].signs[1]', 'rows[2].signs[1]']],
    ['tích sai', signTableProfile.samples.invalid.input, ['rows[2].signs[2]']],
    ['f(x) không khai là kết quả', row(2, { role: undefined }), ['rows[2].label']],
    ['mẫu bằng 0 mà ghi 0', { ...ONE, rows: [{ ...ONE.rows[0], role: 'denominator' }, { label: 'f(x)', signs: ['-', '+'], boundaries: ['0'], role: 'result' }] }, ['rows[1].boundaries[0]']],
    ['biểu thức khai riêng', named(['+', '0', '+', '0', '+']), ['rows[0].signs[2]']],
    ['dòng kết quả đứng đầu', row(0, { role: 'result' }), ['rows[0].role']],
    ['tên lạ', row(0, { color: 'red' }), ['rows[0].color']],
  ];
  for (const [name, input, expected] of cases) {
    assert.deepEqual(pathsOf(input), expected, name);
    const html = render(input as SignTableViewProps);
    assert.match(html, /role="alert"/, name);
    assert.doesNotMatch(html, /<svg/, name);
  }
  assert.deepEqual(pathsOf(named(['+', '0', '-', '0', '+'])), []);
});

test('Nghiệm vô tỉ, căn thức và hàm lượng giác được tính lại đúng', () => {
  const single = (label: string, xValues: readonly string[], signs: readonly string[]) => pathsOf({ xValues, rows: [{ label, signs }] });
  assert.deepEqual(single('x^2 - 2', ['-∞', '-√2', '√2', '+∞'], ['+', '0', '-', '0', '+']), []);
  assert.deepEqual(single('\\sqrt{x} - 2', ['0', '4', '+∞'], ['-', '0', '+']), []);
  assert.deepEqual(single('\\sin x', ['0', 'π', '2π'], ['+', '0', '-']), []);
  assert.deepEqual(single('\\frac{x-1}{x}', ['-∞', '0', '1', '+∞'], ['+', '||', '-', '0', '+']), []);
  assert.deepEqual(single('(x-1)^2', ['-∞', '1', '+∞'], ['+', '0', '+']), []);
  assert.deepEqual(single('x^2 - 2', ['-∞', '-√2', '+∞'], ['+', '0', '-']), ['rows[0].signs[2]']);
});

test('Hình đã vẽ: dấu đứng giữa khoảng, số 0 đúng mốc, chữ không đè và không dưới cỡ nhỏ nhất', () => {
  const floors = { slide: 12, book: 11, video: 16 };
  for (const [name, data] of Object.entries(SAMPLES)) {
    for (const theme of THEMES) {
      for (const frame of MEDIA) {
        const svg = render({ ...data, ...frame, theme, width: 560 });
        const where = `${name}/${theme}/${frame.medium}`;
        const drawing = readFigure(svg);
        assert.deepEqual(checkDrawnFigure(signTableProfile, data, drawing), [], where);
        for (const [, size] of svg.matchAll(/font-size:([\d.]+)px/g)) assert.ok(+size >= floors[frame.medium], `${where}: ${size}px`);
        drawing.boxes.forEach((a, i) =>
          drawing.boxes.slice(i + 1).forEach((b) => {
            const x = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
            const y = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
            assert.ok(x <= 0.5 || y <= 0.5, `${where}: "${a.text}" đè "${b.text}"`);
          }),
        );
      }
    }
  }
});

test('Phép kiểm hình bắt được dấu vẽ sai chỗ', () => {
  const drawing = readFigure(render(typical));
  const boxes = drawing.boxes.map((box) => (box.part === 'point-sign' ? { ...box, x: box.x + 9 } : box));
  assert.ok(checkDrawnFigure(signTableProfile, typical, { ...drawing, boxes }).some(({ path }) => path === 'point-sign[0]'));
});

test('Các dòng sáng dần theo tiến trình, đủ phần ở mọi mốc như hồ sơ', () => {
  for (const [milestone, parts] of Object.entries(signTableProfile.reveal)) {
    assert.deepEqual([...visibleParts(render({ ...typical, progress: Number(milestone) / 100 }))].sort(), [...parts].sort());
  }
  const opacities = (progress: number) => Array.from(render({ ...typical, progress }).matchAll(/<g opacity="([\d.]+)"/g), (m) => +m[1]);
  assert.deepEqual(opacities(0), [0.25, 0.25, 0.25]);
  assert.deepEqual(opacities(1 / 3), [1, 0.25, 0.25]);
  assert.deepEqual(opacities(1), [1, 1, 1]);
});

test('Mô tả trợ năng đọc ra tập nghiệm; chữ thường không lộ mã LaTeX', () => {
  assert.equal(signTableProfile.describe(typical), 'Bảng xét dấu. f(x) dương trên (−∞; 1) và (3; +∞); âm trên (1; 3); bằng 0 tại x = 1 và x = 3.');
  assert.doesNotMatch(markup(SignTableView, LONGEST), /\\|sqrt|frac/);
});
