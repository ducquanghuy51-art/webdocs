/** Dữ liệu mẫu thật của 28 template, viết theo tên mới. Biên dịch được nghĩa là không phải bịa nhãn. */
import type { CorePrimitiveProps, DomainPropDocs, TemplateId, TemplateProps } from '../src/contracts/index.js';

type Accepted<M extends 'video' | 'slide' | 'book'> = { readonly [Id in TemplateId]?: TemplateProps<M, Id> };
const raw = String.raw;

export const ACCEPTED_VIDEO = {
  'agenda-roadmap': { title: 'Lộ trình', agenda: ['Trực giác', { title: 'Quy nạp', durationLabel: '25 phút' }] },
  'intuition-analogy': {
    title: 'Vận tốc tức thời',
    analogy: 'Tốc độ tức thời trên đồng hồ công-tơ-mét.',
    concept: raw`$v(t_0) = s'(t_0)$`,
    mappings: [{ intuition: 'Vị trí chiếc xe', concept: 'Hàm số $s(t)$' }],
  },
  'data-story-chart': {
    title: 'Hội tụ',
    metrics: [{ label: 'Tốc độ hội tụ', value: '3.4×' }],
    chart: { categories: ['κ=10', 'κ=50'], series: [{ values: [42, 68] }] },
  },
  'theorem-proof': { title: 'Hàm lồi', statement: 'Định lý 2.1.', proofSteps: [raw`Thuận ($\Rightarrow$): suy ra.`] },
  'worked-example': {
    title: 'Bayes',
    problem: 'Tính P(D | +).',
    strategy: 'Áp dụng công thức xác suất toàn phần.',
    steps: [{ title: 'Đáp số cuối cùng', latex: raw`P(D \mid +) = 1/3 \approx 33.3\%` }],
  },
  'closing-qa': { title: 'Hỏi đáp', lead: 'Một mô hình tốt.', instructor: 'PGS.TS. Trần Hoàng Minh', questions: ['Điều kiện lồi?'] },
  'physics-force-diagram': {
    title: 'Mặt nghiêng',
    quantities: ['Phản lực N = 42.4 N', 'Trọng lực P = 49.0 N'],
    forceDiagram: { inclineAngleDeg: 30 },
  },
  'physics-experiment-lab': {
    title: 'Con lắc lò xo',
    hypothesis: raw`Chu kỳ $T = 2\pi\sqrt{m/k}$.`,
    measurements: ['g = 9.80 ± 0.04 m/s²'],
    conclusion: 'R² = 0.9999, sai lệch hệ thống +0.1%',
  },
  'algorithm-trace': { title: 'Tìm kiếm nhị phân', timeComplexity: 'O(log n)', spaceComplexity: 'O(1)' },
} satisfies Accepted<'video'>;

export const SLIDE_REACTION = {
  title: 'Phản ứng thế',
  formulaLatex: raw`\ce{HO- + CH3Br -> CH3OH + Br-}`,
  conditions: ['Dung môi phân cực không proton'],
  energyProfile: {
    reactantsEnergy: 75,
    activationEnergy: 83,
    catalyzedActivationEnergy: 47,
    productsEnergy: 22,
    transitionLabel: '[HO···CH₃···Br]⁻‡',
    activationLabel: 'Ea = 83 kJ/mol',
    unit: 'kJ/mol',
  },
  mechanismSteps: [{ badge: '01 · Tấn công phía sau', title: 'Tấn công', detail: 'Từ phía đối diện.' }],
} satisfies TemplateProps<'slide', 'chemistry-reaction'>;

export const ACCEPTED_SLIDE = {
  'narrative-hook': {
    title: 'Thêm đường ==tắc hơn==',
    question: 'Vì sao?',
    statistic: { value: '33', unit: '%', label: 'Độ trễ' },
    source: 'Braess, D. (1968)',
  },
  'theorem-proof': {
    title: 'Hàm lồi',
    theoremLabel: 'Định lý 2.1',
    statement: 'Phát biểu.',
    proofSteps: [{ detail: 'Chiều thuận (⇒): vì f lồi.' }],
    marginNotes: [{ badge: 'HỆ QUẢ 1', title: 'Cực tiểu', detail: 'Toàn cục.', latex: raw`\nabla f(x^*) = 0` }],
    headings: { marginNotes: 'Bình chú' },
  },
  'physics-force-diagram': {
    title: 'Mặt nghiêng',
    quantities: [{ symbolLatex: 'm', meaning: 'Khối lượng', value: '5.0', unit: 'kg' }],
    forceDiagram: {
      inclineAngleDeg: 30,
      vectors: [{ symbolLatex: 'N', label: 'Phản lực', angleDeg: 120, magnitude: 0.96, valueLabel: '42.4', unit: 'N' }],
    },
  },
  'algorithm-trace': {
    title: 'Tìm kiếm nhị phân',
    targetLabel: 'target = 23',
    frames: [
      {
        stepLabel: 'Bước 1',
        lines: '2-4',
        detail: 'mid = 3',
        values: [4, 7],
        pointers: [{ index: 0, label: 'lo', tone: 'success' }],
        cellStates: ['default', 'active'],
        invariant: '23 ∈ a',
      },
    ],
  },
  'chemistry-molecular': {
    title: 'Ethanol',
    formulaLatex: raw`\mathrm{C_2H_5OH}`,
    atoms: [{ id: 'o1', element: 'O', x: 1, y: 2, polarity: 'delta-', emphasis: true }],
    properties: [{ badge: 'M', label: 'Khối lượng mol', value: '46.07', unit: 'g/mol', emphasis: true }],
  },
  'system-architecture': {
    title: 'Trình biên dịch',
    layers: ['Front-End'],
    nodes: [{ id: 'l', title: 'Lexer', layer: 0, emphasis: true }],
    edges: [{ from: 'l', to: 'l', label: 'AST' }],
    terminalEntries: [{ kind: 'command', text: 'clang -O2 a.c' }],
  },
  'physics-experiment-lab': {
    title: 'Con lắc đơn',
    conclusion: 'Sai số nhỏ.',
    scatterPlot: { title: 'T² theo l', points: [{ x: 0.25, y: 1.01, label: '0.25 m', emphasis: true }] },
    dataTable: {
      columns: [{ key: 'l', label: 'l (m)', numeric: true, align: 'right' }],
      rows: [{ id: 'r', cells: { l: '0.25' }, emphasis: true }],
    },
    circuit: { title: 'Mạch', elements: [{ id: 'r', kind: 'resistor', label: 'R' }] },
  },
} satisfies Accepted<'slide'>;

