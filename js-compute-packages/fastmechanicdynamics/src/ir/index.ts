export type { PackageId, SceneIR, SceneViewport, SceneLayer, SceneLayerBase, SceneMetadataValue } from '../types/index.js';
export {
  niceTicks,
  fitViewport,
  toViewportPoint,
  axesLayer,
  legendLayer,
  getSceneLatexLabels,
  hitTestScene,
  createSceneBuilder,
  buildScene,
  type LegendItem,
  type HitTestMatch,
  type SceneBuilder,
} from './core.js';

export {
  buildFreeBodyScene,
  buildInclinedPlaneScene,
  buildPulleyScene,
  buildProjectileScene,
  buildCollisionScene,
  buildKinematicsGraphScene,
  buildPhaseCircleScene,
  buildWaveScene,
  type DiagramOptions,
  type KinematicsSeries,
} from './diagrams.js';
