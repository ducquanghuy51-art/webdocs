/**
 * Hợp đồng 28 template (guide-008, mục 6).
 *
 * Bảng `TEMPLATE_DATA_FIELDS` là nơi duy nhất quyết định template nào nhận thuộc tính nào.
 * Kiểu props của từng template và phép kiểm khi chạy đều suy ra từ bảng này.
 *
 * Dữ liệu có cấu trúc (biểu đồ, bảng biến thiên, phân tử…) giữ nguyên cấu trúc; template vẽ bằng
 * hình trong `domain-visuals`. `visual` là lựa chọn thêm khi người soạn muốn tự đưa hình vào.
 *
 * Quy ước nội dung: trường chữ nhận chữ thường, được xen công thức `$…$` và từ nhấn `==…==`;
 * trường có hậu tố `Latex` (và `latex`) chỉ chứa mã LaTeX, không có dấu `$`.
 */
import type { CSSProperties, ReactNode } from 'react';
import type { CanonicalThemeId, Tone } from '@webdocs/scene-renderer/theme';
import type { BohrAtomViewProps } from '../chemistry/bohr-atom/types.js';
import type { EnergyProfileViewProps } from '../chemistry/energy-profile/types.js';
import type { MoleculeAtomNode, MoleculeBondEdge } from '../chemistry/molecule-diagram/types.js';
import type { TraceTableViewProps } from '../code/trace-table/types.js';
import type { VariationTableViewProps } from '../math/variation-table/types.js';
import type { ElectricCircuitViewProps } from '../physics/electric-circuit/types.js';
import type { DomainVisualBaseProps } from '../theme.js';
import { CANONICAL_TEMPLATE_PURPOSES } from '../schemas/index.js';
import type { ContractIssue } from './checks.js';
import type { LayoutGroupId } from './layouts.js';
import { MEDIUM_PREFIX, type InterfaceMedium } from './naming.js';

// ── Mục con dùng chung ───────────────────────────────────────────────────

/** Mục có tiêu đề. `emphasis` đánh dấu mục được nhấn; mỗi khung chỉ nên có một. */
export interface TitledItem {
  readonly id?: string;
  /** Nhãn ngắn đi kèm: số thứ tự, mã chú thích, giai đoạn. */
  readonly marker?: string;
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
  readonly detail?: string;
}

/** Cặp nhãn và giá trị. */
export interface FactItem {
  readonly label: string;
  readonly value: string;
  readonly unit?: string;
  readonly detail?: string;
}

/** Số liệu chính, có thể kèm biến động. */
export interface MetricItem extends FactItem {
  readonly delta?: string;
  readonly trend?: 'up' | 'down' | 'neutral';
  readonly sparkline?: readonly number[];
  readonly emphasis?: boolean;
}

/** Hàng của bảng thông số. */
export interface SpecItem extends FactItem {
  readonly code?: string;
  readonly tolerance?: string;
  readonly emphasis?: boolean;
}

// ── Dữ liệu có cấu trúc cho hình ─────────────────────────────────────────

/** Phần dữ liệu của một hình trong `domain-visuals`, bỏ thuộc tính khung chung. */
type FigureData<TViewProps> = Omit<TViewProps, keyof DomainVisualBaseProps>;

export interface ChartData {
  readonly title?: string;
  readonly subtitle?: string;
  readonly unit?: string;
  readonly categories: readonly string[];
  readonly series: readonly { readonly label: string; readonly values: readonly number[] }[];
  readonly baseline?: { readonly value: number; readonly label?: string };
}

export interface ScatterPlotData {
  readonly title?: string;
  readonly subtitle?: string;
  readonly xLabel?: string;
  readonly yLabel?: string;
  readonly xUnit?: string;
  readonly yUnit?: string;
  readonly points: readonly {
    readonly x: number;
    readonly y: number;
    readonly label?: string;
    readonly group?: string;
    readonly size?: number;
    readonly emphasis?: boolean;
  }[];
}

