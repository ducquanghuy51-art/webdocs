/** Đọc một bước biến đổi thành mệnh đề thử số được: hệ thức, kết luận nghiệm, phép gán hàm, biểu thức nối tiếp. */
import { compileMath, type MathExpression } from '../shared/math-text.js';

export type Operator = '=' | '<' | '>' | '≤' | '≥' | '≠';

export type Statement = { readonly implied: boolean } & (
  | { readonly kind: 'relation'; readonly sides: readonly MathExpression[]; readonly operators: readonly Operator[]; readonly texts: readonly string[] }
  /** `x = 2`, `x = ±2`, `x_1 = 2, x_2 = 3`, `x = 1 hoặc x = −3`. */
  | { readonly kind: 'solved'; readonly variable: string; readonly values: readonly number[]; readonly indexed: boolean }
  /** `y = …`, `f(x) = …`: tên bên trái không xuất hiện bên phải. */
  | { readonly kind: 'definition'; readonly name: string; readonly body: MathExpression }
  /** Biểu thức không có dấu quan hệ; `continued` khi mở đầu bằng `=`. */
  | { readonly kind: 'expression'; readonly body: MathExpression; readonly continued: boolean }
  /** Không đọc được; `text` giữ lại để biết bước đó có nhắc tới biến nào. */
  | { readonly kind: 'unknown'; readonly text: string }
);

const ARROW = /(\\(?:Leftrightarrow|Rightarrow|iff|implies)(?![A-Za-z])|⇔|⇒)/;
const CONSEQUENCE = /Rightarrow|implies|⇒/;
const OR = /\\text\s*\{\s*(?:hoặc|hay)\s*\}|\\(?:lor|vee)(?![A-Za-z])|∨|(?<!\p{L})hoặc(?!\p{L})|;|,(?=\s*\p{L}(?:_\{?\d\}?|[₀-₉])?\s*=)/u;
const INDEX = /(\p{L})(?:_\{\d\}|_\d|[₀-₉])/gu;

const normalize = (text: string) =>
  text
    .normalize('NFC')
    .replace(/\\Delta(?![A-Za-z])/g, 'Δ')
    .replace(/\\(?:leqslant|leq|le)(?![A-Za-z])|<=|⩽/g, '≤')
    .replace(/\\(?:geqslant|geq|ge)(?![A-Za-z])|>=|⩾/g, '≥')
    .replace(/\\(?:neq|ne)(?![A-Za-z])/g, '≠')
    // Chú thích trong ngoặc ở cuối bước, ví dụ `\text{(nhận)}`.
    .replace(/(?:\\q?quad\s*)?\\text\s*\{\s*\([^{}]*\)\s*\}\s*$/, '')
    .trim();

/** `x = a` hoặc `x = a ± b` với vế phải là số. */
function readSolution(text: string): { readonly variable: string; readonly values: readonly number[] } | undefined {
  const found = /^\s*(\p{L})\s*=([^=<>≤≥≠]+)$/u.exec(text);
  if (!found) return undefined;
  const right = found[2].trim().replace(/±/g, '\\pm ');
  const signs = /\\pm(?![A-Za-z])/.test(right) ? ['+', '-'] : [''];
  const values = signs.map((sign) => {
    const expression = compileMath(sign ? right.replace(/\\pm(?![A-Za-z])/g, sign) : right);
    return expression && expression.variables.length === 0 ? expression.evaluate({}) : Number.NaN;
  });
  return values.every(Number.isFinite) ? { variable: found[1], values } : undefined;
}

function readOne(text: string, implied: boolean): Statement {
  const unknown = { kind: 'unknown', text, implied } as const;
  const choices = text.split(OR).map((part) => part.trim()).filter(Boolean);
  const indexed = /\p{L}(?:_|[₀-₉])/u.test(text);
  const solutions = choices.map((part) => readSolution(part.replace(INDEX, '$1')));
  if (solutions.length > 0 && solutions.every((item) => item && item.variable === solutions[0]!.variable)) {
    return { kind: 'solved', variable: solutions[0]!.variable, values: solutions.flatMap((item) => item!.values), indexed, implied };
  }
  if (choices.length !== 1) return unknown;

  const parts = text.split(/([=<>≤≥≠])/);
  const texts = parts.filter((_, i) => i % 2 === 0).map((side) => side.trim());
  const operators = parts.filter((_, i) => i % 2 === 1) as Operator[];
  if (operators.length === 0) {
    const body = compileMath(text);
    return body ? { kind: 'expression', body, continued: false, implied } : unknown;
  }
  if (texts[0] === '') {
    const body = operators.length === 1 && operators[0] === '=' ? compileMath(texts[1]) : undefined;
    return body ? { kind: 'expression', body, continued: true, implied } : unknown;
  }
  if (operators.length === 1 && operators[0] === '=') {
    const name = /^(?:[a-zA-Z][′']?\s*\(\s*[a-zA-Z]\s*\)|\p{L})$/u.exec(texts[0])?.[0].replace(/\s/g, '');
    const body = name ? compileMath(texts[1]) : undefined;
    if (name && body && body.variables.length > 0 && !body.variables.includes(name) && (name.length > 1 || name === 'y' || name === 'Δ')) {
      return { kind: 'definition', name, body, implied };
    }
  }
  const sides = texts.map((side) => compileMath(side));
  return sides.every((side): side is MathExpression => side !== undefined) ? { kind: 'relation', sides, operators, texts, implied } : unknown;
}

/** Một bước có thể gồm nhiều mệnh đề nối bằng `⇔`, `⇒`. */
export function readStatements(expression: string): readonly Statement[] {
  const parts = normalize(expression).split(ARROW);
  return parts.flatMap((part, i) => (i % 2 === 0 && part.trim() ? [readOne(part.trim(), i > 0 && CONSEQUENCE.test(parts[i - 1]))] : []));
}
