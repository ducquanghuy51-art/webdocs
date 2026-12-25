'use client';

import { useEffect, type CSSProperties, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { PrimitiveMediumPropsMap } from '@webdocs/domain-visuals/contracts';
import { useSlideStep } from '../../core/state/StepContext';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';

/** Bốn thuộc tính về nhịp mà mọi khối lõi trên slide đều nhận. */
export type SlideStepProps = PrimitiveMediumPropsMap['slide'];

/**
 * Bước đang hiện của một khối có `total` bước. Khi in, đứng ngoài bộ slide hoặc không bật
 * `stepSync` thì hiện đủ; `activeStep` ép bước đang xem.
 */
export function useSlideReveal(total: number, { stepSync = false, activeStep, printMode }: SlideStepProps) {
  const { currentStep, registerStep, isWithinDeck, printMode: deckPrintMode } = useSlideStep();
  const reducedMotion = Boolean(useReducedMotion());
  const printing = Boolean(printMode ?? deckPrintMode);
  const synced = stepSync && isWithinDeck;

  useEffect(() => {
    if (synced && total > 0) return registerStep(total);
  }, [synced, total, registerStep]);

  const wanted = activeStep ?? (synced ? currentStep : total);
  const step = printing ? total : Math.max(0, Math.min(total, wanted));
  return { step, printing, still: printing || reducedMotion, controlled: !printing && (synced || activeStep !== undefined) };
}

/** Bọc khối để nối chuyển cảnh giữa hai slide khi có `morphId`. */
export function SlideMorph({ morphId, children }: { readonly morphId?: string; readonly children: ReactNode }) {
  return morphId ? (
    <SlideMorphElement morphId={morphId} className="w-full">
      {children}
    </SlideMorphElement>
  ) : (
    <>{children}</>
  );
}

/** Khối hiện trọn ở một bước: mờ đi trước bước đó, vẫn giữ chỗ. */
export function SlideBlockStep({
  children,
  style,
  ...step
}: SlideStepProps & { readonly children: ReactNode; readonly style?: CSSProperties }) {
  const { step: reached, still } = useSlideReveal(1, step);
  const content = step.stepSync ? (
    <motion.div
      data-step-visible={String(reached >= 1)}
      initial={false}
      animate={{ opacity: reached >= 1 ? 1 : 0.14 }}
      transition={{ duration: still ? 0 : 0.32 }}
      style={{ width: '100%', ...style }}
    >
      {children}
    </motion.div>
  ) : (
    children
  );
  return <SlideMorph morphId={step.morphId}>{content}</SlideMorph>;
}
