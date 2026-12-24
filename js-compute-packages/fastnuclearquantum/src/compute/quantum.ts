import { BOHR_ORBIT_NAMES, PHYSICS_CONSTANTS } from '../core/constants.js';
import { classifySpectralRegion, wavelengthToVisibleColor } from '../core/factories.js';
import { FastNuclearQuantumError } from '../errors/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertKind,
  assertPlainObject,
  rejectUnknownKeys,
  validateInteger,
  validatePositive,
  validateRange,
} from '../internal/validation/index.js';
import type {
  AtomBohrEntity,
  BohrOrbitResult,
  DeBroglieInput,
  DeBroglieResult,
  ElectronFieldMotionResult,
  ElectronFieldOptions,
  HeisenbergInput,
  HeisenbergResult,
  MaxSpectralLinesResult,
  PhotocellEntity,
  PhotocurrentResult,
  PhotoelectricResult,
  PhotonEntity,
  SpectralSeriesName,
  SpectralSeriesResult,
  SpectralTransitionResult,
  XRaySpectrumResult,
} from '../types/index.js';

export function computePhotoelectricEffect(
  photocell: PhotocellEntity,
  photon: PhotonEntity,
): PhotoelectricResult {
  assertKind(photocell, 'photocell', 'computePhotoelectricEffect', 'photocell');
  assertKind(photon, 'photon', 'computePhotoelectricEffect', 'photon');

  const { e, m_e } = PHYSICS_CONSTANTS;
  const diffEv = photon.energyEv - photocell.workFunctionEv;
  const occurs = diffEv >= -1e-12;
  const maxKineticEnergyEv = occurs ? Math.max(0, diffEv) : 0;
  const maxKineticEnergyJ = maxKineticEnergyEv * e;
  const maxElectronSpeedMs = occurs ? Math.sqrt((2 * maxKineticEnergyJ) / m_e) : 0;
  const stoppingVoltageV = occurs ? maxKineticEnergyEv : 0;

  return deepFreeze({
    kind: 'photoelectric-result' as const,
    occurs,
    photonEnergyEv: photon.energyEv,
    workFunctionEv: photocell.workFunctionEv,
    thresholdWavelengthNm: photocell.thresholdWavelengthNm,
    incidentWavelengthNm: photon.wavelengthNm,
    maxKineticEnergyEv,
    maxKineticEnergyJ,
    maxElectronSpeedMs,
    stoppingVoltageV,
    summary: {
      value: occurs ? stoppingVoltageV : null,
      display: occurs
        ? `U_h = ${stoppingVoltageV.toFixed(3)} V, v_max = ${maxElectronSpeedMs.toExponential(3)} m/s`
        : `Không xảy ra quang điện (λ = ${photon.wavelengthNm.toFixed(1)} nm > λ₀ = ${photocell.thresholdWavelengthNm.toFixed(1)} nm)`,
      unit: 'V',
    },
  });
}

const ELECTRON_FIELD_KEYS = ['electricFieldVm', 'magneticFieldT', 'angleDeg'] as const;

