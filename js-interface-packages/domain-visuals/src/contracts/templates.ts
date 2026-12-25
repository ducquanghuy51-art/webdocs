/**
 * Hợp đồng 28 template (guide-008, mục 6).
 *
 * Bảng `TEMPLATE_DATA_FIELDS` là nơi duy nhất quyết định template nào nhận thuộc tính nào.
 * Kiểu props của từng template và phép kiểm khi chạy đều suy ra từ bảng này.
 *
 * Quy ước nội dung: trường chữ nhận chữ thường, được xen công thức `$…$` và từ nhấn `==…==`;
 * trường có hậu tố `Latex` (và `latex`) chỉ chứa mã LaTeX, không có dấu `$`.
 */
import type { ReactNode } from 'react';
import type { CanonicalThemeId } from '@webdocs/scene-renderer/theme';
import { CANONICAL_TEMPLATE_PURPOSES } from '../schemas/index.js';
import type { ContractIssue } from './checks.js';
import type { LayoutGroupId } from './layouts.js';
import { MEDIUM_PREFIX, type InterfaceMedium } from './naming.js';

// ── Mục con dùng chung ───────────────────────────────────────────────────

/** Mục có tiêu đề. `emphasis` đánh dấu mục được nhấn; mỗi khung chỉ nên có một. */
export interface TitledItem {
  readonly title: string;
  readonly detail?: string;
  readonly emphasis?: boolean;
}

/** Bước lập luận: có công thức, có tiêu đề, hoặc cả hai. */
export type ReasoningStep = (
  | { readonly latex: string; readonly title?: string }
  | { readonly title: string; readonly latex?: string }
) & { readonly detail?: string; readonly emphasis?: boolean };

export interface NotationItem {
  readonly symbolLatex: string;
  readonly meaning: string;
  readonly unit?: string;
}

/** Đại lượng có giá trị, ví dụ `m`, "khối lượng vật", "2", "kg". */
export interface QuantityItem extends NotationItem {
  readonly value?: string;
}

/** Cặp nhãn và giá trị. */
export interface FactItem {
  readonly label: string;
  readonly value: string;
  readonly unit?: string;
  readonly detail?: string;
}

export interface TemplateFieldTypes {
  // Bài học
  readonly courseLabel: string;
  readonly lessonNumber: string;
  readonly sectionNumber: string;
  readonly instructor: string;
  readonly contact: string;
  readonly durationLabel: string;
  readonly lead: string;
  readonly objectives: readonly TitledItem[];
  readonly agenda: readonly (TitledItem & { readonly durationLabel?: string })[];
  // Phát biểu và công thức
  readonly statement: string;
  readonly formulaLatex: string;
  readonly equationNumber: string;
  readonly notations: readonly NotationItem[];
  readonly quantities: readonly QuantityItem[];
  readonly conditions: readonly string[];
  readonly theoremLabel: string;
  readonly proofMethod: 'direct' | 'induction' | 'contradiction';
  readonly proofSteps: readonly ReasoningStep[];
  readonly marginNotes: readonly TitledItem[];
  readonly corollaries: readonly TitledItem[];
  readonly counterexample: string;
  readonly axioms: readonly (TitledItem & { readonly latex: string })[];
  // Gợi mở và trích dẫn
  readonly question: string;
  readonly statistic: FactItem;
  readonly analogy: TitledItem;
  readonly formal: TitledItem;
  readonly mappings: readonly { readonly intuition: string; readonly formal: string }[];
  readonly quote: string;
  readonly author: string;
  readonly source: string;
  readonly context: string;
  readonly takeaways: readonly string[];
  // Phân tích
  readonly left: TitledItem;
  readonly right: TitledItem;
  readonly rows: readonly { readonly criterion: string; readonly left: string; readonly right: string }[];
  readonly verdict: string;
  readonly pillars: readonly (TitledItem & { readonly metric?: string })[];
  readonly annotations: readonly (TitledItem & { readonly marker: string })[];
  readonly milestones: readonly (TitledItem & { readonly time: string })[];
  readonly stages: readonly TitledItem[];
  readonly principle: TitledItem;
  readonly limitation: TitledItem;
  readonly metrics: readonly FactItem[];
  readonly insight: string;
  // Luyện tập
  readonly problem: string;
  readonly givenLatex: string;
  readonly strategy: TitledItem;
  readonly steps: readonly ReasoningStep[];
  readonly conclusion: string;
  readonly answer: string;
  readonly code: string;
  readonly language: string;
  readonly filename: string;
  /** `lines` viết như "3" hoặc "3-5". */
  readonly codeNotes: readonly (TitledItem & { readonly lines: string })[];
  readonly complexity: string;
  readonly checklist: readonly TitledItem[];
  readonly nextAction: string;
  readonly nextLesson: string;
  readonly reading: string;
  readonly questions: readonly { readonly question: string; readonly hint?: string }[];
  readonly layers: readonly TitledItem[];
  /** `layer` là số thứ tự trong `layers`, bắt đầu từ 0. */
  readonly nodes: readonly (TitledItem & { readonly id: string; readonly layer: number })[];
  readonly edges: readonly { readonly from: string; readonly to: string; readonly label?: string }[];
  readonly specs: readonly FactItem[];
  // Hình và thực nghiệm
  readonly visual: ReactNode;
  readonly supportingVisual: ReactNode;
  readonly figureNumber: string;
  readonly caption: string;
  readonly domainLatex: string;
  readonly keyPoints: readonly FactItem[];
  readonly hypothesis: string;
  readonly apparatus: string;
  readonly measurements: readonly FactItem[];
  readonly enthalpyLatex: string;
  readonly mechanismSteps: readonly TitledItem[];
  readonly geometry: string;
  readonly properties: readonly FactItem[];
  readonly invariant: string;
}
export type TemplateFieldName = keyof TemplateFieldTypes;

