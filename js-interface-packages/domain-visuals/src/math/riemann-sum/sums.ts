/** Tính tổng Riemann, tích phân số và cách viết cận tích phân. */
import { compileMath, formatNumberVi } from '../shared/math-text.js';
import type { RiemannRule, RiemannSumData } from './types.js';

export const RULE_NAMES: Readonly<Record<RiemannRule, string>> = {
  left: 'Điểm mút trái',
  right: 'Điểm mút phải',
  midpoint: 'Trung điểm',
  trapezoid: 'Hình thang',
};

/** `undefined` khi biểu thức không đọc được hoặc có biến khác `x`. */
export function toFunction(fn: RiemannSumData['fn']): ((x: number) => number) | undefined {
  if (typeof fn === 'function') return fn;
  const expression = compileMath(fn);
  if (!expression || expression.variables.some((name) => name !== 'x')) return undefined;
  return (x) => expression.evaluate({ x });
}

export interface Piece {
  readonly x0: number;
  readonly x1: number;
  /** Giá trị ở hai đầu cạnh trên của hình. */
  readonly y0: number;
  readonly y1: number;
  /** Các hoành độ lấy mẫu. */
  readonly at: readonly number[];
}

export function partition({ a, b, n, rule = 'left' }: RiemannSumData, f: (x: number) => number): readonly Piece[] {
  const dx = (b - a) / n;
  return Array.from({ length: n }, (_, i) => {
    const x0 = a + i * dx;
    const x1 = i === n - 1 ? b : a + (i + 1) * dx;
    if (rule === 'trapezoid') return { x0, x1, y0: f(x0), y1: f(x1), at: [x0, x1] };
    const at = rule === 'left' ? x0 : rule === 'right' ? x1 : (x0 + x1) / 2;
    return { x0, x1, y0: f(at), y1: f(at), at: [at] };
  });
}

export const sumOf = (pieces: readonly Piece[]) => pieces.reduce((sum, { x0, x1, y0, y1 }) => sum + ((y0 + y1) / 2) * (x1 - x0), 0);

/** Simpson với đủ nhiều đoạn để làm mốc đối chiếu cho bài học phổ thông. */
export function integrate(f: (x: number) => number, a: number, b: number): number {
  const steps = 20000;
  const h = (b - a) / steps;
  let sum = f(a) + f(b);
  for (let i = 1; i < steps; i += 1) sum += f(a + i * h) * (i % 2 ? 4 : 2);
  return (sum * h) / 3;
}

/** `π`, `−π/2`, `2π`, còn lại là số có dấu phẩy thập phân. */
export function boundText(value: number): string {
  for (const d of [1, 2, 3, 4, 6]) {
    const k = Math.round((value * d) / Math.PI);
    if (k !== 0 && Math.abs(value - (k * Math.PI) / d) < 2e-5) {
      const top = `${Math.abs(k) === 1 ? '' : Math.abs(k)}π`;
      return `${k < 0 ? '−' : ''}${top}${d === 1 ? '' : `/${d}`}`;
    }
  }
  return formatNumberVi(value, 3);
}
