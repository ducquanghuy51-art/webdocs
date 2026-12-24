'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { PrimitiveSurface } from '../shared/types';

export interface QuotePullBlockProps {
  /** Primary quote text rendered with generous editorial rhythm. */
  quote: string;
  /** Author name attributed beneath the quote. */
  author: string;
  /** Optional publication, lecture, or year citation. */
  source?: string;
  /** Visual alignment (`'left'` editorial or `'center'` keynote hero). Defaults to `'left'`. */
  align?: 'left' | 'center';
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'editorial'`. */
  surface?: PrimitiveSurface;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  /** Forces static immediate render for PDF/print export. */
  printMode?: boolean;
  className?: string;
}

/**
 * Magazine & Apple Keynote typographic pull-quote featuring a sculptural oversized
 * quotation glyph, disciplined editorial line measure, and crisp author attribution.
 */
export function QuotePullBlock({
  quote,
  author,
  source,
  align = 'left',
  surface = 'editorial',
  morphId,
  printMode: printModeProp,
  className = '',
}: QuotePullBlockProps) {
  const { printMode: contextPrintMode } = useSlideStep();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const tokens = getEffectivePrimitiveTokens(surface, 'editorial');
  const isCentered = align === 'center';

  const block = (
    <motion.blockquote
      data-testid="quote-pull-block"
      data-primitive="quote-pull-block"
      data-surface={tokens.surface}
      initial={disableMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: disableMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{
        backgroundColor: tokens.panelBg,
        borderColor: tokens.border,
        color: tokens.inkPrimary,
        borderRadius: `${tokens.radiusPx}px`,
        fontFamily: tokens.fontDisplay,
      }}
      className={`w-full border px-6 py-5 flex flex-col justify-between gap-3 ${
        isCentered ? 'items-center text-center' : 'items-start text-left'
      } ${className}`}
    >
      <div className={`w-full flex flex-col gap-1.5 ${isCentered ? 'items-center' : ''}`}>
        <span
          aria-hidden="true"
          style={{ color: tokens.accent }}
          className="text-[44px] leading-[0.72] font-serif select-none opacity-80"
        >
          “
        </span>
        <p
          style={{ color: tokens.inkPrimary, fontFamily: tokens.fontDisplay }}
          className="text-[18.5px] font-medium leading-[1.48] tracking-[-0.015em]"
        >
          {quote}
        </p>
      </div>

      <footer
        style={{ borderColor: tokens.border, fontFamily: tokens.fontBody }}
        className={`w-full pt-2.5 border-t flex items-baseline gap-2.5 ${
          isCentered ? 'justify-center' : 'justify-between'
        }`}
      >
        <cite
          style={{ color: tokens.inkPrimary }}
          className="not-italic text-[12.5px] font-semibold"
        >
          — {author}
        </cite>
        {source && (
          <span
            style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
            className="text-[11px] truncate"
          >
            {source}
          </span>
        )}
      </footer>
    </motion.blockquote>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {block}
      </SlideMorphElement>
    );
  }

  return block;
}