export type TemplateFieldKind = 'text' | 'latex' | 'list' | 'item' | 'visual';
type KindFor<K extends TemplateFieldName> = K extends `${string}Latex`
  ? 'latex'
  : TemplateFieldTypes[K] extends readonly unknown[]
    ? 'list'
    : TemplateFieldTypes[K] extends string
      ? 'text'
      : TemplateFieldTypes[K] extends TitledItem | FactItem
        ? 'item'
        : 'visual';

/** Từ điển tên thuộc tính: một khái niệm chỉ có một tên ở cả ba studio. */
export const TEMPLATE_FIELDS: {
  readonly [K in TemplateFieldName]: { readonly labelVi: string; readonly kind: KindFor<K> };
} = {
  courseLabel: { labelVi: 'Môn học, lớp', kind: 'text' },
  lessonNumber: { labelVi: 'Số bài', kind: 'text' },
  sectionNumber: { labelVi: 'Số chương mục', kind: 'text' },
  instructor: { labelVi: 'Người giảng', kind: 'text' },
  contact: { labelVi: 'Liên hệ', kind: 'text' },
  durationLabel: { labelVi: 'Thời lượng', kind: 'text' },
  lead: { labelVi: 'Lời dẫn', kind: 'text' },
  objectives: { labelVi: 'Mục tiêu', kind: 'list' },
  agenda: { labelVi: 'Các phần của bài', kind: 'list' },
  statement: { labelVi: 'Phát biểu', kind: 'text' },
  formulaLatex: { labelVi: 'Công thức chính', kind: 'latex' },
  equationNumber: { labelVi: 'Số hiệu công thức', kind: 'text' },
  notations: { labelVi: 'Giải thích ký hiệu', kind: 'list' },
  quantities: { labelVi: 'Đại lượng và giá trị', kind: 'list' },
  conditions: { labelVi: 'Điều kiện', kind: 'list' },
  theoremLabel: { labelVi: 'Loại và số định lý', kind: 'text' },
  proofMethod: { labelVi: 'Cách chứng minh', kind: 'text' },
  proofSteps: { labelVi: 'Các bước chứng minh', kind: 'list' },
  marginNotes: { labelVi: 'Ghi chú bên lề', kind: 'list' },
  corollaries: { labelVi: 'Hệ quả', kind: 'list' },
  counterexample: { labelVi: 'Phản ví dụ', kind: 'text' },
  axioms: { labelVi: 'Tiên đề, tính chất', kind: 'list' },
  question: { labelVi: 'Câu hỏi gợi mở', kind: 'text' },
  statistic: { labelVi: 'Con số gây chú ý', kind: 'item' },
  analogy: { labelVi: 'Hình ảnh trực giác', kind: 'item' },
  formal: { labelVi: 'Khái niệm chính thức', kind: 'item' },
  mappings: { labelVi: 'Đối chiếu trực giác và khái niệm', kind: 'list' },
  quote: { labelVi: 'Câu cần nhớ', kind: 'text' },
  author: { labelVi: 'Tác giả', kind: 'text' },
  source: { labelVi: 'Nguồn', kind: 'text' },
  context: { labelVi: 'Bối cảnh', kind: 'text' },
  takeaways: { labelVi: 'Ý rút ra', kind: 'list' },
  left: { labelVi: 'Phương án trái', kind: 'item' },
  right: { labelVi: 'Phương án phải', kind: 'item' },
  rows: { labelVi: 'Các tiêu chí so sánh', kind: 'list' },
  verdict: { labelVi: 'Kết luận so sánh', kind: 'text' },
  pillars: { labelVi: 'Các trụ cột', kind: 'list' },
  annotations: { labelVi: 'Chú thích trên hình', kind: 'list' },
  milestones: { labelVi: 'Các mốc thời gian', kind: 'list' },
  stages: { labelVi: 'Các giai đoạn', kind: 'list' },
  principle: { labelVi: 'Nguyên tắc', kind: 'item' },
  limitation: { labelVi: 'Giới hạn áp dụng', kind: 'item' },
  metrics: { labelVi: 'Số liệu chính', kind: 'list' },
  insight: { labelVi: 'Nhận định rút ra', kind: 'text' },
  problem: { labelVi: 'Đề bài', kind: 'text' },
  givenLatex: { labelVi: 'Công thức đã cho', kind: 'latex' },
  strategy: { labelVi: 'Hướng giải', kind: 'item' },
  steps: { labelVi: 'Các bước', kind: 'list' },
  conclusion: { labelVi: 'Kết luận', kind: 'text' },
  answer: { labelVi: 'Đáp số', kind: 'text' },
  code: { labelVi: 'Mã nguồn', kind: 'text' },
  language: { labelVi: 'Ngôn ngữ lập trình', kind: 'text' },
  filename: { labelVi: 'Tên tệp', kind: 'text' },
  codeNotes: { labelVi: 'Giải thích dòng mã', kind: 'list' },
  complexity: { labelVi: 'Độ phức tạp', kind: 'text' },
  checklist: { labelVi: 'Danh sách kiểm', kind: 'list' },
  nextAction: { labelVi: 'Việc cần làm tiếp', kind: 'text' },
  nextLesson: { labelVi: 'Bài sau', kind: 'text' },
  reading: { labelVi: 'Đọc thêm', kind: 'text' },
  questions: { labelVi: 'Câu hỏi thảo luận', kind: 'list' },
  layers: { labelVi: 'Các tầng', kind: 'list' },
  nodes: { labelVi: 'Các khối', kind: 'list' },
  edges: { labelVi: 'Các liên kết', kind: 'list' },
  specs: { labelVi: 'Thông số', kind: 'list' },
  visual: { labelVi: 'Hình chính', kind: 'visual' },
  supportingVisual: { labelVi: 'Hình bổ trợ', kind: 'visual' },
  figureNumber: { labelVi: 'Số hình', kind: 'text' },
  caption: { labelVi: 'Chú thích hình', kind: 'text' },
  domainLatex: { labelVi: 'Tập xác định', kind: 'latex' },
  keyPoints: { labelVi: 'Điểm đặc biệt', kind: 'list' },
  hypothesis: { labelVi: 'Giả thuyết', kind: 'text' },
  apparatus: { labelVi: 'Dụng cụ và bố trí', kind: 'text' },
  measurements: { labelVi: 'Số đo', kind: 'list' },
  enthalpyLatex: { labelVi: 'Biến thiên enthalpy', kind: 'latex' },
  mechanismSteps: { labelVi: 'Các bước cơ chế', kind: 'list' },
  geometry: { labelVi: 'Dạng hình học', kind: 'text' },
  properties: { labelVi: 'Tính chất phân tử', kind: 'list' },
  invariant: { labelVi: 'Bất biến', kind: 'text' },
};