export interface DataTableData {
  readonly title?: string;
  readonly columns: readonly {
    readonly key: string;
    readonly label: string;
    readonly unit?: string;
    readonly align?: 'left' | 'right' | 'center';
    readonly numeric?: boolean;
    readonly width?: string;
    /** Giá trị tối đa của thanh vẽ trong ô; bỏ trống thì không vẽ thanh. */
    readonly inlineBarMax?: number;
  }[];
  readonly rows: readonly {
    readonly id: string;
    readonly cells: Readonly<Record<string, string | number>>;
    readonly emphasis?: boolean;
  }[];
}

export interface FunctionPlotData {
  readonly preset: 'cubic-extrema' | 'sine-damped' | 'gaussian-bell' | 'rational-asymptote';
  readonly xMin: number;
  readonly xMax: number;
  readonly yMin: number;
  readonly yMax: number;
  readonly xLabel?: string;
  readonly yLabel?: string;
  readonly integralRange?: readonly [number, number];
  readonly verticalAsymptoteX?: number;
  readonly keyPoints: readonly {
    readonly id: string;
    readonly x: number;
    readonly y: number;
    readonly label: string;
    readonly kind: 'extremum' | 'root' | 'inflection' | 'anchor';
  }[];
}

export interface ForceDiagramData {
  readonly bodyLabel?: string;
  /** Góc mặt phẳng nghiêng (độ); bỏ trống thì vẽ vật tự do. */
  readonly inclineAngleDeg?: number;
  readonly vectors: readonly {
    readonly label: string;
    readonly angleDeg: number;
    readonly magnitude: number;
    /** Chữ số in cạnh ký hiệu, ví dụ "42.4". */
    readonly valueLabel?: string;
    readonly unit?: string;
    readonly tone?: Tone;
  }[];
}

export interface EnergyProfileData extends FigureData<EnergyProfileViewProps> {
  readonly transitionLabel?: string;
  readonly activationLabel?: string;
  /** Năng lượng hoạt hóa khi có xúc tác; vẽ thêm đường thứ hai. */
  readonly catalyzedActivationEnergy?: number;
  readonly unit?: string;
}

export interface MoleculeAtom extends MoleculeAtomNode {
  readonly polarity?: 'delta+' | 'delta-';
}

export interface MoleculeBond extends MoleculeBondEdge {
  readonly label?: string;
  readonly dashed?: boolean;
}

/** Trạng thái của mảng ở một bước chạy thuật toán. */
export interface AlgorithmFrame {
  readonly stepLabel: string;
  /** Dòng mã đang chạy, viết như "3" hoặc "3-5". */
  readonly lines: string;
  readonly detail: string;
  readonly values: readonly (number | string)[];
  readonly pointers: readonly { readonly index: number; readonly label: string; readonly tone?: Tone }[];
  readonly cellStates: readonly ('default' | 'active' | 'sorted' | 'eliminated')[];
  readonly invariant: string;
}

