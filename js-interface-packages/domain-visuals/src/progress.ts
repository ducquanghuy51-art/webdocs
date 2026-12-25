import type { InterfaceMedium } from '@webdocs/scene-renderer';

export type VisualProgressStage = 'initial' | 'entering' | 'complete';

export interface VisualProgressInput {
  readonly medium?: InterfaceMedium;
  readonly progress?: number;
  readonly animateOnStep?: boolean;
  readonly step?: number;
  readonly currentStep?: number;
  readonly printMode?: boolean;
  readonly reducedMotion?: boolean;
  readonly frame?: number;
  readonly startFrame?: number;
  readonly durationFrames?: number;
}

/**
 * Clamp a numeric progress value into [0, 1]; defaults to 1 when undefined or non-finite.
 */
export function clampProgress(progress?: number): number {
  if (typeof progress !== 'number' || !Number.isFinite(progress)) return 1;
  return Math.max(0, Math.min(1, progress));
}

/**
 * Resolve normalized progress (0..1) consistently across video, slide, and book mediums.
 */
export function resolveMediumProgress(input: VisualProgressInput): number {
  if (typeof input.progress === 'number' && Number.isFinite(input.progress)) {
    return clampProgress(input.progress);
  }
  if (input.medium === 'book' || input.printMode || input.reducedMotion) {
    return 1;
  }
  if (input.medium === 'slide') {
    if (!input.animateOnStep) return 1;
    const currentStep = input.currentStep ?? 1;
    const step = input.step ?? 1;
    return currentStep >= step ? 1 : 0.25;
  }
  if (input.medium === 'video' && typeof input.frame === 'number' && Number.isFinite(input.frame)) {
    const startFrame = input.startFrame ?? 0;
    const durationFrames = Math.max(1, input.durationFrames ?? 24);
    return clampProgress((input.frame - startFrame) / durationFrames);
  }
  return 1;
}

/**
 * Map a progress value (0..1) to a semantic presentation stage.
 */
export function resolveProgressStage(progress?: number): VisualProgressStage {
  const p = clampProgress(progress);
  if (p <= 0) return 'initial';
  if (p >= 1) return 'complete';
  return 'entering';
}

/**
 * Compute staggered local progress (0..1) for item `index` out of `total` items.
 */
export function resolveStaggeredProgress(
  progress: number,
  index: number,
  total: number,
  overlap = 0.5,
): number {
  const p = clampProgress(progress);
  if (total <= 1) return p;
  const clampedOverlap = Math.max(0, Math.min(0.95, overlap));
  const windowSize = 1 / (1 + (total - 1) * (1 - clampedOverlap));
  const start = index * windowSize * (1 - clampedOverlap);
  return clampProgress((p - start) / Math.max(1e-6, windowSize));
}
