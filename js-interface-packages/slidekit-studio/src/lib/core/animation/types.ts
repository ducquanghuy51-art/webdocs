import type { CSSProperties } from 'react';
import type { TargetAndTransition, Transition } from 'motion/react';
import type { SlideStyleTag, TransitionEasingId } from '../transitions/types';

export type EntranceAnimationName =
  | 'appear'
  | 'dissolve-in'
  | 'fly-in'
  | 'float-in'
  | 'keynote-pop'
  | 'scale-expand'
  | 'wipe-reveal'
  | 'split-open'
  | 'blur-focus-in'
  | 'drop-bounce'
  | 'anvil-impact'
  | 'flip-3d-in';

export type EmphasisAnimationName =
  | 'pulse-glow'
  | 'scale-spotlight'
  | 'jiggle-attention'
  | 'highlighter-sweep'
  | 'border-beam-trace'
  | 'color-shift-accent'
  | 'levitate-float'
  | 'number-counter-roll';

export type ExitAnimationName =
  | 'dissolve-out'
  | 'fly-out'
  | 'scale-vanish'
  | 'blur-vaporize'
  | 'wipe-dismiss'
  | 'collapse-fold-out';

export type MotionPathAnimationName =
  | 'line-draw-stroke'
  | 'path-arc-glide'
  | 'path-orbit-loop'
  | 'spring-magnet-snap'
  | 'stagger-cascade-grid'
  | 'code-line-spotlight';

export type SignatureAnimationName =
  | 'editorial-mask-rise'
  | 'kinetic-word-blur'
  | 'typewriter-cursor-cad'
  | 'cipher-decode-reveal'
  | 'math-term-unfold'
  | 'liquid-glass-shimmer'
  | 'blueprint-draft-trace'
  | 'ink-brush-underline'
  | 'origami-card-unfold'
  | 'magnetic-card-tilt-in';

export type AnimationName =
  // Group 1: Build In / Entrance — Keynote & PowerPoint (12)
  | EntranceAnimationName
  // Group 2: Action / Emphasis — Keynote & PowerPoint (8)
  | EmphasisAnimationName
  // Group 3: Build Out / Exit — Keynote & PowerPoint (6)
  | ExitAnimationName
  // Group 4: Motion Paths & SVG / Data Choreography (6)
  | MotionPathAnimationName
  // Group 5: Ultra-Aesthetic Signature (10)
  | SignatureAnimationName;

export type AnimationPhase =
  | 'entrance'
  | 'emphasis'
  | 'exit'
  | 'motion-path'
  | 'signature';

export type AnimationOrigin =
  | 'keynote'
  | 'powerpoint'
  | 'both'
  | 'signature'
  | 'universal';

export type AnimationDirection =
  | 'auto'
  | 'up'
  | 'down'
  | 'left'
  | 'right'
  | 'center';

export type ResolvedAnimationDirection = Exclude<AnimationDirection, 'auto'>;

export type AnimationTrigger =
  | 'on-mount'
  | 'on-step'
  | 'with-previous'
  | 'after-previous'
  | 'hover'
  | 'loop';

export type AnimationTargetKind =
  | 'any'
  | 'text'
  | 'math'
  | 'card'
  | 'svg-diagram'
  | 'code';

export type AnimationEasingId = TransitionEasingId;

export type AnimationOverlayKind =
  | 'anvil-impact'
  | 'highlighter-sweep'
  | 'border-beam-trace'
  | 'color-shift-accent'
  | 'number-counter-roll'
  | 'line-draw-stroke'
  | 'code-line-spotlight'
  | 'typewriter-cursor-cad'
  | 'cipher-decode-reveal'
  | 'math-term-unfold'
  | 'liquid-glass-shimmer'
  | 'blueprint-draft-trace'
  | 'ink-brush-underline'
  | 'magnetic-card-tilt-in';

export interface AnimationRuntimeConfig {
  /** Custom duration in milliseconds (clamped to 100–3000ms unless preset is instant `0ms`). */
  durationMs?: number;
  /** Delay before starting in milliseconds (clamped to 0–3000ms). */
  delayMs?: number;
  /** Per-item stagger offset in milliseconds (clamped to 0–240ms). */
  staggerMs?: number;
  /** Directional origin/vector for slide, float, fly, wipe, or 3D flip effects. */
  direction?: AnimationDirection;
  /** Displacement distance in pixels (clamped to 0–240px). */
  distancePx?: number;
  /** Override easing curve or spring preset. */
  easing?: AnimationEasingId;
  /** Motion amplitude multiplier (clamped to 0.5–1.5, default 1). */
  intensity?: number;
  /** Optional accent color for glows, beams, highlights, or strokes. */
  accentColor?: string;
  /** Repeat count for emphasis / motion-path presets (`0` = play once). */
  repeat?: number | 'infinite';
  /** Slow-motion / speed multiplier for Gallery inspection (0.2–2.0, default 1). */
  playbackRate?: number;
}

