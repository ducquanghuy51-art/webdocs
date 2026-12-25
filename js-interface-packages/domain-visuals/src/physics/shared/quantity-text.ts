/**
 * Nhãn vật lý viết bằng chữ: `F₁`, `F_ms`, `\vec{P}`, `n = 1`, `12V`, `10.2 eV`, `h\nu`.
 * Một chuỗi được tách thành các đoạn có vai trò rõ ràng, rồi vẽ bằng KaTeX hoặc bằng chữ SVG:
 * ký hiệu đại lượng in nghiêng, số và đơn vị in đứng, dấu thập phân là dấu phẩy.
 */
import { estimateTextWidth } from '../../label-layout.js';

export interface TextRun {
  readonly text: string;
  readonly script?: 'sub' | 'sup';
  /** Ký hiệu đại lượng in nghiêng; số, đơn vị và chữ in đứng. */
  readonly italic?: boolean;
  readonly vector?: boolean;
}

const SUPERSCRIPTS = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻';
const SUBSCRIPTS = '₀₁₂₃₄₅₆₇₈₉₊₋';
const PLAIN = '0123456789+−';
const SYMBOLS: Readonly<Record<string, string>> = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', Delta: 'Δ', epsilon: 'ε', varepsilon: 'ε', eta: 'η', theta: 'θ',
  lambda: 'λ', mu: 'μ', nu: 'ν', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', phi: 'φ', varphi: 'φ', omega: 'ω', Omega: 'Ω',
  mathcal: '', xi: 'ξ', infty: '∞', cdot: '·', times: '×', approx: '≈', to: '→', prime: '′', circ: '°', degree: '°',
  pm: '±', le: '≤', ge: '≥', quad: ' ',
};
const LATEX_OF: Readonly<Record<string, string>> = {
  ...Object.fromEntries(
    Object.entries(SYMBOLS)
      .filter(([name, char]) => char.trim() !== '' && !['varepsilon', 'phi', 'degree', 'prime', 'circ'].includes(name))
      .map(([name, char]) => [char, `\\${name} `]),
  ),
  ε: '\\varepsilon ',
  φ: '\\varphi ',
  Ω: '\\Omega ',
  '°': '^\\circ ',
  '−': '-',
  '′': "'",
  µ: '\\mu ',
};

const unscript = (text: string, chars: string, mark: string) =>
  text.replace(new RegExp(`[${chars}]+`, 'g'), (found) => `${mark}{${[...found].map((c) => PLAIN[[...chars].indexOf(c)]).join('')}}`);

/** Số viết theo tiếng Việt: dấu phẩy thập phân, dấu trừ `−`. */
export function formatNumberVi(value: number, maxDigits = 4): string {
  return String(Number(value.toFixed(maxDigits)) + 0)
    .replace('-', '−')
    .replace('.', ',');
}

/** Nội dung ngoặc nhọn bắt đầu ở `start` (hoặc một ký tự) và vị trí ngay sau nó. */
function readGroup(text: string, start: number): readonly [string, number] {
  if (text[start] !== '{') return [text[start] ?? '', start + 1];
  let depth = 0;
  for (let i = start; i < text.length; i += 1) {
    if (text[i] === '{') depth += 1;
    else if (text[i] === '}' && (depth -= 1) === 0) return [text.slice(start + 1, i), i + 1];
  }
  return [text.slice(start + 1), text.length];
}

const NUMBER = /^\d+(?:[.,]\d+)?/;
/** Đơn vị đứng ngay sau số, kể cả đơn vị ghép như `m/s²`, `kg·m`. */
const UNIT = /^( ?)((?:\p{L}|[%°])(?:\p{L}|[/·](?=\p{L}))*)/u;