export const ACCEPTED_BOOK = {
  'narrative-hook': { title: 'Braess', anchorId: 'braess', question: 'Vì sao?', statistic: { value: '+33%', detail: 'Độ trễ.' } },
  'visual-spotlight': { title: 'Hình chiếu', anchorId: 'chieu', figureCaption: 'Phần dư vuông góc.' },
  'code-walkthrough': { title: 'Nhị phân', anchorId: 'np', code: 'let x = 1' },
  'worked-example': { title: 'Bayes', anchorId: 'bayes', problem: 'Tính.', steps: ['Toàn bộ lời giải viết một đoạn.'] },
  'physics-experiment-lab': { title: 'Con lắc', anchorId: 'cl', measurements: ['g = 9.80 m/s²'] },
  'split-comparison': { title: 'BFS và DFS', anchorId: 'bfs', left: 'BFS', right: 'DFS', rows: [{ criterion: 'Bộ nhớ', left: 'O(b^d)', right: 'O(h)' }] },
} satisfies Accepted<'book'>;

// @ts-expect-error `insight` ở video mới là tên dành sẵn.
export const reserved: TemplateProps<'video', 'data-story-chart'> = { ...ACCEPTED_VIDEO['data-story-chart'], insight: 'x' };

// @ts-expect-error Mục phải có `title` hoặc `detail`.
export const emptyItem: TemplateProps<'video', 'pillar-grid'> = { title: 'x', pillars: [{ badge: '01' }] };

// ── Primitives ───────────────────────────────────────────────────────────

export const energy: CorePrimitiveProps<'video', 'AnnotatedEquation'> = {
  latex: 'E = mc^2',
  annotations: [{ meaning: 'Động năng', unit: 'J', offsetPercent: 20 }],
};

// @ts-expect-error Slide và sách nối chú thích với ký hiệu nên phải có `symbolLatex`.
export const unlinked: CorePrimitiveProps<'slide', 'AnnotatedEquation'> = { latex: 'x', annotations: [{ meaning: 'x' }] };

export const railItem: CorePrimitiveProps<'slide', 'TimelineRail'> = { items: [{ time: '1905', title: 'x', badge: 'Giai đoạn 1' }] };

// ── Tài liệu thuộc tính của hình ─────────────────────────────────────────

interface BoxData {
  readonly groups: readonly { readonly min: number; readonly note?: string }[];
  readonly showMean?: boolean;
}
const text = { descriptionVi: 'x', validVi: 'x' };

export const boxDocs: DomainPropDocs<BoxData> = {
  groups: {
    ...text,
    type: 'danh sách nhóm',
    required: true,
    fields: { min: { ...text, type: 'số', required: true }, note: { ...text, type: 'chữ', required: false } },
  },
  showMean: { ...text, type: 'đúng/sai', required: false },
};

export const flatDocs: DomainPropDocs<BoxData> = {
  // @ts-expect-error Danh sách đối tượng phải mô tả từng thuộc tính của mục con.
  groups: { ...text, type: 'danh sách nhóm', required: true },
  // @ts-expect-error `showMean` không bắt buộc.
  showMean: { ...text, type: 'đúng/sai', required: true },
};

export const looseDocs: DomainPropDocs<{ rows: readonly { value: unknown }[] }> = {
  // @ts-expect-error Thuộc tính kiểu `unknown` bên trong mục con không khai báo được.
  rows: { ...text, type: 'x', required: true, fields: { value: { ...text, type: 'x', required: true } } },
};

interface TreeData {
  readonly root: { readonly title: string; readonly children?: readonly TreeData['root'][] };
}
export const treeDocs: DomainPropDocs<TreeData> = {
  root: {
    ...text,
    type: 'nút',
    required: true,
    fields: {
      title: { ...text, type: 'chữ', required: true },
      children: { ...text, type: 'danh sách nút', required: false, fields: 'recursive' },
    },
  },
};
