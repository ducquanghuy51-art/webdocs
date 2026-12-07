export {SpotlightMask} from './attention/SpotlightMask';
export type {
  SpotlightMaskProps,
  SpotlightTarget,
  SpotlightTargetLabel,
  SpotlightShape,
  SpotlightBlurMode,
} from './attention/SpotlightMask';
export {HighlighterSweep} from './attention/HighlighterSweep';
export type {
  HighlighterSweepProps,
  HighlightVariant,
} from './attention/HighlighterSweep';
export {PulseWave, SvgPulseWave} from './attention/PulseWave';
export type {
  PulseWaveProps,
  SvgPulseWaveProps,
  PulseWaveMode,
  PulseWaveShape,
} from './attention/PulseWave';
export {
  LeaderCallout,
  SvgLeaderCallout,
  LeaderCalloutGroup,
} from './attention/LeaderCallout';
export type {
  LeaderCalloutProps,
  SvgLeaderCalloutProps,
  LeaderCalloutGroupProps,
  LeaderCalloutGroupItem,
  LeaderCalloutBaseProps,
  CalloutAnchorMarker,
  CalloutBadgeVariant,
} from './attention/LeaderCallout';
export {EquationSweep} from '../typography/EquationSweep';
export type {
  EquationSweepProps,
  EquationSweepMode,
} from '../typography/EquationSweep';
export {
  computeElbowCalloutPath,
  resolveAutoCalloutLabelPoint,
  relaxVerticalCalloutPositions,
  computeParallaxLayerTransform,
  computeDofBlurPx,
  computeFresnelSheenParams,
  computeCameraViewportTransform,
  evaluateCameraShake,
} from './opticsMath';
export type {
  CalloutRouting,
  CalloutPlacement,
  ElbowCalloutPathInput,
  ElbowCalloutPathResult,
  AutoCalloutLabelPointInput,
  VerticalCalloutItemInput,
  VerticalCalloutRelaxOptions,
  ParallaxLayerTransformInput,
  ParallaxLayerTransformResult,
  FresnelSheenResult,
  CameraViewportTransformInput,
  CameraShakeSampleInput,
} from './opticsMath';
export {AuroraMeshBackdrop} from './backdrops/AuroraMeshBackdrop';
export type {
  AuroraMeshBackdropProps,
  AuroraMeshVariant,
} from './backdrops/AuroraMeshBackdrop';
export {DotGridBackdrop} from './backdrops/DotGridBackdrop';
export type {
  DotGridBackdropProps,
  DotGridVariant,
  DotGridShape,
  DotGridRenderMode,
} from './backdrops/DotGridBackdrop';
export {ParticleField} from './backdrops/ParticleField';
export type {
  ParticleFieldProps,
  ParticlePreset,
  ParticleShape,
} from './backdrops/ParticleField';
export {FilmGrainOverlay} from './atmosphere/FilmGrainOverlay';
export type {
  FilmGrainOverlayProps,
  FilmGrainVariant,
} from './atmosphere/FilmGrainOverlay';
export {BlueprintGridBackdrop} from './backdrops/BlueprintGridBackdrop';
export type {
  BlueprintGridBackdropProps,
  BlueprintGridVariant,
} from './backdrops/BlueprintGridBackdrop';
export {ContourWaveBackdrop} from './backdrops/ContourWaveBackdrop';
export type {
  ContourWaveBackdropProps,
  ContourWaveVariant,
} from './backdrops/ContourWaveBackdrop';
export {ConstellationBackdrop} from './backdrops/ConstellationBackdrop';
export type {
  ConstellationBackdropProps,
  ConstellationVariant,
} from './backdrops/ConstellationBackdrop';
export {BackdropStage} from './backdrops/BackdropStage';
export type {
  BackdropStageProps,
  BackdropStagePreset,
  BackdropQuietLevel,
} from './backdrops/BackdropStage';
export {
  smoothstep01,
  backdropSmoothstep,
  seededBackdropUnit,
  computeQuietZoneAttenuation,
  computeEdgeFadeOpacity,
  evaluateToroidalHarmonicField,
  sampleHarmonicRibbonPath,
  sampleContourIsolines,
  traceAmbientFlowStreams,
  buildConstellationNetwork,
  projectHorizonFloorGrid,
} from './backdrops/backdropMath';
export type {
  HarmonicRibbonPathInput,
  HarmonicRibbonPathResult,
  ContourIsolinesInput,
  ContourIsolineBand,
  AmbientFlowStreamsInput,
  AmbientFlowStream,
  ConstellationNode,
  ConstellationEdge,
  ConstellationNetworkInput,
  HorizonFloorGridInput,
  HorizonFloorGridResult,
} from './backdrops/backdropMath';
export {
  CameraContext,
  CameraContextProvider,
  useCameraContext,
} from './camera/CameraContext';
export type {
  CameraContextValue,
  CameraContextProviderProps,
} from './camera/CameraContext';
export {ShimmerSheen} from '../surfaces/ShimmerSheen';
export type {ShimmerSheenProps, ShimmerSheenMode} from '../surfaces/ShimmerSheen';
export {GlassSurface} from '../surfaces/GlassSurface';
export type {GlassSurfaceProps, GlassElevation} from '../surfaces/GlassSurface';
export {TiltCard3D} from '../surfaces/TiltCard3D';
export type {TiltCard3DProps, TiltCardMode} from '../surfaces/TiltCard3D';
export {
  DepthParallaxStack,
  ParallaxLayer,
  useDepthParallaxContext,
} from './camera/DepthParallaxStack';
export type {
  DepthParallaxStackProps,
  ParallaxLayerProps,
  DepthParallaxContextValue,
} from './camera/DepthParallaxStack';
export {CameraRig} from './camera/CameraRig';
export type {
  CameraRigProps,
  CameraKeyframe,
  CameraShakeEvent,
} from './camera/CameraRig';
export {PrismSplitReveal} from '../motion/transitions/PrismSplitReveal';
export type {PrismSplitRevealProps} from '../motion/transitions/PrismSplitReveal';
export {AtmosphericVignette} from './atmosphere/AtmosphericVignette';
export type {AtmosphericVignetteProps} from './atmosphere/AtmosphericVignette';
export {MotionBlurTrail} from './temporal/MotionBlurTrail';
export type {
  MotionBlurTrailProps,
  MotionBlurTintMode,
} from './temporal/MotionBlurTrail';
