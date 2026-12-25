/** Nội dung truyền vào hợp đồng: dạng dữ liệu, mục con, trường của từng studio, quy tắc khoa học. */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as contracts from '../src/contracts/index.js';
import type { ContractIssue, DomainVisualProfile, ScienceRule, TemplateProfile } from '../src/contracts/index.js';
import {
  ACCEPTED_BOOK,
  ACCEPTED_SLIDE,
  ACCEPTED_VIDEO,
  SLIDE_REACTION,
} from './contracts-content.types.js';

const { MEDIUMS, TEMPLATE_IDS, checkDomainVisualData, checkTemplateProps, templateFieldNames } = contracts;
const paths = (issues: readonly ContractIssue[]) => issues.map((issue) => issue.path);
const raw = String.raw;

test('A1: năng lượng hoạt hóa tính từ mức chất đầu, không phải mức tuyệt đối của đỉnh', () => {
  assert.deepEqual(checkTemplateProps('slide', 'chemistry-reaction', SLIDE_REACTION), []);
  // Dữ liệu cũ: 158 và 122 là mức tuyệt đối, nhãn vẫn ghi 83.
  const absolute = { ...SLIDE_REACTION.energyProfile, activationEnergy: 158, catalyzedActivationEnergy: 122 };
  assert.deepEqual(paths(checkTemplateProps('slide', 'chemistry-reaction', { ...SLIDE_REACTION, energyProfile: absolute })), [
    'energyProfile.activationEnergy',
  ]);
  // Đỉnh không thể thấp hơn sản phẩm.
  const sunken = { reactantsEnergy: 20, productsEnergy: 90, activationEnergy: 50 };
  assert.deepEqual(paths(checkTemplateProps('slide', 'chemistry-reaction', { ...SLIDE_REACTION, energyProfile: sunken })), [
    'energyProfile.activationEnergy',
  ]);
});

test('A2: bắt LaTeX trần trong trường chữ, dấu % và chữ thường trần trong trường LaTeX', () => {
  const derivation = { title: 'Đạo hàm hàm hợp', steps: [{ latex: 'u = g(x)' }] };
  const chain = raw`(f \circ g)'(x) = f'(g(x)) \cdot g'(x)`;
  assert.deepEqual(paths(checkTemplateProps('slide', 'step-derivation', { ...derivation, conclusion: chain })), ['conclusion']);
  assert.deepEqual(checkTemplateProps('slide', 'step-derivation', { ...derivation, conclusion: `$${chain}$` }), []);

  const example = (latex: string) => checkTemplateProps('video', 'worked-example', { title: 'Bayes', problem: 'Tính.', steps: [{ latex }] });
  assert.deepEqual(paths(example('P(D | +) = 1/3 ≈ 33.3%')), ['steps[0].latex']);
  assert.deepEqual(example(raw`P(D \mid +) = 1/3 \approx 33.3\%`), []);

  const molecule = (formulaLatex: string) =>
    checkTemplateProps('slide', 'chemistry-molecular', { title: 'Ethanol', atoms: [{ id: 'o', element: 'O', x: 1, y: 2 }], formulaLatex });
  assert.deepEqual(paths(molecule('C₂H₅OH · M = 46.07 g/mol')), ['formulaLatex']);
  assert.deepEqual(paths(molecule(raw`P(A) \ge 0 với mọi A`)), ['formulaLatex']);
  for (const good of [
    raw`\mathrm{C_2H_5OH}`,
    raw`\triangle ABC \sim \triangle DEF`,
    raw`abc \le 1`,
    raw`P(A) \ge 0 \quad \text{với mọi } A \in \mathcal{F}`,
    raw`\begin{cases} x & \text{nếu } x > 0 \\ 0 & \text{còn lại} \end{cases}`,
    raw`\ce{HO- + CH3Br -> CH3OH + Br-}`,
    raw`\operatorname{rank}(A) = \dim V`,
    raw`F_{\text{ms}} = \mu_k N`,
  ]) {
    assert.deepEqual(molecule(good), [], good);
  }
  // Trong đoạn `$…$` của trường chữ, dấu % trần cũng làm mất phần sau.
  assert.deepEqual(paths(checkTemplateProps('slide', 'step-derivation', { ...derivation, conclusion: 'Đạt $33.3%$.' })), ['conclusion']);
  // Mã nguồn được chứa dấu gạch chéo ngược.
  assert.deepEqual(checkTemplateProps('book', 'code-walkthrough', { title: 'x', anchorId: 'a', code: "print('\\n')" }), []);
});

