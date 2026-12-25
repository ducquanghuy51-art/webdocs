// ============================================================================
// fastappliedchemistry (.) — Main Entry Point
// Pure Functional, Deterministic Applied Chemistry Compute Library
// ============================================================================

export {
  VERSION,
  VERSION_DATE,
  requireVersion,
  configureGlobal,
  getGlobalSetup,
} from './core/config.js';

export {
  createContext,
  defaultContext,
} from './core/context.js';

export {
  createCombustibleFuel,
  createFertilizer,
  createCrudeOilFeed,
  createOrganicSubstrate,
  createCoordinationComplex,
  createTitrationExperiment,
  createMoleculeGraph,
  FUEL_PRESETS,
  FERTILIZER_PRESETS,
} from './core/factories.js';

export type {
  CreateCombustibleFuelOptions,
  CreateFertilizerOptions,
  CreateCrudeOilFeedOptions,
  CreateOrganicSubstrateOptions,
  CreateCoordinationComplexOptions,
  CreateTitrationExperimentOptions,
  CreateMoleculeGraphOptions,
} from './core/factories.js';

export {
  analyzeFireTriangle,
  classifyFireAndExtinguisher,
  computeCombustionAndExplosion,
  computeFertilizerNutrition,
  formulateNpkBlend,
  checkFertilizerCompatibility,
  computeCropFertilizerPlan,
  simulateFractionalDistillation,
  computeRefiningProcess,
  computeOctaneAndBiofuel,
  analyzeBondCleavageAndStability,
  simulateOrganicMechanism,
  analyzeComplexVB,
  analyzeComplexCFT,
  computeComplexEquilibrium,
  parseChemicalFormula,
  computeMolecularMass,
  balanceChemicalEquation,
  computeTitrationCurve,
  analyzeLabExperiment,
  analyzeMolecularGraph,
} from './compute/index.js';
