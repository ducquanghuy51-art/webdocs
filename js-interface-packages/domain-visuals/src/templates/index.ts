export type CanonicalTemplateGroupId =
  | 'opening'
  | 'theory'
  | 'analysis'
  | 'practice'
  | 'stem';

export interface CanonicalTemplateNotation {
  readonly symbol: string;
  readonly meaning: string;
  readonly unit?: string;
}

export interface CanonicalTemplateSample {
  readonly purpose: string;
  readonly group: CanonicalTemplateGroupId;
  readonly groupTag: string;
  readonly defaultEyebrow: string;
  readonly defaultTitle: string;
  readonly subtitle?: string;
  readonly courseLabel?: string;
  readonly instructor?: string;
  readonly durationLabel?: string;
  readonly objectives?: readonly string[];
  readonly statement?: string;
  readonly formulaLatex?: string;
  readonly notations?: readonly CanonicalTemplateNotation[];
  readonly conditions?: readonly string[];
  readonly quote?: string;
  readonly author?: string;
  readonly steps?: readonly { readonly latex: string; readonly reason?: string; readonly highlight?: boolean }[];
  readonly domainComponentId?: string;
  readonly domainPayload?: Readonly<Record<string, unknown>>;
}

/**
 * Canonical groupTag labels for all 28 pedagogical template purposes across 3 studios.
 */
export const CANONICAL_TEMPLATE_GROUP_TAGS: Readonly<Record<string, string>> = {
  // Opening (4)
  'lesson-intro': 'OPENING · 01',
  'agenda-roadmap': 'OPENING · 02',
  'section-divider': 'OPENING · 03',
  'narrative-hook': 'OPENING · 04',
  // Theory (6)
  'concept-definition': 'THEORY · 01',
  'intuition-analogy': 'THEORY · 02',
  'key-takeaway-quote': 'THEORY · 03',
  'theorem-proof': 'THEORY · 04',
  'theorem-corollary-edge': 'THEORY · 05',
  'property-axioms': 'THEORY · 06',
  // Analysis (6)
  'split-comparison': 'ANALYSIS · 01',
  'pillar-grid': 'ANALYSIS · 02',
  'visual-spotlight': 'ANALYSIS · 03',
  'timeline-evolution': 'ANALYSIS · 04',
  'data-story-chart': 'ANALYSIS · 05',
  'process-framework': 'ANALYSIS · 06',
  // Practice (6)
  'step-derivation': 'PRACTICE · 01',
  'code-walkthrough': 'PRACTICE · 02',
  'worked-example': 'PRACTICE · 03',
  'summary-checklist': 'PRACTICE · 04',
  'closing-qa': 'PRACTICE · 05',
  'system-architecture': 'PRACTICE · 06',
  // STEM (6)
  'function-analysis': 'STEM · 01 · MATH',
  'physics-force-diagram': 'STEM · 02 · PHYSICS',
  'physics-experiment-lab': 'STEM · 03 · PHYSICS',
  'chemistry-reaction': 'STEM · 04 · CHEM',
  'chemistry-molecular': 'STEM · 05 · CHEM',
  'algorithm-trace': 'STEM · 06 · CODE',
};

/**
 * Shared academic sample data & KaTeX/domain payloads used by Slide*, Video*, and Book* templates.
 */
