import type { TemplateId, TemplateProfile } from '@webdocs/domain-visuals/contracts';
import type React from 'react';
import type { VideoTheme, VideoThemeDensityMode } from '@lib/core';
import type { TemplatePurposeGroup } from '@webdocs/domain-visuals/schemas';

export type VideoSceneSurfaceMode = 'read' | 'experience' | 'operate' | 'persuade';
export type VideoSceneArchetype =
  | 'editorial-hero'
  | 'asymmetric-split'
  | 'full-bleed-visual'
  | 'bento-grid'
  | 'stage-caption-strip'
  | 'timeline-rail';
export type VideoSceneChromeVariant = 'standard' | 'minimal' | 'immersive';

export interface VideoSceneTemplateBaseProps {
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  highlights?: ReadonlyArray<string>;
  caption?: string;
  footer?: React.ReactNode;
  delayFrames?: number;
  staggerFrames?: number;
  showProgressBar?: boolean;
  maxItems?: number;
  surfaceMode?: VideoSceneSurfaceMode;
  archetype?: VideoSceneArchetype;
  chromeVariant?: VideoSceneChromeVariant;
  density?: VideoThemeDensityMode;
  opticalCenterLift?: boolean;
  showDevMeta?: boolean;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export interface VideoTemplateRegistryEntry {
  purpose: string;
  group: TemplatePurposeGroup;
  label: string;
  viLabel: string;
  archetype: VideoSceneArchetype;
  componentName: string;
  /** Chính export `Video*Scene`: thiếu trường bắt buộc thì báo lỗi, không lấp dữ liệu mẫu. */
  component: React.FC<VideoSceneTemplateBaseProps>;
  /** Hồ sơ 9 phần; muốn xem mẫu thì tự truyền `profile.samples`. */
  profile: { [Id in TemplateId]: TemplateProfile<'video', Id> }[TemplateId];
}

export function resolveSceneEntranceOpacity(
  frame: number,
  delayFrames = 0,
  durationFrames = 14,
  reducedMotion = false,
): number {
  if (reducedMotion) return 1;
  const safeDuration = Math.max(1, durationFrames);
  const progress = (frame - delayFrames) / safeDuration;
  return Math.max(0, Math.min(1, progress));
}

export const DEFAULT_STAGGER_FRAMES = 3;
export const MAX_BUILD_DURATION_FRAMES = 36;
export const MIN_HOLD_BEAT_FRAMES = 45;

export interface ChoreographyBeatPlan {
  headerDelay: number;
  primaryDelay: number;
  annotationDelay: number;
  staggerFrames: number;
  buildEndFrame: number;
  holdBeatFrames: number;
  isHoldBeatSatisfied: boolean;
}

export function resolveStaggeredReveal(
  frame: number,
  index: number,
  staggerFrames = DEFAULT_STAGGER_FRAMES,
  delayFrames = 6,
  durationFrames = 12,
  reducedMotion = false,
): { opacity: number; translateY: number } {
  if (reducedMotion) {
    return { opacity: 1, translateY: 0 };
  }
  const itemDelay = delayFrames + Math.max(0, index) * Math.max(0, staggerFrames);
  const opacity = resolveSceneEntranceOpacity(frame, itemDelay, durationFrames);
  const translateY = Number(((1 - opacity) * 18).toFixed(2));
  return { opacity, translateY };
}

export function resolveSceneProgress(
  frame: number,
  durationInFrames: number,
): number {
  const safeTotal = Math.max(1, durationInFrames);
  return Math.max(0, Math.min(1, frame / safeTotal));
}

export interface TemplateTypeScale {
  scale: number;
  heroStat: number;
  sectionDisplay: number;
  cardHeading: number;
  body: number;
  caption: number;
  svgMaxH: number;
}

/**
 * Compute deterministic 3-stage temporal choreography (Header -> Primary -> Annotation)
 * keeping scene build duration within MAX_BUILD_DURATION_FRAMES and reserving a hold beat.
 */
export function resolveChoreographyBeat(
  durationInFrames: number,
  itemCount = 3,
  delayFrames = 0,
  staggerFrames = DEFAULT_STAGGER_FRAMES,
): ChoreographyBeatPlan {
  const safeCount = Math.max(1, itemCount);
  const safeDelay = Math.max(0, delayFrames);
  const baseRevealDuration = 12;
  const maxStaggerAllowed = Math.max(
    1,
    Math.floor((MAX_BUILD_DURATION_FRAMES - baseRevealDuration) / Math.max(1, safeCount + 1)),
  );
  const effectiveStagger = Math.max(1, Math.min(staggerFrames, maxStaggerAllowed));
  const headerDelay = safeDelay;
  const primaryDelay = safeDelay + effectiveStagger * 2;
  const annotationDelay = safeDelay + effectiveStagger * 4;
  const buildEndFrame =
    safeDelay + effectiveStagger * (safeCount + 1) + baseRevealDuration;
  const holdBeatFrames = Math.max(0, durationInFrames - buildEndFrame);

  return {
    headerDelay,
    primaryDelay,
    annotationDelay,
    staggerFrames: effectiveStagger,
    buildEndFrame,
    holdBeatFrames,
    isHoldBeatSatisfied: holdBeatFrames >= MIN_HOLD_BEAT_FRAMES,
  };
}

export function resolveTemplateTypeScale(
  theme: VideoTheme,
  stage: { width: number; height: number },
): TemplateTypeScale {
  const scale = Math.max(0.62, Math.min(1, Math.min(stage.width / 1920, stage.height / 1080)));
  return {
    scale,
    heroStat: Math.round(Math.min(72, theme.textSizes.display * 0.75) * scale),
    sectionDisplay: Math.round(Math.min(112, theme.textSizes.display * 1.15) * scale),
    cardHeading: Math.round(Math.min(32, theme.textSizes.title * 0.56) * scale),
    body: Math.round(Math.min(24, theme.textSizes.body * 0.85) * scale),
    caption: Math.max(13, Math.round(Math.min(18, theme.textSizes.caption * 0.82) * scale)),
    svgMaxH: Math.round(160 * scale),
  };
}
