'use client';

import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { FootnoteReferenceItem } from './types';
import type { PrimitiveSurface } from '../shared/types';

export interface FootnoteReferenceBarProps {
  /** Numbered academic or technical citations anchored to the slide bottom edge. */
  references: FootnoteReferenceItem[];
  /** Optional right-aligned lecture/section reference tag (e.g., `"CS204 · Lecture 04"`). */
  sectionTag?: string;
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'editorial'`. */
  surface?: PrimitiveSurface;
  className?: string;
}

/**
 * Academic publication-grade slide citation footer with crisp hairline rule,
 * `tabular-nums` bracketed markers (`[1]`, `[2]`), and guaranteed non-overlapping clearance.
 */
export function FootnoteReferenceBar({
  references,
  sectionTag,
  surface = 'editorial',
  className = '',
}: FootnoteReferenceBarProps) {
  const tokens = getEffectivePrimitiveTokens(surface, 'editorial');

  return (
    <footer
      data-testid="footnote-reference-bar"
      data-primitive="footnote-reference-bar"
      data-surface={tokens.surface}
      aria-label="Chú thích và tài liệu tham khảo"
      style={{
        borderColor: tokens.border,
        color: tokens.inkMuted,
        fontFamily: tokens.fontBody,
      }}
      className={`w-full pt-2.5 border-t flex items-baseline justify-between gap-4 shrink-0 ${className}`}
    >
      <ol className="flex flex-wrap items-baseline gap-x-4 gap-y-1 min-w-0">
        {references.map((ref, idx) => (
          <li key={ref.id} className="flex items-baseline gap-1.5 text-[11px] leading-snug">
            <span
              style={{ color: tokens.accent, fontFamily: tokens.fontMono }}
              className="font-semibold tabular-nums shrink-0"
            >
              {ref.marker ?? `[${idx + 1}]`}
            </span>
            <span style={{ color: tokens.inkSecondary }}>{ref.text}</span>
          </li>
        ))}
      </ol>

      {sectionTag && (
        <span
          style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
          className="text-[10.5px] tabular-nums shrink-0 whitespace-nowrap"
        >
          {sectionTag}
        </span>
      )}
    </footer>
  );
}