export interface ResolvedAnimationContext {
  direction: ResolvedAnimationDirection;
  durationMs: number;
  durationSec: number;
  delayMs: number;
  delaySec: number;
  staggerMs: number;
  staggerSec: number;
  distancePx: number;
  intensity: number;
  accentColor: string;
  playbackRate: number;
  repeat: number;
  motionTransition: Transition;
  printMode: boolean;
  reducedMotion: boolean;
}

export interface AnimationMotionTargets {
  /** Resting state before trigger activates (hidden for entrance; visible idle for emphasis/exit). */
  inactive: TargetAndTransition;
  /** Target state when active (visible for entrance; highlighted/looped for emphasis; hidden for exit). */
  active: TargetAndTransition;
  /** Optional inline CSS properties applied to the animated container (e.g. transformOrigin). */
  containerStyle?: CSSProperties;
}

export interface AnimationPreset {
  id: AnimationName;
  name: string;
  tagline: string;
  description: string;
  durationLabel: string;
  phase: AnimationPhase;
  origin: AnimationOrigin;
  targetKinds: AnimationTargetKind[];
  recommendedStyles: SlideStyleTag[];
  defaultDurationMs: number;
  defaultDirection: ResolvedAnimationDirection;
  defaultDistancePx: number;
  defaultEasing: Exclude<AnimationEasingId, 'default'>;
  /** Optional 3D perspective depth in pixels when using rotateX/rotateY. */
  perspectivePx?: number;
  /** Optional GPU-composited decorative overlay / content renderer (Anvil flash, Highlighter, Border Beam, Odometer). */
  overlayKind?: AnimationOverlayKind;
  /** Safe fallback preset ID when `prefers-reduced-motion: reduce` is enabled. */
  reducedMotionFallback: 'appear' | 'dissolve-in' | 'dissolve-out';
  /** Dynamic target builder honoring direction, distance, intensity, accentColor, and timing. */
  resolveTargets: (ctx: ResolvedAnimationContext) => AnimationMotionTargets;
}

export interface BuildOrderItemInput {
  id: string;
  trigger: AnimationTrigger;
  durationMs: number;
  delayMs?: number;
  /** Optional explicit 1-based step order (applies when trigger is `'on-step'`). */
  order?: number;
  /** Optional child stagger count so `after-previous` waits for full staggered span. */
  staggerCount?: number;
  /** Optional per-child stagger spacing in ms. */
  staggerMs?: number;
}

export interface ScheduledBuildItem {
  id: string;
  index: number;
  trigger: AnimationTrigger;
  /** 0 for immediate/mount/hover/loop items; >= 1 for step-gated items in SlideDeck. */
  stepGroup: number;
  /** Relative start time (ms) within its `stepGroup` at 1x speed. */
  startMs: number;
  /** Relative end time (ms) within its `stepGroup` at 1x speed. */
  endMs: number;
  /** Effective own span duration (ms) including stagger tail at 1x speed. */
  durationMs: number;
  /** Explicit user delayMs before scaling. */
  delayMs: number;
  /** Playback-rate-adjusted start time in seconds for Motion transitions. */
  effectiveStartSec: number;
  /** Playback-rate-adjusted duration in seconds for Motion transitions. */
  effectiveDurationSec: number;
}

export interface BuildStepGroupSummary {
  stepGroup: number;
  itemIds: string[];
  totalDurationMs: number;
}

export interface ComputedBuildTimeline {
  items: ScheduledBuildItem[];
  byId: Record<string, ScheduledBuildItem>;
  stepGroups: BuildStepGroupSummary[];
  /** Highest step group index (>= 0) registered for SlideDeck step navigation. */
  totalStepGroups: number;
  /** Combined sequential duration across all step groups at 1x speed (ms). */
  totalTimelineDurationMs: number;
  playbackRate: number;
}

export interface ParsedNumericDisplay {
  prefix: string;
  value: number;
  decimals: number;
  useGrouping: boolean;
  suffix: string;
}
