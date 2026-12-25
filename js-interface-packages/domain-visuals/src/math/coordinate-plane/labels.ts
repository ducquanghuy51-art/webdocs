/** Đọc phương trình viết trong tên đường theo các cách ghi của SGK: `(P): y = x^2`, `d: 2x − y = 1`. */
import { compileMath, type MathExpression } from '../shared/math-text.js';

/** Tên đường trong ngoặc: `(C)`, `(P)`, `(d_1)`, `(Δ′)`. */
const NAME = String.raw`\((?:[CPHGDd]|Δ|\\Delta)(?:_?\{?\w\}?|[₀-₉])?[′']?\)`;
const PREFIX = new RegExp(String.raw`^\s*(?:(?!(?:sin|cos|tan|cot|log|ln)(?!\p{L}))\p{L}{2,}\s+)*(?:${NAME}\s*)?`, 'u');
const SUFFIX = new RegExp(String.raw`[\s,]+${NAME}\s*$`, 'u');
/** Vế trái `y`, `f(x)`, `f′(x)`: phần còn lại là công thức của hàm theo x. */
const EXPLICIT = /^\s*(?:y|[a-zA-Z][′']?\s*\(\s*x\s*\))\s*$/;

export type LabelEquation =
  | { readonly kind: 'function'; readonly sides: readonly ((x: number) => number)[] }
  | { readonly kind: 'relation'; readonly residuals: readonly ((x: number, y: number) => number)[] };

const uses = (expression: MathExpression | undefined, names: readonly string[]): expression is MathExpression =>
  expression !== undefined && expression.variables.every((name) => names.includes(name));

/** `undefined` khi nhãn không phải phương trình đọc được (tên đường, phương trình có tham số). */
export function equationOfLabel(label: string): LabelEquation | undefined {
  const named = label.normalize('NFC').replace(/^[^=]*:/, '');
  if (!named.includes('=')) return undefined;
  const [left, ...rest] = named.replace(PREFIX, '').replace(SUFFIX, '').split('=');
  if (EXPLICIT.test(left)) {
    const sides = rest.map((side) => compileMath(side)).filter((side) => uses(side, ['x']));
    return sides.length > 0 ? { kind: 'function', sides: sides.map((side) => (x) => side!.evaluate({ x })) } : undefined;
  }
  const [first, ...others] = [left, ...rest].map((side) => compileMath(side));
  if (!uses(first, ['x', 'y']) || !others.every((side) => uses(side, ['x', 'y']))) return undefined;
  if ([first, ...others].every((side) => side!.variables.length === 0)) return undefined;
  return { kind: 'relation', residuals: others.map((side) => (x, y) => side!.evaluate({ x, y }) - first.evaluate({ x, y })) };
}
