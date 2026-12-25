import { markCharges, markScripts } from './chem-notation.js';
import { ELEMENT_SYMBOLS } from './elements.js';

/** Số nguyên tử của từng nguyên tố và điện tích tổng. */
export interface Composition {
  readonly atoms: ReadonlyMap<string, number>;
  readonly charge: number;
}

const FRACTIONS: Readonly<Record<string, number>> = { '½': 0.5, '¼': 0.25, '¾': 0.75 };

/** Hệ số đứng trước chất: `2`, `0,5`, `1/2`, `½`, `3½`. */
function coefficientOf(term: string): readonly [number, string] {
  const match = term.match(/^(\d+\/\d+|\d*[½¼¾]|\d+(?:[.,]\d+)?)?\s*(.*)$/s)!;
  const written = match[1];
  if (!written) return [1, match[2]];
  const fraction = written.match(/^(\d*)([½¼¾])$/);
  if (fraction) return [Number(fraction[1] || 0) + FRACTIONS[fraction[2]], match[2]];
  const [top, bottom] = written.replace(',', '.').split('/').map(Number);
  return [bottom ? top / bottom : top, match[2]];
}

/** Đếm một công thức không còn hệ số và điện tích, có ngoặc; `undefined` khi gặp chữ không phải nguyên tố. */
function countFormula(formula: string): Map<string, number> | undefined {
  const stack: Map<string, number>[] = [new Map()];
  const add = (into: Map<string, number>, symbol: string, count: number) => into.set(symbol, (into.get(symbol) ?? 0) + count);
  const tokens = formula.match(/[A-Z][a-z]?|[([]|[)\]]\d*|\d+|./g) ?? [];
  for (let i = 0; i < tokens.length; i += 1) {
    const token = tokens[i];
    if (token === '(' || token === '[') stack.push(new Map());
    else if (/^[)\]]/.test(token)) {
      const group = stack.pop()!;
      if (stack.length === 0) return undefined;
      for (const [symbol, count] of group) add(stack[stack.length - 1], symbol, count * Number(token.slice(1) || 1));
    } else if (ELEMENT_SYMBOLS.includes(token)) {
      const count = /^\d+$/.test(tokens[i + 1] ?? '') ? Number(tokens[++i]) : 1;
      add(stack[stack.length - 1], token, count);
    } else return undefined;
  }
  return stack.length === 1 && stack[0].size > 0 ? stack[0] : undefined;
}

/**
 * Thành phần của một vế hay một trạng thái, ví dụ `CO(g) + ½O₂(g)`; chữ trong ngoặc như thể, tên chất được bỏ qua.
 * `undefined` khi có chỗ không đọc được thành công thức, để không đoán tên chữ.
 */
export function compositionOf(text: string): Composition | undefined {
  const atoms = new Map<string, number>();
  let charge = 0;
  const cleaned = markCharges(text)
    .replace(/‡.*$/s, '')
    // Ngoặc chứa thể hoặc lời chú (chữ thường, có dấu cách); ngoặc của công thức như (NO3) được giữ.
    .replace(/\((?:\p{Ll}+|[^()]*[\s,][^()]*)\)/gu, '')
    .replace(/[·⋅•.]{3}|…/g, '');
  for (const written of cleaned.split(/\s+\+\s+/)) {
    const [coefficient, species] = coefficientOf(written.trim());
    const marked = markScripts(species);
    const ion = marked.match(/\^\{(\d?)([+−])\}$/);
    const formula = (ion ? marked.slice(0, ion.index) : marked).replace(/_\{(\d+)\}/g, '$1').trim();
    if (ion) charge += coefficient * Number(ion[1] || 1) * (ion[2] === '+' ? 1 : -1);
    if (formula === 'e' && ion) continue;
    // Muối ngậm nước `CuSO4·5H2O` là tổng của hai phần.
    for (const part of formula.split(/[·⋅•]/)) {
      const [times, body] = coefficientOf(part.trim());
      const counted = countFormula(body);
      if (!counted) return undefined;
      for (const [symbol, count] of counted) atoms.set(symbol, (atoms.get(symbol) ?? 0) + coefficient * times * count);
    }
  }
  return { atoms, charge };
}

/** Một nguyên tử trung hòa đứng lẻ (`B`, `C`, `P`) có thể chỉ là tên đặt cho chất, nên không đem so. */
export function comparableComposition(text: string | undefined): Composition | undefined {
  const found = text === undefined ? undefined : compositionOf(text);
  if (!found) return undefined;
  const total = [...found.atoms.values()].reduce((sum, count) => sum + count, 0);
  return found.charge !== 0 || total >= 2 ? found : undefined;
}

const chargeName = (charge: number) => (charge === 0 ? '0' : `${Math.abs(charge)}${charge > 0 ? '+' : '−'}`);

/** Chỗ hai thành phần lệch nhau, viết thành lời; `undefined` khi bảo toàn đủ. */
export function imbalance(expected: Composition, actual: Composition): string | undefined {
  const symbols = new Set([...expected.atoms.keys(), ...actual.atoms.keys()]);
  const parts = [...symbols].flatMap((symbol) => {
    const [want, got] = [expected.atoms.get(symbol) ?? 0, actual.atoms.get(symbol) ?? 0];
    return Math.abs(want - got) < 1e-9 ? [] : [`${symbol}: ${got} thay vì ${want}`];
  });
  if (Math.abs(expected.charge - actual.charge) > 1e-9) parts.push(`điện tích: ${chargeName(actual.charge)} thay vì ${chargeName(expected.charge)}`);
  return parts.length ? parts.join(', ') : undefined;
}
