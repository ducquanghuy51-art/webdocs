import katex from 'katex';
import type {ContractIssue} from '@webdocs/scene-renderer/theme';
import {parseRichMathTokens} from '@webdocs/domain-visuals/typography';

function syntaxError(latex: string): string | null {
  try {
    katex.renderToString(latex, {throwOnError: true, strict: 'ignore'});
    return null;
  } catch (error) {
    const detail = error instanceof Error ? error.message.replace(/^KaTeX parse error: /, '') : '';
    return `Công thức sai cú pháp: ${detail}`;
  }
}

/** Tìm công thức KaTeX không đọc được, trong trường `*Latex` và trong đoạn `$…$` của chữ. */
export function checkLatexSyntax(value: unknown, path = ''): ContractIssue[] {
  if (typeof value === 'string') {
    const formulas = /latex$/i.test(path)
      ? [value]
      : parseRichMathTokens(value)
          .filter((token) => token.kind === 'inline-math' || token.kind === 'display-math')
          .map((token) => token.content);
    return formulas.flatMap((latex) => {
      const message = syntaxError(latex);
      return message ? [{path, message}] : [];
    });
  }
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => checkLatexSyntax(item, `${path}[${index}]`));
  }
  if (typeof value !== 'object' || value === null || '$$typeof' in value) return [];
  return Object.entries(value).flatMap(([key, item]) =>
    checkLatexSyntax(item, path ? `${path}.${key}` : key),
  );
}