// ── Thuộc tính riêng của từng template ───────────────────────────────────

interface TemplateFieldSpec {
  /** Bắt buộc ở cả ba studio: đây là phần cốt lõi của ý. */
  readonly required: readonly TemplateFieldName[];
  /** Không bắt buộc, có ở cả ba studio. */
  readonly optional: readonly TemplateFieldName[];
  /** Không bắt buộc, chỉ có ở studio được nêu. */
  readonly only?: Readonly<Partial<Record<InterfaceMedium, readonly TemplateFieldName[]>>>;
}

/** Khóa theo đúng thứ tự của `CANONICAL_TEMPLATE_PURPOSES`. */
export const TEMPLATE_DATA_FIELDS = {
  'lesson-intro': {
    required: ['objectives'],
    optional: ['courseLabel', 'lessonNumber', 'instructor', 'durationLabel'],
    only: { book: ['lead'] },
  },
  'agenda-roadmap': { required: ['agenda'], optional: ['durationLabel'] },
  'section-divider': { required: ['sectionNumber'], optional: ['lead', 'durationLabel'] },
  'narrative-hook': { required: ['question'], optional: ['lead', 'statistic'] },
  'concept-definition': {
    required: ['statement'],
    optional: ['formulaLatex', 'notations', 'conditions', 'visual'],
    only: { slide: ['equationNumber'], book: ['equationNumber'] },
  },
  'intuition-analogy': {
    required: ['analogy', 'formal'],
    optional: ['formulaLatex', 'mappings', 'visual'],
  },
  'key-takeaway-quote': { required: ['quote'], optional: ['author', 'source', 'context', 'takeaways'] },
  'theorem-proof': {
    required: ['statement', 'proofSteps'],
    optional: ['formulaLatex', 'theoremLabel', 'proofMethod', 'visual'],
    only: { slide: ['marginNotes'], book: ['marginNotes'] },
  },
  'theorem-corollary-edge': {
    required: ['statement', 'corollaries'],
    optional: ['formulaLatex', 'conditions', 'counterexample', 'visual'],
  },
  'property-axioms': { required: ['axioms'], optional: ['statement'] },
  'split-comparison': { required: ['left', 'right', 'rows'], optional: ['verdict'] },
  'pillar-grid': { required: ['pillars'], optional: [] },
  'visual-spotlight': {
    required: ['visual', 'annotations'],
    optional: ['caption'],
    only: { slide: ['figureNumber'], book: ['figureNumber'] },
  },
  'timeline-evolution': { required: ['milestones'], optional: [] },
  'data-story-chart': { required: ['visual', 'insight'], optional: ['metrics', 'source'] },
  'process-framework': { required: ['stages'], optional: ['principle', 'limitation'] },
  'step-derivation': { required: ['steps'], optional: ['problem', 'givenLatex', 'conclusion'] },
  'code-walkthrough': { required: ['code', 'language', 'codeNotes'], optional: ['filename', 'complexity'] },
  'worked-example': {
    required: ['problem', 'steps', 'answer'],
    optional: ['givenLatex', 'strategy', 'insight', 'visual'],
  },
  'summary-checklist': { required: ['checklist'], optional: ['nextAction', 'nextLesson', 'reading'] },
  'closing-qa': { required: ['questions'], optional: ['lead', 'instructor', 'contact'] },
  'system-architecture': { required: ['layers'], optional: ['specs'], only: { slide: ['nodes', 'edges'] } },
  'function-analysis': {
    required: ['formulaLatex', 'visual'],
    optional: ['domainLatex', 'keyPoints', 'notations'],
    only: { slide: ['supportingVisual'], book: ['supportingVisual'] },
  },
  'physics-force-diagram': { required: ['visual', 'quantities'], optional: ['steps', 'conditions'] },
  'physics-experiment-lab': {
    required: ['visual', 'conclusion'],
    optional: ['formulaLatex', 'hypothesis', 'apparatus', 'measurements'],
    only: { slide: ['supportingVisual'], book: ['supportingVisual'] },
  },
  'chemistry-reaction': {
    required: ['formulaLatex', 'visual'],
    optional: ['conditions', 'enthalpyLatex', 'mechanismSteps'],
  },
  'chemistry-molecular': {
    required: ['formulaLatex', 'visual'],
    optional: ['geometry', 'properties', 'insight'],
    only: { slide: ['supportingVisual'], book: ['supportingVisual'] },
  },
  'algorithm-trace': {
    required: ['visual'],
    optional: ['lead', 'complexity', 'invariant'],
    only: { slide: ['code', 'language', 'filename'], book: ['code', 'language', 'filename'] },
  },
} as const satisfies Readonly<Record<string, TemplateFieldSpec>>;