export function computeElectronMotionInFields(
  initialSpeedMs: number,
  options: ElectronFieldOptions,
): ElectronFieldMotionResult {
  const v0 = validatePositive(initialSpeedMs, 'computeElectronMotionInFields', 'initialSpeedMs');
  const obj = assertPlainObject(options, 'computeElectronMotionInFields', 'options');
  rejectUnknownKeys(obj, ELECTRON_FIELD_KEYS, 'computeElectronMotionInFields');

  const { e, m_e } = PHYSICS_CONSTANTS;
  const kineticEnergyJ = 0.5 * m_e * v0 * v0;
  const kineticEnergyEv = kineticEnergyJ / e;

  let electricBrakingDistanceM: number | null = null;
  let electricBrakingTimeS: number | null = null;
  if (options.electricFieldVm !== undefined) {
    const E = validatePositive(options.electricFieldVm, 'computeElectronMotionInFields', 'electricFieldVm');
    const a = (e * E) / m_e;
    electricBrakingDistanceM = (v0 * v0) / (2 * a);
    electricBrakingTimeS = v0 / a;
  }

  let cyclotronRadiusM: number | null = null;
  let cyclotronPeriodS: number | null = null;
  let cyclotronFrequencyHz: number | null = null;
  let helicalPitchM: number | null = null;
  if (options.magneticFieldT !== undefined) {
    const B = validatePositive(options.magneticFieldT, 'computeElectronMotionInFields', 'magneticFieldT');
    const angleDeg =
      options.angleDeg !== undefined
        ? validateRange(options.angleDeg, 0, 180, 'computeElectronMotionInFields', 'angleDeg')
        : 90;
    const rad = (angleDeg * Math.PI) / 180;
    const vPerp = v0 * Math.sin(rad);
    const vPara = Math.abs(v0 * Math.cos(rad));
    cyclotronRadiusM = (m_e * vPerp) / (e * B);
    cyclotronPeriodS = (2 * Math.PI * m_e) / (e * B);
    cyclotronFrequencyHz = 1 / cyclotronPeriodS;
    helicalPitchM = vPara * cyclotronPeriodS;
  }

  if (electricBrakingDistanceM === null && cyclotronRadiusM === null) {
    throw new FastNuclearQuantumError(
      'MISSING_FIELD',
      'computeElectronMotionInFields',
      'Specify at least one of electricFieldVm or magneticFieldT.',
      { field: 'electricFieldVm' },
    );
  }

  return deepFreeze({
    kind: 'electron-field-motion' as const,
    initialSpeedMs: v0,
    kineticEnergyEv,
    electricBrakingDistanceM,
    electricBrakingTimeS,
    cyclotronRadiusM,
    cyclotronPeriodS,
    cyclotronFrequencyHz,
    helicalPitchM,
  });
}

export function computePhotocurrent(
  photon: PhotonEntity,
  opticalPowerW: number,
  quantumEfficiency: number,
): PhotocurrentResult {
  assertKind(photon, 'photon', 'computePhotocurrent', 'photon');
  const P = validatePositive(opticalPowerW, 'computePhotocurrent', 'opticalPowerW');
  const H = validateRange(quantumEfficiency, 0, 1, 'computePhotocurrent', 'quantumEfficiency');

  const photonFluxPerS = P / photon.energyJ;
  const electronFluxPerS = photonFluxPerS * H;
  const saturationCurrentA = electronFluxPerS * PHYSICS_CONSTANTS.e;

  return deepFreeze({
    kind: 'photocurrent-result' as const,
    opticalPowerW: P,
    photonFluxPerS,
    electronFluxPerS,
    saturationCurrentA,
    saturationCurrentMa: saturationCurrentA * 1e3,
    quantumEfficiency: H,
  });
}

export function computeBohrState(atom: AtomBohrEntity): BohrOrbitResult {
  assertKind(atom, 'atom-bohr', 'computeBohrState', 'atom');
  const angularMomentumJs = atom.levelN * PHYSICS_CONSTANTS.hbar;

  return deepFreeze({
    kind: 'bohr-orbit-result' as const,
    atomicNumberZ: atom.atomicNumberZ,
    levelN: atom.levelN,
    orbitName: BOHR_ORBIT_NAMES[atom.levelN] ?? `n=${atom.levelN}`,
    radiusM: atom.radiusM,
    radiusPm: atom.radiusPm,
    energyEv: atom.energyEv,
    energyJ: atom.energyJ,
    ionizationEnergyEv: Math.abs(atom.energyEv),
    orbitalSpeedMs: atom.orbitalSpeedMs,
    angularMomentumJs,
  });
}

