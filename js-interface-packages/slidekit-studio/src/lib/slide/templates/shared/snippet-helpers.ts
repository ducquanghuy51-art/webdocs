/**
 * Pure serialization helpers for generating clean MDX and JSX copy-paste snippets
 * across SlideKit components without duplicating escaping logic.
 */
export function escapeJsxAttr(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n');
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
    .map(([key, value]) => {
      if (typeof value === 'string') {
        return `  ${key}="${escapeJsxAttr(value)}"`;
      }
      return `  ${key}={${serializePropValue(value, 2)}}`;
    });

  return `---
title: "${escapeJsxAttr(title)}"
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
    .map(([key, value]) => {
      if (typeof value === 'string') {
        return `        ${key}="${escapeJsxAttr(value)}"`;
      }
      return `        ${key}={${serializePropValue(value, 8)}}`;
    });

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
