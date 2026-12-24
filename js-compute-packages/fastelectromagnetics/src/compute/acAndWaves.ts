import { PHYSICAL_CONSTANTS } from '../core/constants.js';
import { FastElectromagneticsError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertEntityKind,
  assertPlainObject,
  rejectUnknownKeys,
  validateNonNegative,
  validatePositive,
  validateRange,
} from '../internal/validation/index.js';
import type {
  AcGenerator,
  AcGeneratorResult,
  EmSpectrumBand,
  EmWave,
  EmWaveResult,
  LcOscillator,
  LcOscillatorResult,
  PowerTransmissionResult,
  RlcCircuit,
  RlcSeriesResult,
  Transformer,
  TransformerResult,
} from '../types/index.js';

export function solveRlcSeries(
  circuit: RlcCircuit,
  options?: { readonly samples?: number | undefined; readonly periods?: number | undefined },
): RlcSeriesResult {
  assertEntityKind(circuit, 'rlc-circuit', 'solveRlcSeries', 'circuit');
  const samples = options?.samples !== undefined
    ? Math.max(16, Math.min(256, Math.round(validatePositive(options.samples, 'solveRlcSeries', 'samples'))))
    : 64;
  const periods = options?.periods !== undefined
    ? validateRange(options.periods, 0.25, 10, 'solveRlcSeries', 'periods')
    : 1.5;

  const omega = 2 * Math.PI * circuit.frequency;
  const zL = omega * circuit.inductance;
  const zC = 1 / (omega * circuit.capacitance);
  const netReactance = zL - zC;
  const impedance = Math.hypot(circuit.resistance, netReactance);
  if (impedance <= 1e-18) {
    throw new FastElectromagneticsError(
      'COMPUTATION_FAILED',
      'solveRlcSeries',
      'Impedance is zero (R = 0 at exact resonance).',
    );
  }

  const phaseAngleRad = Math.atan2(netReactance, circuit.resistance);
  const phaseAngleDeg = (phaseAngleRad * 180) / Math.PI;
  const currentRms = circuit.voltageRms / impedance;
  const currentPeak = currentRms * Math.SQRT2;
  const voltagePeak = circuit.voltageRms * Math.SQRT2;

  const uR = currentRms * circuit.resistance;
  const uL = currentRms * zL;
  const uC = currentRms * zC;
  const powerFactor = circuit.resistance / impedance;
  const activePower = circuit.voltageRms * currentRms * powerFactor;
  const reactivePower = circuit.voltageRms * currentRms * Math.sin(phaseAngleRad);
  const apparentPower = circuit.voltageRms * currentRms;

  const resonanceFrequency =
    circuit.inductance > 0
      ? 1 / (2 * Math.PI * Math.sqrt(circuit.inductance * circuit.capacitance))
      : Number.POSITIVE_INFINITY;
  const qualityFactor =
    circuit.resistance > 0 && circuit.inductance > 0
      ? (1 / circuit.resistance) * Math.sqrt(circuit.inductance / circuit.capacitance)
      : Number.POSITIVE_INFINITY;

  const isResonant = Math.abs(zL - zC) <= 1e-6 * Math.max(1, zL, zC);
  const regime: 'inductive' | 'capacitive' | 'resonant' = isResonant
    ? 'resonant'
    : zL > zC
      ? 'inductive'
      : 'capacitive';

  const period = 1 / circuit.frequency;
  const totalTime = periods * period;
  const phiI = circuit.initialPhaseRad - phaseAngleRad;
  const waveform: { readonly t: number; readonly u: number; readonly i: number }[] = [];
  for (let idx = 0; idx <= samples; idx += 1) {
    const t = (totalTime * idx) / samples;
    const u = voltagePeak * Math.cos(omega * t + circuit.initialPhaseRad);
    const i = currentPeak * Math.cos(omega * t + phiI);
    waveform.push({ t, u, i });
  }

  return deepFreeze({
    kind: 'rlc-series-ac',
    omega,
    zL,
    zC,
    impedance,
    phaseAngleRad,
    phaseAngleDeg,
    currentRms,
    currentPeak,
    voltagePeak,
    uR,
    uL,
    uC,
    activePower,
    reactivePower,
    apparentPower,
    powerFactor,
    resonanceFrequency,
    qualityFactor,
    isResonant,
    regime,
    phasors: {
      uR: [uR, 0] as const,
      uL: [0, uL] as const,
      uC: [0, -uC] as const,
      uLC: [0, uL - uC] as const,
      uTotal: [uR, uL - uC] as const,
    },
    waveform,
  });
}

export function isRlcResonant(circuit: RlcCircuit, tolerance = 1e-4): boolean {
  assertEntityKind(circuit, 'rlc-circuit', 'isRlcResonant', 'circuit');
  const tol = validateNonNegative(tolerance, 'isRlcResonant', 'tolerance');
  const omega = 2 * Math.PI * circuit.frequency;
  const zL = omega * circuit.inductance;
  const zC = 1 / (omega * circuit.capacitance);
  return Math.abs(zL - zC) <= tol * Math.max(1, zL, zC);
}

