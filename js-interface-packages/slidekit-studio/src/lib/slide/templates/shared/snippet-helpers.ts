/**
 * Pure serialization helpers for generating clean MDX and JSX copy-paste snippets
 * across SlideKit components without duplicating escaping logic.
 */

/**
 * Chuỗi trong thuộc tính JSX không hiểu dấu gạch chéo thoát, nên chuỗi có ký tự đặc biệt
 * phải viết thành biểu thức `{…}`; nếu không, `\frac` sẽ đến component thành `\\frac`.
 */
export function formatPropAttr(key: string, value: unknown, indent: number): string {
  if (typeof value === 'string' && !/[\\"\n{}<>&]/.test(value)) return `${key}="${value}"`;
  return `${key}={${serializePropValue(value, indent)}}`;
}

export function serializePropValue(value: unknown, indent = 2): string {
  const json = JSON.stringify(value, null, 2);
  if (!json) return 'undefined';
  const pad = ' '.repeat(indent);
  return json
    .split('\n')
    .map((line, idx) => (idx === 0 ? line : `${pad}${line}`))
    .join('\n');
}

export function buildStandardMdxSnippet(
  componentName: string,
  title: string,
  props: Record<string, unknown>,
): string {
  const propLines = Object.entries(props)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => `  ${formatPropAttr(key, value, 2)}`);

  return `---
title: ${JSON.stringify(title)}
---

<${componentName}
${propLines.join('\n')}
/>`;
}

export function buildStandardJsxSnippet(
  componentName: string,
  wrapperName: string,
  props: Record<string, unknown>,
): string {
  const propLines = Object.entries(props)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => `        ${formatPropAttr(key, value, 8)}`);

  return `import { SlideStage, ${componentName} } from '@/lib';

export function ${wrapperName}() {
  return (
    <SlideStage>
      <${componentName}
${propLines.join('\n')}
      />
    </SlideStage>
  );
}`;
}