function seriesInfoForLowerN(lowerN: number, upperN: number): { seriesName: SpectralSeriesName | 'Higher'; lineName: string } {
  const greek = ['α', 'β', 'γ', 'δ', 'ε', 'ζ'];
  const idx = upperN - lowerN - 1;
  const suffix = idx >= 0 && idx < greek.length ? (greek[idx] ?? `${upperN}→${lowerN}`) : `${upperN}→${lowerN}`;

  switch (lowerN) {
    case 1:
      return { seriesName: 'Lyman', lineName: `Ly-${suffix}` };
    case 2:
      return { seriesName: 'Balmer', lineName: `H_${suffix}` };
    case 3:
      return { seriesName: 'Paschen', lineName: `Pa-${suffix}` };
    case 4:
      return { seriesName: 'Brackett', lineName: `Br-${suffix}` };
    case 5:
      return { seriesName: 'Pfund', lineName: `Pf-${suffix}` };
    default:
      return { seriesName: 'Higher', lineName: `${upperN}→${lowerN}` };
  }
}

export function computeSpectralTransition(
  atomicNumberZ: number,
  fromN: number,
  toN: number,
): SpectralTransitionResult {
  const Z = validateInteger(atomicNumberZ, 'computeSpectralTransition', 'atomicNumberZ', 1, 118);
  const nFrom = validateInteger(fromN, 'computeSpectralTransition', 'fromN', 1, 50);
  const nTo = validateInteger(toN, 'computeSpectralTransition', 'toN', 1, 50);

  if (nFrom === nTo) {
    throw new FastNuclearQuantumError(
      'INVALID_INPUT',
      'computeSpectralTransition',
      'fromN and toN must be distinct quantum levels.',
      { field: 'toN', expected: `!= ${nFrom}`, received: nTo },
    );
  }

  const process = nFrom > nTo ? 'emission' : 'absorption';
  const lowerN = Math.min(nFrom, nTo);
  const upperN = Math.max(nFrom, nTo);

  const { E_0_H_eV, e, h, c } = PHYSICS_CONSTANTS;
  const energyEv = E_0_H_eV * Z * Z * (1 / (lowerN * lowerN) - 1 / (upperN * upperN));
  const energyJ = energyEv * e;
  const frequencyHz = energyJ / h;
  const wavelengthM = c / frequencyHz;
  const wavelengthNm = wavelengthM * 1e9;
  const waveNumberPerM = 1 / wavelengthM;

  const { seriesName, lineName } = seriesInfoForLowerN(lowerN, upperN);
  const region = classifySpectralRegion(wavelengthM);
  const displayColor = wavelengthToVisibleColor(wavelengthNm);

  return deepFreeze({
    kind: 'spectral-transition' as const,
    atomicNumberZ: Z,
    fromN: nFrom,
    toN: nTo,
    process,
    lowerN,
    upperN,
    energyEv,
    energyJ,
    frequencyHz,
    wavelengthM,
    wavelengthNm,
    waveNumberPerM,
    seriesName,
    lineName,
    region,
    displayColor,
  });
}

const SERIES_TO_LOWER_N: Readonly<Record<SpectralSeriesName, number>> = {
  Lyman: 1,
  Balmer: 2,
  Paschen: 3,
  Brackett: 4,
  Pfund: 5,
};

export function computeSpectralSeries(
  atomicNumberZ: number,
  series: SpectralSeriesName,
  maxUpperN = 8,
): SpectralSeriesResult {
  const Z = validateInteger(atomicNumberZ, 'computeSpectralSeries', 'atomicNumberZ', 1, 118);
  const lowerN = (SERIES_TO_LOWER_N as Record<string, number | undefined>)[series];
  if (lowerN === undefined) {
    throw new FastNuclearQuantumError(
      'INVALID_OPTION',
      'computeSpectralSeries',
      `Unknown spectral series "${String(series)}".`,
      { field: 'series', expected: Object.keys(SERIES_TO_LOWER_N).join(', '), received: series },
    );
  }
  const nMax = validateInteger(maxUpperN, 'computeSpectralSeries', 'maxUpperN', lowerN + 1, 30);

  const lines: SpectralTransitionResult[] = [];
  for (let upper = lowerN + 1; upper <= nMax; upper++) {
    lines.push(computeSpectralTransition(Z, upper, lowerN));
  }

  const { E_0_H_eV, e, h, c } = PHYSICS_CONSTANTS;
  const limitEnergyJ = ((E_0_H_eV * Z * Z) / (lowerN * lowerN)) * e;
  const shortestLimitWavelengthNm = ((h * c) / limitEnergyJ) * 1e9;
  const firstLine = lines[0];

  return deepFreeze({
    kind: 'spectral-series' as const,
    atomicNumberZ: Z,
    series,
    lowerN,
    lines,
    longestWavelengthNm: firstLine ? firstLine.wavelengthNm : shortestLimitWavelengthNm,
    shortestLimitWavelengthNm,
  });
}

