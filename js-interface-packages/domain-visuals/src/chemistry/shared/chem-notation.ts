import { normalizeVisualText } from '../../theme.js';

export interface TextRun {
  readonly text: string;
  readonly script?: 'sub' | 'sup';
  /** Ký hiệu đại lượng (E, H) in nghiêng; ký hiệu nguyên tố, đơn vị và số in đứng. */
  readonly italic?: boolean;
}
export type TextRuns = readonly TextRun[];

const SUPERSCRIPTS = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻';
const SUBSCRIPTS = '₀₁₂₃₄₅₆₇₈₉₊₋';
const PLAIN = '0123456789+−';
const toPlain = (chars: string, from: string) => [...chars].map((char) => PLAIN[[...from].indexOf(char)]).join('');

/** Đưa chỉ số Unicode (`²`, `₃`, `⁻`) về dạng `^{…}`, `_{…}`. */
export function markScripts(text: string): string {
  return normalizeVisualText(text)
    .replace(new RegExp(`[${SUPERSCRIPTS}]+`, 'g'), (found) => `^{${toPlain(found, SUPERSCRIPTS)}}`)
    .replace(new RegExp(`[${SUBSCRIPTS}]+`, 'g'), (found) => `_{${toPlain(found, SUBSCRIPTS)}}`);
}

/** Bỏ lệnh LaTeX thường gặp trong nhãn để hiện được cả khi không dùng KaTeX. */
function readableLatex(tex: string): string {
  return tex
    .replace(/\\(?:text|mathrm|mathit)\{([^{}]*)\}/g, '$1')
    .replace(/\\Delta\s*/g, 'Δ')
    .replace(/\\ddagger/g, '‡')
    .replace(/\\circ/g, '°')
    .replace(/\\approx/g, '≈')
    .replace(/\\cdot/g, '·')
    .replace(/\\[,;:! ]/g, ' ')
    .replace(/\{,\}/g, ',')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseRuns(marked: string): TextRuns {
  return marked
    .split(/([_^](?:\{[^{}]*\}|.))/)
    .filter(Boolean)
    .map((part) => {
      if (!/^[_^]./.test(part)) return { text: part };
      return { text: part.slice(1).replace(/^\{|\}$/g, ''), script: part[0] === '^' ? 'sup' : 'sub' };
    });
}

/** Nguyên tố mà chữ số đứng trước dấu điện tích là độ lớn điện tích (`Cu2+`), không phải số nguyên tử (`I3-`, `NH4+`). */
const MONATOMIC_IONS = /^(?:\d*)(?:Li|Na|K|Be|Mg|Ca|Sr|Ba|Al|Ti|V|Cr|Mn|Fe|Co|Ni|Cu|Zn|Ag|Cd|Sn|Pt|Au|Hg|Pb|O|S)$/;

/** Điện tích gõ bằng ký tự thường (`Cu2+`, `SO4^2-`, `Cl-`) → chỉ số trên thật, để không bị đọc thành chỉ số dưới. */
export function markCharges(text: string): string {
  const raised = (chars: string) => [...chars].map((char) => SUPERSCRIPTS[[...PLAIN].indexOf(char === '-' ? '−' : char)]).join('');
  return text
    .replace(/\^\{?(\d?[+\-−])\}?/g, (_, charge: string) => raised(charge))
    .replace(/([A-Za-z0-9)\]]+)([+\-−])(?=$|[\s|,;)\]‡])/g, (_, body: string, sign: string) => {
      const [, head, digit] = body.match(/^(.*?)(\d?)$/)!;
      const isCharge = digit !== '' && (/\d$/.test(head) || (digit !== '1' && MONATOMIC_IONS.test(head)));
      return isCharge ? head + raised(digit + sign) : body + raised(sign);
    });
}

/** `CH3`, `CH₃` → C H₃; `SO4` → S O₄; `Cu2+` → Cu²⁺. */
export const formulaRuns = (formula: string): TextRuns =>
  parseRuns(markScripts(markCharges(formula)).replace(/([A-Za-z)\]])(\d+)/g, '$1_{$2}'));

/** `[Ne] 3s2`, `3s²`, `3s^2` → 3s². */
export const electronConfigRuns = (notation: string): TextRuns =>
  parseRuns(electronConfigText(notation).replace(/(\d[spdf])(\d+)/g, '$1^{$2}'));

/** Đưa mọi cách viết cấu hình electron về dạng chữ thường `[Ne] 3s2 3p4`. */
export const electronConfigText = (notation: string): string => readableLatex(markScripts(notation)).replace(/[{}^]/g, '');

/** Nhãn đại lượng: `Ea = 83 kJ/mol`, `ΔH = −53`; ký hiệu đứng đầu in nghiêng. */
export function quantityRuns(label: string): TextRuns {
  const text = readableLatex(markScripts(label)).replace(/(^|[\s=<>≈])-(?=\s*\d)/g, '$1−');
  const activation = text.match(/^E_?\{?a\}?(?![a-z])/);
  if (activation) return [{ text: 'E', italic: true }, { text: 'a', script: 'sub' }, ...parseRuns(text.slice(activation[0].length))];
  const [before, after] = text.split(/H(.*)/s);
  if (text.startsWith('Δ') && after !== undefined) {
    return [...parseRuns(before), { text: 'H', italic: true }, ...parseRuns(after)];
  }
  return parseRuns(text);
}
