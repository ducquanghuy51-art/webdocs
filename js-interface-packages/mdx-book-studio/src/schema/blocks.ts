// Quy ước về các thẻ được hỗ trợ. Nguồn: docs/authoring/syntax.md.

/** Tên dãy số. Các thẻ cùng dãy đếm chung trong một chương. */
export type CounterName = "statement" | "exercise" | "equation" | "table" | "figure" | "reference";

export interface BlockSpec {
  /** Chữ người đọc nhìn thấy. */
  label: string;
  counter?: CounterName;
  requiredAttributes: readonly string[];
  optionalAttributes: readonly string[];
  /** Thẻ khối được phép đặt bên trong. */
  allowedChildren: readonly string[];
  /** Chỉ được đặt bên trong thẻ này. */
  onlyInside?: string;
  /**
   * Thẻ bọc đúng một nội dung loại này (công thức riêng dòng, bảng). Thẻ loại này được
   * coi là nội dung thường: đặt được trong mọi khối, và không chứa khối nào.
   */
  wraps?: "math" | "table";
  /** Cũng là nội dung thường như thẻ bọc: đặt được trong mọi khối có nội dung thường. */
  ordinary?: boolean;
  /** Được để trống phần bên trong thẻ (hình không có chú thích). */
  mayBeEmpty?: boolean;
  /** Bên trong chỉ gồm đoạn văn. */
  paragraphsOnly?: boolean;
  /** Khối chỉ chứa các thẻ con này, ít nhất `min` thẻ, không có nội dung thường. */
  onlyChildren?: { tag: string; min: number };
}

