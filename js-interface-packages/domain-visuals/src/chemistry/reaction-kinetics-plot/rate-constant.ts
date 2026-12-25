import { markScripts } from '../shared/chem-notation.js';
import type { ReactionOrder } from './types.js';

/** Số giây của mỗi đơn vị thời gian quen dùng. */
const SECONDS: Readonly<Record<string, number>> = { ms: 0.001, s: 1, giây: 1, phút: 60, min: 60, h: 3600, giờ: 3600, ngày: 86400, năm: 31557600 };

export interface RateConstant {
  /** Con số đã ghi. */
  readonly value: number;
  /** Đơn vị đã ghi; rỗng khi nhãn chỉ có số. */
  readonly unit: string;
  /** Số mũ của mol, L, thời gian và số giây của đơn vị thời gian; `undefined` khi không đọc được đơn vị. */
  readonly dimension?: { readonly mol: number; readonly litre: number; readonly time: number; readonly seconds: number };
}

const UNIT = /(mol|dm|lít|L|l|M|ms|min|giây|phút|giờ|ngày|năm|s|h)(?:\^?\{?([+−-]?\d+)\}?)?/y;

function dimensionOf(unit: string): RateConstant['dimension'] {
  const found = { mol: 0, litre: 0, time: 0, seconds: 1 };
  const [top, ...rest] = unit.split('/');
  // `L/(mol·s)` và `mol/L/s`: mọi thứ sau dấu gạch chéo đều ở mẫu.
  for (const [part, side] of [[top, 1], [rest.join(' '), -1]] as const) {
    const text = part.replace(/[()·⋅.*]/g, ' ').replace(/^\s*1\s*$/, '');
    for (let at = 0; at < text.length; ) {
      if (text[at] === ' ') {
        at += 1;
        continue;
      }
      UNIT.lastIndex = at;
      const match = UNIT.exec(text);
      if (!match) return undefined;
      at = UNIT.lastIndex;
      const name = match[1];
      const power = side * Number((match[2] ?? '1').replace('−', '-'));
      if (name === 'mol') found.mol += power;
      else if (name === 'L' || name === 'l' || name === 'lít') found.litre += power;
      else if (name === 'dm') found.litre += power / 3;
      else if (name === 'M') {
        found.mol += power;
        found.litre -= power;
      } else {
        found.time += power;
        found.seconds = SECONDS[name];
      }
    }
  }
  return found;
}

/** Đọc `k = 5·10⁻³ s⁻¹`; `undefined` khi nhãn không ghi k bằng một con số, ví dụ "k = ln2/t½". */
export function parseRateConstant(label: string): RateConstant | undefined {
  const marked = markScripts(label.replace(/\\cdot/g, '·').replace(/\\times/g, '×').replace(/\{,\}/g, ',').replace(/\\[,;:! ]/g, ' '));
  const match = marked.match(/^k\s*=\s*(\d+(?:[.,]\d+)?)(?:\s*[·⋅×x*.]\s*10\^\{?([+−-]?\d+)\}?)?\s*(.*)$/);
  if (!match || /^(?:ln|[·⋅×*]|\/\s*t)/.test(match[3])) return undefined;
  const value = Number(match[1].replace(',', '.')) * 10 ** Number((match[2] ?? '0').replace('−', '-'));
  const unit = match[3].replace(/\\(?:text|mathrm)/g, '').replace(/[{}]/g, '').trim();
  return { value, unit, dimension: unit ? dimensionOf(match[3].replace(/\\(?:text|mathrm)/g, '').trim()) : undefined };
}

/** Đơn vị của k theo bậc phản ứng. */
export const rateUnit = (order: ReactionOrder, timeUnit: string): string =>
  order === 0 ? `mol·L⁻¹·${timeUnit}⁻¹` : order === 1 ? `${timeUnit}⁻¹` : `L·mol⁻¹·${timeUnit}⁻¹`;

export const secondsPer = (timeUnit: string): number | undefined => (Object.hasOwn(SECONDS, timeUnit) ? SECONDS[timeUnit] : undefined);
