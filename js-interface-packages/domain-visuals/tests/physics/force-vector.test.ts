import test from 'node:test';
import assert from 'node:assert/strict';
import { checkDrawnFigure } from '../../src/contracts/index.js';
import { ForceVectorView, forceVectorProfile, type ForceVectorData } from '../../src/index.js';
import { ForceVectorRenderer } from '../../src/renderers/index.js';
import { CANONICAL_TEMPLATE_SAMPLES } from '../../src/templates/index.js';
import { angleBetween, resultantOf, slidingInclineData, standardInclineForces, vectorLabel } from '../../src/physics/force-vector/model.js';
import { THEMES, assertCleanFigure, assertProfileHolds, markup, readFigure, rejectedPaths } from './read-figure.js';

const { typical, edge } = forceVectorProfile.samples;
const rejected = (input: unknown) => rejectedPaths(forceVectorProfile, input);
const SIX: ForceVectorData = {
  bodyLabel: 'Thùng hàng 25 kg',
  vectors: [
    { label: 'Trọng lực', symbolLatex: 'P', angleDeg: 270, magnitude: 245, unit: 'N' },
    { label: 'Phản lực', symbolLatex: 'N', angleDeg: 90, magnitude: 195, unit: 'N' },
    { label: 'Lực ma sát', symbolLatex: 'F_{\\text{ms}}', angleDeg: 180, magnitude: 40, unit: 'N' },
    { label: 'Lực kéo', symbolLatex: 'F_{\\text{k}}', angleDeg: 30, magnitude: 100, unit: 'N' },
    { label: 'Gia tốc', symbolLatex: 'a', angleDeg: 0, magnitude: 1.86, unit: 'm/s²' },
  ],
};

test('Hồ sơ sơ đồ lực đủ chín phần và khớp với chính nó', () => {
  assertProfileHolds(ForceVectorView, forceVectorProfile);
});

test('Lực sai hướng, sai thang hoặc thuộc tính lạ bị nêu đúng trường', () => {
  const [normal, weight, friction, acceleration] = edge.vectors!;
  const withVectors = (...vectors: object[]) => ({ inclineAngleDeg: 30, vectors });
  const cases: readonly (readonly [string, unknown, readonly string[]])[] = [
    ['không có gì để vẽ', {}, ['vectors']],
    ['góc nghiêng 90°', { inclineAngleDeg: 90 }, ['inclineAngleDeg']],
    ['độ lớn âm', { vectors: [{ label: 'F', angleDeg: 0, magnitude: -5 }] }, ['vectors[0].magnitude']],
    ['màu tự do', { vectors: [{ label: 'F', angleDeg: 0, magnitude: 5, color: '#f00' }] }, ['vectors[0].color']],
    ['trọng lực vuông góc với dốc', withVectors({ ...weight, angleDeg: 300 }), ['vectors[0].angleDeg']],
    ['phản lực thẳng đứng trên dốc', withVectors(weight, { ...normal, angleDeg: 90 }), ['vectors[1].angleDeg']],
    ['ma sát nằm ngang trên dốc', withVectors(weight, { ...friction, angleDeg: 0 }), ['vectors[1].angleDeg']],
    ['mũi tên 0,96 ghi 42,4 N cạnh 1,12 ghi 49 N', withVectors({ ...weight, magnitude: 1.12 }, { ...normal, magnitude: 1.2 }), ['vectors[1].magnitude']],
    ['gia tốc ngược hợp lực', withVectors(normal, weight, friction, { ...acceleration, angleDeg: 30 }), ['vectors[3].angleDeg']],
    ['lực cân bằng mà vẫn có gia tốc', withVectors(...standardInclineForces(30), acceleration), ['vectors[3].angleDeg']],
  ];
  for (const [name, input, paths] of cases) assert.deepEqual(rejected(input), paths, name);
});

test('Bộ lực dựng từ góc nghiêng cân bằng: N = P cos α, F = P sin α', () => {
  for (const angle of [5, 30, 45, 75]) {
    const data = { inclineAngleDeg: angle };
    assert.ok(resultantOf(data).magnitude < 1e-12);
    const [normal, , friction] = standardInclineForces(angle);
    assert.ok(Math.abs(friction.magnitude / normal.magnitude - Math.tan((angle * Math.PI) / 180)) < 1e-12);
  }
});

test('Mẫu trượt dốc khớp phép tính: a = g(sin α − μ cos α)', () => {
  const g = 9.8;
  const m = 5;
  const [normal, weight, friction, acceleration] = edge.vectors!;
  assert.ok(Math.abs(weight.magnitude - m * g) < 0.05);
  assert.ok(Math.abs(normal.magnitude - m * g * Math.cos(Math.PI / 6)) < 0.05);
  assert.ok(Math.abs(friction.magnitude - 0.2 * normal.magnitude) < 0.05);
  assert.ok(Math.abs(acceleration.magnitude - resultantOf(edge).magnitude / m) < 0.05);
  assert.ok(angleBetween(resultantOf(edge).angleDeg, 210) < 1);
});

test('Hình vẽ đúng góc, đúng tỉ lệ, chữ không đè và không tràn ở mọi theme và môi trường', () => {
  const samples: readonly ForceVectorData[] = [
    typical,
    edge,
    SIX,
    { inclineAngleDeg: 10, bodyLabel: 'm = 2,5 kg' },
    { inclineAngleDeg: 30 },
    { inclineAngleDeg: 60 },
    { vectors: [{ label: 'F', angleDeg: 30, magnitude: 10 }] },
    { vectors: [{ label: 'F₁', angleDeg: 0, magnitude: 30 }, { label: 'F₂', angleDeg: 0, magnitude: 3 }] },
  ];
  for (const sample of samples) assertCleanFigure(ForceVectorView, forceVectorProfile, sample);
});

