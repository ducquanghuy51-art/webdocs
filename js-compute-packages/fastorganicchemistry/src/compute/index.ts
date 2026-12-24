export {
  classifyOrganicCompound,
  selectPurificationMethod,
  determineEmpiricalFormula,
  determineMolecularFormula,
  analyzeIrSpectrum,
  analyzeMsSpectrum,
  enumerateIsomers,
  nameIupac,
} from './general.js';

export {
  analyzeAlkaneHalogenation,
  computeCrackingAndOctane,
  predictMarkovnikovAddition,
  predictAreneSubstitution,
  type SupportedAlkaneName,
} from './hydrocarbons.js';

export {
  predictZaitsevElimination,
  analyzeAlcoholProperties,
  analyzePhenolReactivity,
} from './oxygenated.js';

export {
  analyzeCarbonylTests,
  compareAcidStrength,
  computeFischerEsterification,
} from './carbonyl.js';

export {
  computeEsterHydrolysis,
  analyzeLipidIndices,
  analyzeSurfactantMicelle,
} from './esterLipid.js';

export {
  analyzeCarbohydrate,
  type CarbohydrateType,
  type CarbohydrateYieldOptions,
} from './carbohydrates.js';

export {
  analyzeAmine,
  computeAminoAcidIsoelectric,
  analyzePeptideHydrolysis,
  type CommonAmineName,
} from './nitrogen.js';

export { analyzePolymer } from './polymers.js';

export {
  hasCisTransIsomerism,
  givesTollensTest,
  givesIodoformTest,
  givesBiuretReaction,
  dissolvesCuOH2,
  type CisTransSpec,
} from './predicates.js';