test('A2: ký tự Hy Lạp, dấu nhân và khai báo cột của bảng là công thức hợp lệ', () => {
  const step = (latex: string) => checkTemplateProps('slide', 'step-derivation', { title: 'Lực', steps: [{ latex }] });
  for (const good of ['F = μN', 'a = g(sin α - μ cos α)'.replace(/sin|cos/g, (name) => `\\${name}`), '3 × 4 ÷ 2', raw`\begin{array}{ccc} 1 & 2 & 3 \end{array}`]) {
    assert.deepEqual(step(good), [], good);
  }
  assert.deepEqual(paths(step('F với N')), ['steps[0].latex']);
});

test('A2: seriesIndex chỉ nhận số nguyên từ 1 đến 6', () => {
  const analysis = (seriesIndex: number) =>
    checkTemplateProps('slide', 'function-analysis', {
      title: 'Khảo sát',
      fastCalcExpression: 'x^2',
      formulaTerms: [{ id: 'a', symbolLatex: 'a', title: 'Hệ số', detail: 'Hệ số bậc hai', seriesIndex }],
    });
  assert.deepEqual(analysis(1), []);
  for (const wrong of [0, 7, 1.5]) assert.deepEqual(paths(analysis(wrong)), ['formulaTerms[0].seriesIndex']);
});

test('A1: xúc tác phải làm giảm năng lượng hoạt hóa', () => {
  const energyProfile = { ...SLIDE_REACTION.energyProfile, activationEnergy: 83, catalyzedActivationEnergy: 122 };
  assert.deepEqual(paths(checkTemplateProps('slide', 'chemistry-reaction', { ...SLIDE_REACTION, energyProfile })), [
    'energyProfile.catalyzedActivationEnergy',
  ]);
});

test('Slide key-takeaway-quote không có tiêu đề; các template khác vẫn bắt buộc', () => {
  assert.deepEqual(checkTemplateProps('slide', 'key-takeaway-quote', { quote: 'Đạo hàm là tốc độ thay đổi.' }), []);
  assert.deepEqual(paths(checkTemplateProps('slide', 'key-takeaway-quote', { title: 'Ý chính', quote: 'Câu.' })), ['title']);
  assert.deepEqual(paths(checkTemplateProps('video', 'key-takeaway-quote', { quote: 'Câu.' })), ['title']);
});

test('A3: dữ liệu hiện có vẫn viết được, không phải bịa nhãn', () => {
  for (const [medium, accepted] of [['video', ACCEPTED_VIDEO], ['slide', ACCEPTED_SLIDE], ['book', ACCEPTED_BOOK]] as const) {
    for (const [id, props] of Object.entries(accepted)) {
      assert.deepEqual(checkTemplateProps(medium, id as contracts.TemplateId, props), [], `${medium}/${id}`);
    }
  }
  const chart = (series: unknown) => paths(checkTemplateProps('video', 'data-story-chart', { title: 'x', chart: { categories: ['a'], series } }));
  assert.deepEqual(chart([{ values: [1] }]), []);
  assert.deepEqual(chart([{ values: [1] }, { label: 'B', values: [2] }]), ['chart.series[0].label']);
});

test('A4: trường bắt buộc khai theo từng studio; tên dành sẵn tách khỏi thuộc tính của template', () => {
  const { TEMPLATE_RESERVED_FIELDS: reserved } = contracts;
  let count = 0;
  for (const id of TEMPLATE_IDS) {
    for (const medium of MEDIUMS) {
      const { required, optional, anyOf } = templateFieldNames(medium, id);
      const names: readonly string[] = [...required, ...optional];
      const waiting: readonly string[] = (reserved[id] as Partial<Record<string, readonly string[]>>)[medium] ?? [];
      assert.deepEqual(names.filter((name) => waiting.includes(name)), [], `${medium}/${id}`);
      assert.deepEqual(anyOf.filter((name) => !names.includes(name)), [], `${medium}/${id}`);
      count += waiting.length;
    }
  }
  assert.ok(count > 150, `Mới có ${count} tên dành sẵn`);
  for (const [medium, id, name] of [
    ['book', 'visual-spotlight', 'annotations'],
    ['book', 'code-walkthrough', 'language'],
    ['book', 'code-walkthrough', 'codeNotes'],
    ['book', 'physics-experiment-lab', 'conclusion'],
    ['video', 'data-story-chart', 'insight'],
    ['slide', 'function-analysis', 'formulaLatex'],
  ] as const) {
    assert.ok(!(templateFieldNames(medium, id).required as readonly string[]).includes(name), `${medium}/${id}.${name}`);
  }
  const [issue] = checkTemplateProps('video', 'data-story-chart', {
    title: 'x',
    chart: { categories: ['a'], series: [{ values: [1] }] },
    insight: 'x',
  });
  assert.equal(issue.path, 'insight');
  assert.match(issue.message, /dành sẵn/);
});