export const CANONICAL_TEMPLATE_SAMPLES: Readonly<Record<string, CanonicalTemplateSample>> = {
  'lesson-intro': {
    purpose: 'lesson-intro',
    group: 'opening',
    groupTag: 'OPENING · 01',
    defaultEyebrow: 'Mở đầu Bài học',
    defaultTitle: 'Nguyên lý Bất biến & Ứng dụng Giải thuật',
    subtitle: 'Xây dựng lập luận chặt chẽ về tính đúng đắn, điều kiện dừng và giới hạn trạng thái của hệ rời rạc.',
    courseLabel: 'CS204 · Toán Rời Rạc & Giải Thuật',
    instructor: 'TS. Nguyễn Minh Quân',
    durationLabel: '90 phút · 2 tiết',
    objectives: [
      'Nhận diện đại lượng bất biến cốt lõi của bài toán rời rạc',
      'Thiết lập bộ ba điều kiện Khởi tạo — Bảo toàn — Kết thúc',
      'Kết hợp hàm đơn biến giảm ngặt để chứng minh điều kiện dừng',
    ],
  },
  'concept-definition': {
    purpose: 'concept-definition',
    group: 'theory',
    groupTag: 'THEORY · 01',
    defaultEyebrow: 'Định nghĩa Hình thức',
    defaultTitle: 'Đại lượng Bất biến Vòng lặp (Loop Invariant)',
    statement:
      'Vị từ $P(s)$ trên không gian trạng thái $S$ được gọi là bất biến nếu tính đúng của $P$ được bảo toàn từ trạng thái khởi tạo qua mọi lần lặp hợp lệ.',
    formulaLatex:
      'P(s_0) \\land \\forall k \\ge 0: \\bigl(P(s_k) \\land B(s_k) \\implies P(f(s_k))\\bigr) \\implies P(s_{\\text{final}})',
    notations: [
      { symbol: 's_0', meaning: 'Trạng thái khởi tạo ngay trước khi bước vào vòng lặp đầu tiên.' },
      { symbol: 'B(s_k)', meaning: 'Điều kiện tiếp tục lặp đang nhận giá trị đúng tại bước thứ k.' },
      { symbol: 'f(s_k)', meaning: 'Hàm chuyển trạng thái sau một thân vòng lặp.' },
    ],
    conditions: [
      'Khởi tạo: $P(s_0)$ phải đúng trước lần lặp đầu tiên.',
      'Duy trì: Nếu $P(s_k) \\land B(s_k)$ đúng thì $P(f(s_k))$ vẫn đúng.',
      'Kết thúc: Vòng lặp phải dừng sau hữu hạn bước (chứng minh bằng hàm đơn biến).',
    ],
  },
  'intuition-analogy': {
    purpose: 'intuition-analogy',
    group: 'theory',
    groupTag: 'THEORY · 02',
    defaultEyebrow: 'Trực giác & Tương đồng',
    defaultTitle: 'Hiểu Đạo hàm qua Vận tốc Tức thời',
    statement:
      'Thay vì đo quãng đường trung bình trên cả chuyến đi, đạo hàm $f\'(t)$ giống như **đồng hồ công-tơ-mét** tại đúng khoảnh khắc $t$.',
    formulaLatex: "f'(t) = \\lim_{\\Delta t \\to 0} \\frac{f(t + \\Delta t) - f(t)}{\\Delta t}",
    notations: [
      { symbol: '\\Delta t', meaning: 'Khoảng thời gian rất nhỏ tiến dần về 0.' },
      { symbol: 'f(t+\\Delta t)-f(t)', meaning: 'Độ dịch chuyển tức thời trên khoảng ngắn.' },
    ],
  },
  'key-takeaway-quote': {
    purpose: 'key-takeaway-quote',
    group: 'theory',
    groupTag: 'THEORY · 03',
    defaultEyebrow: 'Điểm nhấn Cốt lõi',
    defaultTitle: 'Tư duy Bảo toàn trong Khoa học',
    quote:
      'Để tìm điều bất biến giữa một hệ thống luôn biến đổi, hãy hỏi đại lượng nào **không thay đổi** sau mỗi phép biến đổi hợp lệ.',
    author: 'Arthur Engel · Problem-Solving Strategies',
    formulaLatex: '\\Delta \\Phi = 0 \\quad \\text{trên mọi bước chuyển hợp lệ}',
  },
  'theorem-proof': {
    purpose: 'theorem-proof',
    group: 'theory',
    groupTag: 'THEORY · 04',
    defaultEyebrow: 'Định lý & Chứng minh',
    defaultTitle: 'Bất đẳng thức AM–GM cho Hai Số Dương',
    statement: 'Với mọi cặp số thực không âm $a, b \\ge 0$, trung bình cộng luôn không nhỏ hơn trung bình nhân:',
    formulaLatex: '\\frac{a + b}{2} \\ge \\sqrt{ab}',
    steps: [
      { latex: '(\\sqrt{a} - \\sqrt{b})^2 \\ge 0', reason: 'Bình phương của một số thực luôn không âm' },
      { latex: 'a - 2\\sqrt{ab} + b \\ge 0', reason: 'Khai triển hằng đẳng thức' },
      { latex: '\\frac{a + b}{2} \\ge \\sqrt{ab}', reason: 'Chuyển vế và chia hai vế cho 2', highlight: true },
    ],
    conditions: ['Dấu bằng xảy ra khi và chỉ khi $a = b$.'],
  },
  'theorem-corollary-edge': {
    purpose: 'theorem-corollary-edge',
    group: 'theory',
    groupTag: 'THEORY · 05',
    defaultEyebrow: 'Hệ quả & Điều kiện Biên',
    defaultTitle: 'Hệ quả Cực trị & Phản ví dụ Khi Vi phạm Giả thiết',
    statement: 'Nếu $a, b > 0$ và tích $ab = P$ không đổi thì tổng $a + b$ đạt giá trị nhỏ nhất bằng $2\\sqrt{P}$ khi $a = b$.',
    formulaLatex: '\\min(a + b) = 2\\sqrt{ab} \\iff a = b',
    conditions: [
      'Giả thiết bắt buộc: $a, b \\ge 0$ (nếu $a, b < 0$, $\\sqrt{ab}$ không còn là cận dưới của $\\frac{a+b}{2}$).',
      'Phản ví dụ: Với $a = -4, b = -1$, ta có $\\frac{a+b}{2} = -2.5 < 2 = \\sqrt{ab}$.',
    ],
  },
  'property-axioms': {
    purpose: 'property-axioms',
    group: 'theory',
    groupTag: 'THEORY · 06',
    defaultEyebrow: 'Hệ Tiên đề & Tính chất',
    defaultTitle: 'Ba Tiên đề Xác suất Kolmogorov',
    statement: 'Trên không gian xác suất $(\\Omega, \\mathcal{F}, P)$, mọi phép gán xác suất đều thỏa mãn:',
    formulaLatex: 'P(A \\cup B) = P(A) + P(B) \\quad (A \\cap B = \\emptyset)',
    notations: [
      { symbol: 'P(A) \\ge 0', meaning: 'Tính không âm với mọi biến cố $A \\in \\mathcal{F}$.' },
      { symbol: 'P(\\Omega) = 1', meaning: 'Tính chuẩn hóa của không gian mẫu.' },
      { symbol: 'P(\\bigsqcup A_i)', meaning: 'Tính cộng tính đếm được cho họ biến cố xung khắc.' },
    ],
  },
  'function-analysis': {
    purpose: 'function-analysis',
    group: 'stem',
    groupTag: 'STEM · 01 · MATH',
    defaultEyebrow: 'Toán Giải tích',
    defaultTitle: 'Khảo sát Hàm số & Điểm Cực trị',
    formulaLatex: "f(x) = \\frac{x^3}{3} - \\frac{x^2}{2} - 2x + 1, \\quad f'(x) = (x+1)(x-2)",
    domainComponentId: 'VariationTableView',
    domainPayload: {
      xValues: ['-∞', '-1', '2', '+∞'],
      derivativeSigns: ['+', '0', '-', '0', '+'],
      yValues: ['-∞', '13/6', '-7/3', '+∞'],
    },
  },
  'physics-force-diagram': {
    purpose: 'physics-force-diagram',
    group: 'stem',
    groupTag: 'STEM · 02 · PHYSICS',
    defaultEyebrow: 'Vật lý Cơ học',
    defaultTitle: 'Phân tích Lực trên Vật trên Mặt Phẳng Nghiêng',
    formulaLatex: '\\vec{P} + \\vec{N} + \\vec{F}_{ms} = m\\vec{a}',
    domainComponentId: 'ForceVectorView',
    domainPayload: {
      objectLabel: 'm = 2kg',
      vectors: [
        { label: 'P', angleDeg: -90, magnitude: 100 },
        { label: 'N', angleDeg: 90, magnitude: 86 },
        { label: 'F_ms', angleDeg: 180, magnitude: 35 },
        { label: 'F_k', angleDeg: 0, magnitude: 75 },
      ],
    },
  },
  'physics-experiment-lab': {
    purpose: 'physics-experiment-lab',
    group: 'stem',
    groupTag: 'STEM · 03 · PHYSICS',
    defaultEyebrow: 'Thí nghiệm Vật lý',
    defaultTitle: 'Dao động Điều hòa của Con lắc Lò xo',
    formulaLatex: 'x(t) = A \\cos(\\omega t + \\varphi), \\quad T = 2\\pi \\sqrt{\\frac{m}{k}}',
    domainComponentId: 'SpringOscillatorView',
    domainPayload: {
      amplitude: 0.12,
      period: 2,
      massLabel: 'm = 0.5 kg',
      springConstantLabel: 'k = 5 N/m',
    },
  },
  'chemistry-reaction': {
    purpose: 'chemistry-reaction',
    group: 'stem',
    groupTag: 'STEM · 04 · CHEM',
    defaultEyebrow: 'Nhiệt & Động Hóa học',
    defaultTitle: 'Giản đồ Năng lượng Hoạt hóa Phản ứng',
    formulaLatex: '\\Delta H = E_{\\text{sp}} - E_{\\text{cd}} < 0 \\quad (\\text{tỏa nhiệt})',
    domainComponentId: 'EnergyProfileView',
    domainPayload: {
      reactantsEnergy: 60,
      activationEnergy: 45,
      productsEnergy: 22,
      catalyzedActivationEnergy: 28,
    },
  },
  'chemistry-molecular': {
    purpose: 'chemistry-molecular',
    group: 'stem',
    groupTag: 'STEM · 05 · CHEM',
    defaultEyebrow: 'Cấu trúc Phân tử',
    defaultTitle: 'Liên kết Cộng hóa trị trong Phân tử CO₂',
    formulaLatex: '\\text{O} = \\text{C} = \\text{O} \\quad (\\text{góc liên kết } 180^\\circ)',
    domainComponentId: 'MoleculeDiagramView',
    domainPayload: {
      atoms: [
        { id: 'o1', element: 'O', x: -58, y: 0 },
        { id: 'c1', element: 'C', x: 0, y: 0 },
        { id: 'o2', element: 'O', x: 58, y: 0 },
      ],
      bonds: [
        { from: 'o1', to: 'c1', order: 2 },
        { from: 'c1', to: 'o2', order: 2 },
      ],
    },
  },
  // Vết tìm 31 trong [2, 5, 8, 12, 16, 24, 31, 40].
  'algorithm-trace': {
    purpose: 'algorithm-trace',
    group: 'stem',
    groupTag: 'STEM · 06 · CODE',
    defaultEyebrow: 'Thuật toán & Cấu trúc Dữ liệu',
    defaultTitle: 'Bảng Vết Tìm kiếm Nhị phân (Binary Search)',
    formulaLatex: 'T(n) = O(\\log_2 n), \\quad m = \\lfloor (lo + hi) / 2 \\rfloor',
    domainComponentId: 'TraceTableView',
    domainPayload: {
      columns: ['lo', 'mid', 'hi', 'arr[mid]'],
      steps: [
        { step: 1, values: { lo: 0, mid: 3, hi: 7, 'arr[mid]': 12 } },
        { step: 2, values: { lo: 4, mid: 5, hi: 7, 'arr[mid]': 24 } },
        { step: 3, values: { lo: 6, mid: 6, hi: 7, 'arr[mid]': 31 } },
      ],
    },
  },
};

export function getCanonicalTemplateSample(purpose: string): CanonicalTemplateSample | undefined {
  return CANONICAL_TEMPLATE_SAMPLES[purpose];
}

export {
  CANONICAL_COMPILER_FILENAME,
  CANONICAL_COMPILER_SAMPLE_MDX,
  parseCanonicalCompilerMdx,
  type CanonicalCompilerFrontmatter,
  type CanonicalCompilerParsed,
  type CanonicalCompilerTheme,
} from './compiler-sample.js';