export type TemplateId = keyof typeof TEMPLATE_DATA_FIELDS;
export const TEMPLATE_IDS = Object.keys(TEMPLATE_DATA_FIELDS) as readonly TemplateId[];

type RequiredField<Id extends TemplateId> = (typeof TEMPLATE_DATA_FIELDS)[Id]['required'][number];
type OnlyField<M extends InterfaceMedium, Id extends TemplateId> = (typeof TEMPLATE_DATA_FIELDS)[Id] extends {
  readonly only: { readonly [K in M]: readonly (infer F)[] };
}
  ? F
  : never;
type OptionalField<M extends InterfaceMedium, Id extends TemplateId> =
  | (typeof TEMPLATE_DATA_FIELDS)[Id]['optional'][number]
  | OnlyField<M, Id>;
export type TemplateFieldOf<M extends InterfaceMedium, Id extends TemplateId> = Extract<
  RequiredField<Id> | OptionalField<M, Id>,
  TemplateFieldName
>;

/** Dữ liệu riêng của một template ở một studio. */
export type TemplateData<M extends InterfaceMedium, Id extends TemplateId> = {
  readonly [K in RequiredField<Id>]: TemplateFieldTypes[K];
} & {
  readonly [K in Extract<OptionalField<M, Id>, TemplateFieldName>]?: TemplateFieldTypes[K];
};