// Mới hỗ trợ một phần số thẻ; thẻ khác bị báo "chưa hỗ trợ".
export const BLOCKS = {
  Epigraph: {
    label: "Lời đề từ",
    requiredAttributes: [],
    optionalAttributes: ["source"],
    allowedChildren: [],
    paragraphsOnly: true,
  },
  Lead: {
    label: "Dẫn nhập",
    requiredAttributes: [],
    optionalAttributes: [],
    allowedChildren: [],
    paragraphsOnly: true,
  },
  Objectives: {
    label: "Mục tiêu bài học",
    requiredAttributes: [],
    optionalAttributes: ["id", "title"],
    allowedChildren: [],
  },
  Definition: {
    label: "Định nghĩa",
    counter: "statement",
    requiredAttributes: [],
    optionalAttributes: ["id", "title"],
    allowedChildren: [],
  },
  Theorem: {
    label: "Định lý",
    counter: "statement",
    requiredAttributes: [],
    optionalAttributes: ["id", "title"],
    allowedChildren: [],
  },
  Proof: {
    label: "Chứng minh",
    requiredAttributes: [],
    optionalAttributes: ["id", "title"],
    allowedChildren: ["Steps"],
  },
  Example: {
    label: "Ví dụ",
    counter: "statement",
    requiredAttributes: [],
    optionalAttributes: ["id", "title"],
    allowedChildren: ["Solutions", "Steps"],
  },
  Lemma: {
    label: "Bổ đề",
    counter: "statement",
    requiredAttributes: [],
    optionalAttributes: ["id", "title"],
    allowedChildren: [],
  },
  Corollary: {
    label: "Hệ quả",
    counter: "statement",
    requiredAttributes: [],
    optionalAttributes: ["id", "title"],
    allowedChildren: [],
  },
  Method: {
    label: "Dạng toán và phương pháp",
    counter: "statement",
    requiredAttributes: [],
    optionalAttributes: ["id", "title"],
    allowedChildren: ["Steps"],
  },
  Remark: {
    label: "Nhận xét",
    requiredAttributes: [],
    optionalAttributes: ["id", "title"],
    allowedChildren: [],
  },
  Intuition: {
    label: "Trực giác cốt lõi",
    requiredAttributes: [],
    optionalAttributes: ["id", "title"],
    allowedChildren: [],
  },
  KeyIdea: {
    label: "Ý tưởng chìa khóa",
    requiredAttributes: [],
    optionalAttributes: ["id", "title"],
    allowedChildren: [],
  },
  Analysis: {
    label: "Phân tích tìm hướng giải",
    requiredAttributes: [],
    optionalAttributes: ["id", "title"],
    allowedChildren: [],
  },
  Note: {
    label: "Lưu ý",
    requiredAttributes: [],
    optionalAttributes: ["id", "title"],
    allowedChildren: [],
  },
  Pitfall: {
    label: "Cạm bẫy",
    requiredAttributes: [],
    optionalAttributes: ["id", "title"],
    allowedChildren: [],
  },
  EdgeCase: {
    label: "Trường hợp biên",
    requiredAttributes: [],
    optionalAttributes: ["id", "title"],
    allowedChildren: [],
  },
  Counterexample: {
    label: "Phản ví dụ",
    requiredAttributes: [],
    optionalAttributes: ["id", "title"],
    allowedChildren: [],
  },
  Summary: {
    label: "Tổng kết",
    requiredAttributes: [],
    optionalAttributes: ["id", "title"],
    allowedChildren: [],
  },
  Solutions: {
    label: "Các cách giải",
    requiredAttributes: [],
    optionalAttributes: [],
    allowedChildren: ["Way"],
    onlyChildren: { tag: "Way", min: 2 },
  },
  Way: {
    label: "Cách giải",
    requiredAttributes: ["title"],
    optionalAttributes: [],
    allowedChildren: ["Steps"],
    onlyInside: "Solutions",
  },
  Steps: {
    label: "Các bước",
    requiredAttributes: [],
    optionalAttributes: ["title"],
    allowedChildren: ["Step"],
    onlyChildren: { tag: "Step", min: 1 },
  },
  Step: {
    label: "Bước",
    requiredAttributes: [],
    optionalAttributes: [],
    allowedChildren: [],
    onlyInside: "Steps",
  },
  Equation: {
    label: "Công thức",
    counter: "equation",
    requiredAttributes: [],
    optionalAttributes: ["id"],
    allowedChildren: [],
    wraps: "math",
  },
  Table: {
    label: "Bảng",
    counter: "table",
    requiredAttributes: [],
    optionalAttributes: ["id", "title"],
    allowedChildren: [],
    wraps: "table",
  },
  Figure: {
    label: "Hình",
    counter: "figure",
    requiredAttributes: ["src", "alt"],
    optionalAttributes: ["id"],
    allowedChildren: [],
    ordinary: true,
    mayBeEmpty: true,
  },
  /** Mô phỏng chạy trong khung cách ly (M5 nhóm 1): một file HTML tự đủ. Không đánh số. */
  Simulation: {
    label: "Mô phỏng",
    requiredAttributes: ["src", "title", "description"],
    optionalAttributes: ["id", "height"],
    allowedChildren: [],
    ordinary: true,
    mayBeEmpty: true,
  },
  /** Âm thanh tự lưu (M5 nhóm 2). Phần bên trong là bản ghi lời. Không đánh số. */
  Audio: {
    label: "Âm thanh",
    requiredAttributes: ["src", "title", "description"],
    optionalAttributes: ["id"],
    allowedChildren: [],
    ordinary: true,
    mayBeEmpty: true,
  },
  /** Video nhúng từ YouTube hoặc Vimeo (M5 nhóm 2). Không đánh số. */
  Video: {
    label: "Video",
    requiredAttributes: ["provider", "video", "title", "description"],
    optionalAttributes: ["id", "start"],
    allowedChildren: [],
    ordinary: true,
    mayBeEmpty: true,
  },
  /** Một tài liệu tham khảo. Chỉ đặt trong trang phụ; đánh số chung cả cuốn. */
  Reference: {
    label: "Tài liệu",
    counter: "reference",
    requiredAttributes: ["id"],
    optionalAttributes: [],
    allowedChildren: [],
    paragraphsOnly: true,
  },
  Exercise: {
    label: "Bài tập",
    counter: "exercise",
    requiredAttributes: ["id"],
    optionalAttributes: ["level", "title"],
    allowedChildren: ["Hint", "Solution"],
  },
  Hint: {
    label: "Gợi ý",
    requiredAttributes: [],
    optionalAttributes: [],
    allowedChildren: [],
    onlyInside: "Exercise",
  },
  Solution: {
    label: "Lời giải",
    requiredAttributes: [],
    optionalAttributes: ["title"],
    allowedChildren: ["Steps"],
    onlyInside: "Exercise",
  },
} as const satisfies Record<string, BlockSpec>;

