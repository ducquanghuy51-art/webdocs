import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { MEDIUM_TUNING_LIMITS, TONES, type ContractIssue } from '@webdocs/scene-renderer/theme';
import { DOMAIN_CATALOG_METADATA } from '../src/catalog.js';
import { CANONICAL_TEMPLATE_PURPOSES } from '../src/schemas/index.js';
import { UNIFIED_SCALE_FLOORS_BY_MEDIUM } from '../src/theme.js';
import {
  CORE_PRIMITIVES,
  CORE_PRIMITIVE_NAMES,
  DOMAIN_SUBJECTS,
  LAYOUT_COMPONENTS,
  LAYOUT_GROUPS,
  LAYOUT_GROUP_IDS,
  LAYOUT_NATIVE_PROPS,
  MEDIUMS,
  NATIVE_PRIMITIVES,
  PRIMITIVE_MEDIUM_PROPS,
  PRIMITIVE_NATIVE_PROPS,
  PRIMITIVE_GROUPS,
  STUDIO_NAV_ITEMS,
  TEMPLATE_BASE_PROP_NAMES,
  TEMPLATE_FIELDS,
  TEMPLATE_GROUPS,
  TEMPLATE_IDS,
  TEMPLATE_NATIVE_REASONS,
  TEMPLATE_RESERVED_FIELDS,
  checkDomainVisualData,
  checkTemplateProps,
  domainVisualComponentName,
  expectList,
  expectNumber,
  expectOneOf,
  expectRecord,
  expectText,
  listTemplatesInGroup,
  nativePropNames,
  primitiveComponentName,
  templateComponentName,
  templateFieldNames,
  validateDomainVisualProfile,
  validateTemplateProfile,
  type DomainVisualProfile,
  type TemplateProfile,
} from '../src/contracts/index.js';

const paths = (issues: readonly ContractIssue[]) => issues.map((issue) => issue.path);
const assertUnique = (values: readonly string[], what: string) =>
  assert.deepEqual(values.filter((value, index) => values.indexOf(value) !== index), [], `${what} bị trùng`);

// ── Danh mục ─────────────────────────────────────────────────────────────

test('28 template: khớp id và thứ tự danh mục gốc, chia 4-6-6-6-6', () => {
  assert.equal(TEMPLATE_IDS.length, 28);
  assert.deepEqual([...TEMPLATE_IDS], CANONICAL_TEMPLATE_PURPOSES.map((item) => item.id));
  assert.deepEqual(TEMPLATE_GROUPS.map((group) => listTemplatesInGroup(group.id).length), [4, 6, 6, 6, 6]);
  assert.deepEqual(TEMPLATE_GROUPS.flatMap((group) => listTemplatesInGroup(group.id).map((item) => item.id)), [
    ...TEMPLATE_IDS,
  ]);
  for (const medium of MEDIUMS) assertUnique(TEMPLATE_IDS.map((id) => templateComponentName(medium, id)), medium);
  assert.equal(templateComponentName('slide', 'theorem-corollary-edge'), 'SlideTheoremCorollaryTemplate');
});

test('Từ điển thuộc tính: không khai hai lần, không có tên thừa, hậu tố Latex đúng loại', () => {
  const used = new Set<string>();
  for (const id of TEMPLATE_IDS) {
    for (const medium of MEDIUMS) {
      const { required, optional } = templateFieldNames(medium, id);
      const reserved = TEMPLATE_RESERVED_FIELDS[id][medium] ?? [];
      assertUnique([...TEMPLATE_BASE_PROP_NAMES[medium], ...required, ...optional], `${medium}/${id}`);
      [...required, ...optional, ...reserved].forEach((name) => used.add(name));
      const reasons = TEMPLATE_NATIVE_REASONS[`${medium}/${id}`] ?? {};
      for (const [name, reason] of Object.entries(reasons)) {
        assert.ok((optional as readonly string[]).includes(name), `${medium}/${id} không có ${name}`);
        assert.match(reason, /^.{10,}\.$/u, `${id}: lý do phải là một câu`);
      }
    }
  }
  assert.deepEqual([...used].sort(), Object.keys(TEMPLATE_FIELDS).sort());
  for (const [name, field] of Object.entries(TEMPLATE_FIELDS)) {
    assert.equal(field.kind === 'latex', name.endsWith('Latex'), name);
  }
  assertUnique(Object.values(TEMPLATE_FIELDS).map((field) => field.labelVi), 'Nhãn thuộc tính');
});