export interface TemplateFieldTypes {
  // Bài học
  readonly courseLabel: string;
  readonly subject: string;
  readonly level: string;
  readonly lessonNumber: string;
  readonly sectionNumber: string;
  readonly instructor: string;
  readonly instructorRole: string;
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
  readonly marginNotes: readonly (TitledItem & { readonly latex?: string })[];
  /** Mục đang được làm nổi, tính từ 0; các mục khác mờ đi. */
  readonly activeIndex: number;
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
  readonly metrics: readonly MetricItem[];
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
  readonly complexityNote: string;
  readonly checklist: readonly TitledItem[];
  readonly nextAction: string;
  readonly nextLesson: string;
  readonly reading: string;
  readonly questions: readonly { readonly marker?: string; readonly question: string; readonly hint?: string }[];
  readonly layers: readonly (TitledItem & { readonly metric?: string })[];
  /** `layer` là số thứ tự trong `layers`, bắt đầu từ 0. */
  readonly nodes: readonly (TitledItem & { readonly id: string; readonly layer: number })[];
  readonly edges: readonly {
    readonly from: string;
    readonly to: string;
    readonly label?: string;
    readonly dashed?: boolean;
    /** Bước hiện liên kết, tính từ 1. */
    readonly step?: number;
  }[];
  readonly specs: readonly SpecItem[];
  readonly terminalEntries: readonly {
    readonly kind: 'command' | 'stdout' | 'stderr' | 'success' | 'info';
    readonly text: string;
    readonly prompt?: string;
    readonly step?: number;
  }[];
  // Hình và thực nghiệm
  readonly visual: ReactNode;
  readonly figureNumber: string;
  readonly figureCaption: string;
  readonly chart: ChartData;
  readonly scatterPlot: ScatterPlotData;
  readonly dataTable: DataTableData;
  readonly plot: FunctionPlotData;
  readonly variationTable: FigureData<VariationTableViewProps>;
  readonly forceDiagram: ForceDiagramData;
  readonly circuit: FigureData<ElectricCircuitViewProps>;
  readonly energyProfile: EnergyProfileData;
  readonly atoms: readonly MoleculeAtom[];
  readonly bonds: readonly MoleculeBond[];
  readonly bohrAtom: FigureData<BohrAtomViewProps>;
  readonly traceTable: FigureData<TraceTableViewProps>;
  readonly frames: readonly AlgorithmFrame[];
  readonly domainLatex: string;
  readonly keyPoints: readonly FactItem[];
  /** Công thức chia thành phần; `termId` nối phần với mục cùng `id` trong `formulaTerms`. */
  readonly formulaParts: readonly { readonly latex: string; readonly termId?: string }[];
  readonly formulaTerms: readonly {
    readonly id: string;
    readonly symbolLatex: string;
    readonly title: string;
    readonly detail: string;
    readonly seriesIndex?: 1 | 2 | 3 | 4 | 5 | 6;
  }[];
  readonly hypothesis: string;
  readonly apparatus: string;
  readonly measurements: readonly FactItem[];
  readonly enthalpyLatex: string;
  readonly mechanismSteps: readonly TitledItem[];
  readonly moleculeName: string;
  readonly geometry: string;
  readonly properties: readonly SpecItem[];
  readonly targetLabel: string;
  readonly timeComplexity: string;
  readonly spaceComplexity: string;
  readonly invariant: string;
  // Tính trực tiếp bằng gói `fast*`
  readonly fastCalcExpression: string;
  readonly fastCalcPreset: 'riemann-rectangles' | 'signed-area-sine' | 'two-curves-area';
  readonly fastGeoPreset: 'euler-line' | 'circumcircle' | 'cube-3d';
  readonly fastGeoStepIndex: number;
  readonly fastStatsValues: readonly number[];
  readonly fastStatsCsv: string;
  readonly fastGraphDemo: boolean;
  readonly fastGraphSource: string;
  readonly fastGraphTarget: string;
  readonly diagramPreset: 'vector-projection' | 'gradient-descent' | 'dp-dag';
}
export type TemplateFieldName = keyof TemplateFieldTypes;

export type TemplateFieldKind = 'text' | 'latex' | 'list' | 'item' | 'data' | 'option' | 'visual';
type KindFor<K extends TemplateFieldName> = K extends `${string}Latex`
  ? 'latex'
  : ReactNode extends TemplateFieldTypes[K]
    ? 'visual'
    : TemplateFieldTypes[K] extends readonly unknown[]
      ? 'list'
      : TemplateFieldTypes[K] extends string
        ? string extends TemplateFieldTypes[K]
          ? 'text'
          : 'option'
        : TemplateFieldTypes[K] extends TitledItem | FactItem
          ? 'item'
          : 'data';

