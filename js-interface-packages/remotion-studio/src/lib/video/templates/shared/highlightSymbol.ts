/** Lệnh mà phần trong ngoặc là chữ thường, không phải ký hiệu toán. */
const TEXT_COMMANDS = new Set(['\\text', '\\mathrm', '\\operatorname', '\\textbf', '\\begin', '\\end']);

function tokenize(latex: string): string[] {
  return latex.match(/\\[a-zA-Z]+|\\.|\s+|[^\\\s]/g) ?? [];
}

const isBlank = (token: string | undefined) => token !== undefined && /^\s+$/.test(token);

/** Vị trí ngay sau nhóm `{…}` bắt đầu ở `start`. */
function skipGroup(tokens: readonly string[], start: number): number {
  let depth = 0;
  for (let index = start; index < tokens.length; index += 1) {
    if (tokens[index] === '{') depth += 1;
    else if (tokens[index] === '}') depth -= 1;
    if (depth === 0) return index + 1;
  }
  return tokens.length;
}

/**
 * Tô màu mọi chỗ một ký hiệu xuất hiện trong công thức. So theo đơn vị LaTeX chứ không theo ký tự:
 * `x` không khớp với chữ trong `\text{max}` hay `\exp`, và không khớp với `x_0`, vì `x_0` là ký hiệu khác.
 */
export function highlightSymbol(latex: string, symbol: string, color: string): string {
  const tokens = tokenize(latex);
  const wanted = tokenize(symbol).filter((token) => !isBlank(token));
  if (wanted.length === 0) return latex;
  const matchEnd = (start: number): number | null => {
    let index = start;
    for (const token of wanted) {
      while (isBlank(tokens[index])) index += 1;
      if (tokens[index] !== token) return null;
      index += 1;
    }
    const next = tokens.slice(index).find((token) => !isBlank(token));
    return next === '_' || next === "'" ? null : index;
  };
  let output = '';
  let index = 0;
  while (index < tokens.length) {
    if (TEXT_COMMANDS.has(tokens[index]) && tokens[index + 1] === '{') {
      const end = skipGroup(tokens, index + 1);
      output += tokens.slice(index, end).join('');
      index = end;
      continue;
    }
    const end = isBlank(tokens[index]) ? null : matchEnd(index);
    if (end === null) {
      output += tokens[index];
      index += 1;
      continue;
    }
    const colored = `\\textcolor{${color}}{${tokens.slice(index, end).join('')}}`;
    const script = /[\^_]\s*$/.test(output);
    output += script ? `{${colored}}` : colored;
    index = end;
  }
  return output;
}
