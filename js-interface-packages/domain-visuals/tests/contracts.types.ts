/** Phép kiểm kiểu, được biên dịch trong contracts.test.ts; không chạy. */
import type {
  AnyDomainVisualProfile,
  CorePrimitiveProps,
  DomainPropDocs,
  DomainVisualProfile,
  LayoutPropsMap,
  TemplateProps,
} from '../src/contracts/index.js';

interface Mass {
  readonly mass: number;
}
declare const massProfile: DomainVisualProfile<Mass>;
declare const signProfile: DomainVisualProfile<{ readonly signs: readonly string[] }>;
export const mixed: readonly AnyDomainVisualProfile[] = [massProfile, signProfile];

const doc = { descriptionVi: 'Khối lượng', validVi: 'số dương', unit: 'kg', type: 'số', required: true } as const;
export const docs: DomainPropDocs<Mass> = { mass: doc };

// @ts-expect-error Thiếu mô tả của `mass`.
export const missingDoc: DomainPropDocs<Mass> = {};

// @ts-expect-error Thuộc tính kiểu unknown không khai báo được.
export const looseDoc: DomainPropDocs<{ readonly mass: unknown }> = { mass: doc };

export const definition: TemplateProps<'video', 'concept-definition'> = {
  title: 'Đạo hàm',
  statement: 'Giới hạn của tỷ số gia',
  holdFrames: 60,
};

// @ts-expect-error Thiếu `statement`.
export const noStatement: TemplateProps<'slide', 'concept-definition'> = { title: 'Đạo hàm' };

// @ts-expect-error Sách bắt buộc có mã neo.
export const noAnchor: TemplateProps<'book', 'concept-definition'> = { title: 'x', statement: 'y' };

export const oldName: TemplateProps<'slide', 'concept-definition'> = {
  title: 'x',
  statement: 'y',
  // @ts-expect-error Tên cũ đã bỏ.
  kicker: 'z',
};

export const slideOnly: TemplateProps<'video', 'system-architecture'> = {
  title: 'x',
  layers: [],
  // @ts-expect-error `nodes` chỉ có ở slide.
  nodes: [],
};

export const steps: TemplateProps<'book', 'step-derivation'>['steps'] = [
  { latex: 'x = 1' },
  { title: 'Kết luận' },
  'Chỉ có một câu',
  { detail: 'Chỉ có giải thích' },
  // @ts-expect-error Bước phải có công thức, tiêu đề hoặc lời giải thích.
  { emphasis: true },
];

export const callout: CorePrimitiveProps<'slide', 'Callout'> = { tone: 'info', children: 'x', stepSync: true };

export const oldTone: CorePrimitiveProps<'slide', 'Callout'> = {
  // @ts-expect-error Sắc thái cũ.
  tone: 'theorem',
  children: 'x',
};

export const bookFrames: CorePrimitiveProps<'book', 'Callout'> = {
  children: 'x',
  // @ts-expect-error Sách không có nhịp khung hình.
  delayFrames: 10,
};

// @ts-expect-error Ảnh phải có `alt`.
export const noAlt: CorePrimitiveProps<'book', 'MediaFrame'> = { src: 'a.png' };

export const threeCells: CorePrimitiveProps<'video', 'MatrixQuadrant2x2'> = {
  // @ts-expect-error Ma trận phải đủ bốn ô.
  quadrants: [{ title: 'a' }, { title: 'b' }, { title: 'c' }],
};

// @ts-expect-error Vùng cũ `left` và `right` của split.
export const oldSplit: LayoutPropsMap['split'] = { left: 'a', right: 'b' };

export const headings: TemplateProps<'slide', 'lesson-intro'> = {
  title: 'x',
  objectives: [{ title: 'y' }],
  headings: { objectives: 'Sau buổi học' },
};

export const wrongHeading: TemplateProps<'slide', 'lesson-intro'> = {
  title: 'x',
  objectives: [{ title: 'y' }],
  // @ts-expect-error Template này không có khối `steps`.
  headings: { steps: 'Các bước' },
};

export const live: TemplateProps<'slide', 'theorem-proof'> = {
  title: 'x',
  statement: 'y',
  proofSteps: [{ title: 'z' }],
  fastGeoPreset: 'euler-line',
};

export const placedLabels: CorePrimitiveProps<'video', 'AnnotatedEquation'> = {
  latex: 'E = mc^2',
  annotations: [{ symbolLatex: 'm', meaning: 'khối lượng', offsetPercent: 40, position: 'top' }],
  textSize: 'display',
};

export const stepCode: CorePrimitiveProps<'slide', 'CodeBlock'> = {
  code: 'x',
  stepHighlightMap: { 1: '1-3', 2: [4] },
  startLine: 10,
};

export const freeSize: CorePrimitiveProps<'video', 'RichMathText'> = {
  content: 'x',
  // @ts-expect-error Cỡ chữ theo bậc của theme, không nhập số.
  textSize: 72,
};

export const numberedQuestion: TemplateProps<'slide', 'closing-qa'> = {
  title: 'x',
  questions: [{ badge: '01', question: 'y', hint: 'z' }],
};

export const quantityNote: TemplateProps<'slide', 'physics-force-diagram'> = {
  title: 'x',
  forceDiagram: { inclineAngleDeg: 30, vectors: [{ label: 'P', angleDeg: 270, magnitude: 40 }] },
  quantities: [{ symbolLatex: 'm', meaning: 'khối lượng', value: '2', unit: 'kg', detail: 'đo bằng cân' }],
};