export function templateFieldNames(
  medium: InterfaceMedium,
  id: TemplateId,
): { readonly required: readonly TemplateFieldName[]; readonly optional: readonly TemplateFieldName[] } {
  const spec: TemplateFieldSpec = TEMPLATE_DATA_FIELDS[id];
  return { required: spec.required, optional: [...spec.optional, ...(spec.only?.[medium] ?? [])] };
}

// ── Kiểu gốc ─────────────────────────────────────────────────────────────

/** Bốn phần chung; mỗi phần chỉ có một tên ở cả ba studio. */
export interface TemplateBaseProps {
  /** Dòng chữ nhỏ trên tiêu đề. */
  readonly eyebrow?: string;
  readonly title: string;
  readonly subtitle?: string;
  /** Chân khung: nguồn trích dẫn, ghi chú cuối. */
  readonly footer?: ReactNode;
}

export interface VideoTemplateBaseProps extends TemplateBaseProps {
  /** Số khung hình chờ trước khi vào. */
  readonly delayFrames?: number;
  /** Số khung hình lệch nhau giữa hai mục kế tiếp. */
  readonly staggerFrames?: number;
  /** Số khung hình giữ yên ở cuối; không dưới `MIN_HOLD_FRAMES`. */
  readonly holdFrames?: number;
}

export interface SlideTemplateBaseProps extends TemplateBaseProps {
  /** Đổi theme cho riêng slide này; bỏ trống thì theo cả bộ slide. */
  readonly theme?: CanonicalThemeId;
}

export interface BookTemplateBaseProps extends TemplateBaseProps {
  /** Mã neo để liên kết tới mục này; duy nhất trong một trang. */
  readonly anchorId: string;
  /** Nội dung viết tiếp bên trong mục. */
  readonly children?: ReactNode;
}

export interface TemplateBasePropsMap {
  readonly video: VideoTemplateBaseProps;
  readonly slide: SlideTemplateBaseProps;
  readonly book: BookTemplateBaseProps;
}

const BASE_PROP_NAMES: { readonly [M in InterfaceMedium]: Readonly<Record<keyof TemplateBasePropsMap[M], true>> } = {
  video: { eyebrow: true, title: true, subtitle: true, footer: true, delayFrames: true, staggerFrames: true, holdFrames: true },
  slide: { eyebrow: true, title: true, subtitle: true, footer: true, theme: true },
  book: { eyebrow: true, title: true, subtitle: true, footer: true, anchorId: true, children: true },
};