test('5 nhóm layout, mỗi studio đủ component', () => {
  assert.deepEqual([...LAYOUT_GROUP_IDS], ['shell', 'split', 'grid', 'comparison', 'focus']);
  assert.deepEqual(Object.keys(LAYOUT_GROUPS.split.regions), ['primary', 'secondary', 'ratio']);
  for (const medium of MEDIUMS) {
    assert.deepEqual(Object.keys(LAYOUT_COMPONENTS[medium]), [...LAYOUT_GROUP_IDS]);
    for (const group of LAYOUT_GROUP_IDS) {
      const native = LAYOUT_NATIVE_PROPS[medium][group] ?? {};
      assertUnique([...Object.keys(LAYOUT_GROUPS[group].regions), 'gap', ...Object.keys(native)], `${medium}/${group}`);
      for (const reason of Object.values(native)) assert.match(reason, /^.{10,}\.$/u);
    }
  }
});

test('18 khối lõi, 5 sắc thái, khối đặc thù không trùng lõi và đều có lý do', () => {
  assert.equal(CORE_PRIMITIVE_NAMES.length, 18);
  assert.equal(TONES.length, 5);
  const perGroup = PRIMITIVE_GROUPS.map(
    ({ id }) => CORE_PRIMITIVE_NAMES.filter((name) => CORE_PRIMITIVES[name].group === id).length,
  );
  assert.deepEqual(perGroup, [4, 7, 4, 3, 0]);
  for (const medium of MEDIUMS) {
    const names = NATIVE_PRIMITIVES[medium].map((item) => item.name);
    assertUnique([...CORE_PRIMITIVE_NAMES, ...names], medium);
    for (const item of NATIVE_PRIMITIVES[medium]) {
      assert.ok(item.reasonVi.length >= 15 && item.labelVi, `${medium}/${item.name} thiếu nhãn hoặc lý do`);
    }
  }
  assert.equal(primitiveComponentName('video', 'Callout'), 'VideoCallout');
});

test('Thuộc tính đặc thù của khối lõi: có lý do, không trùng thuộc tính chung và thuộc tính nhịp', () => {
  for (const medium of MEDIUMS) {
    for (const [name, reasons] of Object.entries(PRIMITIVE_NATIVE_PROPS[medium])) {
      const core = Object.keys(CORE_PRIMITIVES[name as keyof typeof CORE_PRIMITIVES].props);
      // AnnotatedEquation của video mở rộng từng mục trong `annotations`, nên trùng tên là chủ ý.
      const native = nativePropNames(medium, name as keyof typeof CORE_PRIMITIVES).filter((prop) => prop !== 'annotations');
      assertUnique([...core, ...PRIMITIVE_MEDIUM_PROPS[medium], ...native], `${medium}/${name}`);
      for (const reason of Object.values(reasons as object)) assert.match(reason as string, /^.{10,}\.$/u);
    }
  }
  assert.ok(nativePropNames('slide', 'CodeBlock').includes('stepHighlightMap'));
  assert.deepEqual(nativePropNames('book', 'Callout'), []);
});

test('5 môn khớp danh mục 48 hình; thanh bên và nhãn không trùng', () => {
  assert.equal(DOMAIN_SUBJECTS.length, 5);
  assert.equal(DOMAIN_CATALOG_METADATA.length, 48);
  assert.deepEqual(
    [...new Set(DOMAIN_CATALOG_METADATA.map((item) => item.domain as string))].sort(),
    DOMAIN_SUBJECTS.map((item) => item.id as string).sort(),
  );
  for (const list of [STUDIO_NAV_ITEMS, TEMPLATE_GROUPS, DOMAIN_SUBJECTS, PRIMITIVE_GROUPS]) {
    assertUnique(list.map((item) => item.id), 'id');
    assertUnique(list.map((item) => item.labelVi), 'Nhãn');
  }
  assert.deepEqual(STUDIO_NAV_ITEMS.map((item) => item.id), [
    'studio-switcher', 'search', 'overview', 'examples', 'templates', 'domains',
    'primitives', 'layouts', 'compute', 'lab', 'dev-mode',
  ]);
  assert.equal(domainVisualComponentName('book', 'BoxPlotView'), 'BookBoxPlot');
});

