// Main entrypoint (.) for fastinorganicchemistry v2.0.0
// Pure Functional, Deterministic, Zero Runtime Dependencies

export {
  VERSION,
  VERSION_DATE,
  requireVersion,
  configureGlobal,
  getGlobalSetup,
} from './core/config.js';

export { createContext, defaultContext } from './core/context.js';

export {
  INORGANIC_SUBSTANCES,
  FLAME_TEST_COLORS,
  STANDARD_ELECTRODE_POTENTIALS,
  METALS_DATABASE,
  HALOGEN_DATA,
  TRANSITION_METALS_3D,
  SOLUBILITY_MATRIX,
} from './core/data.js';

export {
  createInorganicSubstance,
  createMetalSample,
  createAlloySpec,
  createHardWaterSample,
  createCoordinationComplex,
} from './core/factories.js';

export * from './compute/index.js';