export function computeAcGenerator(generator: AcGenerator): AcGeneratorResult {
  assertEntityKind(generator, 'ac-generator', 'computeAcGenerator', 'generator');
  const frequency = generator.speedRps * generator.polePairs;
  const angularFrequency = 2 * Math.PI * frequency;
  const period = 1 / frequency;
  const peakEmf = angularFrequency * generator.coilTurns * generator.magneticField * generator.coilArea;
  const rmsEmf = peakEmf / Math.SQRT2;

  const phaseVoltageRms = rmsEmf;
  const lineVoltageRms =
    generator.phases === 3 && generator.connection === 'star'
      ? rmsEmf * Math.sqrt(3)
      : rmsEmf;

  return deepFreeze({
    kind: 'ac-generator-output',
    phases: generator.phases,
    frequency,
    angularFrequency,
    period,
    peakEmf,
    rmsEmf,
    lineVoltageRms,
    phaseVoltageRms,
  });
}

export function solveTransformer(transformer: Transformer): TransformerResult {
  assertEntityKind(transformer, 'transformer', 'solveTransformer', 'transformer');
  const turnsRatio = transformer.secondaryTurns / transformer.primaryTurns;
  const secondaryVoltage = transformer.primaryVoltage * turnsRatio;
  const mode: 'step-up' | 'step-down' | 'isolation' =
    Math.abs(turnsRatio - 1) <= 1e-9
      ? 'isolation'
      : turnsRatio > 1
        ? 'step-up'
        : 'step-down';

  let secondaryCurrent: number | null = null;
  let primaryCurrent: number | null = null;
  let outputPower: number | null = null;
  let inputPower: number | null = null;
  let powerLoss: number | null = null;

  if (transformer.loadResistance !== undefined) {
    secondaryCurrent = secondaryVoltage / transformer.loadResistance;
    outputPower = secondaryVoltage * secondaryCurrent;
    inputPower = outputPower / transformer.efficiency;
    primaryCurrent = inputPower / transformer.primaryVoltage;
    powerLoss = inputPower - outputPower;
  }

  return deepFreeze({
    kind: 'transformer-analysis',
    turnsRatio,
    mode,
    secondaryVoltage,
    secondaryCurrent,
    primaryCurrent,
    outputPower,
    inputPower,
    powerLoss,
    efficiency: transformer.efficiency,
  });
}

export function solvePowerTransmission(options: {
  readonly transmittedPower: number; // P (W)
  readonly lineVoltage: number; // U (V)
  readonly lineResistance: number; // R (Ohms)
  readonly powerFactor?: number | undefined; // cos(phi)
  readonly targetLossReductionFactor?: number | undefined; // k: reduce DeltaP by k times
}): PowerTransmissionResult {
  assertPlainObject(options, 'solvePowerTransmission', 'options');
  rejectUnknownKeys(
    options as Record<string, unknown>,
    ['transmittedPower', 'lineVoltage', 'lineResistance', 'powerFactor', 'targetLossReductionFactor'],
    'solvePowerTransmission',
  );
  const P = validatePositive(options.transmittedPower, 'solvePowerTransmission', 'transmittedPower');
  const U = validatePositive(options.lineVoltage, 'solvePowerTransmission', 'lineVoltage');
  const R = validateNonNegative(options.lineResistance, 'solvePowerTransmission', 'lineResistance');
  const cosPhi = options.powerFactor !== undefined
    ? validateRange(options.powerFactor, 0.05, 1, 'solvePowerTransmission', 'powerFactor')
    : 1;

  const current = P / (U * cosPhi);
  const powerLoss = current * current * R;
  const deliveredPower = Math.max(0, P - powerLoss);
  const voltageDrop = current * R;
  const efficiency = Math.max(0, Math.min(1, deliveredPower / P));

  let requiredVoltageBoostForTargetLoss: number | null = null;
  if (options.targetLossReductionFactor !== undefined) {
    const k = validatePositive(options.targetLossReductionFactor, 'solvePowerTransmission', 'targetLossReductionFactor');
    requiredVoltageBoostForTargetLoss = Math.sqrt(k);
  }

  return deepFreeze({
    kind: 'power-transmission',
    current,
    powerLoss,
    deliveredPower,
    voltageDrop,
    efficiency,
    requiredVoltageBoostForTargetLoss,
  });
}

