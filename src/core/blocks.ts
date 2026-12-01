// Quy ước về các thẻ được hỗ trợ. Nguồn: docs/authoring/syntax.md.

/** Tên dãy số. Các thẻ cùng dãy đếm chung trong một chương. */
export type CounterName = "statement" | "exercise" | "equation" | "table";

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
}

// M0 bước 2 mới hỗ trợ một phần số thẻ; thẻ khác bị báo "chưa hỗ trợ".
export const BLOCKS = {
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
    allowedChildren: [],
  },
  Example: {
    label: "Ví dụ",
    counter: "statement",
    requiredAttributes: [],
    optionalAttributes: ["id", "title"],
    allowedChildren: [],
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
  Exercise: {
    label: "Bài tập",
    counter: "exercise",
    requiredAttributes: ["id"],
    optionalAttributes: ["level", "title"],
    allowedChildren: ["Solution"],
  },
  Solution: {
    label: "Lời giải",
    requiredAttributes: [],
    optionalAttributes: ["title"],
    allowedChildren: [],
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
export const PLANNED_TAGS: readonly string[] = [
  "Intuition", "KeyIdea", "Analysis", "Note", "Pitfall", "EdgeCase",
  "Counterexample", "Method", "Summary", "Lemma", "Corollary", "Remark",
  "Solutions", "Way", "Steps", "Step", "Hint", "Figure",
];

export interface Level {
  id: string;
  label: string;
}

export const DEFAULT_LEVELS: readonly Level[] = [
  { id: "basic", label: "Cơ bản" },
  { id: "applied", label: "Vận dụng" },
  { id: "advanced", label: "Nâng cao" },
];

export const ID_PATTERN = /^[a-z][a-z0-9-]*$/;
