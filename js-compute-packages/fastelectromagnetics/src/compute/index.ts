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
} from './electrostatics.js';

export {
  solveOhmsLawClosedCircuit,
  solveCircuitBranch,
  combineSources,
  solveDcNetwork,
  isWheatstoneBalanced,
  computeFaradayElectrolysis,
} from './dcCircuits.js';

export {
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
} from './magnetism.js';

export {
  solveRlcSeries,
  isRlcResonant,
  computeAcGenerator,
  solveTransformer,
  solvePowerTransmission,
  solveLcOscillator,
  classifyEmSpectrum,
  analyzeEmWave,
} from './acAndWaves.js';
