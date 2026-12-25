'use client';

import { useSlideStep } from '../../../core/state/StepContext';

export interface SlideStepProgressProps {
  readonly totalSteps?: number;
}

export function SlideStepProgress({ totalSteps = 1 }: SlideStepProgressProps) {
  const { currentStep } = useSlideStep();
  const clamped = Math.min(Math.max(0, currentStep), Math.max(1, totalSteps));
  const pct = Math.round((clamped / Math.max(1, totalSteps)) * 100);
  return (
    <div data-part="slide-step-progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} className="w-full h-1 bg-zinc-200 rounded">
      <div className="h-full bg-zinc-800 rounded" style={{ width: `${pct}%` }} />
    </div>
  );
}