test('Sàn cỡ chữ của hình khớp hợp đồng theme', () => {
  for (const medium of MEDIUMS) {
    const { minBodyPx, minCaptionPx, minSvgLabelPx } = UNIFIED_SCALE_FLOORS_BY_MEDIUM[medium];
    assert.deepEqual(MEDIUM_TUNING_LIMITS[medium].minTextPx, {
      body: minBodyPx,
      caption: minCaptionPx,
      figureLabel: minSvgLabelPx,
    });
  }
});

// ── Phép kiểm dữ liệu ────────────────────────────────────────────────────

test('Hàm kiểm nêu đúng trường và nói rõ sai gì', () => {
  const issues: ContractIssue[] = [];
  assert.ok(expectNumber(issues, 3, 'a', { min: 0, max: 5, integer: true }));
  assert.ok(expectText(issues, 'x', 'b') && expectList(issues, [1], 'c') && expectRecord(issues, {}, 'd'));
  assert.ok(expectOneOf(issues, 'up', 'e', ['up', 'down']));
  assert.deepEqual(issues, []);

  expectNumber(issues, Number.NaN, 'mass');
  expectNumber(issues, undefined, 'charge');
  expectNumber(issues, 2.5, 'n', { integer: true });
  expectNumber(issues, -1, 'length', { min: 0 });
  expectText(issues, '', 'name');
  expectList(issues, [1], 'points', { min: 2 });
  expectRecord(issues, [], 'data');
  expectOneOf(issues, 'left', 'kind', ['up', 'down']);
  assert.deepEqual(issues, [
    { path: 'mass', message: 'Cần một số hữu hạn, đang là NaN.' },
    { path: 'charge', message: 'Cần một số hữu hạn, đang thiếu.' },
    { path: 'n', message: 'Cần số nguyên, đang là 2.5.' },
    { path: 'length', message: 'Cần giá trị từ 0 trở lên, đang là -1.' },
    { path: 'name', message: 'Nội dung chữ đang trống.' },
    { path: 'points', message: 'Cần ít nhất 2 mục, đang có 1.' },
    { path: 'data', message: 'Cần một đối tượng dữ liệu, đang là danh sách.' },
    { path: 'kind', message: 'Chỉ nhận một trong: up, down.' },
  ]);
});

interface SignData {
  readonly roots: readonly number[];
  readonly signs: readonly ('+' | '-')[];
}

/** Hồ sơ mẫu: bảng xét dấu rút gọn. */
const SIGN_PROFILE: DomainVisualProfile<SignData> = {
  identity: {
    id: 'SignTableView',
    nameVi: 'Bảng xét dấu',
    subject: 'math',
    topicVi: 'Xét dấu biểu thức',
    purposeVi: 'Thấy dấu của biểu thức trên từng khoảng.',
  },
  props: {
    roots: { descriptionVi: 'Các nghiệm', validVi: 'danh sách số tăng dần', type: 'danh sách số', required: true },
    signs: { descriptionVi: 'Dấu trên từng khoảng', validVi: '"+" hoặc "-"', type: 'danh sách dấu', required: true },
  },
  validate(input) {
    const issues: ContractIssue[] = [];
    if (!expectRecord(issues, input, 'data')) return issues;
    if (expectList(issues, input.roots, 'roots')) {
      input.roots.forEach((root, index) => expectNumber(issues, root, `roots[${index}]`));
    }
    if (expectList(issues, input.signs, 'signs')) {
      input.signs.forEach((sign, index) => expectOneOf(issues, sign, `signs[${index}]`, ['+', '-']));
    }
    return issues;
  },
  rules: [
    {
      id: 'sign-count',
      statementVi: 'Số dấu bằng số khoảng.',
      check: ({ roots, signs }) =>
        signs.length === roots.length + 1
          ? []
          : [{ path: 'signs', message: `Cần ${roots.length + 1} dấu, đang có ${signs.length}.` }],
    },
  ],
  compute: { packages: ['fastcalc'], noteVi: 'Nghiệm lấy từ fastcalc.' },
  samples: {
    typical: { roots: [-1, 2], signs: ['+', '-', '+'] },
    edge: { roots: [0], signs: ['-', '+'] },
    invalid: { input: { roots: [1, 2], signs: ['+', '-'] }, expectedPaths: ['signs'] },
  },
  reveal: { 0: ['frame'], 25: ['frame', 'roots'], 75: ['frame', 'roots', 'signs'], 100: ['frame', 'roots', 'signs'] },
  describe: ({ roots }) => `Bảng xét dấu có ${roots.length} nghiệm.`,
  usage: {
    video: { mdx: '```sign```', jsx: '<VideoSignTable />' },
    slide: { mdx: '```sign```', jsx: '<SlideSignTable />' },
    book: {
      mdx: `<DomainFigure domain="math" component="SignTableView" data='{"roots":[0],"signs":["-","+"]}' alt="Bảng xét dấu" />`,
      jsx: '<BookSignTable />',
    },
  },
};

