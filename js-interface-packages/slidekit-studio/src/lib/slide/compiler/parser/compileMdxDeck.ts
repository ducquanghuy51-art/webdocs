import { createElement, type ComponentType, type ReactNode } from 'react';
import * as jsxRuntime from 'react/jsx-runtime';
import { evaluate } from '@mdx-js/mdx';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { VALID_TRANSITION_NAMES, type TransitionName } from '../../../core/transitions';
import { splitMdxSlides } from './splitMdxSlides';
import type { MdxComponentMap } from '../assets/mdx-components';

export interface MdxDeckFrontmatter {
  title?: string;
  deck?: string;
  transition?: TransitionName;
  author?: string;
  course?: string;
  [key: string]: string | undefined;
}

export interface CompiledMdxSlide {
  index: number;
  source: string;
  Component: ComponentType<{ components?: MdxComponentMap }>;
  /** True when the slide is pure Markdown/prose rather than a full-bleed SlideKit component. */
  isProseSlide: boolean;
}

export interface MdxSlideCompileError {
  slideIndex: number;
  message: string;
}

export interface CompiledMdxDeck {
  frontmatter: MdxDeckFrontmatter;
  slides: CompiledMdxSlide[];
  errors: MdxSlideCompileError[];
}

const FRONTMATTER_DELIMITER = /^\s*---\s*$/;
const FULL_BLEED_COMPONENT_START = /^\s*<[A-Z][A-Za-z0-9]*/;

function stripWrappingQuotes(raw: string): string {
  const trimmed = raw.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

/**
 * Browser & Server-safe YAML frontmatter parser (zero Node.js Buffer dependency).
 */
export function parseMdxFrontmatter(source: string): {
  frontmatter: MdxDeckFrontmatter;
  body: string;
} {
  const normalized = source.replace(/\r\n?/g, '\n');
  const lines = normalized.split('\n');

  if (lines.length === 0 || !FRONTMATTER_DELIMITER.test(lines[0])) {
    return { frontmatter: {}, body: normalized };
  }

  let endIndex = -1;
  for (let i = 1; i < lines.length; i += 1) {
    if (FRONTMATTER_DELIMITER.test(lines[i])) {
      endIndex = i;
      break;
    }
  }

  if (endIndex === -1) {
    return { frontmatter: {}, body: normalized };
  }

  const frontmatter: MdxDeckFrontmatter = {};
  for (let i = 1; i < endIndex; i += 1) {
    const line = lines[i].trim();
    if (!line || line.startsWith('#')) continue;
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    const rawValue = stripWrappingQuotes(line.slice(colonIdx + 1));
    if (!key) continue;

    if (key === 'transition') {
      if (VALID_TRANSITION_NAMES.has(rawValue as TransitionName)) {
        frontmatter.transition = rawValue as TransitionName;
      }
    } else {
      frontmatter[key] = rawValue;
    }
  }

  const body = lines.slice(endIndex + 1).join('\n');
  return { frontmatter, body };
}

/**
 * Compiles a multi-slide `.mdx` document (YAML frontmatter + `---` slide separators)
 * using `@mdx-js/mdx`, `remark-gfm`, `remark-math`, and `rehype-katex`.
 * Compatible with both Next.js Server Components and React 19 Client runtimes.
 */
export async function compileMdxDeck(source: string): Promise<CompiledMdxDeck> {
  const { frontmatter, body } = parseMdxFrontmatter(source);
  const chunks = splitMdxSlides(body, { stripFrontmatter: false });

  const slides: CompiledMdxSlide[] = [];
  const errors: MdxSlideCompileError[] = [];

  for (let index = 0; index < chunks.length; index += 1) {
    const slideSource = chunks[index];
    const isProseSlide = !FULL_BLEED_COMPONENT_START.test(slideSource);

    try {
      const evaluated = await evaluate(slideSource, {
        ...(jsxRuntime as any),
        remarkPlugins: [remarkGfm, remarkMath],
        rehypePlugins: [rehypeKatex],
        development: false,
      });

      slides.push({
        index,
        source: slideSource,
        Component: evaluated.default as ComponentType<{ components?: MdxComponentMap }>,
        isProseSlide,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      errors.push({ slideIndex: index, message });
    }
  }

  return {
    frontmatter,
    slides,
    errors,
  };
}

/**
 * Converts a compiled MDX deck into an array of `1280×720` ReactNode slides
 * ready to pass directly into `<SlideDeck slides={...} />`.
 */
export function renderCompiledMdxSlides(
  deck: CompiledMdxDeck,
  components: MdxComponentMap,
): ReactNode[] {
  return deck.slides.map((slide) => {
    const rendered = createElement(slide.Component, { components });

    if (!slide.isProseSlide) {
      return createElement(
        'div',
        { key: `mdx-slide-${slide.index}`, className: 'w-full h-full' },
        rendered,
      );
    }

    return createElement(
      'section',
      {
        key: `mdx-prose-${slide.index}`,
        'aria-label': `Slide MDX ${slide.index + 1}`,
        className:
          'w-full h-full bg-[#FAF8F4] text-[#18181B] relative overflow-hidden flex flex-col justify-between px-[84px] py-[56px]',
      },
      createElement('div', {
        className: 'absolute top-0 left-0 right-0 h-[3px] bg-[#1E40AF]',
        'aria-hidden': 'true',
      }),
      createElement(
        'div',
        { className: 'flex-1 min-h-0 flex flex-col justify-center overflow-hidden mdx-prose-stage' },
        rendered,
      ),
      createElement(
        'footer',
        {
          className:
            'pt-3 border-t border-[#DFD8CA] flex items-center justify-between text-[12.5px] text-[#71717A]',
        },
        createElement('span', null, deck.frontmatter.title || deck.frontmatter.deck || 'MDX Deck'),
        createElement('span', { className: 'font-mono tabular-nums' }, `Slide ${String(slide.index + 1).padStart(2, '0')}`),
      ),
    );
  });
}

export { compileMdxDeck as compileSlideMdxDeck, parseMdxFrontmatter as parseSlideMdxFrontmatter };