export function computeMaxSpectralLines(
  excitedLevelN: number,
  atomicNumberZ = 1,
): MaxSpectralLinesResult {
  const n = validateInteger(excitedLevelN, 'computeMaxSpectralLines', 'excitedLevelN', 2, 20);
  const Z = validateInteger(atomicNumberZ, 'computeMaxSpectralLines', 'atomicNumberZ', 1, 118);

  const transitions: SpectralTransitionResult[] = [];
  let lymanCount = 0;
  let balmerCount = 0;
  let paschenCount = 0;
  let higherCount = 0;

  for (let upper = n; upper >= 2; upper--) {
    for (let lower = upper - 1; lower >= 1; lower--) {
      const tr = computeSpectralTransition(Z, upper, lower);
      transitions.push(tr);
      if (lower === 1) lymanCount++;
      else if (lower === 2) balmerCount++;
      else if (lower === 3) paschenCount++;
      else higherCount++;
    }
  }

  return deepFreeze({
    kind: 'max-spectral-lines' as const,
    excitedLevelN: n,
    totalLines: (n * (n - 1)) / 2,
    lymanCount,
    balmerCount,
    paschenCount,
    higherCount,
    transitions,
  });
}

export function computeXRaySpectrum(
  anodeVoltageV: number,
  xrayEfficiency = 0.01,
): XRaySpectrumResult {
  const U = validatePositive(anodeVoltageV, 'computeXRaySpectrum', 'anodeVoltageV');
  const eff = validateRange(xrayEfficiency, 0, 1, 'computeXRaySpectrum', 'xrayEfficiency');

  const { h, c, e, m_e } = PHYSICS_CONSTANTS;
  const maxPhotonEnergyJ = e * U;
  const maxPhotonEnergyKeV = U / 1e3;
  const maxFrequencyHz = maxPhotonEnergyJ / h;
  const minWavelengthM = (h * c) / maxPhotonEnergyJ;
  const electronImpactSpeedMs = Math.sqrt((2 * maxPhotonEnergyJ) / m_e);

  return deepFreeze({
    kind: 'xray-spectrum' as const,
    anodeVoltageV: U,
    maxPhotonEnergyKeV,
    maxPhotonEnergyJ,
    maxFrequencyHz,
    minWavelengthM,
    minWavelengthNm: minWavelengthM * 1e9,
    minWavelengthPm: minWavelengthM * 1e12,
    electronImpactSpeedMs,
    thermalPowerFraction: 1 - eff,
  });
}

const DE_BROGLIE_KEYS = ['massKg', 'speedMs', 'kineticEnergyEv', 'acceleratingVoltageV'] as const;

