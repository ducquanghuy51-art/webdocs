'use client';

import { useSlideTheme } from '../../core/tokens';
import type { FootnoteReferenceItem } from './types';

export interface SlideFootnoteReferenceBarProps {
  /** Numbered academic or technical citations anchored to the slide bottom edge. */
  references: FootnoteReferenceItem[];
  /** Optional right-aligned lecture/section reference tag (e.g., `"CS204 · Lecture 04"`). */
  sectionTag?: string;
  className?: string;
}

/**
 * Academic publication-grade slide citation footer with crisp hairline rule,
 * `tabular-nums` bracketed markers (`[1]`, `[2]`), and guaranteed non-overlapping clearance.
 */
export function SlideFootnoteReferenceBar({
  references,
  sectionTag,
  className = '',
}: SlideFootnoteReferenceBarProps) {
  const theme = useSlideTheme();

  return (
    <footer
      data-testid="footnote-reference-bar"
      data-primitive="footnote-reference-bar"
      aria-label="Chú thích và tài liệu tham khảo"
      style={{
        borderColor: theme.colors.border,
        color: theme.colors.textSecondary,
        fontFamily: theme.fonts.body,
      }}
      className={`w-full pt-1.5 border-t flex items-baseline justify-between gap-4 shrink-0 ${className}`}
    >
      <ol data-text-role="caption" className="flex flex-wrap items-baseline gap-x-4 gap-y-1 min-w-0">
        {references.map((ref, idx) => (
          <li key={ref.id} className="flex items-baseline gap-1.5 text-[14px] leading-tight">
            <span
              style={{ color: theme.colors.accent, fontFamily: theme.fonts.mono }}
              className="font-semibold tabular-nums shrink-0"
            >
              {ref.marker ?? `[${idx + 1}]`}
            </span>
            <span style={{ color: theme.colors.textSecondary }}>{ref.text}</span>
          </li>
        ))}
      </ol>

      {sectionTag && (
        <span
          style={{ color: theme.colors.textSecondary, fontFamily: theme.fonts.mono }}
          className="text-[14px] tabular-nums shrink-0 whitespace-nowrap"
        >
          {sectionTag}
        </span>
      )}
    </footer>
  );
}