export function parseQuantity(input: string): readonly TextRun[] {
  const text = unscript(unscript(input.normalize('NFC'), SUPERSCRIPTS, '^'), SUBSCRIPTS, '_')
    .replace(/\{,\}/g, ',')
    .replace(/\\[,;:! ]/g, ' ')
    .replace(/\\([A-Za-z]+)/g, (whole, name: string) => (Object.hasOwn(SYMBOLS, name) ? `${SYMBOLS[name]}\u200b` : whole))
    .replace(/(?<=\d|[°%])\u200b/g, '')
    .replace(/'/g, '′');
  const runs: TextRun[] = [];
  let at = 0;
  let afterNumber = false;
  const push = (run: TextRun) => {
    const last = runs[runs.length - 1];
    if (last && !run.italic && !last.italic && !run.vector && !last.vector && last.script === run.script) {
      runs[runs.length - 1] = { ...last, text: last.text + run.text };
    } else if (run.text) runs.push(run);
  };
  while (at < text.length) {
    const rest = text.slice(at);
    const command = /^\\([A-Za-z]+)\s*/.exec(rest);
    if (command) {
      const [inner, end] = readGroup(text, at + command[0].length);
      at = end;
      if (command[1] === 'vec') push({ text: plainText(parseQuantity(inner)), vector: true });
      else push({ text: inner.replace(/\u200b/g, '') });
      afterNumber = false;
      continue;
    }
    if (rest[0] === '_' || rest[0] === '^') {
      const word = /^[_^](\p{L}{2,}|\d+)/u.exec(rest);
      const [inner, end] = word ? [word[1], at + word[0].length] : readGroup(text, at + 1);
      // Số mũ là biểu thức nên đại lượng trong đó vẫn in nghiêng; chỉ số dưới là tên, in đứng.
      if (rest[0] === '^') parseQuantity(inner).forEach((run) => push({ ...run, script: 'sup' }));
      else push({ text: plainText(parseQuantity(inner)), script: 'sub' });
      at = end;
      continue;
    }
    const number = NUMBER.exec(rest);
    if (number) {
      push({ text: number[0].replace('.', ',') });
      at += number[0].length;
      afterNumber = true;
      continue;
    }
    // Tên trục `V (L)`: chữ trong ngoặc sau ký hiệu là đơn vị, in đứng.
    const axisUnit = runs[runs.length - 1]?.italic ? /^ \(\p{L}+\)/u.exec(rest) : null;
    if (axisUnit) {
      push({ text: axisUnit[0] });
      at += axisUnit[0].length;
      continue;
    }
    const unit = afterNumber ? UNIT.exec(rest) : null;
    afterNumber = false;
    if (unit) {
      push({ text: `${/[%°]/.test(unit[2]) ? '' : '\u00a0'}${unit[2]}` });
      at += unit[0].length;
      continue;
    }
    const word = /^(?:[Α-Ωα-ωμ]|(?:(?![Α-Ωα-ω])[\p{L}\p{M}])+)/u.exec(rest);
    if (word) {
      at += word[0].length;
      const isSymbol = [...word[0]].length === 1;
      push({ text: word[0], italic: isSymbol });
      // Viết liền `F1`, `R2` là chỉ số dưới.
      const index = isSymbol ? /^\d+/.exec(text.slice(at)) : null;
      if (index) {
        push({ text: index[0], script: 'sub' });
        at += index[0].length;
      }
      continue;
    }
    if (rest[0] !== '\u200b' && rest[0] !== '{' && rest[0] !== '}') {
      push({ text: rest[0] === '-' && /^-\s*[\d\p{L}]/u.test(rest) ? '−' : rest[0] });
    }
    at += 1;
  }
  return runs;
}

export function plainText(runs: readonly TextRun[]): string {
  return runs.map(({ text }) => text).join('');
}

/** Lời văn có dấu tiếng Việt vẽ bằng phông của theme, vì phông KaTeX thiếu chữ. */
export function isProse(runs: readonly TextRun[]): boolean {
  return runs.some(({ text }) => /\p{Ll}{4,}|(?![\u00b7\u00d7])[\u00c0-\u01b0\u1ea0-\u1ef9]/u.test(text));
}

const escapeText = (text: string) => text.replace(/[%#&$_]/g, '\\$&');

export function runsToLatex(runs: readonly TextRun[]): string {
  return runs
    .map(({ text, script, italic, vector }, index) => {
      const body = [...text.matchAll(/[\p{L}\u00a0 ]+|[^\p{L}\u00a0 ]/gu)]
        .map(([piece]) => {
          const symbols = [...piece].map((char) => LATEX_OF[char] ?? undefined);
          if (symbols.every((symbol) => symbol !== undefined)) return symbols.join('');
          if (piece === ',') return '{,}';
          if (italic || vector) return piece;
          if (!/\p{L}/u.test(piece)) return /^[\u00a0 ]+$/.test(piece) ? '\\ ' : escapeText(piece);
          return [...piece.matchAll(/[Α-Ωα-ωµ]|[^Α-Ωα-ωµ]+/gu)]
            .map(([part]) => LATEX_OF[part] ?? `\\text{${part}}`)
            .join('');
        })
        .join('');
      if (vector) return `\\vec{${body}}`;
      if (!script) return body;
      // Nhiều đoạn cùng chỉ số gộp trong một cặp ngoặc.
      const open = runs[index - 1]?.script === script ? '' : `${script === 'sub' ? '_' : '^'}{`;
      return `${open}${body}${runs[index + 1]?.script === script ? '' : '}'}`;
    })
    .join('')
    // KaTeX đã tự chừa khoảng hở quanh dấu quan hệ.
    .replace(/(?:\\ )*([=<>]|\\approx )(?:\\ )*/g, '$1');
}

/** Tỉ lệ chỉ số so với chữ chính. */
export const SCRIPT_RATIO = 0.75;

export function quantityWidth(runs: readonly TextRun[], fontSize: number, minSize = 0): number {
  const width = runs.reduce(
    (sum, { text, script }) => sum + estimateTextWidth(text, script ? Math.max(minSize, fontSize * SCRIPT_RATIO) : fontSize),
    0,
  );
  return width * 1.05;
}

const PREFIXES: Readonly<Record<string, number>> = {
  '': 1, P: 1e15, T: 1e12, G: 1e9, M: 1e6, k: 1e3, m: 1e-3, µ: 1e-6, μ: 1e-6, n: 1e-9, p: 1e-12,
};

export interface MeasuredValue {
  /** Giá trị theo đơn vị gốc: V, A, Ω, F, H, eV, m. */
  readonly value: number;
  /** Đơn vị gốc, đã bỏ tiền tố. */
  readonly unit: string;
  /** Nửa đơn vị của chữ số cuối, tức sai số làm tròn của cách ghi. */
  readonly rounding: number;
}

/** Đọc số kèm đơn vị trong nhãn: `2,2 kΩ`, `hν = 10.2 eV`, `1,2·10⁻⁷ m`. Không đọc được thì trả về `undefined`. */
export function readMeasure(label: string, units: readonly string[]): MeasuredValue | undefined {
  const text = parseQuantity(label)
    // Giữ dấu mũ của lũy thừa 10 để "10⁷" không bị đọc thành "107".
    .map(({ text: piece, script }) => (script === 'sup' && /^[−+-]?\d+$/.test(piece) ? `^${piece}` : piece))
    .join('')
    .replace(/\u00a0/g, ' ');
  const unitPattern = units.join('|');
  const match = new RegExp(
    `([−-]?)(\\d+(?:,(\\d+))?)(\\s*[·×.]\\s*10\\^[−+-]?\\d+|\\^[−+-]?\\d+)?\\s*([PTGMkmµμnp]?)(${unitPattern})(?!\\p{L})`,
    'u',
  ).exec(text);
  if (!match) return undefined;
  const [, sign, digits, decimals = '', power = '', prefix, unit] = match;
  const number = Number(digits.replace(',', '.'));
  const exponent = power ? Number(power.slice(power.indexOf('^') + 1).replace('−', '-')) : 0;
  // "10⁷ Hz" không có phần định trị: chính số 10 là cơ số.
  const bare = power.startsWith('^');
  const value = bare ? number ** exponent : number * 10 ** exponent;
  const unitScale = PREFIXES[prefix] * (sign ? -1 : 1);
  return {
    value: value * unitScale,
    unit,
    rounding: bare ? 0.5 * Math.abs(value * unitScale) : 0.5 * 10 ** (exponent - decimals.length) * Math.abs(unitScale),
  };
}
