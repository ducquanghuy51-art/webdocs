import type { CSSProperties } from 'react';
import type { Transition, Variants } from 'motion/react';

export type TransitionName =
  // Group 1: Subtle & Editorial (6)
  | 'none'
  | 'cross-dissolve'
  | 'fade-through-black'
  | 'fade-scale'
  | 'directional-slide'
  | 'vertical-lift'
  // Group 2: Classic Mechanical & Spatial — PPT & Keynote (7)
  | 'push'
  | 'cover'
  | 'reveal'
  | 'wipe-linear'
  | 'split-curtain'
  | 'clock-sweep'
  | 'blinds-louvers'
  // Group 3: 3D Perspective — Keynote & PPT 3D (7)
  | 'cube-rotate'
  | 'flip-card'
  | 'doorway'
  | 'page-curl-peel'
  | 'revolve-swing'
  | 'carousel-orbit'
  | 'drape-curtain'
  // Group 4: Dynamic Continuity & Object Morphing (3)
  | 'magic-move'
  | 'pan-canvas'
  | 'match-zoom-portal'
  // Group 5: Ultra-Aesthetic Signature & Avant-Garde (9 complete)
  | 'iris-aperture'
  | 'zoom-blur'
  | 'glass-prism-refract'
  | 'editorial-slit-shutter'
  | 'liquid-ink-bloom'
  | 'kinetic-chromatic-warp'
  | 'blueprint-scanline'
  | 'parallax-depth-deck'
  | 'origami-fold';

export type TransitionCategory =
  | 'subtle'
  | 'mechanical'
  | 'spatial-3d'
  | 'continuity'
  | 'signature';

export type TransitionOrigin = 'keynote' | 'powerpoint' | 'both' | 'signature' | 'universal';

export type TransitionAxisDirection = 'auto' | 'left' | 'right' | 'up' | 'down';

export type ResolvedAxisDirection = Exclude<TransitionAxisDirection, 'auto'>;

export type TransitionRenderMode =
  | 'wait'
  | 'concurrent'
  | 'concurrent-3d'
  | 'split-panels'
  | 'magic-move';

export type SplitPanelKind =
  | 'doorway'
  | 'blinds-louvers'
  | 'page-curl-peel'
  | 'drape-curtain'
  | 'iris-aperture'
  | 'glass-prism-refract'
  | 'editorial-slit-shutter'
  | 'liquid-ink-bloom'
  | 'kinetic-chromatic-warp'
  | 'blueprint-scanline'
  | 'origami-fold';

export type TransitionEasingId =
  | 'default'
  | 'apple-quint'
  | 'cinema-expo'
  | 'spring-snappy'
  | 'spring-silky';

export type SlideStyleTag = 'academic-editorial' | 'obsidian-kinetic' | 'blueprint-studio';

export interface TransitionRuntimeConfig {
  /** Custom duration in milliseconds (clamped to 120–2400ms unless preset is `none`). */
  durationMs?: number;
  /** Override directional flow or keep `'auto'` to follow deck next/prev navigation. */
  direction?: TransitionAxisDirection;
  /** Override easing curve / spring physics. */
  easing?: TransitionEasingId;
  /** Motion amplitude multiplier (clamped to 0.5–1.5, default 1). */
  intensity?: number;
  /** Optional accent or dip color for color-aware transitions. */
  accentColor?: string;
  /** Slow-motion / speed multiplier for Gallery inspection (0.25–1.5, default 1). */
  playbackRate?: number;
}

export interface ResolvedTransitionContext {
  navDirection: 1 | -1;
  axisDirection: ResolvedAxisDirection;
  durationSec: number;
  intensity: number;
  accentColor: string;
  playbackRate: number;
  motionTransition: Transition;
}

export interface TransitionShadingSpec {
  /** Opacity of dark lighting overlay when incoming face enters (fades to 0 at center). */
  enterFrom: number;
  /** Opacity of dark lighting overlay as outgoing face exits (fades from 0 to exitTo). */
  exitTo: number;
  /** Optional tint color (defaults to `#05070B`). */
  tint?: string;
}

export interface TransitionPreset {
  id: TransitionName;
  name: string;
  tagline: string;
  description: string;
  durationLabel: string;
  category: TransitionCategory;
  origin: TransitionOrigin;
  renderMode: TransitionRenderMode;
  splitPanelKind?: SplitPanelKind;
  defaultDurationMs: number;
  defaultDirection: ResolvedAxisDirection;
  defaultEasing: Exclude<TransitionEasingId, 'default'>;
  perspectivePx?: number;
  incomingOnTop?: boolean;
  /** Dynamic 3D/depth lighting veil animated synchronously with enter/exit. */
  shading?: TransitionShadingSpec;
  recommendedStyles: SlideStyleTag[];
  reducedMotionFallback: 'cross-dissolve' | 'none';
  /** Backward-compatible v1 variants (still callable directly with numeric direction). */
  variants: Variants;
  /** Backward-compatible v1 default transition object. */
  transition: Transition;
  /** Dynamic v2 variant builder honoring direction, intensity, and accentColor. */
  resolveVariants?: (ctx: ResolvedTransitionContext) => Variants;
  /** Optional extra inline styles on the animated slide layer (e.g. CSS mask for clock-sweep). */
  resolveLayerStyle?: (ctx: ResolvedTransitionContext) => CSSProperties;
  /** Optional stage backdrop color (e.g. Fade Through Color dip hue). */
  resolveStageBackdrop?: (ctx: ResolvedTransitionContext) => string;
}
