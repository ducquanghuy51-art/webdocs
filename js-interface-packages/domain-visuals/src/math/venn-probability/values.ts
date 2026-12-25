/** Đọc số trong nhãn của biểu đồ Venn để kiểm các miền có nhất quán. */
import { compileMath, formatNumberVi } from '../shared/math-text.js';
import type { VennProbabilityData } from './types.js';

export interface VennNumber {
  readonly value: number;
  /** Viết dạng `P(…)` nên phải là xác suất. */
  readonly probability: boolean;
  /** Kèm đơn vị đếm ("25 học sinh") nên là số phần tử. */
  readonly counted: boolean;
}

/** Số đứng trước đơn vị đếm viết bằng chữ: `25 học sinh`, `40 HS`. */
const COUNT = /^(\d+(?:[.,]\d+)?)\s*\p{L}{2,}(?:\s+\p{L}+)*\.?$/u;

/** Số sau dấu `=` cuối cùng, hoặc cả nhãn khi chỉ là số; nhãn khác trả về `undefined`. */
export function readVennNumber(text: string | undefined): VennNumber | undefined {
  if (text === undefined) return undefined;
  const tail = text
    .normalize('NFC')
    .replace(/\\[,;: !]|~/g, ' ')
    .replace(/\\(?:text|mathrm)\s*\{([^{}]*)\}/g, ' $1')
    .slice(text.includes('=') ? text.normalize('NFC').lastIndexOf('=') + 1 : 0)
    .trim();
  const percent = tail.endsWith('%');
  const count = COUNT.exec(tail)?.[1];
  const expression = compileMath(count ?? (percent ? `(${tail.slice(0, -1)})/100` : tail));
  if (!expression || expression.variables.length > 0) return undefined;
  const value = expression.evaluate({});
  return Number.isFinite(value) ? { value, probability: /^\s*P\s*\(/.test(text) || percent, counted: count !== undefined } : undefined;
}

/** Nhãn giữa hình nói về phép hợp chứ không phải phép giao. */
export const isUnionLabel = (label: string | undefined) => label !== undefined && /∪|\\cup(?![A-Za-z])/.test(label);

export interface VennNumbers {
  readonly sets: readonly (number | undefined)[];
  /** Bỏ trống khi nhãn giữa hình nói về phép hợp, không phải phép giao. */
  readonly intersection?: number;
  /** `P(A∪B)` ghi ở giữa hình. */
  readonly union?: number;
  /** Số phần tử của không gian mẫu, đọc từ tên của nó. */
  readonly universe?: number;
  /** Mọi số đều là xác suất (không quá 1), để áp được công thức cộng. */
  readonly probabilities: boolean;
}

export function vennNumbers({ sets, intersectionLabel, universeLabel }: VennProbabilityData): VennNumbers {
  const found = sets.map((set) => readVennNumber(set.value));
  const middle = readVennNumber(intersectionLabel);
  const all = [...found, middle].filter((item): item is VennNumber => item !== undefined);
  const union = isUnionLabel(intersectionLabel);
  return {
    sets: found.map((item) => item?.value),
    intersection: union ? undefined : middle?.value,
    union: union ? middle?.value : undefined,
    universe: readVennNumber(universeLabel)?.value,
    probabilities: all.some((item) => item.probability) || all.every((item) => item.value <= 1 && !item.counted),
  };
}

/** Biến cố thứ mấy nằm trọn trong biến cố kia: phần giao bằng đúng biến cố nhỏ. */
export function nestedSets(data: VennProbabilityData): { readonly inner: number; readonly outer: number; readonly equal: boolean } | undefined {
  const { sets, intersection } = vennNumbers(data);
  const [a, b] = sets;
  if (data.sets.length !== 2 || a === undefined || b === undefined || !intersection) return undefined;
  if (Math.abs(intersection - Math.min(a, b)) > 1e-9) return undefined;
  const inner = a <= b ? 0 : 1;
  return { inner, outer: 1 - inner, equal: Math.abs(a - b) <= 1e-9 };
}

/** `P(A∪B) = P(A) + P(B) − P(A∩B)`, tính được khi hai biến cố có đủ ba xác suất. */
export function unionFormula(data: VennProbabilityData): string | undefined {
  const { sets, intersection, probabilities } = vennNumbers(data);
  const [a, b] = sets;
  if (data.sets.length !== 2 || !probabilities || a === undefined || b === undefined || intersection === undefined) return undefined;
  const n = (value: number) => formatNumberVi(value, 4);
  const [first, second] = data.sets.map((set) => set.label);
  return `P(${first}∪${second}) = ${n(a)} + ${n(b)} − ${n(intersection)} = ${n(a + b - intersection)}`;
}