/** Từ điển tên thuộc tính: một khái niệm chỉ có một tên ở cả ba studio. */
export const TEMPLATE_FIELDS: {
  readonly [K in TemplateFieldName]: { readonly labelVi: string; readonly kind: KindFor<K> };
} = {
  courseLabel: { labelVi: 'Môn học, lớp', kind: 'text' },
  lessonNumber: { labelVi: 'Số bài', kind: 'text' },
  sectionNumber: { labelVi: 'Số chương mục', kind: 'text' },
  subject: { labelVi: 'Lĩnh vực', kind: 'text' },
  level: { labelVi: 'Trình độ', kind: 'text' },
  instructor: { labelVi: 'Người giảng', kind: 'text' },
  instructorRole: { labelVi: 'Vai trò người giảng', kind: 'text' },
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
  proofMethod: { labelVi: 'Cách chứng minh', kind: 'option' },
  proofSteps: { labelVi: 'Các bước chứng minh', kind: 'list' },
  marginNotes: { labelVi: 'Ghi chú bên lề', kind: 'list' },
  activeIndex: { labelVi: 'Mục đang làm nổi', kind: 'data' },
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
  complexityNote: { labelVi: 'Nhận xét độ phức tạp', kind: 'text' },
  checklist: { labelVi: 'Danh sách kiểm', kind: 'list' },
  nextAction: { labelVi: 'Việc cần làm tiếp', kind: 'text' },
  nextLesson: { labelVi: 'Bài sau', kind: 'text' },
  reading: { labelVi: 'Đọc thêm', kind: 'text' },
  questions: { labelVi: 'Câu hỏi thảo luận', kind: 'list' },
  layers: { labelVi: 'Các tầng', kind: 'list' },
  nodes: { labelVi: 'Các khối', kind: 'list' },
  edges: { labelVi: 'Các đường nối', kind: 'list' },
  specs: { labelVi: 'Thông số', kind: 'list' },
  terminalEntries: { labelVi: 'Nhật ký lệnh', kind: 'list' },
  visual: { labelVi: 'Hình chính', kind: 'visual' },
  figureNumber: { labelVi: 'Số hình', kind: 'text' },
  figureCaption: { labelVi: 'Chú thích hình', kind: 'text' },
  chart: { labelVi: 'Biểu đồ cột', kind: 'data' },
  scatterPlot: { labelVi: 'Đồ thị phân tán', kind: 'data' },
  dataTable: { labelVi: 'Bảng số liệu', kind: 'data' },
  plot: { labelVi: 'Đồ thị hàm số', kind: 'data' },
  variationTable: { labelVi: 'Bảng biến thiên', kind: 'data' },
  forceDiagram: { labelVi: 'Sơ đồ lực', kind: 'data' },
  circuit: { labelVi: 'Mạch điện', kind: 'data' },
  energyProfile: { labelVi: 'Giản đồ năng lượng', kind: 'data' },
  atoms: { labelVi: 'Các nguyên tử', kind: 'list' },
  bonds: { labelVi: 'Các liên kết hóa học', kind: 'list' },
  bohrAtom: { labelVi: 'Mô hình nguyên tử Bohr', kind: 'data' },
  traceTable: { labelVi: 'Bảng chạy từng bước', kind: 'data' },
  frames: { labelVi: 'Trạng thái từng bước', kind: 'list' },
  domainLatex: { labelVi: 'Tập xác định', kind: 'latex' },
  keyPoints: { labelVi: 'Điểm đặc biệt', kind: 'list' },
  formulaParts: { labelVi: 'Các phần của công thức', kind: 'list' },
  formulaTerms: { labelVi: 'Ý nghĩa từng phần', kind: 'list' },
  hypothesis: { labelVi: 'Giả thuyết', kind: 'text' },
  apparatus: { labelVi: 'Dụng cụ và bố trí', kind: 'text' },
  measurements: { labelVi: 'Số đo', kind: 'list' },
  enthalpyLatex: { labelVi: 'Biến thiên enthalpy', kind: 'latex' },
  mechanismSteps: { labelVi: 'Các bước cơ chế', kind: 'list' },
  moleculeName: { labelVi: 'Tên phân tử', kind: 'text' },
  geometry: { labelVi: 'Dạng hình học', kind: 'text' },
  properties: { labelVi: 'Tính chất phân tử', kind: 'list' },
  targetLabel: { labelVi: 'Mục tiêu tìm kiếm', kind: 'text' },
  timeComplexity: { labelVi: 'Độ phức tạp thời gian', kind: 'text' },
  spaceComplexity: { labelVi: 'Độ phức tạp bộ nhớ', kind: 'text' },
  invariant: { labelVi: 'Bất biến', kind: 'text' },
  fastCalcExpression: { labelVi: 'Biểu thức tính bằng fastcalc', kind: 'text' },
  fastCalcPreset: { labelVi: 'Hình tích phân có sẵn', kind: 'option' },
  fastGeoPreset: { labelVi: 'Hình học có sẵn', kind: 'option' },
  fastGeoStepIndex: { labelVi: 'Bước dựng hình', kind: 'data' },
  fastStatsValues: { labelVi: 'Dãy số thống kê', kind: 'list' },
  fastStatsCsv: { labelVi: 'Dãy số thống kê dạng CSV', kind: 'text' },
  fastGraphDemo: { labelVi: 'Dùng đồ thị mẫu', kind: 'data' },
  fastGraphSource: { labelVi: 'Đỉnh xuất phát', kind: 'text' },
  fastGraphTarget: { labelVi: 'Đỉnh đích', kind: 'text' },
  diagramPreset: { labelVi: 'Sơ đồ có sẵn', kind: 'option' },
};

