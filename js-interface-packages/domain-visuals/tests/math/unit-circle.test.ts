import test from 'node:test';
import assert from 'node:assert/strict';
import { checkDomainVisualData, checkDrawnFigure, validateDomainVisualProfile } from '../../src/contracts/index.js';
import { UnitCircleView, unitCircleProfile, type UnitCircleViewProps } from '../../src/index.js';
import { UnitCircleRenderer } from '../../src/renderers/index.js';
import { assertCleanText, MEDIA, THEMES, markup, readFigure, visibleParts } from './read-figure.js';

const render = (props: UnitCircleViewProps) => markup(UnitCircleView, { latexMode: 'svg-foreign-object', ...props });
const pathsOf = (input: unknown) => {
  const result = checkDomainVisualData(unitCircleProfile, input);
  return result.ok ? [] : result.issues.map((issue) => issue.path);
};
const { typical, edge } = unitCircleProfile.samples;

test('Hồ sơ đường tròn đơn vị đủ và khớp với chính nó', () => {
  assert.deepEqual(validateDomainVisualProfile(unitCircleProfile), []);
});

test('Dữ liệu sai nêu đúng trường và không vẽ', () => {
  const cases: readonly (readonly [unknown, string])[] = [
    [{ angleDeg: 45, angleLabel: '\\frac{\\pi}{3}' }, 'angleLabel'],
    [{ angleDeg: 30, angleLabel: '\\alpha = 60°' }, 'angleLabel'],
    [{ angleDeg: Number.NaN }, 'angleDeg'],
    [{ angleDeg: 30, color: 'red' }, 'color'],
    [{ angleDeg: 30, specialAngles: [0, 'a'] }, 'specialAngles[1]'],
  ];
  for (const [input, path] of cases) {
    assert.deepEqual(pathsOf(input), [path]);
    const html = render(input as UnitCircleViewProps);
    assert.match(html, /role="alert"/);
    assert.doesNotMatch(html, /<svg/);
  }
  for (const angleLabel of ['\\frac{\\pi}{4}', 'π/4', '45°', '\\alpha']) assert.deepEqual(pathsOf({ angleDeg: 45, angleLabel }), [], angleLabel);
  assert.deepEqual(pathsOf({ angleDeg: -45, angleLabel: '-\\frac{\\pi}{4}' }), []);
});

test('Trên hình, bán kính, cos, sin, tan đúng góc, dấu và độ dài ở cả bốn góc phần tư', () => {
  for (const angleDeg of [0, 30, 45, 58, 90, 120, 135, 180, 210, 270, 300, 330, -45, 390]) {
    const data = { angleDeg, showTan: true, showCotAxis: true };
    const svg = render(data);
    assert.deepEqual(checkDrawnFigure(unitCircleProfile, data, readFigure(svg)), [], `${angleDeg}°`);
    const segment = (part: string) => readFigure(svg).segments.find((item) => item.part === part)!;
    const radius = segment('radius');
    const rad = (angleDeg * Math.PI) / 180;
    const R = Math.hypot(radius.x2 - radius.x1, radius.y2 - radius.y1);
    // Trục y của SVG hướng xuống: sin dương nghĩa là M nằm phía trên tâm.
    assert.ok(Math.abs((radius.x2 - radius.x1) / R - Math.cos(rad)) < 1e-6, `cos ${angleDeg}`);
    assert.ok(Math.abs((radius.y1 - radius.y2) / R - Math.sin(rad)) < 1e-6, `sin ${angleDeg}`);
  }
});

test('Đoạn tang quá dài được cắt và đánh dấu là đã cắt, không vẽ sai độ dài', () => {
  const svg = render({ angleDeg: 80, showTan: true });
  const parts = visibleParts(svg);
  assert.ok(parts.has('tan-clipped') && !parts.has('tan'));
  const short = visibleParts(render({ angleDeg: 120, showTan: true }));
  assert.ok(short.has('tan') && !short.has('tan-clipped'));
});

test('Giá trị viết đúng kiểu sách giáo khoa: dạng đúng, dấu phẩy, tan 90° không xác định', () => {
  const read = (angleDeg: number) => render({ angleDeg, showTan: true });
  assert.match(read(120), /cos θ = −1\/2</);
  assert.match(read(120), /sin θ = √3\/2 ≈ 0,866</);
  assert.match(read(120), /tan θ = −√3 ≈ −1,732</);
  assert.match(read(90), /tan θ không xác định</);
  assert.match(read(90), /cos θ = 0</);
  assert.match(read(50), /cos θ ≈ 0,643</);
  assert.doesNotMatch(read(50), />[^<]*\d\.\d[^<]*<\/text>/);
});

test('Mọi phần trong kế hoạch hiện đúng ở từng mốc; vẽ sạch ở 4 theme và 3 phương tiện', () => {
  for (const progress of [0, 0.25, 0.75, 1]) {
    const html = render({ ...typical, progress });
    assert.doesNotMatch(html, /NaN|Infinity|undefined/);
  }
  for (const theme of THEMES) {
    for (const media of MEDIA) {
      for (const data of [typical, edge, { angleDeg: 330, showTan: true, showCotAxis: true, pointLabel: 'M' }]) {
        const svg = render({ ...data, theme, ...media });
        assertCleanText(svg, media.medium, `${theme} ${media.medium} ${data.angleDeg}`);
      }
    }
  }
});

test('Bộ vẽ lõi dùng chung nhận đủ tùy chọn', () => {
  const html = markup(UnitCircleRenderer, { angleDeg: 45, showCotAxis: true, angleLabel: 'π/4', pointLabel: 'M' });
  assert.match(html, /cot θ = 1</);
  assert.match(html, /π\/4/);
  assert.match(html, />M</);
});

test('rev-120 K1-13: tọa độ ở nhãn điểm M phải là (cos θ; sin θ)', () => {
  assert.deepEqual(pathsOf({ angleDeg: 60, pointLabel: 'M(\\frac{\\sqrt{3}}{2}; \\frac{1}{2})' }), ['pointLabel']);
  assert.deepEqual(pathsOf({ angleDeg: 60, pointLabel: 'M(\\frac{1}{2}, \\frac{\\sqrt{3}}{2})' }), ['pointLabel']);
  for (const pointLabel of ['M(\\frac{1}{2}; \\frac{\\sqrt{3}}{2})', 'M', 'M(cos α; sin α)', 'M(0,5; 0,866)']) {
    assert.deepEqual(pathsOf({ angleDeg: 60, pointLabel }), [], pointLabel);
  }
});

test('rev-120 K1-22: nhãn M không sát nét trục', () => {
  for (const angleDeg of [90, 180, 270, 0]) {
    const svg = render({ angleDeg, pointLabel: 'M', width: 480, height: 460 });
    const { boxes } = readFigure(svg);
    const label = boxes.find((box) => box.part === 'point-label')!;
    const size = Number(/font-size:([\d.]+)px/.exec(svg)![1]);
    const [, cx, cy] = /data-part="circle" cx="([\d.]+)" cy="([\d.]+)"/.exec(svg)!.map(Number);
    const clearOfVertical = label.x >= cx + size * 0.3 || label.x + label.width <= cx - size * 0.3;
    const clearOfHorizontal = label.y >= cy + size * 0.3 || label.y + label.height <= cy - size * 0.3;
    assert.ok(clearOfVertical && clearOfHorizontal, `${angleDeg}: ${JSON.stringify(label)} trục ${cx},${cy}`);
  }
});
