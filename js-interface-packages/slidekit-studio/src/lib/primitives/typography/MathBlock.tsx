'use client';

import 'katex/dist/katex.min.css';
import { useMemo } from 'react';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { resolvePrimitiveTokens } from '../shared/tokens';
import type { PrimitiveSurface } from '../shared/types';
import { renderKatexToHtml } from '../shared/utils';

export interface MathBlockProps {
  /** LaTeX expression to render with KaTeX (e.g., `\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}`). */
  formula: string;
  /** `true` renders block display math; `false` renders inline math. Defaults to `true`. */
  displayMode?: boolean;
  /** Optional equation label shown on the right in display mode (e.g., `(1.2)`). */
  equationNumber?: string;
  /** Optional quiet typographic caption label displayed above the formula in display mode. */
  label?: string;
  /** Optional surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'inherit'`. */
  surface?: PrimitiveSurface;
  /** Optional Magic Move shared-element identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Accessible description for screen readers. Defaults to the raw LaTeX expression. */
  ariaLabel?: string;
  /** Style-neutral container classes provided by the consuming slide style. */
  className?: string;
  /** Optional classes applied to the equation number label. */
  numberClassName?: string;
}

/**
 * Style-neutral KaTeX math rendering primitive (supports both inline & display math).
 * Inherits parent colors by default (`surface="inherit"`), or adapts seamlessly to
 * `editorial`, `kinetic`, and `blueprint` surfaces when `surface` is specified.
 */
export function MathBlock({
  formula,
  displayMode = true,
  equationNumber,
  label,
  surface = 'inherit',
  morphId,
  ariaLabel,
  className = '',
  numberClassName = '',
}: MathBlockProps) {
  const rendered = useMemo(
    () => renderKatexToHtml(formula, displayMode),
    [formula, displayMode],
  );
  const tokens = resolvePrimitiveTokens(surface);

  if (!displayMode) {
    return (
      <span
        role="math"
        aria-label={ariaLabel ?? formula}
        data-math-error={rendered.hasError ? 'true' : 'false'}
        data-primitive="math-block"
        data-surface={surface}
        style={tokens ? { color: tokens.accentInk } : undefined}
        className={`inline-block align-baseline ${className}`}
        dangerouslySetInnerHTML={{ __html: rendered.html }}
      />
    );
  }

  const surfaceStyle = tokens
    ? {
        backgroundColor: tokens.panelBg,
        borderColor: tokens.border,
        color: tokens.inkPrimary,
        borderRadius: `${tokens.radiusPx}px`,
      }
    : undefined;

  const content = (
    <div
      role="math"
      aria-label={ariaLabel ?? formula}
      data-math-error={rendered.hasError ? 'true' : 'false'}
      data-primitive="math-block"
      data-surface={surface}
      style={surfaceStyle}
      className={`relative w-full ${
        tokens ? 'border px-6 py-4 flex flex-col gap-2' : 'flex items-center justify-center'
      } ${className}`}
    >
      {label && (
        <div
          style={tokens ? { color: tokens.inkMuted, fontFamily: tokens.fontMono } : undefined}
          className="text-[11.5px] font-medium tracking-[0.04em] opacity-80"
        >
          {label}
        </div>
      )}

      <div className="relative flex items-center justify-center w-full">
        <div
          className="overflow-x-auto max-w-full py-1"
          dangerouslySetInnerHTML={{ __html: rendered.html }}
        />
        {equationNumber && (
          <span
            style={tokens ? { color: tokens.inkMuted } : undefined}
            className={`absolute right-0 font-mono text-[0.78em] opacity-70 tabular-nums select-none ${numberClassName}`}
          >
            {equationNumber}
          </span>
        )}
      </div>
    </div>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {content}
      </SlideMorphElement>
    );
  }

  return content;
}