// ── Thuộc tính riêng của từng template ───────────────────────────────────

interface TemplateFieldSpec {
  /** Bắt buộc ở cả ba studio: đây là phần cốt lõi của ý. */
  readonly required: readonly TemplateFieldName[];
  /** Không bắt buộc, có ở cả ba studio. */
  readonly optional: readonly TemplateFieldName[];
  /** Phải có ít nhất một trong các trường này (chỉ tính trường mà studio nhận). */
  readonly anyOf?: readonly TemplateFieldName[];
  /** Thuộc tính đặc thù của một studio, kèm một câu lý do. Không bắt buộc. */
  readonly native?: Readonly<
    Partial<Record<InterfaceMedium, Readonly<Partial<Record<TemplateFieldName, string>>>>>
  >;
}

const LIVE_COMPUTE = 'Người trình bày đổi dữ liệu và thấy kết quả tính ngay trên slide.';

/** Khóa theo đúng thứ tự của `CANONICAL_TEMPLATE_PURPOSES`. */
export const TEMPLATE_DATA_FIELDS = {
  'lesson-intro': {
    required: ['objectives'],
    optional: ['courseLabel', 'lessonNumber', 'instructor', 'durationLabel'],
    native: {
      slide: {
        subject: 'Slide mở đầu có dải thông tin buổi học, tách khỏi mã môn.',
        level: 'Người nghe cần biết trình độ của buổi học.',
      },
      book: { lead: 'Trang mở chương có đoạn dẫn để đọc.' },
    },
  },
  'agenda-roadmap': { required: ['agenda'], optional: ['durationLabel'] },
  'section-divider': {
    required: ['sectionNumber'],
    optional: ['lead', 'durationLabel'],
    native: { slide: { courseLabel: 'Slide chuyển mục nhắc lại tên bài giảng ở góc.' } },
  },
  'narrative-hook': { required: ['question'], optional: ['lead', 'statistic'] },
  'concept-definition': {
    required: ['statement'],
    optional: ['formulaLatex', 'notations', 'conditions', 'visual'],
    native: {
      slide: { equationNumber: 'Để người nói gọi lại công thức ở slide sau.' },
      book: { equationNumber: 'Để dẫn chiếu công thức trong sách.' },
    },
  },
  'intuition-analogy': {
    required: ['analogy', 'formal'],
    optional: ['formulaLatex', 'mappings', 'visual'],
  },
  'key-takeaway-quote': { required: ['quote'], optional: ['author', 'source', 'context', 'takeaways'] },
  'theorem-proof': {
    required: ['statement', 'proofSteps'],
    optional: ['formulaLatex', 'theoremLabel', 'lead', 'proofMethod', 'visual'],
    native: {
      video: {
        corollaries: 'Video kể liền mạch từ chứng minh sang hệ quả trong một cảnh.',
        counterexample: 'Như hệ quả: phản ví dụ khép lại cảnh chứng minh.',
        activeIndex: 'Lời đọc chỉ vào một bước, các bước khác mờ đi.',
      },
      slide: {
        marginNotes: 'Slide có cột lề để người nói ghi thêm.',
        fastGeoPreset: LIVE_COMPUTE,
        fastGeoStepIndex: LIVE_COMPUTE,
      },
      book: { marginNotes: 'Sách có lề để đặt ghi chú.' },
    },
  },
  'theorem-corollary-edge': {
    required: ['statement', 'corollaries'],
    optional: ['formulaLatex', 'conditions', 'counterexample', 'visual'],
  },
  'property-axioms': {
    required: ['axioms'],
    optional: ['statement'],
    native: { video: { activeIndex: 'Lời đọc chỉ vào một tính chất, các tính chất khác mờ đi.' } },
  },
  'split-comparison': { required: ['left', 'right', 'rows'], optional: ['verdict'] },
  'pillar-grid': { required: ['pillars'], optional: [] },
  'visual-spotlight': {
    required: ['annotations'],
    optional: ['visual', 'figureCaption'],
    anyOf: ['visual', 'diagramPreset', 'fastGeoPreset', 'fastCalcPreset'],
    native: {
      slide: {
        figureNumber: 'Để người nói gọi lại hình ở slide sau.',
        diagramPreset: 'Ba sơ đồ dựng sẵn, chọn được ngay khi soạn.',
        fastGeoPreset: LIVE_COMPUTE,
        fastCalcPreset: LIVE_COMPUTE,
      },
      book: { figureNumber: 'Để dẫn chiếu hình trong sách.' },
    },
  },
  'timeline-evolution': { required: ['milestones'], optional: [] },
  'data-story-chart': {
    required: ['insight'],
    optional: ['chart', 'visual', 'metrics', 'source'],
    anyOf: ['chart', 'visual', 'fastStatsValues', 'fastStatsCsv'],
    native: { slide: { fastStatsValues: LIVE_COMPUTE, fastStatsCsv: LIVE_COMPUTE } },
  },
  'process-framework': { required: ['stages'], optional: ['principle', 'limitation'] },
  'step-derivation': {
    required: ['steps'],
    optional: ['problem', 'givenLatex', 'conclusion'],
    native: { slide: { fastCalcExpression: LIVE_COMPUTE } },
  },
  'code-walkthrough': { required: ['code', 'language', 'codeNotes'], optional: ['filename', 'complexityNote'] },
  'worked-example': {
    required: ['problem', 'answer'],
    optional: ['steps', 'givenLatex', 'strategy', 'insight', 'visual'],
    native: { slide: { fastCalcExpression: LIVE_COMPUTE } },
  },
  'summary-checklist': { required: ['checklist'], optional: ['nextAction', 'nextLesson', 'reading'] },
  'closing-qa': { required: ['questions'], optional: ['lead', 'instructor', 'instructorRole', 'contact'] },
  'system-architecture': {
    required: ['layers'],
    optional: ['specs'],
    native: {
      slide: {
        nodes: 'Slide đủ rộng để vẽ sơ đồ khối và cho tín hiệu chạy theo bước.',
        edges: 'Đi cùng `nodes`.',
        terminalEntries: 'Người trình bày chạy thử lệnh ngay cạnh sơ đồ.',
      },
    },
  },
  'function-analysis': {
    required: ['formulaLatex'],
    optional: ['domainLatex', 'keyPoints', 'notations', 'variationTable', 'visual'],
    anyOf: ['variationTable', 'visual', 'plot', 'fastCalcExpression'],
    native: {
      slide: {
        plot: 'Đồ thị vẽ dần khi trình bày, có diện tích và tiệm cận.',
        fastCalcExpression: LIVE_COMPUTE,
        equationNumber: 'Để người nói gọi lại công thức ở slide sau.',
        formulaParts: 'Người trình bày rê vào từng phần của công thức.',
        formulaTerms: 'Đi cùng `formulaParts`.',
      },
    },
  },
  'physics-force-diagram': {
    required: ['quantities'],
    optional: ['forceDiagram', 'visual', 'figureCaption', 'steps', 'conditions'],
    anyOf: ['forceDiagram', 'visual'],
  },
  'physics-experiment-lab': {
    required: ['conclusion'],
    optional: [
      'visual',
      'formulaLatex',
      'hypothesis',
      'apparatus',
      'measurements',
      'scatterPlot',
      'dataTable',
      'circuit',
    ],
    anyOf: ['visual', 'scatterPlot', 'dataTable', 'circuit'],
  },
  'chemistry-reaction': {
    required: ['formulaLatex'],
    optional: ['energyProfile', 'visual', 'conditions', 'enthalpyLatex', 'mechanismSteps'],
    anyOf: ['energyProfile', 'visual'],
  },
  'chemistry-molecular': {
    required: ['formulaLatex'],
    optional: ['atoms', 'bonds', 'bohrAtom', 'visual', 'moleculeName', 'geometry', 'properties', 'insight'],
    anyOf: ['atoms', 'bohrAtom', 'visual'],
  },
  'algorithm-trace': {
    required: [],
    optional: ['traceTable', 'visual', 'lead', 'timeComplexity', 'spaceComplexity', 'invariant'],
    anyOf: ['traceTable', 'visual', 'frames', 'fastGraphDemo', 'fastGraphSource'],
    native: {
      slide: {
        frames: 'Mỗi bước bấm hiện một trạng thái của mảng, khớp dòng mã.',
        targetLabel: 'Đi cùng `frames`.',
        code: 'Slide đủ rộng để đặt mã cạnh hình.',
        language: 'Đi cùng `code`.',
        filename: 'Đi cùng `code`.',
        fastGraphDemo: LIVE_COMPUTE,
        fastGraphSource: LIVE_COMPUTE,
        fastGraphTarget: LIVE_COMPUTE,
      },
      book: {
        code: 'Người đọc tự đối chiếu mã với bảng.',
        language: 'Đi cùng `code`.',
        filename: 'Đi cùng `code`.',
      },
    },
  },
} as const satisfies Readonly<Record<string, TemplateFieldSpec>>;