export function computeDeBroglie(input: DeBroglieInput): DeBroglieResult {
  const obj = assertPlainObject(input, 'computeDeBroglie');
  rejectUnknownKeys(obj, DE_BROGLIE_KEYS, 'computeDeBroglie');

  const { h, e, m_e } = PHYSICS_CONSTANTS;
  const massKg =
    input.massKg !== undefined ? validatePositive(input.massKg, 'computeDeBroglie', 'massKg') : m_e;

  let speedMs: number;
  let kineticEnergyJ: number;

  if (input.speedMs !== undefined) {
    speedMs = validatePositive(input.speedMs, 'computeDeBroglie', 'speedMs');
    kineticEnergyJ = 0.5 * massKg * speedMs * speedMs;
  } else if (input.kineticEnergyEv !== undefined) {
    const kEv = validatePositive(input.kineticEnergyEv, 'computeDeBroglie', 'kineticEnergyEv');
    kineticEnergyJ = kEv * e;
    speedMs = Math.sqrt((2 * kineticEnergyJ) / massKg);
  } else if (input.acceleratingVoltageV !== undefined) {
    const U = validatePositive(input.acceleratingVoltageV, 'computeDeBroglie', 'acceleratingVoltageV');
    kineticEnergyJ = e * U;
    speedMs = Math.sqrt((2 * kineticEnergyJ) / massKg);
  } else {
    throw new FastNuclearQuantumError(
      'MISSING_FIELD',
      'computeDeBroglie',
      'Provide speedMs, kineticEnergyEv, or acceleratingVoltageV.',
      { field: 'speedMs' },
    );
  }

  const momentumKgMs = massKg * speedMs;
  const wavelengthM = h / momentumKgMs;

  return deepFreeze({
    kind: 'de-broglie-result' as const,
    massKg,
    speedMs,
    momentumKgMs,
    kineticEnergyEv: kineticEnergyJ / e,
    wavelengthM,
    wavelengthNm: wavelengthM * 1e9,
    wavelengthPm: wavelengthM * 1e12,
  });
}

const HEISENBERG_KEYS = ['deltaXM', 'deltaPKgMs', 'deltaTS', 'deltaEEv', 'massKg'] as const;

export function computeHeisenbergUncertainty(input: HeisenbergInput): HeisenbergResult {
  const obj = assertPlainObject(input, 'computeHeisenbergUncertainty');
  rejectUnknownKeys(obj, HEISENBERG_KEYS, 'computeHeisenbergUncertainty');

  const { hbar, e } = PHYSICS_CONSTANTS;
  const hbarHalf = hbar / 2;

  if (input.deltaXM !== undefined || input.deltaPKgMs !== undefined) {
    const deltaXM =
      input.deltaXM !== undefined
        ? validatePositive(input.deltaXM, 'computeHeisenbergUncertainty', 'deltaXM')
        : hbarHalf / validatePositive(input.deltaPKgMs, 'computeHeisenbergUncertainty', 'deltaPKgMs');
    const minDeltaPKgMs =
      input.deltaPKgMs !== undefined
        ? validatePositive(input.deltaPKgMs, 'computeHeisenbergUncertainty', 'deltaPKgMs')
        : hbarHalf / deltaXM;
    const minDeltaVMs =
      input.massKg !== undefined
        ? minDeltaPKgMs / validatePositive(input.massKg, 'computeHeisenbergUncertainty', 'massKg')
        : null;

    return deepFreeze({
      kind: 'heisenberg-result' as const,
      mode: 'position-momentum' as const,
      hbarHalf,
      deltaXM,
      minDeltaPKgMs,
      minDeltaVMs,
      deltaTS: null,
      minDeltaEJ: null,
      minDeltaEEv: null,
    });
  }

  if (input.deltaTS !== undefined || input.deltaEEv !== undefined) {
    const deltaTS =
      input.deltaTS !== undefined
        ? validatePositive(input.deltaTS, 'computeHeisenbergUncertainty', 'deltaTS')
        : hbarHalf / (validatePositive(input.deltaEEv, 'computeHeisenbergUncertainty', 'deltaEEv') * e);
    const minDeltaEJ =
      input.deltaEEv !== undefined
        ? validatePositive(input.deltaEEv, 'computeHeisenbergUncertainty', 'deltaEEv') * e
        : hbarHalf / deltaTS;

    return deepFreeze({
      kind: 'heisenberg-result' as const,
      mode: 'energy-time' as const,
      hbarHalf,
      deltaXM: null,
      minDeltaPKgMs: null,
      minDeltaVMs: null,
      deltaTS,
      minDeltaEJ,
      minDeltaEEv: minDeltaEJ / e,
    });
  }

  throw new FastNuclearQuantumError(
    'MISSING_FIELD',
    'computeHeisenbergUncertainty',
    'Provide deltaXM/deltaPKgMs or deltaTS/deltaEEv.',
    { field: 'deltaXM' },
  );
}
