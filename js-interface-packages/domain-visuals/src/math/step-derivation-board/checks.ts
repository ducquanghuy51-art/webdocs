/** Kiểm lại phép tính của từng bước: đẳng thức số và nghiệm tìm được. */
import { compileMath, type MathExpression } from '../shared/math-text.js';

/** Các vế của một đẳng thức, tách ở dấu `=` ngoài cùng; `undefined` khi có vế không đọc được. */
export function equationSides(text: string): readonly MathExpression[] | undefined {
  if (/\\(?:le|ge|leq|geq|ne|neq|approx)(?![A-Za-z])|[<>≤≥≠≈]/.test(text)) return undefined;
  const sides = text.split('=');
  if (sides.length < 2) return undefined;
  const compiled = sides.map((side) => compileMath(side));
  return compiled.every((side): side is MathExpression => side !== undefined) ? compiled : undefined;
}

const equal = (a: number, b: number) => Math.abs(a - b) <= 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));

export function numericSidesAgree(sides: readonly MathExpression[]): boolean {
  if (sides.some((side) => side.variables.length > 0)) return true;
  const values = sides.map((side) => side.evaluate({}));
  return values.every((value) => !Number.isFinite(value) || equal(value, values[0]));
}

/** `x = 2` → `['x', 2]`. */
export function statedSolution(sides: readonly MathExpression[]): readonly [string, number] | undefined {
  const [left, right] = sides;
  if (sides.length !== 2 || right.variables.length > 0 || left.variables.length !== 1) return undefined;
  const name = left.variables[0];
  // Vế trái phải đúng là biến đó, không phải một biểu thức của nó.
  if (![2, -3, 7].every((probe) => left.evaluate({ [name]: probe }) === probe)) return undefined;
  const value = right.evaluate({});
  return Number.isFinite(value) ? [name, value] : undefined;
}

export function satisfies(sides: readonly MathExpression[], name: string, value: number): boolean {
  const values = sides.map((side) => side.evaluate({ [name]: value }));
  return values.every((item) => Number.isFinite(item) && equal(item, values[0]));
}