export type BlockTag = keyof typeof BLOCKS | "FastFigure" | "DomainFigure";

export const FAST_FIGURE_SPEC: BlockSpec = {
  label: "Hình",
  counter: "figure",
  requiredAttributes: ["engine", "alt"],
  optionalAttributes: ["id", "src", "preset", "caption", "interactive"],
  allowedChildren: [],
  ordinary: true,
  mayBeEmpty: true,
};

export const DOMAIN_FIGURE_SPEC: BlockSpec = {
  label: "Hình",
  counter: "figure",
  requiredAttributes: ["domain", "component", "alt"],
  optionalAttributes: ["id", "data", "engine", "src", "caption", "width"],
  allowedChildren: [],
  ordinary: true,
  mayBeEmpty: true,
};

export function isBlockTag(name: string): name is BlockTag {
  return Object.hasOwn(BLOCKS, name) || name === "FastFigure" || name === "DomainFigure";
}

export function blockSpec(tag: BlockTag): BlockSpec {
  if (tag === "FastFigure") return FAST_FIGURE_SPEC;
  if (tag === "DomainFigure") return DOMAIN_FIGURE_SPEC;
  return BLOCKS[tag];
}

/** Thẻ có trong tài liệu cú pháp nhưng chưa được hỗ trợ. */
export const PLANNED_TAGS: readonly string[] = [];

export interface Level {
  id: string;
  label: string;
}

export const DEFAULT_LEVELS: readonly Level[] = [
  { id: "basic", label: "Cơ bản" },
  { id: "applied", label: "Vận dụng" },
  { id: "advanced", label: "Nâng cao" },
];

/** Các khối vào trang "Danh sách định lý" do công cụ tự lập. */
export const LISTED_STATEMENTS: readonly BlockTag[] = ["Theorem", "Lemma", "Corollary"];

export const ID_PATTERN = /^[a-z][a-z0-9-]*$/;

export const FAST_COMPUTE_ENGINES = [
  "fastcalc",
  "fastgeo",
  "fastgraph",
  "faststats",
  "fastmechanicdynamics",
  "fastthermodynamics",
  "fastelectromagnetics",
  "fastnuclearquantum",
  "fastgeneralchemistry",
  "fastinorganicchemistry",
  "fastorganicchemistry",
  "fastappliedchemistry",
] as const;

export type FastComputeEngine = (typeof FAST_COMPUTE_ENGINES)[number];

export function isFastComputeEngine(value: string): value is FastComputeEngine {
  return (FAST_COMPUTE_ENGINES as readonly string[]).includes(value);
}

export interface FastSceneLayer {
  kind: string;
  id: string;
  visible: boolean;
  label?: string;
  primitives: readonly { readonly kind?: string; readonly id?: string }[];
}

/** SceneIR v1 của js-compute-packages, khai cấu trúc để gói core không phụ thuộc biên dịch lên fastcalc. */
export interface FastScenePayload {
  kind: "scene-ir";
  schemaVersion: 1;
  packageId: FastComputeEngine;
  width: number;
  height: number;
  themeId: string;
  viewport: {
    readonly x: readonly [number, number];
    readonly y: readonly [number, number];
    readonly padding: readonly [number, number, number, number];
  };
  layers: readonly FastSceneLayer[];
  title: string | null;
  metadata: Readonly<Record<string, unknown>>;
}

/** Khối hình vẽ SceneIR do compiler tạo từ js-compute-packages ở build-time (plan-008). */
export interface FastSceneBlock {
  kind: "fast-scene";
  engine: FastComputeEngine;
  /** Đường dẫn hoặc định danh tham chiếu SceneIR (tương đối theo bài học nếu tách file). */
  sceneRef?: string;
  /** Payload SceneIR đã kiểm chuẩn. */
  scene?: FastScenePayload;
  /** SVG tĩnh dự phòng cho in ấn / PDF hoặc khi không bật tương tác. */
  fallbackSvg: string;
  /** Chú thích hiển thị dưới hình (nếu có). */
  caption?: string;
  /** Mô tả hình bằng chữ cho trình đọc màn hình. */
  alt: string;
  /** Bề rộng theo viewBox, để trình đọc không phóng hình quá to. */
  width: number;
  /** Nhãn từng bước dựng hình tương ứng với các layer của SceneIR. */
  steps?: string[];
  /** Cho phép hover inspect tọa độ / giá trị ở trình đọc. */
  interactive?: boolean;
}

