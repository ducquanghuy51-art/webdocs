import { formatNumberVi, parseMathValue, toPlainMath } from './math-text.js';

/** Hai phần của cặp ngoặc cuối nhãn, tách ở dấu `;` hoặc `,` ngoài cùng; `√2` và `(1 + √2)` được giữ nguyên khối. */
function coordinatesOf(text: string): { readonly separator: string; readonly parts: readonly string[] } | undefined {
  if (!text.endsWith(')')) return undefined;
  let depth = 0;
  const cuts: number[] = [];
  for (let i = text.length - 1; i >= 0; i -= 1) {
    if (text[i] === ')') depth += 1;
    else if (text[i] === '(' && (depth -= 1) === 0) {
      const inner = text.slice(i + 1, -1);
      const at = cuts.map((cut) => cut - i - 1);
      const semicolon = at.find((cut) => inner[cut] === ';');
      const cut = semicolon ?? at.find((item) => inner[item] === ',');
      return cut === undefined ? undefined : { separator: inner[cut], parts: [inner.slice(0, cut), inner.slice(cut + 1)] };
    } else if (depth === 1 && (text[i] === ';' || text[i] === ',')) cuts.push(i);
  }
  return undefined;
}

/** Lời báo lỗi khi nhãn dạng `M(a; b)` không khớp điểm (x; y); tọa độ ghi bằng chữ (`cos α`) không được kiểm. */
export function pointLabelError(label: string, x: number, y: number): string | undefined {
  const found = coordinatesOf(toPlainMath(label));
  if (!found) return undefined;
  if (found.separator === ',') return 'Hai tọa độ ngăn bằng dấu chấm phẩy, ví dụ "A(1; 2)".';
  const wrong = found.parts.some((text, i) => {
    const value = i === 0 ? x : y;
    const written = parseMathValue(text);
    return written !== undefined && Math.abs(written - value) > 5e-3 * Math.max(1, Math.abs(value));
  });
  return wrong ? `Nhãn ghi "${toPlainMath(label)}" nhưng điểm ở (${formatNumberVi(x)}; ${formatNumberVi(y)}).` : undefined;
}
