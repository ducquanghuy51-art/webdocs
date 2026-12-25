/**
 * Nội dung của template: kiểu dữ liệu, tên hiển thị và dạng dữ liệu của từng trường.
 *
 * Trường chữ nhận chữ thường, được xen công thức `$…$` và từ nhấn `==…==`. Trường có hậu tố `Latex`
 * (và `latex`) chỉ chứa mã LaTeX, không có dấu `$`. Mục con viết gọn được bằng một chuỗi khi nội dung
 * vốn chỉ có một chuỗi; không phải đặt thêm tiêu đề.
 */
import type { ReactNode } from 'react';
import { TONES, type Tone } from '@webdocs/scene-renderer/theme';
import type { BohrAtomViewProps } from '../chemistry/bohr-atom/types.js';
import type { EnergyProfileViewProps } from '../chemistry/energy-profile/types.js';
import type { MoleculeAtomNode, MoleculeBondEdge } from '../chemistry/molecule-diagram/types.js';
import type { TraceTableViewProps } from '../code/trace-table/types.js';
import type { VariationTableViewProps } from '../math/variation-table/types.js';
import type { ElectricCircuitViewProps } from '../physics/electric-circuit/types.js';
import type { DomainVisualBaseProps } from '../theme.js';
import { listOf, objectOf, optional, type ValueShape } from './shapes.js';

// ── Mục con dùng chung ───────────────────────────────────────────────────

interface ItemExtras {
  readonly id?: string;
  /** Nhãn ngắn in cạnh mục: số thứ tự, mã chú thích, giai đoạn. */
  readonly badge?: string;
  /** Mục được nhấn; mỗi khung chỉ nên có một. */
  readonly emphasis?: boolean;
}

/** Mục nội dung: có `title`, có `detail`, hoặc cả hai. Dữ liệu chỉ có một câu dài thì dùng `detail`. */
export type ContentItem = ItemExtras &
  ({ readonly title: string; readonly detail?: string } | { readonly title?: string; readonly detail: string });

/** Mục nội dung viết gọn được bằng một chuỗi. */
export type ContentEntry = string | ContentItem;

/** Bước lập luận: có ít nhất một trong tiêu đề, công thức, lời giải thích. */
export type ReasoningStep = { readonly emphasis?: boolean } & (
  | { readonly latex: string; readonly title?: string; readonly detail?: string }
  | { readonly latex?: string; readonly title: string; readonly detail?: string }
  | { readonly latex?: string; readonly title?: string; readonly detail: string }
);
export type ReasoningEntry = string | ReasoningStep;

/** `symbolLatex` là đúng một ký hiệu đang được giải thích; `latex` là cả một công thức. */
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

/** Số liệu không cần tên vì chỉ có một. */
type Unlabeled<T extends FactItem> = Omit<T, 'label'> & { readonly label?: string };
export type StatisticItem = Unlabeled<FactItem>;

/** Số liệu chính, có thể kèm biến động. */
export interface MetricItem extends FactItem {
  readonly delta?: string;
  readonly trend?: 'up' | 'down' | 'neutral';
  readonly sparkline?: readonly number[];
  readonly emphasis?: boolean;
}

/** Hàng của bảng thông số. */
export interface SpecItem extends FactItem {
  /** Mã ngắn ở đầu hàng, ví dụ `M`. */
  readonly badge?: string;
  readonly tolerance?: string;
  readonly emphasis?: boolean;
}

export interface QuestionItem {
  readonly badge?: string;
  readonly question: string;
  readonly hint?: string;
}

// ── Dữ liệu có cấu trúc cho hình ─────────────────────────────────────────

/** Phần dữ liệu của một hình trong `domain-visuals`, bỏ thuộc tính khung chung nhưng giữ tên hình. */
type FigureData<TViewProps> = Omit<TViewProps, Exclude<keyof DomainVisualBaseProps, 'title'>>;

export interface ChartSeries {
  readonly label?: string;
  readonly values: readonly number[];
}

