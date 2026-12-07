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

export type BlockTag = keyof typeof BLOCKS;

export function isBlockTag(name: string): name is BlockTag {
  return Object.hasOwn(BLOCKS, name);
}

export function blockSpec(tag: BlockTag): BlockSpec {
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