export type TemplateId = keyof typeof TEMPLATE_DATA_FIELDS;
export const TEMPLATE_IDS = Object.keys(TEMPLATE_DATA_FIELDS) as readonly TemplateId[];

type RequiredField<Id extends TemplateId> = (typeof TEMPLATE_DATA_FIELDS)[Id]['required'][number];
type NativeField<M extends InterfaceMedium, Id extends TemplateId> = (typeof TEMPLATE_DATA_FIELDS)[Id] extends {
  readonly native: { readonly [K in M]: infer F };
}
  ? keyof F
  : never;
type OptionalField<M extends InterfaceMedium, Id extends TemplateId> =
  | (typeof TEMPLATE_DATA_FIELDS)[Id]['optional'][number]
  | NativeField<M, Id>;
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
): {
  readonly required: readonly TemplateFieldName[];
  readonly optional: readonly TemplateFieldName[];
  readonly anyOf: readonly TemplateFieldName[];
} {
  const spec: TemplateFieldSpec = TEMPLATE_DATA_FIELDS[id];
  const native = Object.keys(spec.native?.[medium] ?? {}) as TemplateFieldName[];
  const optional = [...spec.optional, ...native];
  return { required: spec.required, optional, anyOf: (spec.anyOf ?? []).filter((name) => optional.includes(name)) };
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
  /** Các ý ngắn hiện lần lượt ở chân khung. */
  readonly highlights?: readonly string[];
  /** Một dòng ghi chú ở chân khung. */
  readonly caption?: string;
  readonly showProgressBar?: boolean;
  /** Chỉ hiện từng này mục; phần còn lại ghi "+n". */
  readonly maxItems?: number;
  /** Nền của vùng nội dung: `read` trong suốt, `operate` thẻ nổi, `persuade` thẻ viền nhấn. */
  readonly surfaceMode?: 'read' | 'operate' | 'persuade';
  /** `minimal` ẩn dòng nhỏ và thanh tiến độ; `immersive` ẩn cả đầu và chân khung. */
  readonly chromeVariant?: 'standard' | 'minimal' | 'immersive';
  readonly density?: 'dense' | 'standard' | 'spacious';
  /** `center` căn giữa phần đầu và nâng nội dung lên tâm thị giác. */
  readonly headerAlign?: 'left' | 'center';
  /** Nâng nội dung lên tâm thị giác mà không căn giữa phần đầu. */
  readonly opticalCenterLift?: boolean;
  /** Số khung hình chờ trước khi vào. */
  readonly delayFrames?: number;
  /** Số khung hình lệch nhau giữa hai mục kế tiếp. */
  readonly staggerFrames?: number;
  /** Số khung hình giữ yên ở cuối; không dưới `MIN_HOLD_FRAMES`. */
  readonly holdFrames?: number;
  readonly style?: CSSProperties;
  /** Nội dung thêm bên dưới phần chính. */
  readonly children?: ReactNode;
}