test('A5: kiểm mục con, coi false là thiếu, nguồn và đích đi thành cặp', () => {
  assert.deepEqual(
    paths(checkTemplateProps('slide', 'system-architecture', { title: 'x', layers: [{ label: 'Front-End', highlight: true }] })),
    ['layers[0].label', 'layers[0].highlight', 'layers[0]'],
  );
  assert.deepEqual(
    paths(checkTemplateProps('slide', 'physics-force-diagram', {
      title: 'x',
      quantities: [{ symbolLatex: 'm', meaning: 'Khối lượng' }],
      forceDiagram: { vectors: [{ label: 'Trọng lực', angleDeg: '270', magnitude: 1 }] },
    })),
    ['forceDiagram.vectors[0].angleDeg'],
  );
  const trace = (props: object) => paths(checkTemplateProps('slide', 'algorithm-trace', { title: 'x', ...props }));
  assert.deepEqual(trace({ fastGraphDemo: false }), ['traceTable']);
  assert.deepEqual(trace({ fastGraphDemo: true }), []);
  assert.deepEqual(trace({ fastGraphSource: 'A' }), ['fastGraphTarget']);
  assert.deepEqual(trace({ fastGraphSource: 'A', fastGraphTarget: 'F' }), []);
  // Dữ liệu của hình được kiểm bằng schema của chính hình đó.
  assert.deepEqual(trace({ traceTable: { columns: ['i'] } }), ['traceTable']);
});

const DERIVATION: TemplateProfile<'video', 'step-derivation'> = {
  id: 'step-derivation',
  medium: 'video',
  purposeVi: 'Thấy vì sao quy tắc hàm hợp đúng.',
  rules: { enterFrames: 30, holdFrames: 60, exitFrames: 15, reducedMotion: 'final-frame' },
  fields: { steps: 'Các bước biến đổi', conclusion: 'Công thức thu được' },
  capacity: {
    title: { characters: { min: 4, ideal: 24, max: 40 } },
    subtitle: { characters: { min: 4, ideal: 40, max: 80 } },
    steps: { items: { min: 1, ideal: 3, max: 4 }, characters: { min: 4, ideal: 40, max: 60 } },
    conclusion: { characters: { min: 4, ideal: 30, max: 50 } },
  },
  overflow: { strategy: 'split', noteVi: 'Quá bốn bước thì chia hai cảnh.' },
  focalPoint: { field: 'conclusion', reasonVi: 'Kết quả là điều cần nhớ.' },
  layout: 'focus',
  samples: {
    typical: { title: 'Đạo hàm của hàm hợp', steps: ['Đặt gia số trung gian', 'Nhân và chia cho gia số'], conclusion: 'Tích hai đạo hàm' },
    shortest: { title: 'Hàm hợp', steps: ['Đặt gia số'] },
    longest: { title: 'x'.repeat(38), steps: Array.from({ length: 4 }, (_, i) => `${i}${'x'.repeat(58)}`), conclusion: 'x'.repeat(49) },
  },
  docs: { mdx: 'x', jsx: '<VideoStepDerivationScene />' },
};

test('A6: sức chứa khai đủ, ba mẫu khác nhau và chạm hai đầu của sức chứa', () => {
  const { validateTemplateProfile } = contracts;
  assert.deepEqual(validateTemplateProfile(DERIVATION), []);
  const { conclusion: _, ...noConclusion } = DERIVATION.capacity;
  assert.deepEqual(
    paths(validateTemplateProfile({ ...DERIVATION, capacity: { ...noConclusion, steps: { items: { min: 1, ideal: 3, max: 4 } } } })),
    ['capacity.steps.characters', 'capacity.conclusion'],
  );
  const same = DERIVATION.samples.typical;
  assert.deepEqual(paths(validateTemplateProfile({ ...DERIVATION, samples: { typical: same, shortest: same, longest: same } })), [
    'samples.shortest',
    'samples.longest',
    'samples.shortest.title',
    'samples.shortest.steps', // số mục
    'samples.shortest.steps', // ký tự
    'samples.shortest.conclusion',
    'samples.longest.title',
    'samples.longest.steps',
    'samples.longest.steps',
    'samples.longest.conclusion',
  ]);
});