test('Hồ sơ hình: có đúng 9 phần, hồ sơ mẫu đạt, dữ liệu sai bị chặn trước khi vẽ', () => {
  assert.equal(Object.keys(SIGN_PROFILE).length, 9);
  assert.deepEqual(validateDomainVisualProfile(SIGN_PROFILE), []);
  assert.equal(checkDomainVisualData(SIGN_PROFILE, SIGN_PROFILE.samples.typical).ok, true);
  for (const input of [undefined, null, [], {}, { roots: [Number.NaN], signs: ['+', '-'] }]) {
    const result = checkDomainVisualData(SIGN_PROFILE, input);
    assert.ok(!result.ok && result.issues.length > 0, JSON.stringify(input));
  }
});

test('Hồ sơ hình: dữ liệu mẫu phải khớp tài liệu thuộc tính', () => {
  const { signs: _, ...docs } = SIGN_PROFILE.props;
  const undocumented = { ...SIGN_PROFILE, props: { ...docs, roots: { ...docs.roots, type: '' }, unit: { ...docs.roots } } };
  assert.deepEqual(paths(validateDomainVisualProfile(undocumented)), [
    'props.roots.type',
    'samples.typical.signs',
    'samples.typical.unit',
    'samples.edge.signs',
    'samples.edge.unit',
  ]);
});

test('Hồ sơ hình thiếu hoặc tự mâu thuẫn thì bị nêu đúng chỗ', () => {
  const broken: DomainVisualProfile<SignData> = {
    ...SIGN_PROFILE,
    identity: { ...SIGN_PROFILE.identity, purposeVi: '' },
    rules: [...SIGN_PROFILE.rules, SIGN_PROFILE.rules[0]],
    samples: {
      ...SIGN_PROFILE.samples,
      edge: { roots: [0], signs: ['-'] },
      invalid: { input: SIGN_PROFILE.samples.typical, expectedPaths: ['signs'] },
    },
    reveal: { ...SIGN_PROFILE.reveal, 100: ['frame', 'signs'] },
    usage: { ...SIGN_PROFILE.usage, book: { mdx: 'x', jsx: '<SignTableView />' } },
  };
  assert.deepEqual(paths(validateDomainVisualProfile(broken)), [
    'identity.purposeVi',
    'rules[1].id',
    'samples.edge.signs',
    'samples.edge.signs',
    'samples.invalid',
    'reveal.100',
    'usage.book.jsx',
    'usage.book.mdx',
  ]);
  assert.deepEqual(paths(validateDomainVisualProfile({ ...SIGN_PROFILE, rules: [] })), ['rules', 'samples.invalid']);
});

const AXIOM = { title: 'Giao hoán', latex: 'a + b = b + a' };
const LONG_AXIOM = { title: 'Phân phối của nhân với cộng', latex: 'a(b + c) = ab + ac' };
const AXIOMS_PROFILE: TemplateProfile<'video', 'property-axioms'> = {
  id: 'property-axioms',
  medium: 'video',
  purposeVi: 'Nắm các tính chất của phép cộng.',
  rules: { enterFrames: 30, holdFrames: 60, exitFrames: 15, reducedMotion: 'final-frame' },
  fields: { axioms: 'Các tính chất', activeIndex: 'Tính chất đang nói tới' },
  capacity: {
    title: { characters: { min: 4, ideal: 24, max: 30 } },
    subtitle: { characters: { min: 10, ideal: 40, max: 80 } },
    axioms: { items: { min: 1, ideal: 3, max: 4 }, characters: { min: 4, ideal: 16, max: 30 } },
  },
  overflow: { strategy: 'split', noteVi: 'Quá bốn tính chất thì chia hai cảnh.' },
  focalPoint: { field: 'axioms', reasonVi: 'Công thức là nội dung cần nhớ.' },
  layout: 'grid',
  samples: {
    typical: { title: 'Phép cộng số thực', axioms: [AXIOM, AXIOM, AXIOM] },
    shortest: { title: 'Phép cộng', axioms: [AXIOM] },
    longest: { title: 'Phép cộng và phép nhân số', axioms: Array.from({ length: 4 }, () => LONG_AXIOM) },
  },
  docs: { mdx: 'x', jsx: '<VideoPropertyAxiomsScene />' },
};