test('Phép đo hình bắt được mũi tên bị kéo dài và mặt nghiêng sai góc', () => {
  const drawing = readFigure(markup(ForceVectorView, edge));
  const change = (part: string, edit: (segment: (typeof drawing.segments)[number]) => object) =>
    checkDrawnFigure(forceVectorProfile, edge, {
      ...drawing,
      segments: drawing.segments.map((segment) => (segment.part === part ? { ...segment, ...edit(segment) } : segment)),
    }).map(({ path }) => path);
  // Hình cũ kéo mọi mũi tên ngắn hơn 30 px lên 30 px.
  assert.deepEqual(
    change('force', (s) => {
      const length = Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
      const k = Math.max(1, 34 / length);
      return { x2: s.x1 + (s.x2 - s.x1) * k, y2: s.y1 + (s.y2 - s.y1) * k };
    }),
    ['force[2]'],
  );
  assert.deepEqual(change('incline', (s) => ({ y2: s.y2 - 20 })), ['incline']);
});

test('Hợp lực của hai lực có hình bình hành; ba lực cân bằng thì không có hợp lực', () => {
  const svg = markup(ForceVectorView, { ...typical, latexMode: 'svg-foreign-object' });
  assert.ok(svg.includes('dv-katex'));
  assert.ok(svg.includes('stroke-dasharray="4 4"'), 'Thiếu nét dựng hình bình hành');
  assert.ok(svg.includes('stroke-dasharray="6 4"'), 'Thiếu hợp lực');
  const { segments } = readFigure(svg);
  const [f1, f2] = segments.filter(({ part }) => part === 'force');
  const sum = segments.find(({ part }) => part === 'resultant')!;
  const lengthOf = (s: typeof sum) => Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
  assert.ok(Math.abs(lengthOf(sum) - Math.hypot(lengthOf(f1), lengthOf(f2))) < 3);
  assert.doesNotMatch(markup(ForceVectorView, { inclineAngleDeg: 30, showResultant: true }), /data-part="resultant"/);
});

test('Nhãn: có số thì ghi độ lớn, không có số thì ghi vectơ; dấu thập phân là dấu phẩy', () => {
  assert.equal(vectorLabel(edge.vectors![0]), 'N = 42,4 N');
  assert.equal(vectorLabel({ label: 'Lực kéo', symbolLatex: 'F_{\\text{k}}', angleDeg: 0, magnitude: 1.5 }), '\\vec{F}_{\\text{k}}');
  assert.equal(vectorLabel({ label: 'F', angleDeg: 0, magnitude: 1.5, unit: 'N' }), 'F = 1,5 N');
  assert.equal(vectorLabel({ label: 'Lực đẩy', angleDeg: 0, magnitude: 1 }), 'Lực đẩy');
  assert.match(forceVectorProfile.describe(edge), /mặt phẳng nghiêng 30 độ.*Phản lực N bằng 42,4 N, vuông góc với mặt nghiêng/);
});

test('ForceVectorRenderer không sinh số hỏng ở mọi tiến trình', () => {
  for (const data of [typical, edge]) {
    for (const progress of [0, 0.1, 0.5, 1]) {
      const html = markup(ForceVectorRenderer, { ...data, progress });
      assert.match(html, /<svg/);
      assert.doesNotMatch(html, /NaN|Infinity|undefined/);
    }
  }
});

test('K2-18: trên mặt nghiêng, thành phần lực vuông góc với mặt phải cân bằng', () => {
  const force = (label: string, angleDeg: number, magnitude: number) => ({ label, angleDeg, magnitude });
  assert.deepEqual(
    rejected({ inclineAngleDeg: 30, vectors: [force('Trọng lực', 270, 10), force('Phản lực', 120, 20), force('Lực ma sát', 210, 30)] }),
    ['vectors'],
  );
});

test('K2-03, K2-25: mẫu template sơ đồ lực đúng hợp đồng, đúng mặt nghiêng 30° của tiêu đề', () => {
  const { domainPayload } = CANONICAL_TEMPLATE_SAMPLES['physics-force-diagram'];
  assert.deepEqual(rejected(domainPayload), []);
  const data = domainPayload as ForceVectorData;
  assert.equal(data.inclineAngleDeg, 30);
  assert.deepEqual(data.vectors!.map(({ valueLabel }) => valueLabel), ['42,4', '49,0', '8,5', '3,2']);
  // Đúng khổ và phương tiện mà ba studio dựng mẫu này.
  for (const [medium, width, height] of [['video', 460, 260], ['book', 360, 250], ['slide', 460, 320]] as const) {
    for (const theme of THEMES) {
      const drawing = readFigure(markup(ForceVectorView, { ...data, theme, medium, width, height, latexMode: 'svg-foreign-object' }));
      assert.deepEqual(checkDrawnFigure(forceVectorProfile, data, drawing), [], `${theme}/${medium}`);
    }
  }
});

test('Mặt nghiêng dốc tới 75° vẫn nằm trọn trong khung ở khổ ba studio dựng', () => {
  for (const angle of [45, 60, 75]) {
    const data = slidingInclineData(angle);
    for (const [medium, width, height] of [['video', 460, 260], ['book', 360, 250], ['slide', 460, 320]] as const) {
      const drawing = readFigure(markup(ForceVectorView, { ...data, medium, width, height, latexMode: 'svg-foreign-object' }));
      assert.deepEqual(checkDrawnFigure(forceVectorProfile, data, drawing), [], `${angle}°/${medium}`);
    }
  }
});
