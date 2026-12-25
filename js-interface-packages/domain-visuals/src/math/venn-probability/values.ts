/** Đọc số trong nhãn của biểu đồ Venn để kiểm các miền có nhất quán. */
import { compileMath, formatNumberVi } from '../shared/math-text.js';
import type { VennProbabilityData } from './types.js';

export interface VennNumber {
  readonly value: number;
  /** Viết dạng `P(…)` nên phải là xác suất. */
  readonly probability: boolean;
}

/** Số sau dấu `=` cuối cùng, hoặc cả nhãn khi chỉ là số; nhãn khác trả về `undefined`. */
export function readVennNumber(text: string | undefined): VennNumber | undefined {
  if (text === undefined) return undefined;
  const tail = text.slice(text.lastIndexOf('=') + 1).trim();
  const percent = tail.endsWith('%');
  const expression = compileMath(percent ? `(${tail.slice(0, -1)})/100` : tail);
  if (!expression || expression.variables.length > 0) return undefined;
  const value = expression.evaluate({});
  return Number.isFinite(value) ? { value, probability: /^\s*P\s*\(/.test(text) || percent } : undefined;
}

export interface VennNumbers {
  readonly sets: readonly (number | undefined)[];
  /** Bỏ trống khi nhãn giữa hình nói về phép hợp, không phải phép giao. */
  readonly intersection?: number;
  /** Mọi số đều là xác suất (không quá 1), để áp được công thức cộng. */
  readonly probabilities: boolean;
}

export function vennNumbers({ sets, intersectionLabel }: VennProbabilityData): VennNumbers {
  const found = sets.map((set) => readVennNumber(set.value));
  const middle = intersectionLabel?.includes('∪') ? undefined : readVennNumber(intersectionLabel);
  const all = [...found, middle].filter((item): item is VennNumber => item !== undefined);
  return {
    sets: found.map((item) => item?.value),
    intersection: middle?.value,
    probabilities: all.some((item) => item.probability) || all.every((item) => item.value <= 1),
  };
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
