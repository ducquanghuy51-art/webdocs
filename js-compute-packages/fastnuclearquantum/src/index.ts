/**
 * fastnuclearquantum (.)
 * Thư viện tính toán thuần (pure functional, deterministic) cho Vật lý Lượng tử & Vật lý Hạt nhân.
 */

export {
  VERSION,
  VERSION_DATE,
  requireVersion,
  configureGlobal,
  getGlobalSetup,
} from './core/config.js';

export { createContext, defaultContext } from './core/context.js';

export {
  PHYSICS_CONSTANTS,
  NUCLIDE_PRESETS,
  METAL_WORK_FUNCTIONS,
  ELEMENT_SYMBOLS,
  BOHR_ORBIT_NAMES,
} from './core/constants.js';

export {
  convertEnergy,
  convertLength,
  convertActivity,
  convertTime,
  convertMass,
} from './core/units.js';

export {
  classifySpectralRegion,
  wavelengthToVisibleColor,
  createPhoton,
  createAtomBohr,
  createPhotocell,
  createNucleus,
  createRadioactiveSample,
  createNuclearReaction,
} from './core/factories.js';

export {
  computePhotoelectricEffect,
  computeElectronMotionInFields,
  computePhotocurrent,
  computeBohrState,
  computeSpectralTransition,
  computeSpectralSeries,
  computeMaxSpectralLines,
  computeXRaySpectrum,
  computeDeBroglie,
  computeHeisenbergUncertainty,
  analyzeNuclearStructure,
  computeBindingEnergy,
  compareNuclearStability,
  balanceNuclearReaction,
  computeReactionEnergy,
  computeReactionKinematics,
  computeFissionFusionYield,
  computeRadioactiveDecay,
  computeRadiometricAge,
  computeDecayChain,
  canTriggerPhotoelectric,
  isReactionBalanced,
  isExothermicReaction,
  isNucleusMoreStable,
} from './compute/index.js';
