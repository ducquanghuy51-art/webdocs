import { isValidElement, type ComponentType, type ReactNode } from 'react';

export interface DeckMdxMeta {
  title: string;
  deckId: string;
  subject: string;
  transition?: string;
}

function escapeYamlString(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, ' ');
}

function formatMdxStringProp(value: string): string {
  // Keep simple single-line strings idiomatic as prop="value"
  if (!/[\n\r\\"]/.test(value)) {
    return `"${value}"`;
  }
  // Multi-line strings (e.g. source code) use readable template literals inside JSX expression
  if (value.includes('\n')) {
    const escaped = value
      .replace(/\\/g, '\\\\')
      .replace(/`/g, '\\`')
      .replace(/\$\{/g, '\\${');
    return `{\`${escaped}\`}`;
  }
  // Single-line strings containing LaTeX backslashes or quotes use exact JS string literal
  // so @mdx-js/mdx preserves every backslash without HTML-attribute mangling.
  return `{${JSON.stringify(value)}}`;
}

function formatMdxExpressionValue(value: unknown, indent = 2): string {
  const json = JSON.stringify(value, null, 2);
  if (json === undefined) return 'undefined';
  const pad = ' '.repeat(indent);
  return json
    .split('\n')
    .map((line, idx) => (idx === 0 ? line : `${pad}${line}`))
    .join('\n');
}

/**
 * Serializes a SlideKit React component name + props into valid, lossless MDX JSX
 * that compiles cleanly through `@mdx-js/mdx` (`compileMdxDeck`).
 */
export function serializeComponentToMdx(
  componentName: string,
  props: Record<string, unknown>,
): string {
  const entries = Object.entries(props).filter(
    ([key, value]) => key !== 'key' && key !== 'children' && value !== undefined,
  );

  if (entries.length === 0) {
    return `<${componentName} />`;
  }

  const lines = entries.map(([key, value]) => {
    if (typeof value === 'string') {
      return `  ${key}=${formatMdxStringProp(value)}`;
    }
    if (typeof value === 'boolean') {
      return value ? `  ${key}` : `  ${key}={false}`;
    }
    if (typeof value === 'number') {
      return `  ${key}={${value}}`;
    }
    return `  ${key}={${formatMdxExpressionValue(value, 2)}}`;
  });

  return `<${componentName}\n${lines.join('\n')}\n/>`;
}

/**
 * Wraps an ordered list of per-slide MDX blocks with YAML frontmatter and `---` separators.
 */
export function buildMdxDeckDocument(meta: DeckMdxMeta, slideBlocks: string[]): string {
  const frontmatterLines = [
    '---',
    `title: "${escapeYamlString(meta.title)}"`,
    `deck: "${escapeYamlString(meta.deckId)}"`,
    `subject: "${escapeYamlString(meta.subject)}"`,
  ];
  if (meta.transition) {
    frontmatterLines.push(`transition: "${escapeYamlString(meta.transition)}"`);
  }
  frontmatterLines.push('---');

  const cleanedBlocks = slideBlocks.map((block) => block.trim()).filter(Boolean);
  return `${frontmatterLines.join('\n')}\n\n${cleanedBlocks.join('\n\n---\n\n')}\n`;
}

function resolveReactComponentName(type: unknown): string | null {
  if (typeof type === 'function') {
    const fn = type as ComponentType<unknown> & { displayName?: string };
    return fn.displayName || fn.name || null;
  }
  if (typeof type === 'object' && type !== null) {
    const obj = type as { displayName?: string; render?: { displayName?: string; name?: string } };
    return obj.displayName || obj.render?.displayName || obj.render?.name || null;
  }
  return null;
}

/**
 * Extracts exact per-slide MDX blocks directly from instantiated SlideKit React elements.
 * Falls back to explicit `explicitSlideBlocks` when a deck provides custom MDX templates.
 */
export function extractSlideMdxBlocks(
  elements: ReactNode[],
  explicitSlideBlocks?: string[],
): string[] {
  if (explicitSlideBlocks && explicitSlideBlocks.length === elements.length) {
    return explicitSlideBlocks.map((b) => b.trim());
  }

  return elements.map((node, index) => {
    if (explicitSlideBlocks?.[index]) {
      return explicitSlideBlocks[index].trim();
    }
    if (isValidElement(node)) {
      const name = resolveReactComponentName(node.type);
      if (name) {
        const props = (node.props ?? {}) as Record<string, unknown>;
        return serializeComponentToMdx(name, props);
      }
    }
    return `{/* Slide ${index + 1} */}`;
  });
}
