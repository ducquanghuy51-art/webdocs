export interface ComponentUsage {
  name: string;
  props: string[];
}

const importedComponentNames = (source: string): Set<string> => {
  const names = new Set<string>();
  const importPattern = /import\s+([\s\S]*?)\s+from\s+['"]([^'"]+)['"];?/g;
  for (const match of source.matchAll(importPattern)) {
    const clause = match[1] ?? '';
    const moduleName = match[2] ?? '';
    if (!moduleName.startsWith('@lib/') && moduleName !== 'remotion') continue;

    const named = clause.match(/\{([\s\S]*?)\}/)?.[1];
    if (named) {
      for (const specifier of named.split(',')) {
        const localName = specifier.trim().replace(/^type\s+/, '').split(/\s+as\s+/).at(-1);
        if (localName && /^[A-Z]/.test(localName)) names.add(localName);
      }
    }
    const defaultPart = clause.replace(/\{[\s\S]*?\}/, '').replace(/^type\s+/, '').trim();
    const defaultName = defaultPart.split(',')[0]?.trim();
    if (defaultName && /^[A-Z]/.test(defaultName)) names.add(defaultName);
  }
  return names;
};

const findOpeningTagEnd = (source: string, start: number): number => {
  let braceDepth = 0;
  let quote: string | null = null;
  for (let index = start; index < source.length; index += 1) {
    const char = source[index]!;
    if (quote) {
      if (char === '\\') index += 1;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'" || char === '`') quote = char;
    else if (char === '{') braceDepth += 1;
    else if (char === '}' && braceDepth > 0) braceDepth -= 1;
    else if (char === '>' && braceDepth === 0) return index;
  }
  return -1;
};

const readBraceExpression = (source: string, start: number): number => {
  let depth = 0;
  let quote: string | null = null;
  for (let index = start; index < source.length; index += 1) {
    const char = source[index]!;
    if (quote) {
      if (char === '\\') index += 1;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'" || char === '`') quote = char;
    else if (char === '{') depth += 1;
    else if (char === '}' && --depth === 0) return index + 1;
  }
  return source.length;
};

const readProps = (attributes: string): string[] => {
  const props = new Set<string>();
  let index = 0;
  while (index < attributes.length) {
    while (/\s|\//.test(attributes[index] ?? '') && index < attributes.length) index += 1;
    if (index >= attributes.length) break;
    if (attributes[index] === '{') {
      const spread = attributes.slice(index + 1).match(/^\.\.\.\s*([\w$]+)/)?.[1];
      if (spread) props.add(`...${spread}`);
      index = readBraceExpression(attributes, index);
      continue;
    }

    const nameMatch = attributes.slice(index).match(/^([\w$:-]+)/);
    if (!nameMatch) {
      index += 1;
      continue;
    }
    const name = nameMatch[1]!;
    index += name.length;
    if (name !== 'key' && name !== 'ref') props.add(name);
    while (/\s/.test(attributes[index] ?? '') && index < attributes.length) index += 1;
    if (attributes[index] !== '=') continue;
    index += 1;
    while (/\s/.test(attributes[index] ?? '') && index < attributes.length) index += 1;
    if (attributes[index] === '{') index = readBraceExpression(attributes, index);
    else if (attributes[index] === '"' || attributes[index] === "'") {
      const quote = attributes[index]!;
      index += 1;
      while (index < attributes.length && attributes[index] !== quote) {
        if (attributes[index] === '\\') index += 1;
        index += 1;
      }
      index += 1;
    } else {
      while (index < attributes.length && !/\s|\//.test(attributes[index]!)) index += 1;
    }
  }
  return [...props].sort((a, b) => a.localeCompare(b));
};

/** Extract imported UI components and the JSX props passed to them in a TSX source file. */
export const analyzeComponentUsage = (source: string): ComponentUsage[] => {
  const imported = importedComponentNames(source);
  const usage = new Map<string, Set<string>>();
  for (let index = 0; index < source.length; index += 1) {
    if (source[index] !== '<' || !/[A-Z]/.test(source[index + 1] ?? '')) continue;
    const tagMatch = source.slice(index).match(/^<([A-Z][\w.]*)\b/);
    if (!tagMatch) continue;
    const name = tagMatch[1]!;
    const localName = name.split('.').at(-1)!;
    if (!imported.has(localName)) continue;
    const tagEnd = findOpeningTagEnd(source, index + tagMatch[0].length);
    if (tagEnd < 0) continue;
    const attributes = source.slice(index + tagMatch[0].length, tagEnd);
    const props = usage.get(localName) ?? new Set<string>();
    readProps(attributes).forEach((prop) => props.add(prop));
    usage.set(localName, props);
    // Keep scanning through JSX expressions in props such as `left={<Fade><Chart /></Fade>}`.
    index += tagMatch[0].length - 1;
  }
  return [...usage.entries()]
    .map(([name, props]) => ({name, props: [...props].sort((a, b) => a.localeCompare(b))}))
    .sort((a, b) => a.name.localeCompare(b.name));
};
