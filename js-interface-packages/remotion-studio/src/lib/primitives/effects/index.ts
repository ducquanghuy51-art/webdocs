export {VideoSpotlightMask} from './attention/VideoSpotlightMask';
export type {
  VideoSpotlightMaskProps,
  SpotlightTarget,
  SpotlightTargetLabel,
  SpotlightShape,
  SpotlightBlurMode,
} from './attention/VideoSpotlightMask';
export {VideoHighlighterSweep} from './attention/VideoHighlighterSweep';
export type {
  VideoHighlighterSweepProps,
  HighlightVariant,
} from './attention/VideoHighlighterSweep';
export {VideoPulseWave, VideoSvgPulseWave} from './attention/VideoPulseWave';
export type {
  VideoPulseWaveProps,
  VideoSvgPulseWaveProps,
  VideoPulseWaveMode,
  VideoPulseWaveShape,
} from './attention/VideoPulseWave';
export {
  VideoLeaderCallout,
  VideoSvgLeaderCallout,
  VideoLeaderCalloutGroup,
} from './attention/VideoLeaderCallout';
export type {
  VideoLeaderCalloutProps,
  VideoSvgLeaderCalloutProps,
  VideoLeaderCalloutGroupProps,
  VideoLeaderCalloutGroupItem,
  VideoLeaderCalloutBaseProps,
  CalloutAnchorMarker,
  CalloutBadgeVariant,
} from './attention/VideoLeaderCallout';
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
export {VideoAuroraMeshBackdrop} from './backdrops/VideoAuroraMeshBackdrop';
export type {
  VideoAuroraMeshBackdropProps,
  AuroraMeshVariant,
} from './backdrops/VideoAuroraMeshBackdrop';
export {VideoDotGridBackdrop} from './backdrops/VideoDotGridBackdrop';
export type {
  VideoDotGridBackdropProps,
  DotGridVariant,
  DotGridShape,
  DotGridRenderMode,
} from './backdrops/VideoDotGridBackdrop';
export {VideoParticleField} from './backdrops/VideoParticleField';
export type {
  VideoParticleFieldProps,
  ParticlePreset,
  ParticleShape,
} from './backdrops/VideoParticleField';
export {VideoFilmGrainOverlay} from './atmosphere/VideoFilmGrainOverlay';
export type {
  VideoFilmGrainOverlayProps,
  FilmGrainVariant,
} from './atmosphere/VideoFilmGrainOverlay';
export {VideoBlueprintGridBackdrop} from './backdrops/VideoBlueprintGridBackdrop';
export type {
  VideoBlueprintGridBackdropProps,
  BlueprintGridVariant,
} from './backdrops/VideoBlueprintGridBackdrop';
export {VideoContourWaveBackdrop} from './backdrops/VideoContourWaveBackdrop';
export type {
  VideoContourWaveBackdropProps,
  ContourWaveVariant,
} from './backdrops/VideoContourWaveBackdrop';
export {VideoConstellationBackdrop} from './backdrops/VideoConstellationBackdrop';
export type {
  VideoConstellationBackdropProps,
  ConstellationVariant,
} from './backdrops/VideoConstellationBackdrop';
export {VideoCompositeBackdrop} from './backdrops/VideoCompositeBackdrop';
export type {
  VideoCompositeBackdropProps,
  BackdropStagePreset,
  BackdropQuietLevel,
} from './backdrops/VideoCompositeBackdrop';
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
} from '@lib/core';
export type {
  CameraContextValue,
  CameraContextProviderProps,
} from '@lib/core';
export {
  VideoDepthParallaxStack,
  ParallaxLayer,
  useDepthParallaxContext,
} from './camera/VideoDepthParallaxStack';
export type {
  VideoDepthParallaxStackProps,
  ParallaxLayerProps,
  DepthParallaxContextValue,
} from './camera/VideoDepthParallaxStack';
export {VideoCameraRig} from './camera/VideoCameraRig';
export type {
  VideoCameraRigProps,
  CameraKeyframe,
  CameraShakeEvent,
} from './camera/VideoCameraRig';
export {PrismSplitReveal} from '@lib/core';
export type {PrismSplitRevealProps} from '@lib/core';
export {VideoAtmosphericVignette} from './atmosphere/VideoAtmosphericVignette';
export type {VideoAtmosphericVignetteProps} from './atmosphere/VideoAtmosphericVignette';
export {VideoMotionBlurTrail} from './temporal/VideoMotionBlurTrail';
export type {
  VideoMotionBlurTrailProps,
  MotionBlurTintMode,
} from './temporal/VideoMotionBlurTrail';
