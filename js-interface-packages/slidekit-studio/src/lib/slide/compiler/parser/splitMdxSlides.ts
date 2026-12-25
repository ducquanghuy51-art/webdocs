export interface SplitMdxSlidesOptions {
  /**
   * Automatically strips leading YAML frontmatter delimited by `---` lines.
   * Defaults to true.
   */
  stripFrontmatter?: boolean;
}

const FENCE_REGEX = /^\s*(`{3,}|~{3,})/;
const SLIDE_SEPARATOR_REGEX = /^\s*---\s*$/;

/**
 * Splits an MDX document into individual slide strings on standalone `---` lines,
 * safely ignoring `---` dividers nested inside fenced code blocks (``` or ~~~)
 * and optional leading YAML frontmatter.
 */
export function splitMdxSlides(
  source: string,
  options: SplitMdxSlidesOptions = {},
): string[] {
  const { stripFrontmatter = true } = options;
  const normalized = source.replace(/\r\n?/g, '\n');
  const lines = normalized.split('\n');

  let startLine = 0;

  if (stripFrontmatter && lines.length > 0 && SLIDE_SEPARATOR_REGEX.test(lines[0])) {
    for (let i = 1; i < lines.length; i += 1) {
      if (SLIDE_SEPARATOR_REGEX.test(lines[i])) {
        startLine = i + 1;
        break;
      }
    }
  }

  const slides: string[] = [];
  let buffer: string[] = [];
  let activeFenceChar: '`' | '~' | null = null;
  let activeFenceLength = 0;

  for (let i = startLine; i < lines.length; i += 1) {
    const line = lines[i];
    const fenceMatch = line.match(FENCE_REGEX);

    if (fenceMatch) {
      const marker = fenceMatch[1];
      const char = marker[0] as '`' | '~';
      if (activeFenceChar === null) {
        activeFenceChar = char;
        activeFenceLength = marker.length;
      } else if (
        char === activeFenceChar &&
        marker.length >= activeFenceLength &&
        line.trim() === marker
      ) {
        activeFenceChar = null;
        activeFenceLength = 0;
      }
      buffer.push(line);
      continue;
    }

    if (activeFenceChar === null && SLIDE_SEPARATOR_REGEX.test(line)) {
      const chunk = buffer.join('\n').trim();
      if (chunk.length > 0) {
        slides.push(chunk);
      }
      buffer = [];
      continue;
    }

    buffer.push(line);
  }

  const trailing = buffer.join('\n').trim();
  if (trailing.length > 0) {
    slides.push(trailing);
  }

  return slides;
}

export { splitMdxSlides as splitSlideMdxSlides };
