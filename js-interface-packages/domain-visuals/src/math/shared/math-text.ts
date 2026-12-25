/**
 * Giá trị và nhãn toán học viết bằng chữ: `-1`, `1/3`, `0,5`, `√2`, `\frac{1}{2}`, `+∞`.
 * Cùng một chuỗi được đọc thành số để kiểm, và viết lại đúng chuẩn để vẽ.
 */
import { estimateTextWidth } from '../../label-layout.js';

const SUPERSCRIPTS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const SUBSCRIPTS = '₀₁₂₃₄₅₆₇₈₉';
const LETTERS: Readonly<Record<string, string>> = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', Delta: 'Δ', theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', varphi: 'φ',
  phi: 'φ', omega: 'ω', Omega: 'Ω', infty: '∞', cdot: '·', times: '×', div: '÷', pm: '±', le: '≤', leq: '≤', ge: '≥',
  geq: '≥', ne: '≠', neq: '≠', to: '→', in: '∈', cup: '∪', cap: '∩', setminus: '∖', angle: '∠', circ: '°', degree: '°',
  perp: '⊥', parallel: '∥', triangle: '△', prime: '′', ell: 'ℓ',
};

/** Nội dung trong cặp ngoặc bắt đầu ở `start`, và vị trí ngay sau ngoặc đóng. */
function readGroup(text: string, start: number): readonly [string, number] | undefined {
  if (text[start] !== '{') return text[start] === undefined ? undefined : [text[start], start + 1];
  let depth = 0;
  for (let i = start; i < text.length; i += 1) {
    if (text[i] === '{') depth += 1;
    if (text[i] === '}') depth -= 1;
    if (depth === 0) return [text.slice(start + 1, i), i + 1];
  }
  return undefined;
}

/** Thay từng `\lệnh{…}` theo thứ tự từ ngoài vào trong. */
function replaceCommand(text: string, name: RegExp, args: 1 | 2, write: (...groups: string[]) => string): string {
  const found = name.exec(text);
  if (!found) return text;
  const groups: string[] = [];
  let at = found.index + found[0].length;
  for (let i = 0; i < args; i += 1) {
    const group = readGroup(text, at);
    if (!group) return text;
    groups.push(replaceCommand(group[0], name, args, write));
    at = group[1];
  }
  return text.slice(0, found.index) + write(...groups) + replaceCommand(text.slice(at), name, args, write);
}

const needsParens = (text: string) => /[^\s]\s*[+\-−·×/]/.test(text);
const inParens = (text: string) => (needsParens(text) ? `(${text})` : text);

