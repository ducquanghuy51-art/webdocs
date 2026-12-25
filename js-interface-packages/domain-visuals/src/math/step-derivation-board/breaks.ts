/** Ngắt công thức dài và lời giải thích thành nhiều dòng, không cắt trong ngoặc hay phân số. */
import { estimateTextWidth } from '../../label-layout.js';

const CLAUSES = /^(\\(?:quad|qquad)(?![A-Za-z])|\\text\s*\{)/;
const RELATIONS = /^(=|<|>|≤|≥|≈|⇒|⇔|\\(?:leq?|geq?|approx|equiv|Rightarrow|Leftrightarrow|iff|implies)(?![A-Za-z]))/;
const OPERATORS = /^(\+|-|−|\\(?:pm|mp)(?![A-Za-z]))/;

/** Các vị trí được phép xuống dòng ở ngoài cùng (không nằm trong `{}`, `()` hay `\left…\right`). */
function cutPoints(text: string, pattern: RegExp): readonly number[] {
  const cuts: number[] = [];
  let depth = 0;
  for (let i = 0; i < text.length; i += 1) {
    const rest = text.slice(i);
    if (/^\\left(?![A-Za-z])/.test(rest) || /^\\begin\{/.test(rest)) depth += 1;
    else if (/^\\right(?![A-Za-z])/.test(rest) || /^\\end\{/.test(rest)) depth -= 1;
    else if (text[i] === '{' || text[i] === '(' || text[i] === '[') depth += text[i - 1] === '\\' ? 0 : 1;
    else if (text[i] === '}' || text[i] === ')' || text[i] === ']') depth -= text[i - 1] === '\\' ? 0 : 1;
    if (depth !== 0 || i === 0) continue;
    const found = pattern.exec(rest);
    // Dấu đứng đầu vế (`= -x`) là dấu của số, không phải chỗ ngắt.
    if (found && !/[=<>+\-−^_(,]\s*$/.test(text.slice(0, i))) cuts.push(i);
    if (found) i += found[0].length - (found[0].endsWith('{') ? 2 : 1);
  }
  return cuts;
}

const sliceAt = (text: string, cuts: readonly number[]) =>
  [0, ...cuts].map((from, index) => text.slice(from, cuts[index] ?? text.length).trim()).filter(Boolean);

/** Xếp các đoạn vào dòng: đoạn nào còn vừa thì nối tiếp dòng trước. */
function pack(parts: readonly string[], fits: (line: string) => boolean): string[] {
  const lines: string[] = [];
  for (const part of parts) {
    const joined = lines.length ? `${lines[lines.length - 1]} ${part}` : part;
    if (lines.length && fits(joined)) lines[lines.length - 1] = joined;
    else lines.push(part);
  }
  return lines;
}

/** Ngắt theo mệnh đề (`\quad`, `\text`), rồi trước dấu quan hệ, cuối cùng trước dấu cộng, trừ. */
export function breakFormula(text: string, fits: (line: string) => boolean): readonly string[] {
  return [CLAUSES, RELATIONS, OPERATORS].reduce<readonly string[]>(
    (lines, pattern) => lines.flatMap((line) => (fits(line) ? [line] : pack(sliceAt(line, cutPoints(line, pattern)), fits))),
    [text],
  );
}

export function wrapWords(text: string, width: number, fontSize: number): readonly string[] {
  return pack(text.trim().split(/\s+/), (line) => estimateTextWidth(line, fontSize) * 1.05 <= width);
}
