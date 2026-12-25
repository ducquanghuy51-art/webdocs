import { formatNumberVi } from '../shared/quantity-text.js';
import type { EnergyLevelData, EnergyLevelTransition } from './types.js';

export const MAX_LEVELS = 8;
export const MAX_TRANSITIONS = 8;
/** Tích hc tính bằng eV·m. */
export const HC = 1.239842e-6;
/** Hằng số Planck (eV·s). */
export const PLANCK = 4.135668e-15;

/** Năng lượng photon hf = |E đầu − E cuối| (eV). */
export const photonEnergy = ({ levels }: EnergyLevelData, { fromIndex, toIndex }: EnergyLevelTransition) =>
  Math.abs(levels[fromIndex].energyEv - levels[toIndex].energyEv);

export const isEmission = ({ levels }: EnergyLevelData, { fromIndex, toIndex }: EnergyLevelTransition) =>
  levels[fromIndex].energyEv > levels[toIndex].energyEv;

export const energyText = (value: number) => `${formatNumberVi(value)} eV`;

export const SCALE_NOTE = 'Khoảng cách mức không theo tỉ lệ';