export const DOMAIN_VISUAL_DOMAINS = [
  "math",
  "physics",
  "chemistry",
  "charts",
  "code",
] as const;

export type DomainVisualDomain = (typeof DOMAIN_VISUAL_DOMAINS)[number];

export const DOMAIN_VISUAL_COMPONENTS: Record<DomainVisualDomain, readonly string[]> = {
  math: [
    "VariationTableView",
    "SignTableView",
    "NumberLineView",
    "CoordinatePlaneView",
    "GeometryCanvasView",
    "GraphCanvasView",
    "UnitCircleView",
    "RiemannSumView",
    "StepDerivationBoardView",
    "VectorField2DView",
  ],
  physics: [
    "ForceVectorView",
    "ElectricCircuitView",
    "EnergyLevelView",
    "RayOpticsBenchView",
    "ThermoCycleDiagramView",
    "WaveInterferenceView",
    "SpringOscillatorView",
    "CollisionTrackView",
  ],
  chemistry: [
    "BohrAtomView",
    "OrbitalBoxView",
    "EnergyProfileView",
    "PeriodicTableHighlightView",
    "MoleculeDiagramView",
    "TitrationBenchView",
    "ElectrochemicalCellView",
    "PhaseDiagramPTView",
    "ReactionKineticsPlotView",
  ],
  charts: [
    "BoxPlotView",
    "HistogramView",
    "ScatterRegressionView",
    "BarChartView",
    "LineChartView",
    "ConfidenceIntervalPlotView",
    "HypothesisTestStageView",
    "DiscretePMFChartView",
    "SummaryStatsPanelView",
    "ContingencyTableView",
  ],
  code: ["CodeWindowView", "CodeDiffView", "TraceTableView"],
};

export type DomainVisualComponentName =
  | "VariationTableView"
  | "SignTableView"
  | "NumberLineView"
  | "CoordinatePlaneView"
  | "GeometryCanvasView"
  | "GraphCanvasView"
  | "ForceVectorView"
  | "ElectricCircuitView"
  | "EnergyLevelView"
  | "RayOpticsBenchView"
  | "ThermoCycleDiagramView"
  | "BohrAtomView"
  | "OrbitalBoxView"
  | "EnergyProfileView"
  | "PeriodicTableHighlightView"
  | "MoleculeDiagramView"
  | "TitrationBenchView"
  | "ElectrochemicalCellView"
  | "BoxPlotView"
  | "HistogramView"
  | "ScatterRegressionView"
  | "BarChartView"
  | "LineChartView"
  | "CodeWindowView"
  | "CodeDiffView"
  | "ConfidenceIntervalPlotView"
  | "HypothesisTestStageView"
  | "DiscretePMFChartView"
  | "SummaryStatsPanelView"
  | "ContingencyTableView"
  | "UnitCircleView"
  | "RiemannSumView"
  | "StepDerivationBoardView"
  | "VectorField2DView"
  | "WaveInterferenceView"
  | "SpringOscillatorView"
  | "CollisionTrackView"
  | "PhaseDiagramPTView"
  | "ReactionKineticsPlotView"
  | "TraceTableView";

export function isDomainVisualDomain(value: string): value is DomainVisualDomain {
  return (DOMAIN_VISUAL_DOMAINS as readonly string[]).includes(value);
}

export function isDomainVisualComponent(
  domain: DomainVisualDomain,
  component: string,
): component is DomainVisualComponentName {
  return DOMAIN_VISUAL_COMPONENTS[domain].includes(component);
}

/** Khối hình vẽ miền chuyên môn từ @webdocs/domain-visuals (plan-016 GĐ 4). */
export interface DomainFigureBlock {
  kind: "domain-figure";
  domain: DomainVisualDomain;
  component: DomainVisualComponentName;
  engine?: FastComputeEngine;
  data: Record<string, unknown>;
  alt: string;
  caption?: string;
  width?: number;
}