export function solveLcOscillator(
  oscillator: LcOscillator,
  options?: { readonly samples?: number | undefined; readonly periods?: number | undefined },
): LcOscillatorResult {
  assertEntityKind(oscillator, 'lc-oscillator', 'solveLcOscillator', 'oscillator');
  const samples = options?.samples !== undefined
    ? Math.max(16, Math.min(256, Math.round(validatePositive(options.samples, 'solveLcOscillator', 'samples'))))
    : 64;
  const periods = options?.periods !== undefined
    ? validateRange(options.periods, 0.25, 10, 'solveLcOscillator', 'periods')
    : 2;

  const omega0 = 1 / Math.sqrt(oscillator.inductance * oscillator.capacitance);
  const period = (2 * Math.PI) / omega0;
  const frequency = 1 / period;
  const maxCurrent = omega0 * oscillator.maxCharge;
  const maxVoltage = oscillator.maxCharge / oscillator.capacitance;
  const totalEnergy = (oscillator.maxCharge * oscillator.maxCharge) / (2 * oscillator.capacitance);

  const beta = oscillator.resistance / (2 * oscillator.inductance);
  let regime: 'ideal' | 'underdamped' | 'critically-damped' | 'overdamped';
  let dampedAngularFrequency: number | null;

  if (oscillator.resistance === 0) {
    regime = 'ideal';
    dampedAngularFrequency = omega0;
  } else if (beta < omega0 - 1e-12) {
    regime = 'underdamped';
    dampedAngularFrequency = Math.sqrt(omega0 * omega0 - beta * beta);
  } else if (Math.abs(beta - omega0) <= 1e-12) {
    regime = 'critically-damped';
    dampedAngularFrequency = 0;
  } else {
    regime = 'overdamped';
    dampedAngularFrequency = null;
  }

  const totalTime = periods * period;
  const sampleSeries: {
    readonly t: number;
    readonly q: number;
    readonly i: number;
    readonly electricEnergy: number;
    readonly magneticEnergy: number;
  }[] = [];

  for (let idx = 0; idx <= samples; idx += 1) {
    const t = (totalTime * idx) / samples;
    let q: number;
    let i: number;
    if (regime === 'ideal' || regime === 'underdamped') {
      const w = dampedAngularFrequency ?? omega0;
      const env = Math.exp(-beta * t);
      const phase = w * t + oscillator.initialPhaseRad;
      q = oscillator.maxCharge * env * Math.cos(phase);
      i = -oscillator.maxCharge * env * (beta * Math.cos(phase) + w * Math.sin(phase));
    } else if (regime === 'critically-damped') {
      const env = Math.exp(-beta * t);
      q = oscillator.maxCharge * (1 + beta * t) * env;
      i = -oscillator.maxCharge * beta * beta * t * env;
    } else {
      const gamma = Math.sqrt(beta * beta - omega0 * omega0);
      const c1 = (beta + gamma) / (2 * gamma);
      const c2 = (gamma - beta) / (2 * gamma);
      const e1 = Math.exp((-beta + gamma) * t);
      const e2 = Math.exp((-beta - gamma) * t);
      q = oscillator.maxCharge * (c1 * e1 + c2 * e2);
      i = oscillator.maxCharge * (c1 * (-beta + gamma) * e1 + c2 * (-beta - gamma) * e2);
    }
    const electricEnergy = (q * q) / (2 * oscillator.capacitance);
    const magneticEnergy = 0.5 * oscillator.inductance * i * i;
    sampleSeries.push({ t, q, i, electricEnergy, magneticEnergy });
  }

  return deepFreeze({
    kind: 'lc-oscillator-analysis',
    angularFrequency: omega0,
    period,
    frequency,
    maxCurrent,
    maxVoltage,
    totalEnergy,
    dampingCoefficient: beta,
    dampedAngularFrequency,
    regime,
    sampleSeries,
  });
}

export function classifyEmSpectrum(frequencyHz: number): EmSpectrumBand {
  const f = validatePositive(frequencyHz, 'classifyEmSpectrum', 'frequencyHz');
  if (f < 3e8) return 'radio';
  if (f < 3e11) return 'microwave';
  if (f < 4e14) return 'infrared';
  if (f < 7.9e14) return 'visible';
  if (f < 3e16) return 'ultraviolet';
  if (f < 3e19) return 'xray';
  return 'gamma';
}

export function analyzeEmWave(wave: EmWave): EmWaveResult {
  assertEntityKind(wave, 'em-wave', 'analyzeEmWave', 'wave');
  const speed = PHYSICAL_CONSTANTS.c / wave.refractiveIndex;
  const wavelength = speed / wave.frequency;
  const wavenumber = (2 * Math.PI) / wavelength;
  const angularFrequency = 2 * Math.PI * wave.frequency;
  const period = 1 / wave.frequency;
  const magneticAmplitude = wave.electricAmplitude / speed;
  // Average Poynting intensity I = (1/2) * n * epsilon0 * c * E0^2
  const averageIntensity =
    0.5 * wave.refractiveIndex * PHYSICAL_CONSTANTS.epsilon0 * PHYSICAL_CONSTANTS.c * wave.electricAmplitude * wave.electricAmplitude;
  const radiationPressureAbsorbed = averageIntensity / speed;
  const band = classifyEmSpectrum(wave.frequency);
  const photonEnergyEv = (PHYSICAL_CONSTANTS.h * wave.frequency) / PHYSICAL_CONSTANTS.e;

  return deepFreeze({
    kind: 'em-wave-analysis',
    speed,
    wavelength,
    wavenumber,
    angularFrequency,
    period,
    electricAmplitude: wave.electricAmplitude,
    magneticAmplitude,
    averageIntensity,
    radiationPressureAbsorbed,
    band,
    photonEnergyEv,
  });
}
