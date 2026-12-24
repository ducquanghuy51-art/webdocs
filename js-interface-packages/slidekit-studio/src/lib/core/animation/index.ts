export {
  ANIMATION_LIST,
  ANIMATION_PHASE_META,
  ANIMATION_PRESETS,
  VALID_ANIMATION_NAMES,
  buildResolvedAnimationContext,
  getAnimationGroups,
  getAnimationPreset,
  resolveAnimationTargets,
  resolveEffectiveAnimationPreset,
} from './resolver';
export type {
  AnimationPhaseMeta,
  AnimationPresetGroup,
  BuildAnimationContextOptions,
  EffectiveAnimationResolution,
} from './resolver';

export {
  buildArcControlPoint,
  buildQuadraticSvgPath,
  computeContiguousLineRanges,
  computeGridCascadeDelayMs,
  sampleCubicBezier,
  sampleEllipticalOrbit,
  sampleQuadraticBezier,
} from './paths';
export type { LineRangeBand, Point2D } from './paths';

export {
  AnimationSequence,
  useAnimationSequence,
} from './AnimationSequence';
export type {
  AnimationSequenceContextValue,
  AnimationSequenceProps,
} from './AnimationSequence';

export type {
  AnimationDirection,
  AnimationEasingId,
  AnimationMotionTargets,
  AnimationName,
  AnimationOrigin,
  AnimationOverlayKind,
  AnimationPhase,
  AnimationPreset,
  AnimationRuntimeConfig,
  AnimationTargetKind,
  AnimationTrigger,
  BuildOrderItemInput,
  BuildStepGroupSummary,
  ComputedBuildTimeline,
  EmphasisAnimationName,
  EntranceAnimationName,
  ExitAnimationName,
  MotionPathAnimationName,
  ParsedNumericDisplay,
  ResolvedAnimationContext,
  ResolvedAnimationDirection,
  ScheduledBuildItem,
  SignatureAnimationName,
} from './types';