test('A8: từ chối khóa lạ, tách đường cong với đường gấp khúc, tính lại dấu từ biểu thức', () => {
  const { expectKnownKeys, checkPlotSeries, checkSigns } = contracts;
  const issues: ContractIssue[] = [];
  assert.equal(expectKnownKeys(issues, { from: 'S', to: 'A', label: '2' }, 'edges[0]', ['from', 'to', 'weight']), false);
  assert.deepEqual(paths(issues), ['edges[0].label']);

  const bend = [{ x: -2, y: 2 }, { x: 0, y: 0 }, { x: 2, y: 2 }];
  assert.deepEqual(checkPlotSeries({ kind: 'data', label: 'y = |x|', points: bend }, 'curves[0]'), []);
  assert.deepEqual(paths(checkPlotSeries({ kind: 'curve', label: 'y = x²', points: bend }, 'curves[0]')), ['curves[0].points']);

  // f = (x − 1)/(x − 3): số dấu đúng nhưng dấu bị đảo vẫn phải bị bắt.
  const quotient = { factors: [{ coefficients: [1, -1] }, { coefficients: [1, -3], inDenominator: true }] };
  assert.deepEqual(checkSigns(quotient, [1, 3], { intervals: ['+', '-', '+'], points: ['0', '||'] }, 'rows[1]'), []);
  assert.deepEqual(paths(checkSigns(quotient, [1, 3], { intervals: ['-', '+', '-'], points: ['0', '0'] }, 'rows[1]')), [
    'rows[1].intervals[0]', 'rows[1].intervals[1]', 'rows[1].intervals[2]', 'rows[1].points[1]',
  ]);
  // Thiếu nghiệm x = 3: dấu đổi ngay bên trong một khoảng.
  assert.deepEqual(paths(checkSigns(quotient, [1], { intervals: ['+', '-'], points: ['0'] }, 'rows[1]')), ['rows[1].intervals[1]']);
  // Nghiệm vô tỉ, thương có sai số làm tròn.
  assert.deepEqual(checkSigns({ factors: [{ coefficients: [1, 0, -2] }] }, [-Math.SQRT2, Math.SQRT2], { intervals: ['+', '-', '+'], points: ['0', '0'] }, 'r'), []);
});

interface PhasorData {
  readonly phasors: readonly { readonly label: string; readonly magnitude: number; readonly angleDeg: number }[];
}

test('A8: quy tắc kiểm trên hình đã vẽ bắt được góc vẽ sai và nhãn bị cắt', () => {
  const drawnAngle: ScienceRule<PhasorData> = {
    id: 'drawn-angle',
    statementVi: 'Mỗi vectơ được vẽ đúng góc trong dữ liệu.',
    checkDrawing: ({ segments }, { phasors }) =>
      phasors.flatMap((phasor, index) => {
        const line = segments.find((item) => item.part === `phasor-${phasor.label}`);
        const angle = line ? (Math.atan2(line.y1 - line.y2, line.x2 - line.x1) * 180) / Math.PI : Number.NaN;
        return Math.abs(angle - phasor.angleDeg) < 0.5 ? [] : [{ path: `phasors[${index}]`, message: 'Vẽ sai góc.' }];
      }),
  };
  const profile = { validate: () => [], rules: [drawnAngle] };
  const data: PhasorData = { phasors: [{ label: 'U', magnitude: 100, angleDeg: 45 }] };
  assert.equal(checkDomainVisualData(profile, data).ok, true);
  const figure = (y2: number, labelX: number) => ({
    width: 400,
    height: 300,
    svg: '<svg />',
    segments: [{ part: 'phasor-U', x1: 100, y1: 200, x2: 200, y2 }],
    boxes: [{ part: 'label-U', text: 'φ = 45°', x: labelX, y: 90, width: 60, height: 20 }],
  });
  assert.deepEqual(contracts.checkDrawnFigure(profile, data, figure(100, 210)), []);
  assert.deepEqual(paths(contracts.checkDrawnFigure(profile, data, figure(150, 360))), ['label-U', 'phasors[0]']);
});