/** Props công khai của một template, ví dụ `TemplateProps<'video', 'concept-definition'>`. */
export type TemplateProps<M extends InterfaceMedium, Id extends TemplateId> = TemplateBasePropsMap[M] &
  TemplateData<M, Id>;

const TEMPLATE_SUFFIX = { video: 'Scene', slide: 'Template', book: 'Section' } as const;

/** `concept-definition` → `VideoConceptDefinitionScene`, `SlideConceptDefinitionTemplate`, `BookConceptDefinitionSection`. */
export function templateComponentName(medium: InterfaceMedium, id: TemplateId): string {
  const purpose = CANONICAL_TEMPLATE_PURPOSES.find((item) => item.id === id);
  if (!purpose) throw new Error(`Không có template "${id}" trong danh mục.`);
  return `${MEDIUM_PREFIX[medium]}${purpose.pascalName}${TEMPLATE_SUFFIX[medium]}`;
}

// ── Luật riêng theo phương tiện ──────────────────────────────────────────

/** Giữ hình cuối ít nhất chừng này khung hình (guide-008, mục 6.4). */
export const MIN_HOLD_FRAMES = 45;

export const MEDIUM_CANVAS = {
  video: { width: 1920, height: 1080, formats: ['16:9', '9:16', '4:5', '1:1'] },
  slide: { width: 1280, height: 720, formats: ['16:9', '4:3'] },
  book: { measureCh: 65, formats: ['web', 'tablet', 'mobile', 'a4'] },
} as const;
export type MediumFormat<M extends InterfaceMedium> = (typeof MEDIUM_CANVAS)[M]['formats'][number];

export interface VideoTemplateRules {
  readonly enterFrames: number;
  readonly holdFrames: number;
  readonly exitFrames: number;
  readonly reducedMotion: 'final-frame';
}

export interface SlideTemplateRules {
  /** Tổng số bước; 1 nghĩa là hiện đủ ngay. */
  readonly steps: number;
  /** Đọc được gì ở bước đầu và bước cuối. */
  readonly firstStepVi: string;
  readonly lastStepVi: string;
  readonly reducedMotion: 'all-steps';
}

export interface BookTemplateRules {
  /** `keep-together`: không cắt đôi khi in. `between-items`: chỉ ngắt giữa hai mục. */
  readonly pageBreak: 'keep-together' | 'between-items';
}

export interface TemplateRulesMap {
  readonly video: VideoTemplateRules;
  readonly slide: SlideTemplateRules;
  readonly book: BookTemplateRules;
}

// ── Hồ sơ 9 phần ─────────────────────────────────────────────────────────

export interface CapacityRange {
  readonly min: number;
  readonly ideal: number;
  readonly max: number;
}

export interface FieldCapacity {
  /** Số mục của một danh sách. */
  readonly items?: CapacityRange;
  /** Số ký tự của trường chữ, hoặc của chữ dài nhất trong mỗi mục. Không dùng cho công thức. */
  readonly characters?: CapacityRange;
  /** Số dòng; chỉ dùng cho mã nguồn. */
  readonly lines?: CapacityRange;
}

export interface TemplateSamples<TProps> {
  /** Một bài thật, đúng khoa học, bằng tiếng Việt. */
  readonly typical: TProps;
  readonly shortest: TProps;
  readonly longest: TProps;
}

export interface TemplateProfile<M extends InterfaceMedium, Id extends TemplateId> {
  readonly id: Id;
  readonly medium: M;
  /** 1. Người học hiểu điều gì sau khung này, trong một câu. */
  readonly purposeVi: string;
  /** 2. Khai báo theo luật riêng của phương tiện. */
  readonly rules: TemplateRulesMap[M];
  /** 3. Ý nghĩa từng trường dữ liệu riêng trong template này. */
  readonly fields: Readonly<Record<TemplateFieldOf<M, Id>, string>>;
  /** 4. Sức chứa. */
  readonly capacity: Readonly<Partial<Record<TemplateFieldOf<M, Id> | 'title' | 'subtitle', FieldCapacity>>>;
  /** 5. Khi quá tải: rút gọn, chia khung hoặc báo lỗi. */
  readonly overflow: { readonly strategy: 'condense' | 'split' | 'error'; readonly noteVi: string };
  /** 6. Điểm nhấn duy nhất. */
  readonly focalPoint: { readonly field: TemplateFieldOf<M, Id> | 'title'; readonly reasonVi: string };
  /** 7. Bố cục. */
  readonly layout: LayoutGroupId;
  /** 8. Dữ liệu mẫu. */
  readonly samples: TemplateSamples<TemplateProps<M, Id>>;
  /** 9. Tài liệu. Bảng props sinh từ `fields` và `TEMPLATE_FIELDS`. */
  readonly docs: { readonly mdx: string; readonly jsx: string };
}

