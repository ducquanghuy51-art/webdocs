export {
  EASING_CURVES,
  clampDurationMs,
  clampIntensity,
  clampPlaybackRate,
  resolveAxisDirection,
  resolveEffectiveDurationSec,
  resolveTransitionMotion,
} from './easing';
export type { EasingCurveMeta } from './easing';

export {
  DEFAULT_TRANSITION_ACCENT,
  TRANSITION_CATEGORY_META,
  TRANSITION_LIST,
  TRANSITION_PRESETS,
  VALID_TRANSITION_NAMES,
  buildDynamicStageVariants,
  buildResolvedTransitionContext,
  getTransitionGroups,
  getTransitionPreset,
  resolveEffectiveTransitionPreset,
} from './resolver';
export type {
  EffectiveTransitionResolution,
  TransitionCategoryMeta,
  TransitionPresetGroup,
} from './resolver';

export type {
  ResolvedAxisDirection,
  ResolvedTransitionContext,
  SlideStyleTag,
  SplitPanelKind,
  TransitionAxisDirection,
  TransitionCategory,
  TransitionEasingId,
  TransitionName,
  TransitionOrigin,
  TransitionPreset,
  TransitionRenderMode,
  TransitionRuntimeConfig,
  TransitionShadingSpec,
} from './types';
