import type {SceneIR} from 'fastgeo/types';
import {solveProjectileMotion} from 'fastmechanicdynamics';
import {buildProjectileScene} from 'fastmechanicdynamics/ir';
import {createCarnotCycle} from 'fastthermodynamics';
import {buildPVDiagramScene} from 'fastthermodynamics/ir';
import {analyzeEmWave, createEmWave} from 'fastelectromagnetics';
import {buildEmWaveScene} from 'fastelectromagnetics/ir';
import {buildBohrEnergyScene} from 'fastnuclearquantum/ir';
import {adaptBohrLevelsToEnergyProps} from '@webdocs/domain-visuals/adapters';
import type {EnergyLevelViewProps} from '@webdocs/domain-visuals';

/** Build `SceneIR` for projectile motion via `fastmechanicdynamics` for `<FastSceneView />`. */
export function buildFastMechanicsProjectileScene(options: {
  v0: number;
  angleDeg: number;
  gravity?: number;
  width?: number;
  height?: number;
  theme?: string;
}): SceneIR {
  const result = solveProjectileMotion({
    v0: options.v0,
    angleDeg: options.angleDeg,
    gravity: options.gravity ?? 10,
  });
  return buildProjectileScene(result, {
    width: options.width ?? 820,
    height: options.height ?? 520,
    theme: (options.theme ?? 'cinema-dark') as never,
  }) as unknown as SceneIR;
}

/** Build `SceneIR` for a Carnot cycle p-V diagram via `fastthermodynamics` for `<FastSceneView />`. */
export function buildFastThermoCarnotScene(options: {
  thK: number;
  tcK: number;
  v1M3?: number;
  v2M3?: number;
  width?: number;
  height?: number;
  theme?: string;
}): SceneIR {
  const cycle = createCarnotCycle('carnot_remotion', {
    Th: options.thK,
    Tc: options.tcK,
    V1: options.v1M3 ?? 0.005,
    V2: options.v2M3 ?? 0.01,
  });
  return buildPVDiagramScene(cycle, {
    width: options.width ?? 820,
    height: options.height ?? 520,
    theme: (options.theme ?? 'cinema-dark') as never,
  }) as unknown as SceneIR;
}

/** Build `SceneIR` for an electromagnetic wave via `fastelectromagnetics` for `<FastSceneView />`. */
export function buildFastEmWaveScene(options?: {
  frequencyHz?: number;
  electricAmplitude?: number;
  width?: number;
  height?: number;
  theme?: string;
}): SceneIR {
  const wave = createEmWave('em_remotion', {
    frequency: options?.frequencyHz ?? 1e8,
    electricAmplitude: options?.electricAmplitude ?? 50,
  });
  const analyzed = analyzeEmWave(wave);
  return buildEmWaveScene(analyzed, {
    width: options?.width ?? 820,
    height: options?.height ?? 520,
    theme: (options?.theme ?? 'cinema-dark') as never,
  }) as unknown as SceneIR;
}

/** Build `SceneIR` for Bohr hydrogen energy levels via `fastnuclearquantum` for `<FastSceneView />`. */
export function buildFastNuclearBohrScene(options?: {
  atomicNumberZ?: number;
  maxLevelN?: number;
  width?: number;
  height?: number;
  theme?: string;
}): SceneIR {
  return buildBohrEnergyScene({
    atomicNumberZ: options?.atomicNumberZ ?? 1,
    maxLevelN: options?.maxLevelN ?? 5,
    width: options?.width ?? 820,
    height: options?.height ?? 520,
    theme: (options?.theme ?? 'cinema-dark') as never,
  }) as unknown as SceneIR;
}

/** Convert hydrogen-like Bohr energy levels into EnergyLevelViewProps. */
export function fromFastNuclearBohrLevels(
  atomicNumberZ = 1,
  maxLevelN = 4,
): EnergyLevelViewProps {
  const levels = Array.from({length: Math.max(1, maxLevelN)}, (_, i) => {
    const n = i + 1;
    return {
      n,
      energyEv: Number(((-13.6 * atomicNumberZ * atomicNumberZ) / (n * n)).toFixed(2)),
    };
  });
  return adaptBohrLevelsToEnergyProps(levels);
}