/** Bộ hồ sơ đủ 28 template của một studio. */
export type TemplateProfileSet<M extends InterfaceMedium> = {
  readonly [Id in TemplateId]: TemplateProfile<M, Id>;
};

/** Độ dài phần chữ hiện ra; bỏ dấu nhấn `==` và công thức `$…$`, vì độ dài mã không phản ánh bề rộng. */
function visibleLength(text: string): number {
  return Array.from(text.replace(/\$\$?[^$]*\$\$?/g, '').replaceAll('==', '').normalize('NFC')).length;
}

function longestText(value: unknown): number {
  if (typeof value === 'string') return visibleLength(value);
  if (Array.isArray(value)) return Math.max(0, ...value.map(longestText));
  if (typeof value !== 'object' || value === null) return 0;
  return Math.max(
    0,
    ...Object.entries(value)
      .filter(([key]) => key !== 'id' && !/latex$/i.test(key))
      .map(([, item]) => longestText(item)),
  );
}

/**
 * Kiểm props truyền vào một template: tên lạ, thiếu trường bắt buộc, dấu `$` trong trường LaTeX.
 * Truyền thêm `capacity` để kiểm sức chứa.
 */
export function checkTemplateProps(
  medium: InterfaceMedium,
  id: TemplateId,
  props: Readonly<Record<string, unknown>>,
  capacity: Readonly<Record<string, FieldCapacity | undefined>> = {},
): readonly ContractIssue[] {
  const issues: ContractIssue[] = [];
  const { required, optional } = templateFieldNames(medium, id);
  const dataFields: readonly string[] = [...required, ...optional];
  const isMissing = (value: unknown) =>
    value === undefined || value === null || value === '' || (Array.isArray(value) && value.length === 0);

  for (const name of ['title', ...(medium === 'book' ? ['anchorId'] : []), ...required]) {
    if (isMissing(props[name])) issues.push({ path: name, message: 'Trường bắt buộc đang thiếu hoặc trống.' });
  }
  for (const [name, value] of Object.entries(props)) {
    if (!dataFields.includes(name) && !Object.hasOwn(BASE_PROP_NAMES[medium], name)) {
      issues.push({ path: name, message: `Template "${id}" ở ${medium} không có thuộc tính này.` });
      continue;
    }
    if (dataFields.includes(name)) issues.push(...findDollarInLatex(value, name));

    const limits = capacity[name];
    if (limits?.items && Array.isArray(value)) {
      issues.push(...compareCapacity(value.length, limits.items, name, 'mục'));
    }
    if (limits?.lines && typeof value === 'string') {
      issues.push(...compareCapacity(value.trimEnd().split('\n').length, limits.lines, name, 'dòng'));
    }
    if (limits?.characters && !isMissing(value)) {
      issues.push(...compareCapacity(longestText(value), limits.characters, name, 'ký tự'));
    }
  }
  return issues;
}

function compareCapacity(actual: number, { min, max }: CapacityRange, path: string, unit: string): ContractIssue[] {
  if (actual >= min && actual <= max) return [];
  return [{ path, message: `Có ${actual} ${unit}, sức chứa từ ${min} đến ${max}.` }];
}

/** Dò trong dữ liệu thuần; bỏ qua phần tử React. */
function findDollarInLatex(value: unknown, path: string): ContractIssue[] {
  if (typeof value === 'string') {
    return /latex$/i.test(path) && value.includes('$')
      ? [{ path, message: 'Trường LaTeX không được chứa dấu "$".' }]
      : [];
  }
  if (Array.isArray(value)) return value.flatMap((item, index) => findDollarInLatex(item, `${path}[${index}]`));
  if (typeof value !== 'object' || value === null || '$$typeof' in value) return [];
  return Object.entries(value).flatMap(([key, item]) => findDollarInLatex(item, `${path}.${key}`));
}

