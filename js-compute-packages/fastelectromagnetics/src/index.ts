// Core config & context
export {
  VERSION,
  VERSION_DATE,
  requireVersion,
  configureGlobal,
  getGlobalSetup,
} from './core/config.js';

export { createContext, defaultContext } from './core/context.js';

// Physical constants & units
export { PHYSICAL_CONSTANTS, convertUnit, formatMathValue } from './core/constants.js';

// Immutable entity factories
export {
  createPointCharge,
  createElectricDipole,
  createCapacitor,
  createResistor,
  createVoltageSource,
  createCurrentWire,
  createMagneticField,
  createCoilLoop,
  createChargedParticle,
  createRlcCircuit,
  createTransformer,
  createAcGenerator,
  createLcOscillator,
  createEmWave,
} from './core/factories.js';

// All Electromagnetics computations
export {
  computeCoulombForce,
  solveChargeEquilibrium,
  solveChargedPendulum,
  computeElectricField,
  findZeroElectricField,
  computeElectricPotential,
  simulateParticleInElectricField,
  computeParallelPlateCapacitor,
  combineCapacitors,
  solveCapacitorRedistribution,
  solveOhmsLawClosedCircuit,
  solveCircuitBranch,
  combineSources,
  solveDcNetwork,
  isWheatstoneBalanced,
  computeFaradayElectrolysis,
  computeWireMagneticField,
  superposeMagneticFields,
  computeAmpereForce,
  computeParallelWiresForce,
  computeMagneticTorque,
  computeLorentzForce,
  solveVelocitySelector,
  computeMagneticFlux,
  computeInducedEmf,
  solveSlidingRodOnRails,
  computeSelfInductance,
  solveRlcSeries,
  isRlcResonant,
  computeAcGenerator,
  solveTransformer,
  solvePowerTransmission,
  solveLcOscillator,
  classifyEmSpectrum,
  analyzeEmWave,
} from './compute/index.js';