export interface SlideTemplateBaseProps extends TemplateBaseProps {
  /** Đổi theme cho riêng slide này; bỏ trống thì theo cả bộ slide. */
  readonly theme?: CanonicalThemeId;
  /** Mã mục ở góc trên bên phải, đối diện `eyebrow`. */
  readonly sectionCode?: string;
  /** Nhãn chủ đề ở chân slide, đối diện nguồn trích dẫn. */
  readonly sectionTag?: string;
}

export interface BookTemplateBaseProps extends TemplateBaseProps {
  /** Mã neo để liên kết tới mục này; duy nhất trong một trang. */
  readonly anchorId: string;
  /** Các ý ngắn ở chân mục. */
  readonly highlights?: readonly string[];
  /** Một dòng ghi chú ở chân mục. */
  readonly caption?: string;
  readonly style?: CSSProperties;
  /** Nội dung viết tiếp bên trong mục. */
  readonly children?: ReactNode;
}

export interface TemplateBasePropsMap {
  readonly video: VideoTemplateBaseProps;
  readonly slide: SlideTemplateBaseProps;
  readonly book: BookTemplateBaseProps;
}

/** Đổi nhãn của từng khối trên slide, ví dụ `{ objectives: 'Sau buổi học' }`. */
export type SlideHeadings<Id extends TemplateId> = Readonly<Partial<Record<TemplateFieldOf<'slide', Id>, string>>>;