/** Dạng chữ Unicode, dùng khi hình không vẽ bằng KaTeX: `-\frac{1}{2}` thành `−1/2`. */
export function toPlainMath(text: string): string {
  let plain = text
    .normalize('NFC')
    .replace(/\{,\}/g, ',')
    .replace(/\\(?:left|right|displaystyle|,|;|!|quad)(?![A-Za-z])/g, '');
  plain = replaceCommand(plain, /\\[dt]?frac(?![A-Za-z])\s*/, 2, (top, bottom) => `${inParens(top)}/${inParens(bottom)}`);
  plain = replaceCommand(plain, /\\sqrt(?![A-Za-z[])\s*/, 1, (inner) => `√${inParens(inner)}`);
  plain = replaceCommand(plain, /\\(?:text|mathrm|operatorname|vec|overline)(?![A-Za-z])\s*/, 1, (inner) => inner);
  return plain
    .replace(/\\([A-Za-z]+)/g, (_, name: string) => LETTERS[name] ?? name)
    .replace(/\^\{?(\d+)\}?/g, (_, digits: string) => [...digits].map((digit) => SUPERSCRIPTS[Number(digit)]).join(''))
    .replace(/_\{?(\d+)\}?/g, (_, digits: string) => [...digits].map((digit) => SUBSCRIPTS[Number(digit)]).join(''))
    .replace(/[{}]/g, '')
    .replace(/(\d)\.(?=\d)/g, '$1,')
    .replace(/'/g, '′')
    .replace(/-/g, '−')
    .trim();
}

const FUNCTION_NAMES = 'arcsin|arccos|arctan|sin|cos|tan|cot|log|ln|lim|max|min';
const PROSE = /\p{Ll}{3,}|[À-ÃÈ-ÊÌ-ÍÒ-ÕÙ-Úà-ãè-êì-íò-õù-úĂăĐđĨĩŨũƠ-ưẠ-ỹ]/u;

/** Lời văn như "nghiệm kép" vẽ bằng phông thân: KaTeX không có đủ chữ tiếng Việt. */
export function isProse(text: string): boolean {
  return !text.includes('\\') && PROSE.test(text.normalize('NFC').replace(new RegExp(FUNCTION_NAMES, 'g'), ''));
}

/** Mã KaTeX: dấu phẩy thập phân không bị giãn, phân số viết `a/b` thành phân số đứng. */
export function toLatexMath(text: string): string {
  return text
    .normalize('NFC')
    .replace(/^\s*([+\-−]?)\s*(\d+|[a-zπ])\s*\/\s*(\d+|[a-zπ])\s*$/, '$1\\dfrac{$2}{$3}')
    .replace(/\\t?frac(?![A-Za-z])/g, '\\dfrac')
    .replace(/√\(([^()]*)\)/g, '\\sqrt{$1}')
    .replace(/√(\d+|[a-z])/g, '\\sqrt{$1}')
    .replace(/(\d)[.,](?=\d)/g, '$1{,}')
    // Đơn vị sau số viết chữ đứng, cách một khoảng hẹp: `120 km`.
    .replace(/(\d)\s+(\p{L}{1,3}(?:\/\p{L}{1,2})?)\s*$/u, '$1\\,\\mathrm{$2}')
    .replace(/′/g, "'")
    .replace(new RegExp(`(?<![\\\\\\p{L}])(${FUNCTION_NAMES})(?!\\p{L})`, 'gu'), '\\$1 ')
    .replace(/%/g, '\\%');
}

export interface MathTextBox {
  readonly width: number;
  readonly height: number;
}

/** Khung chữ ước lượng khi vẽ ở máy chủ; phân số đứng cao gấp đôi dòng thường. */
export function measureMath(text: string, fontSize: number, latex: boolean): MathTextBox {
  // Dấu cộng, trừ và vô cực rộng hơn chữ cái; phần thêm lấy theo số đo trong trình duyệt.
  const widthOf = (value: string) => {
    const plain = toPlainMath(value);
    return estimateTextWidth(plain, fontSize) * 1.04 + (plain.match(/[+−=∞]/g)?.length ?? 0) * fontSize * 0.2;
  };
  if (latex && !isProse(text)) {
    const source = toLatexMath(text);
    const start = source.search(/\\dfrac/);
    if (start >= 0) {
      const top = readGroup(source, start + '\\dfrac'.length);
      const bottom = top && readGroup(source, top[1]);
      if (top && bottom) {
        const rest = source.slice(0, start) + source.slice(bottom[1]);
        return {
          width: Math.max(widthOf(top[0]), widthOf(bottom[0])) + (rest.trim() ? widthOf(rest) : 0) + fontSize * 0.4,
          height: fontSize * 2.3,
        };
      }
    }
    if (source.includes('\\sqrt')) return { width: widthOf(text) + fontSize * 0.35, height: fontSize * 1.3 };
  }
  return { width: widthOf(text), height: fontSize * 1.1 };
}

/** Số viết theo tiếng Việt: dấu phẩy thập phân, dấu trừ `−`. Lỗi làm tròn của máy được bỏ. */
export function formatNumberVi(value: number, maxDigits = 6): string {
  if (value === Infinity) return '+∞';
  if (value === -Infinity) return '−∞';
  return String(Number(value.toFixed(maxDigits)) + 0)
    .replace('-', '−')
    .replace('.', ',');
}

const CONSTANTS: Readonly<Record<string, number>> = { '∞': Infinity, π: Math.PI, e: Math.E };
const FUNCTIONS: Readonly<Record<string, (value: number) => number>> = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log, log: Math.log10,
};
const TOKEN = /\s*(\d+(?:\.\d+)?|\\?(?:sqrt|d?frac|sin|cos|tan|ln|log)|[∞√+\-*/^(){}[\]]|\p{L})/uy;

type Scope = Readonly<Record<string, number>>;
type Compute = (scope: Scope) => number;

export interface MathExpression {
  /** Các chữ chưa có giá trị, ví dụ `x` trong `x^2 - 4`. */
  readonly variables: readonly string[];
  readonly evaluate: Compute;
}

/** Đọc một biểu thức; `undefined` khi có ký hiệu chưa hỗ trợ. */
export function compileMath(text: string): MathExpression | undefined {
  const source = text
    .normalize('NFC')
    .replace(/\{,\}/g, '.')
    .replace(/(\d),(?=\d)/g, '$1.')
    .replace(/−/g, '-')
    .replace(/[×·]|\\(?:cdot|times)(?![A-Za-z])/g, '*')
    .replace(/\\infty(?![A-Za-z])/g, '∞')
    .replace(/\\pi(?![A-Za-z])/g, 'π')
    .replace(/\\t?frac/g, '\\frac')
    .replace(/\\(?:left|right|,|;|!)(?![A-Za-z])/g, '')
    .replace(/[⁰¹²³⁴-⁹]+/g, (digits) => `^{${[...digits].map((digit) => SUPERSCRIPTS.indexOf(digit)).join('')}}`)
    .trim();
  const tokens: string[] = [];
  TOKEN.lastIndex = 0;
  while (TOKEN.lastIndex < source.length) {
    const match = TOKEN.exec(source);
    if (!match) return undefined;
    tokens.push(match[1].replace(/^\\/, ''));
  }

  const variables = new Set<string>();
  let at = 0;
  const fail = (): never => {
    throw new SyntaxError(text);
  };
  const expect = (token: string) => (tokens[at] === token ? (at += 1) : fail());
  const group = (open: string, close: string): Compute => {
    expect(open);
    const value = sum();
    expect(close);
    return value;
  };
  const atom = (): Compute => {
    const token = tokens[at];
    if (token === undefined) return fail();
    if (token === '(') return group('(', ')');
    if (token === '{') return group('{', '}');
    at += 1;
    if (/^\d/.test(token)) return () => Number(token);
    if (token.endsWith('frac')) {
      const [top, bottom] = [atom(), atom()];
      return (scope) => top(scope) / bottom(scope);
    }
    if (token === '√' || token === 'sqrt') {
      const degree = tokens[at] === '[' ? group('[', ']')({}) : 2;
      const inner = atom();
      return (scope) => {
        const value = inner(scope);
        return value < 0 && degree % 2 === 1 ? -((-value) ** (1 / degree)) : value ** (1 / degree);
      };
    }
    if (Object.hasOwn(FUNCTIONS, token)) {
      const inner = power();
      return (scope) => FUNCTIONS[token](inner(scope));
    }
    if (Object.hasOwn(CONSTANTS, token)) return () => CONSTANTS[token];
    if (!/^\p{L}$/u.test(token)) return fail();
    variables.add(token);
    return (scope) => scope[token];
  };
  const power = (): Compute => {
    const base = atom();
    if (tokens[at] !== '^') return base;
    at += 1;
    const exponent = signed();
    return (scope) => base(scope) ** exponent(scope);
  };
  const signed = (): Compute => {
    if (tokens[at] !== '-' && tokens[at] !== '+') return power();
    at += 1;
    const negative = tokens[at - 1] === '-';
    const inner = signed();
    return negative ? (scope) => -inner(scope) : inner;
  };
  const product = (): Compute => {
    let value = signed();
    while (at < tokens.length && !['+', '-', ')', '}', ']', '^'].includes(tokens[at])) {
      const divide = tokens[at] === '/';
      if (divide || tokens[at] === '*') at += 1;
      const [left, right] = [value, signed()];
      value = divide ? (scope) => left(scope) / right(scope) : (scope) => left(scope) * right(scope);
    }
    return value;
  };
  const sum = (): Compute => {
    let value = product();
    while (tokens[at] === '+' || tokens[at] === '-') {
      at += 1;
      const sign = tokens[at - 1] === '-' ? -1 : 1;
      const [left, right] = [value, product()];
      value = (scope) => left(scope) + sign * right(scope);
    }
    return value;
  };

  try {
    const evaluate = sum();
    return at === tokens.length ? { variables: [...variables], evaluate } : undefined;
  } catch {
    return undefined;
  }
}

/**
 * Tính số của một nhãn. Trả về `undefined` khi nhãn có tham số (`m`, `x₁`) hoặc ký hiệu chưa hỗ trợ;
 * khi đó các phép kiểm so sánh bỏ qua giá trị này.
 */
export function parseMathValue(text: string): number | undefined {
  const expression = compileMath(text);
  if (!expression || expression.variables.length > 0) return undefined;
  const value = expression.evaluate({});
  return Number.isNaN(value) ? undefined : value;
}
