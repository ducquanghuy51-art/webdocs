/**
 * FastOrganicChemistry v2 — Main Entry Point (.)
 * Pure functional, deterministic, zero runtime dependencies, deeply immutable.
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
  ORGANIC_CONSTANTS,
  computeDegreeOfUnsaturation,
  createOrganicFormula,
  createFunctionalGroup,
  createOrganicMolecule,
  createPresetMolecule,
  createIrSpectrum,
  createMsSpectrum,
  createPolymer,
  createReactionScheme,
  type CreateOrganicMoleculeSpec,
  type CreatePolymerSpec,
  type PresetMoleculeName,
} from './core/factories.js';

export {
  classifyOrganicCompound,
  selectPurificationMethod,
  determineEmpiricalFormula,
  determineMolecularFormula,
  analyzeIrSpectrum,
  analyzeMsSpectrum,
  enumerateIsomers,
  nameIupac,
  analyzeAlkaneHalogenation,
  computeCrackingAndOctane,
  predictMarkovnikovAddition,
  predictAreneSubstitution,
  predictZaitsevElimination,
  analyzeAlcoholProperties,
  analyzePhenolReactivity,
  analyzeCarbonylTests,
  compareAcidStrength,
  computeFischerEsterification,
  computeEsterHydrolysis,
  analyzeLipidIndices,
  analyzeSurfactantMicelle,
  analyzeCarbohydrate,
  analyzeAmine,
  computeAminoAcidIsoelectric,
  analyzePeptideHydrolysis,
  analyzePolymer,
  hasCisTransIsomerism,
  givesTollensTest,
  givesIodoformTest,
  givesBiuretReaction,
  dissolvesCuOH2,
  type SupportedAlkaneName,
  type CarbohydrateType,
  type CarbohydrateYieldOptions,
  type CommonAmineName,
  type CisTransSpec,
} from './compute/index.js';
