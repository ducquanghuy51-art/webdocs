/** Tô màu đúng ký hiệu được chú thích trong một công thức, so theo từng từ tố LaTeX chứ không theo chuỗi con. */
const tokenize = (latex: string): string[] => latex.match(/\\[a-zA-Z]+\*?|\\.|\s+|./gsu) ?? [];

/** Lệnh mà đối số là chữ hoặc tên môi trường, không phải ký hiệu toán. */
const OPAQUE = /^\\(text[a-z]*|begin|end|operatorname\*?|mathrm)$/;

/** Vị trí ngay sau nhóm `{…}` bắt đầu từ `open`, bỏ qua khoảng trắng. */
function skipGroup(tokens: readonly string[], open: number): number {
  let at = open;
  while (tokens[at]?.trim() === '') at += 1;
  if (tokens[at] !== '{') return open;
  for (let depth = 0; at < tokens.length; at += 1) {
    if (tokens[at] === '{') depth += 1;
    if (tokens[at] === '}' && --depth === 0) return at + 1;
  }
  return at;
}

/** Vị trí ngay sau lần khớp `symbol` tại `start`, hoặc -1. */
function matchAt(tokens: readonly string[], start: number, symbol: readonly string[]): number {
  let at = start;
  for (const part of symbol) {
    while (tokens[at]?.trim() === '') at += 1;
    if (tokens[at] !== part) return -1;
    at += 1;
  }
  return at;
}

export function colorizeSymbols(
  latex: string,
  symbols: readonly { readonly symbolLatex: string; readonly color: string }[],
): string {
  // Ký hiệu dài được thử trước, để `v_0` không bị `v` giành mất.
  const wanted = symbols
    .map(({ symbolLatex, color }) => ({ color, parts: tokenize(symbolLatex).filter((t) => t.trim() !== '') }))
    .filter(({ parts }) => parts.length > 0)
    .sort((a, b) => b.parts.length - a.parts.length);
  const tokens = tokenize(latex);
  let out = '';
  for (let at = 0; at < tokens.length; ) {
    const hit = tokens[at].trim() === '' ? undefined : wanted.find(({ parts }) => matchAt(tokens, at, parts) > 0);
    if (hit) {
      const end = matchAt(tokens, at, hit.parts);
      out += `{\\textcolor{${hit.color}}{${tokens.slice(at, end).join('')}}}`;
      at = end;
      continue;
    }
    const end = OPAQUE.test(tokens[at]) ? skipGroup(tokens, at + 1) : at + 1;
    out += tokens.slice(at, end).join('');
    at = end;
  }
  return out;
}
