'use client';

import 'katex/dist/katex.min.css';
import { useMemo } from 'react';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { useSlideTheme } from '../../core/tokens';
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
 * KaTeX math primitive (inline & display). Kế thừa màu chữ của khối cha, không tự vẽ khung;
 * nhãn và số phương trình dùng màu chữ phụ của theme.
 */
export function MathBlock({
  formula,
  displayMode = true,
  equationNumber,
  label,
  morphId,
  ariaLabel,
  className = '',
  numberClassName = '',
}: MathBlockProps) {
  const rendered = useMemo(
    () => renderKatexToHtml(formula, displayMode),
    [formula, displayMode],
  );
  const theme = useSlideTheme();

  if (!displayMode) {
    return (
      <span
        role="math"
        aria-label={ariaLabel ?? formula}
        data-math-error={rendered.hasError ? 'true' : 'false'}
        data-primitive="math-block"
        className={`inline-block align-baseline ${className}`}
        dangerouslySetInnerHTML={{ __html: rendered.html }}
      />
    );
  }

  const content = (
    <div
      role="math"
      aria-label={ariaLabel ?? formula}
      data-math-error={rendered.hasError ? 'true' : 'false'}
      data-primitive="math-block"
      className={`relative w-full flex flex-col items-center justify-center gap-2 ${className}`}
    >
      {label && (
        <div
          style={{ color: theme.colors.textSecondary, fontFamily: theme.fonts.mono }}
          className="text-[11.5px] font-medium tracking-[0.04em] self-start"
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
            style={{ color: theme.colors.textSecondary }}
            className={`absolute right-0 font-mono text-[0.78em] tabular-nums select-none ${numberClassName}`}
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