test('Hồ sơ template: mẫu đạt; thiếu sức chứa, giữ hình quá ngắn, mẫu quá dài bị bắt', () => {
  assert.deepEqual(validateTemplateProfile(AXIOMS_PROFILE), []);
  const broken: TemplateProfile<'video', 'property-axioms'> = {
    ...AXIOMS_PROFILE,
    rules: { ...AXIOMS_PROFILE.rules, holdFrames: 30 },
    capacity: { axioms: { items: { min: 1, ideal: 5, max: 3 }, characters: { min: 4, ideal: 16, max: 30 } } },
    docs: { mdx: 'x', jsx: '<PropertyAxioms />' },
  };
  assert.deepEqual(paths(validateTemplateProfile(broken)), [
    'capacity.title',
    'capacity.subtitle',
    'capacity.axioms.items',
    'rules.holdFrames',
    'samples.longest.axioms',
    'docs.jsx',
  ]);
});

test('Props template: bắt tên cũ, thiếu trường, dấu $ trong LaTeX; không đếm mã công thức', () => {
  const good = { title: 'Đạo hàm', statement: 'Giới hạn $\\lim_{h \\to 0}$ của tỷ số', formulaLatex: "f'(x)" };
  assert.deepEqual(checkTemplateProps('slide', 'concept-definition', good), []);
  assert.deepEqual(
    checkTemplateProps('slide', 'concept-definition', good, { statement: { characters: { min: 1, ideal: 20, max: 22 } } }),
    [],
  );
  assert.deepEqual(
    paths(checkTemplateProps('slide', 'concept-definition', { kicker: 'x', statement: '', formulaLatex: '$x$' })),
    ['title', 'statement', 'kicker', 'formulaLatex'],
  );
  assert.deepEqual(paths(checkTemplateProps('book', 'property-axioms', { title: 'x', axioms: [{ ...AXIOM, latex: '$a$' }] })), [
    'anchorId',
    'axioms[0].latex',
  ]);
  // Trường chỉ có ở slide thì video không nhận.
  assert.deepEqual(paths(checkTemplateProps('video', 'system-architecture', { title: 'x', layers: ['Lexer'], nodes: [] })), ['nodes']);
  // Phải có hình, theo bất kỳ cách nào studio đó nhận.
  const lesson = { title: 'Hàm bậc ba', formulaLatex: 'x^3' };
  const { formulaLatex: _, ...untitled } = lesson;
  assert.deepEqual(paths(checkTemplateProps('slide', 'function-analysis', untitled)), ['variationTable']);
  assert.deepEqual(checkTemplateProps('slide', 'function-analysis', { ...untitled, fastCalcExpression: 'x^3' }), []);
  assert.deepEqual(paths(checkTemplateProps('book', 'function-analysis', { ...lesson, anchorId: 'a', fastCalcExpression: 'x^3' })), [
    'fastCalcExpression',
  ]);
  const code = { title: 'x', code: 'a\nb\nc\n', language: 'ts', codeNotes: [{ lines: '1', title: 'x' }] };
  assert.deepEqual(
    checkTemplateProps('video', 'code-walkthrough', code, { code: { lines: { min: 1, ideal: 2, max: 2 } } }),
    [{ path: 'code', message: 'Có 3 dòng, sức chứa từ 1 đến 2.' }],
  );
});

test('Phép kiểm kiểu: hai tệp .types.ts biên dịch sạch', () => {
  const files = ['./contracts.types.ts', './contracts-content.types.ts'].map((file) => fileURLToPath(new URL(file, import.meta.url)));
  const program = ts.createProgram(files, {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.NodeNext,
    moduleResolution: ts.ModuleResolutionKind.NodeNext,
    jsx: ts.JsxEmit.ReactJSX,
    strict: true,
    skipLibCheck: true,
    noEmit: true,
  });
  const messages = ts.getPreEmitDiagnostics(program).map((item) => ts.flattenDiagnosticMessageText(item.messageText, '\n'));
  assert.deepEqual(messages, []);
});