test('A9: số bước của slide là số hoặc hàm theo dữ liệu', () => {
  const { validateTemplateProfile } = contracts;
  const slide: TemplateProfile<'slide', 'property-axioms'> = {
    id: 'property-axioms',
    medium: 'slide',
    purposeVi: 'Nắm các tính chất.',
    rules: { steps: ({ axioms }) => axioms.length, firstStepVi: 'Tính chất đầu', lastStepVi: 'Đủ cả', reducedMotion: 'all-steps' },
    fields: { axioms: 'Các tính chất' },
    capacity: {
      title: { characters: { min: 4, ideal: 24, max: 40 } },
      subtitle: { characters: { min: 4, ideal: 40, max: 80 } },
      axioms: { items: { min: 1, ideal: 3, max: 4 }, characters: { min: 4, ideal: 20, max: 40 } },
    },
    overflow: { strategy: 'split', noteVi: 'Chia hai slide.' },
    focalPoint: { field: 'axioms', reasonVi: 'Nội dung chính.' },
    layout: 'grid',
    samples: {
      typical: { title: 'Phép cộng số thực', axioms: [{ title: 'Giao hoán', latex: 'a+b=b+a' }, { title: 'Kết hợp', latex: '(a+b)+c=a+(b+c)' }] },
      shortest: { title: 'Phép cộng', axioms: [{ title: 'Giao hoán', latex: 'a+b=b+a' }] },
      longest: { title: 'x'.repeat(38), axioms: Array.from({ length: 4 }, () => ({ title: 'x'.repeat(39), latex: 'a' })) },
    },
    docs: { mdx: 'x', jsx: '<SlidePropertyAxiomsTemplate />' },
  };
  assert.deepEqual(validateTemplateProfile(slide), []);
  const broken = { ...slide, rules: { ...slide.rules, steps: ({ axioms }: { readonly axioms: readonly unknown[] }) => axioms.length - 1 } };
  assert.deepEqual(paths(validateTemplateProfile(broken)), ['rules.steps']);
});

test('B: lời giải là chuỗi bước; Video cần steps hoặc answer', () => {
  const problem = { title: 'x', problem: 'Tính tổng.' };
  assert.deepEqual(paths(checkTemplateProps('video', 'worked-example', problem)), ['steps']);
  assert.deepEqual(checkTemplateProps('video', 'worked-example', { ...problem, answer: 'Bằng 5.' }), []);
  assert.deepEqual(checkTemplateProps('video', 'worked-example', { ...problem, steps: ['Cộng 2 với 3.'] }), []);
  assert.deepEqual(checkTemplateProps('book', 'worked-example', { ...problem, anchorId: 'a', steps: ['Lời giải đầy đủ.'] }), []);
});

test('C: nguồn trích dẫn của slide luôn tên source; không còn tên marker, formal', () => {
  const { TEMPLATE_BASE_PROP_NAMES, TEMPLATE_FIELDS } = contracts;
  assert.ok(TEMPLATE_BASE_PROP_NAMES.slide.includes('source'));
  assert.ok('concept' in TEMPLATE_FIELDS && !('formal' in TEMPLATE_FIELDS));
  assert.deepEqual(
    paths(checkTemplateProps('slide', 'closing-qa', { title: 'x', questions: [{ marker: '01', question: 'Vì sao?' }] })),
    ['questions[0].marker'],
  );
});

test('D: sách nhúng hình bằng thẻ DomainFigure, template sách chỉ dùng bằng JSX', () => {
  const usage = (mdx: string): DomainVisualProfile<{ n: number }> => ({
    identity: { id: 'SignTableView', nameVi: 'x', subject: 'math', topicVi: 'x', purposeVi: 'x' },
    props: { n: { descriptionVi: 'x', validVi: 'x', type: 'number', required: true } },
    validate: (input) => (typeof (input as { n?: unknown }).n === 'number' ? [] : [{ path: 'n', message: 'x' }]),
    rules: [{ id: 'r', statementVi: 'x', check: () => [] }],
    compute: { packages: [], noteVi: 'x' },
    samples: { typical: { n: 1 }, edge: { n: 0 }, invalid: { input: {}, expectedPaths: ['n'] } },
    reveal: { 0: [], 25: [], 75: [], 100: ['a'] },
    describe: () => 'x',
    usage: {
      video: { mdx: 'x', jsx: '<VideoSignTable />' },
      slide: { mdx: 'x', jsx: '<SlideSignTable />' },
      book: { mdx, jsx: '<BookSignTable />' },
    },
  });
  const { validateDomainVisualProfile } = contracts;
  assert.deepEqual(paths(validateDomainVisualProfile(usage('<BookSignTable />'))), ['usage.book.mdx']);
  assert.deepEqual(
    validateDomainVisualProfile(usage(`<DomainFigure domain="math" component="SignTableView" data='{"n":1}' alt="x" />`)),
    [],
  );
});