export interface ChartData {
  readonly title?: string;
  readonly subtitle?: string;
  readonly unit?: string;
  readonly categories: readonly string[];
  /** Tên chuỗi chỉ cần khi có từ hai chuỗi. */
  readonly series: readonly [ChartSeries] | readonly (ChartSeries & { readonly label: string })[];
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
  /** Các điểm được đánh dấu trên đồ thị. */
  readonly points: readonly {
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
  /** Bỏ trống thì hình dựng bộ lực chuẩn trên mặt nghiêng (trọng lực, phản lực, ma sát). */
  readonly vectors?: readonly {
    /** Tên lực, ví dụ "Phản lực". */
    readonly label: string;
    /** Ký hiệu in cạnh mũi tên, ví dụ `F_{\text{ms}}`. */
    readonly symbolLatex?: string;
    readonly angleDeg: number;
    readonly magnitude: number;
    /** Chữ số in cạnh ký hiệu, ví dụ "42.4". */
    readonly valueLabel?: string;
    readonly unit?: string;
    readonly tone?: Tone;
  }[];
}

/**
 * `activationEnergy` là Ea, tính từ mức CHẤT ĐẦU lên đỉnh: đỉnh ở `reactantsEnergy + activationEnergy`.
 * Không truyền mức tuyệt đối của đỉnh.
 */
export interface EnergyProfileData extends FigureData<EnergyProfileViewProps> {
  readonly transitionLabel?: string;
  /** Chữ in cạnh mũi tên Ea; con số trong đó phải bằng `activationEnergy`. */
  readonly activationLabel?: string;
  /** Ea khi có xúc tác, cũng tính từ mức chất đầu; vẽ thêm đường thứ hai. */
  readonly catalyzedActivationEnergy?: number;
  readonly unit?: string;
}

export interface MoleculeAtom extends Omit<MoleculeAtomNode, 'highlight'> {
  readonly emphasis?: boolean;
  readonly polarity?: 'delta+' | 'delta-';
}

export interface MoleculeBond extends MoleculeBondEdge {
  readonly id?: string;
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
  readonly objectives: readonly ContentEntry[];
  readonly agenda: readonly (string | (ContentItem & { readonly durationLabel?: string }))[];
  // Phát biểu và công thức
  readonly statement: string;
  readonly formulaLatex: string;
  readonly equationNumber: string;
  readonly notations: readonly NotationItem[];
  readonly quantities: readonly (string | QuantityItem)[];
  readonly conditions: readonly string[];
  readonly theoremLabel: string;
  readonly proofMethod: 'direct' | 'induction' | 'contradiction';
  readonly proofSteps: readonly ReasoningEntry[];
  readonly marginNotes: readonly (ContentItem & { readonly latex?: string })[];
  /** Mục đang được làm nổi, tính từ 0; các mục khác mờ đi. */
  readonly activeIndex: number;
  readonly corollaries: readonly ContentEntry[];
  readonly counterexample: string;
  readonly axioms: readonly (ContentItem & { readonly latex: string })[];
  // Gợi mở và trích dẫn
  readonly question: string;
  /** Con số đứng một mình; `label` tùy chọn. */
  readonly statistic: StatisticItem;
  readonly analogy: ContentEntry;
  /** Khái niệm chính thức ứng với hình ảnh trực giác. */
  readonly concept: ContentEntry;
  readonly mappings: readonly { readonly intuition: string; readonly concept: string }[];
  readonly quote: string;
  readonly author: string;
  readonly source: string;
  readonly context: string;
  readonly takeaways: readonly string[];
  // Phân tích
  readonly left: ContentEntry;
  readonly right: ContentEntry;
  readonly rows: readonly { readonly criterion: string; readonly left: string; readonly right: string }[];
  /** Nên chọn phương án nào; chỉ dùng khi so sánh. */
  readonly verdict: string;
  readonly pillars: readonly (string | (ContentItem & { readonly metric?: string }))[];
  readonly annotations: readonly (ContentItem & { readonly badge: string })[];
  readonly milestones: readonly (string | (ContentItem & { readonly time: string }))[];
  readonly stages: readonly ContentEntry[];
  readonly principle: ContentEntry;
  readonly limitation: ContentEntry;
  /** Tên số liệu chỉ cần khi có từ hai số liệu. */
  readonly metrics: readonly [Unlabeled<MetricItem>] | readonly MetricItem[];
  /** Điều nhìn ra được từ một hình hoặc bộ số liệu. */
  readonly insight: string;
  // Luyện tập
  readonly problem: string;
  readonly givenLatex: string;
  readonly strategy: ContentEntry;
  readonly steps: readonly ReasoningEntry[];
  /** Điều chứng minh hoặc đo được sau một chuỗi bước. */
  readonly conclusion: string;
  readonly answer: string;
  readonly code: string;
  readonly language: string;
  readonly filename: string;
  /** `lines` viết như "3" hoặc "3-5". */
  readonly codeNotes: readonly (ContentItem & { readonly lines: string })[];
  readonly complexityNote: string;
  readonly checklist: readonly ContentEntry[];
  readonly nextAction: string;
  readonly nextLesson: string;
  readonly reading: string;
  readonly questions: readonly (string | QuestionItem)[];
  readonly layers: readonly (string | (ContentItem & { readonly metric?: string }))[];
  /** `layer` là số thứ tự trong `layers`, bắt đầu từ 0. */
  readonly nodes: readonly (ContentItem & { readonly id: string; readonly layer: number })[];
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
  readonly measurements: readonly (string | FactItem)[];
  readonly enthalpyLatex: string;
  readonly mechanismSteps: readonly ContentEntry[];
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
        : TemplateFieldTypes[K] extends ContentEntry | StatisticItem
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
  concept: { labelVi: 'Khái niệm chính thức', kind: 'item' },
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

// ── Dạng dữ liệu để kiểm khi chạy ────────────────────────────────────────

const text = { type: 'text' } as const;
const latex = { type: 'latex' } as const;
const raw = { type: 'raw' } as const;
const number = { type: 'number' } as const;
const boolean = { type: 'boolean' } as const;
const option = <T extends string>(...options: readonly T[]) => ({ type: 'option', options }) as const;
const figure = (id: string) => ({ type: 'figure', id }) as const;

const itemFields = {
  id: optional(raw),
  badge: optional(text),
  title: optional(text),
  detail: optional(text),
  emphasis: optional(boolean),
};
const itemRules = { anyOf: ['title', 'detail'] } as const;
const entryRules = { ...itemRules, allowText: true } as const;

const entry = objectOf<ContentItem>(itemFields, entryRules);
const reasoning = objectOf<ReasoningStep>(
  { latex: optional(latex), title: optional(text), detail: optional(text), emphasis: optional(boolean) },
  { anyOf: ['title', 'latex', 'detail'], allowText: true },
);
const notationFields = { symbolLatex: latex, meaning: text, unit: optional(text) };
const factFields = { label: text, value: text, unit: optional(text), detail: optional(text) };
const tone = option(...TONES);

/** Dạng của từng trường. Khóa của mỗi mục phải khớp kiểu ở `TemplateFieldTypes`, thiếu một khóa là lỗi biên dịch. */
export const TEMPLATE_FIELD_SHAPES: Readonly<Record<TemplateFieldName, ValueShape>> = {
  courseLabel: text,
  lessonNumber: text,
  sectionNumber: text,
  subject: text,
  level: text,
  instructor: text,
  instructorRole: text,
  contact: text,
  durationLabel: text,
  lead: text,
  statement: text,
  formulaLatex: latex,
  equationNumber: text,
  theoremLabel: text,
  counterexample: text,
  question: text,
  quote: text,
  author: text,
  source: text,
  context: text,
  verdict: text,
  insight: text,
  problem: text,
  givenLatex: latex,
  conclusion: text,
  answer: text,
  code: raw,
  language: raw,
  filename: raw,
  complexityNote: text,
  nextAction: text,
  nextLesson: text,
  reading: text,
  figureNumber: text,
  figureCaption: text,
  domainLatex: latex,
  hypothesis: text,
  apparatus: text,
  enthalpyLatex: latex,
  moleculeName: text,
  geometry: text,
  targetLabel: text,
  timeComplexity: text,
  spaceComplexity: text,
  invariant: text,
  fastCalcExpression: raw,
  fastStatsCsv: raw,
  fastGraphSource: raw,
  fastGraphTarget: raw,
  objectives: listOf(entry),
  agenda: listOf(objectOf<ContentItem & { readonly durationLabel?: string }>({ ...itemFields, durationLabel: optional(text) }, entryRules)),
  notations: listOf(objectOf<NotationItem>(notationFields)),
  quantities: listOf(
    objectOf<QuantityItem>({ ...notationFields, value: optional(text), detail: optional(text) }, { allowText: true }),
  ),
  conditions: listOf(text),
  proofMethod: option('direct', 'induction', 'contradiction'),
  proofSteps: listOf(reasoning),
  marginNotes: listOf(
    objectOf<ContentItem & { readonly latex?: string }>({ ...itemFields, latex: optional(latex) }, itemRules),
  ),
  activeIndex: number,
  corollaries: listOf(entry),
  axioms: listOf(objectOf<ContentItem & { readonly latex: string }>({ ...itemFields, latex }, itemRules)),
  statistic: objectOf<StatisticItem>({ ...factFields, label: optional(text) }),
  analogy: entry,
  concept: entry,
  mappings: listOf(objectOf<TemplateFieldTypes['mappings'][number]>({ intuition: text, concept: text })),
  takeaways: listOf(text),
  left: entry,
  right: entry,
  rows: listOf(objectOf<TemplateFieldTypes['rows'][number]>({ criterion: text, left: text, right: text })),
  pillars: listOf(objectOf<ContentItem & { readonly metric?: string }>({ ...itemFields, metric: optional(text) }, entryRules)),
  annotations: listOf(objectOf<ContentItem & { readonly badge: string }>({ ...itemFields, badge: text }, itemRules)),
  milestones: listOf(objectOf<ContentItem & { readonly time: string }>({ ...itemFields, time: text }, entryRules)),
  stages: listOf(entry),
  principle: entry,
  limitation: entry,
  metrics: listOf(
    objectOf<MetricItem>({
      ...factFields,
      delta: optional(text),
      trend: optional(option('up', 'down', 'neutral')),
      sparkline: optional(listOf(number)),
      emphasis: optional(boolean),
    }),
    { singleMayOmit: 'label' },
  ),
  strategy: entry,
  steps: listOf(reasoning),
  codeNotes: listOf(objectOf<ContentItem & { readonly lines: string }>({ ...itemFields, lines: raw }, itemRules)),
  checklist: listOf(entry),
  questions: listOf(
    objectOf<QuestionItem>({ badge: optional(text), question: text, hint: optional(text) }, { allowText: true }),
  ),
  layers: listOf(objectOf<ContentItem & { readonly metric?: string }>({ ...itemFields, metric: optional(text) }, entryRules)),
  nodes: listOf(
    objectOf<ContentItem & { readonly id: string; readonly layer: number }>({ ...itemFields, id: raw, layer: number }, itemRules),
  ),
  edges: listOf(
    objectOf<TemplateFieldTypes['edges'][number]>({
      from: raw,
      to: raw,
      label: optional(text),
      dashed: optional(boolean),
      step: optional(number),
    }),
  ),
  specs: listOf(objectOf<SpecItem>({ ...factFields, badge: optional(text), tolerance: optional(text), emphasis: optional(boolean) })),
  terminalEntries: listOf(
    objectOf<TemplateFieldTypes['terminalEntries'][number]>({
      kind: option('command', 'stdout', 'stderr', 'success', 'info'),
      text: raw,
      prompt: optional(raw),
      step: optional(number),
    }),
  ),
  visual: { type: 'node' },
  chart: objectOf<ChartData>({
    title: optional(text),
    subtitle: optional(text),
    unit: optional(text),
    categories: listOf(text),
    series: listOf(objectOf<ChartSeries & { readonly label: string }>({ label: text, values: listOf(number) }), { singleMayOmit: 'label' }),
    baseline: optional(objectOf<NonNullable<ChartData['baseline']>>({ value: number, label: optional(text) })),
  }),
  scatterPlot: objectOf<ScatterPlotData>({
    title: optional(text),
    subtitle: optional(text),
    xLabel: optional(text),
    yLabel: optional(text),
    xUnit: optional(text),
    yUnit: optional(text),
    points: listOf(
      objectOf<ScatterPlotData['points'][number]>({
        x: number,
        y: number,
        label: optional(text),
        group: optional(text),
        size: optional(number),
        emphasis: optional(boolean),
      }),
    ),
  }),
  dataTable: objectOf<DataTableData>({
    title: optional(text),
    columns: listOf(
      objectOf<DataTableData['columns'][number]>({
        key: raw,
        label: text,
        unit: optional(text),
        align: optional(option('left', 'right', 'center')),
        numeric: optional(boolean),
        width: optional(raw),
        inlineBarMax: optional(number),
      }),
    ),
    rows: listOf(
      objectOf<DataTableData['rows'][number]>({
        id: raw,
        cells: { type: 'record', of: { type: 'textOrNumber' } },
        emphasis: optional(boolean),
      }),
    ),
  }),
  plot: objectOf<FunctionPlotData>({
    preset: option('cubic-extrema', 'sine-damped', 'gaussian-bell', 'rational-asymptote'),
    xMin: number,
    xMax: number,
    yMin: number,
    yMax: number,
    xLabel: optional(text),
    yLabel: optional(text),
    integralRange: optional(listOf(number)),
    verticalAsymptoteX: optional(number),
    points: listOf(
      objectOf<FunctionPlotData['points'][number]>({
        id: raw,
        x: number,
        y: number,
        label: text,
        kind: option('extremum', 'root', 'inflection', 'anchor'),
      }),
    ),
  }),
  variationTable: figure('VariationTableView'),
  forceDiagram: objectOf<ForceDiagramData>({
    bodyLabel: optional(text),
    inclineAngleDeg: optional(number),
    vectors: optional(
      listOf(
        objectOf<NonNullable<ForceDiagramData['vectors']>[number]>({
          label: text,
          symbolLatex: optional(latex),
          angleDeg: number,
          magnitude: number,
          valueLabel: optional(text),
          unit: optional(text),
          tone: optional(tone),
        }),
      ),
    ),
  }),
  circuit: figure('ElectricCircuitView'),
  energyProfile: objectOf<EnergyProfileData>({
    title: optional(text),
    reactantsEnergy: number,
    activationEnergy: number,
    productsEnergy: number,
    reactantsLabel: optional(text),
    productsLabel: optional(text),
    deltaHLabel: optional(text),
    transitionLabel: optional(text),
    activationLabel: optional(text),
    catalyzedActivationEnergy: optional(number),
    unit: optional(text),
  }),
  atoms: listOf(
    objectOf<MoleculeAtom>({
      id: raw,
      element: raw,
      x: number,
      y: number,
      charge: optional(text),
      polarity: optional(option('delta+', 'delta-')),
      emphasis: optional(boolean),
    }),
  ),
  bonds: listOf(
    objectOf<MoleculeBond>({
      id: optional(raw),
      from: raw,
      to: raw,
      order: optional(number),
      label: optional(text),
      dashed: optional(boolean),
    }),
  ),
  bohrAtom: figure('BohrAtomView'),
  traceTable: figure('TraceTableView'),
  frames: listOf(
    objectOf<AlgorithmFrame>({
      stepLabel: text,
      lines: raw,
      detail: text,
      values: listOf({ type: 'textOrNumber' }),
      pointers: listOf(
        objectOf<AlgorithmFrame['pointers'][number]>({ index: number, label: text, tone: optional(tone) }),
      ),
      cellStates: listOf(option('default', 'active', 'sorted', 'eliminated')),
      invariant: text,
    }),
  ),
  keyPoints: listOf(objectOf<FactItem>(factFields)),
  formulaParts: listOf(objectOf<TemplateFieldTypes['formulaParts'][number]>({ latex, termId: optional(raw) })),
  formulaTerms: listOf(
    objectOf<TemplateFieldTypes['formulaTerms'][number]>({
      id: raw,
      symbolLatex: latex,
      title: text,
      detail: text,
      seriesIndex: optional({ type: 'ordinal', max: 6 }),
    }),
  ),
  measurements: listOf(objectOf<FactItem>(factFields, { allowText: true })),
  mechanismSteps: listOf(entry),
  properties: listOf(objectOf<SpecItem>({ ...factFields, badge: optional(text), tolerance: optional(text), emphasis: optional(boolean) })),
  fastCalcPreset: option('riemann-rectangles', 'signed-area-sine', 'two-curves-area'),
  fastGeoPreset: option('euler-line', 'circumcircle', 'cube-3d'),
  fastGeoStepIndex: number,
  fastStatsValues: listOf(number),
  fastGraphDemo: boolean,
  diagramPreset: option('vector-projection', 'gradient-descent', 'dp-dag'),
};