/** Kiểm hồ sơ đủ và khớp với chính nó (TPL-1). Danh sách rỗng nghĩa là đạt. */
export function validateTemplateProfile<M extends InterfaceMedium, Id extends TemplateId>(
  profile: TemplateProfile<M, Id>,
): readonly ContractIssue[] {
  const issues: ContractIssue[] = [];
  const requireText = (value: string | undefined, path: string) => {
    if (!value?.trim()) issues.push({ path, message: 'Đang bỏ trống.' });
  };
  const { required, optional } = templateFieldNames(profile.medium, profile.id);
  const capacity = profile.capacity as Readonly<Record<string, FieldCapacity | undefined>>;
  const fieldNotes = profile.fields as Readonly<Record<string, string | undefined>>;

  requireText(profile.purposeVi, 'purposeVi');
  requireText(profile.overflow.noteVi, 'overflow.noteVi');
  requireText(profile.focalPoint.reasonVi, 'focalPoint.reasonVi');
  for (const name of [...required, ...optional]) requireText(fieldNotes[name], `fields.${name}`);

  // Mọi tiêu đề, trường bắt buộc và danh sách đều phải có sức chứa; hình và công thức tự co theo khung.
  const needsCapacity = [...required, ...optional].filter((name) => {
    const { kind } = TEMPLATE_FIELDS[name];
    return kind === 'list' || (required.includes(name) && (kind === 'text' || kind === 'item') && name !== 'language');
  });
  for (const name of ['title', ...needsCapacity]) {
    const limits = capacity[name];
    const isList = name !== 'title' && TEMPLATE_FIELDS[name as TemplateFieldName].kind === 'list';
    if (!limits?.characters && !(isList && limits?.items) && !(name === 'code' && limits?.lines)) {
      issues.push({ path: `capacity.${name}`, message: 'Chưa khai báo sức chứa.' });
    } else if (isList && !limits.items) {
      issues.push({ path: `capacity.${name}.items`, message: 'Danh sách phải khai báo số mục.' });
    }
  }
  for (const [name, limits] of Object.entries(capacity)) {
    for (const [unit, range] of Object.entries(limits ?? {}) as [string, CapacityRange][]) {
      if (!(range.min <= range.ideal && range.ideal <= range.max && range.min >= 0)) {
        issues.push({ path: `capacity.${name}.${unit}`, message: 'Cần thứ tự: tối thiểu ≤ đẹp nhất ≤ tối đa.' });
      }
    }
  }

  if (profile.medium === 'video') {
    const { holdFrames } = profile.rules as VideoTemplateRules;
    if (!(holdFrames >= MIN_HOLD_FRAMES)) {
      issues.push({ path: 'rules.holdFrames', message: `Giữ hình cuối ${holdFrames} khung hình, cần từ ${MIN_HOLD_FRAMES}.` });
    }
  } else if (profile.medium === 'slide') {
    const rules = profile.rules as SlideTemplateRules;
    if (!Number.isInteger(rules.steps) || rules.steps < 1) {
      issues.push({ path: 'rules.steps', message: 'Số bước phải là số nguyên từ 1.' });
    }
    requireText(rules.firstStepVi, 'rules.firstStepVi');
    requireText(rules.lastStepVi, 'rules.lastStepVi');
  }

  for (const name of ['typical', 'shortest', 'longest'] as const) {
    const sample = profile.samples[name] as unknown as Readonly<Record<string, unknown>>;
    issues.push(
      ...checkTemplateProps(profile.medium, profile.id, sample, capacity).map((item) => ({
        ...item,
        path: `samples.${name}.${item.path}`,
      })),
    );
  }

  const component = templateComponentName(profile.medium, profile.id);
  requireText(profile.docs.mdx, 'docs.mdx');
  if (!profile.docs.jsx.includes(`<${component}`)) {
    issues.push({ path: 'docs.jsx', message: `Ví dụ phải dùng <${component}>.` });
  }
  return issues;
}