const COMMON_BASE = { eyebrow: true, title: true, subtitle: true, footer: true } as const;

const BASE_PROPS: { readonly [M in InterfaceMedium]: Readonly<Record<keyof TemplateBasePropsMap[M], true>> } = {
  video: {
    ...COMMON_BASE,
    highlights: true,
    caption: true,
    showProgressBar: true,
    maxItems: true,
    surfaceMode: true,
    chromeVariant: true,
    density: true,
    headerAlign: true,
    opticalCenterLift: true,
    delayFrames: true,
    staggerFrames: true,
    holdFrames: true,
    style: true,
    children: true,
  },
  slide: { ...COMMON_BASE, theme: true, sectionCode: true, sectionTag: true },
  book: { ...COMMON_BASE, anchorId: true, highlights: true, caption: true, style: true, children: true },
};

/** Thuộc tính kiểu gốc của từng studio. */
export const TEMPLATE_BASE_PROP_NAMES: Readonly<Record<InterfaceMedium, readonly string[]>> = {
  video: Object.keys(BASE_PROPS.video),
  slide: [...Object.keys(BASE_PROPS.slide), 'headings'],
  book: Object.keys(BASE_PROPS.book),
};

/** Props công khai của một template, ví dụ `TemplateProps<'video', 'concept-definition'>`. */
export type TemplateProps<M extends InterfaceMedium, Id extends TemplateId> = TemplateBasePropsMap[M] &
  TemplateData<M, Id> &
  (M extends 'slide' ? { readonly headings?: SlideHeadings<Id> } : unknown);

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
 * Kiểm props truyền vào một template: tên lạ, thiếu trường bắt buộc, thiếu hình, dấu `$` trong trường LaTeX.
 * Truyền thêm `capacity` để kiểm sức chứa.
 */
export function checkTemplateProps(
  medium: InterfaceMedium,
  id: TemplateId,
  props: Readonly<Record<string, unknown>>,
  capacity: Readonly<Record<string, FieldCapacity | undefined>> = {},
): readonly ContractIssue[] {
  const issues: ContractIssue[] = [];
  const { required, optional, anyOf } = templateFieldNames(medium, id);
  const dataFields: readonly string[] = [...required, ...optional];
  const isMissing = (value: unknown) =>
    value === undefined || value === null || value === '' || (Array.isArray(value) && value.length === 0);

  for (const name of ['title', ...(medium === 'book' ? ['anchorId'] : []), ...required]) {
    if (isMissing(props[name])) issues.push({ path: name, message: 'Trường bắt buộc đang thiếu hoặc trống.' });
  }
  if (anyOf.length > 0 && anyOf.every((name) => isMissing(props[name]))) {
    issues.push({ path: anyOf[0], message: `Cần ít nhất một trong: ${anyOf.join(', ')}.` });
  }
  for (const [name, value] of Object.entries(props)) {
    if (!dataFields.includes(name) && !TEMPLATE_BASE_PROP_NAMES[medium].includes(name)) {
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
