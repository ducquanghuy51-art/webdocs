import katex from "katex";

export const katexHtml = (latex: string, displayMode = false) =>
  katex.renderToString(latex, { displayMode, throwOnError: false, strict: false, trust: false });
