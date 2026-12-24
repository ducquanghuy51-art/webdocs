import type { SceneIR } from 'fastcalc/types';
import { solveProjectileMotion } from 'fastmechanicdynamics';
import { buildProjectileScene } from 'fastmechanicdynamics/ir';
import { renderSvg as renderMechanicsSvg } from 'fastmechanicdynamics/svg';
import { createCarnotCycle, solveThermoCycle } from 'fastthermodynamics';
import { buildPVDiagramScene } from 'fastthermodynamics/ir';
import { renderSvg as renderThermoSvg } from 'fastthermodynamics/svg';
import { analyzeEmWave, createEmWave } from 'fastelectromagnetics';
import { buildEmWaveScene } from 'fastelectromagnetics/ir';
import { renderSvg as renderEmSvg } from 'fastelectromagnetics/svg';
import {
  METAL_WORK_FUNCTIONS,
  computeBohrState,
  computePhotoelectricEffect,
  computeSpectralTransition,
  createAtomBohr,
  createPhotocell,
  createPhoton,
} from 'fastnuclearquantum';
import { buildBohrEnergyScene } from 'fastnuclearquantum/ir';
import { renderSvg as renderNuclearSvg } from 'fastnuclearquantum/svg';
import { resolveFastThemeId, type SlideComputeStyleId } from '../theme/theme-mapper';
export interface FastMechanicsProjectileOptions {
  v0: number;
  angleDeg: number;
  gravity?: number;
  width?: number;
  height?: number;
  style?: SlideComputeStyleId;
  includeBackground?: boolean;
}

export interface FastMechanicsProjectileOutput {
  svg: string;
  scene: SceneIR;
  range: number;
  maxHeight: number;
  flightTime: number;
}

export function computeFastMechanicsProjectile(
  options: FastMechanicsProjectileOptions,
): FastMechanicsProjectileOutput {
  const result = solveProjectileMotion({
    v0: options.v0,
    angleDeg: options.angleDeg,
    gravity: options.gravity ?? 10,
  });
  const theme = resolveFastThemeId(options.style ?? 'academic-editorial');
  const scene = buildProjectileScene(result, {
    width: options.width ?? 520,
    height: options.height ?? 300,
    theme: theme as never,
  }) as unknown as SceneIR;
  const svg = renderMechanicsSvg(scene as never, {
    includeBackground: options.includeBackground ?? false,
  });

  return {
    svg,
    scene,
    range: result.range,
    maxHeight: result.maxHeight,
    flightTime: result.flightTime,
  };
}

export interface FastThermoCarnotOptions {
  thK: number;
  tcK: number;
  v1M3?: number;
  v2M3?: number;
  width?: number;
  height?: number;
  style?: SlideComputeStyleId;
  includeBackground?: boolean;
}

export interface FastThermoCarnotOutput {
  svg: string;
  scene: SceneIR;
  efficiency: number;
  netWorkJ: number;
}

export function computeFastThermoCarnot(
  options: FastThermoCarnotOptions,
): FastThermoCarnotOutput {
  const carnot = createCarnotCycle('carnot_slide', {
    Th: options.thK,
    Tc: options.tcK,
    V1: options.v1M3 ?? 0.005,
    V2: options.v2M3 ?? 0.01,
  });
  const carnotSol = solveThermoCycle(carnot);
  const theme = resolveFastThemeId(options.style ?? 'academic-editorial');
  const scene = buildPVDiagramScene(carnot, {
    width: options.width ?? 520,
    height: options.height ?? 300,
    theme: theme as never,
  }) as unknown as SceneIR;
  const svg = renderThermoSvg(scene as never, {
    includeBackground: options.includeBackground ?? false,
  });

  return {
    svg,
    scene,
    efficiency: carnotSol.efficiency,
    netWorkJ: carnotSol.totalWorkByGas,
  };
}

export interface FastEmWaveOptions {
  frequencyHz?: number;
  electricAmplitude?: number;
  width?: number;
  height?: number;
  style?: SlideComputeStyleId;
  includeBackground?: boolean;
}

export interface FastEmWaveOutput {
  svg: string;
  scene: SceneIR;
  wavelengthM: number;
  magneticAmplitudeT: number;
}

export function computeFastEmWave(options: FastEmWaveOptions = {}): FastEmWaveOutput {
  const wave = createEmWave('em_slide', {
    frequency: options.frequencyHz ?? 1e8,
    electricAmplitude: options.electricAmplitude ?? 50,
  });
  const analyzed = analyzeEmWave(wave);
  const theme = resolveFastThemeId(options.style ?? 'academic-editorial');
  const scene = buildEmWaveScene(analyzed, {
    width: options.width ?? 520,
    height: options.height ?? 300,
    theme: theme as never,
  }) as unknown as SceneIR;
  const svg = renderEmSvg(scene as never, {
    includeBackground: options.includeBackground ?? false,
  });

  return {
    svg,
    scene,
    wavelengthM: analyzed.wavelength,
    magneticAmplitudeT: analyzed.magneticAmplitude,
  };
}

export interface FastNuclearBohrOptions {
  atomicNumberZ?: number;
  maxLevelN?: number;
  wavelengthNm?: number;
  metalSymbol?: keyof typeof METAL_WORK_FUNCTIONS;
  width?: number;
  height?: number;
  style?: SlideComputeStyleId;
  includeBackground?: boolean;
}

export interface FastNuclearBohrOutput {
  svg: string;
  scene: SceneIR;
  bohrEnergyEv: number;
  hAlphaNm: number;
  photoelectricOccurs: boolean;
  maxKineticEnergyEv: number;
}

export function computeFastNuclearBohr(
  options: FastNuclearBohrOptions = {},
): FastNuclearBohrOutput {
  const z = options.atomicNumberZ ?? 1;
  const maxN = options.maxLevelN ?? 5;
  const atom = createAtomBohr('H_slide', { atomicNumberZ: z, levelN: 2 });
  const bohr = computeBohrState(atom);
  const hAlpha = computeSpectralTransition(z, 3, 2);

  const metal = METAL_WORK_FUNCTIONS[options.metalSymbol ?? 'Cs'];
  const cell = createPhotocell('cell_slide', {
    material: metal.name,
    workFunctionEv: metal.workFunctionEv,
    quantumEfficiency: 0.02,
  });
  const photon = createPhoton('ph_slide', { wavelengthNm: options.wavelengthNm ?? 300 });
  const pe = computePhotoelectricEffect(cell, photon);

  const theme = resolveFastThemeId(options.style ?? 'academic-editorial');
  const scene = buildBohrEnergyScene({
    atomicNumberZ: z,
    maxLevelN: maxN,
    width: options.width ?? 520,
    height: options.height ?? 300,
    theme: theme as never,
  }) as unknown as SceneIR;
  const svg = renderNuclearSvg(scene as never, {
    includeBackground: options.includeBackground ?? false,
  });

  return {
    svg,
    scene,
    bohrEnergyEv: bohr.energyEv,
    hAlphaNm: hAlpha.wavelengthNm,
    photoelectricOccurs: pe.occurs,
    maxKineticEnergyEv: pe.maxKineticEnergyEv,
  };
}
