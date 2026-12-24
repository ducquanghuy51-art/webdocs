import { deepFreeze } from '../internal/utils/freeze.js';
import type { PhysicsConstantsSpec } from '../types/index.js';

/**
 * Hằng số vật lý chuẩn SI & nguyên tử – hạt nhân (CODATA / chương trình THPT & ĐH đại cương).
 * Quy ước 1 u·c² = 931.5 MeV theo chuẩn SGK & bồi dưỡng HSG Vật lý Việt Nam.
 */
export const PHYSICS_CONSTANTS: PhysicsConstantsSpec = deepFreeze({
  h: 6.62607015e-34, // Planck constant (J·s)
  hbar: 1.0545718176461565e-34, // Reduced Planck constant h / (2π) (J·s)
  c: 2.99792458e8, // Speed of light in vacuum (m/s)
  e: 1.602176634e-19, // Elementary charge (C)
  m_e: 9.1093837015e-31, // Electron rest mass (kg)
  m_p: 1.67262192369e-27, // Proton rest mass (kg)
  m_n: 1.67492749804e-27, // Neutron rest mass (kg)
  m_p_u: 1.007276466621, // Proton mass in atomic mass units (u)
  m_n_u: 1.00866491595, // Neutron mass in atomic mass units (u)
  m_e_u: 0.000548579909, // Electron mass in atomic mass units (u)
  u: 1.6605390666e-27, // Unified atomic mass unit (kg)
  u_MeV: 931.5, // Energy equivalent of 1 u (MeV/c²)
  N_A: 6.02214076e23, // Avogadro constant (mol⁻¹)
  R_H: 1.097373156816e7, // Rydberg constant for infinite nuclear mass (m⁻¹)
  r_0: 5.29177210903e-11, // Bohr radius (m)
  R_0_nuclear: 1.2e-15, // Nuclear radius constant R = R_0 · A^(1/3) (m)
  E_0_H_eV: 13.6, // Ground-state hydrogen binding energy (eV)
  hc_eV_nm: (6.62607015e-34 * 2.99792458e8) / 1.602176634e-19 * 1e9, // ≈ 1239.841984 eV·nm
  Ci_Bq: 3.7e10, // 1 Curie in Becquerel
  day_s: 86400, // Seconds per day
  year_s: 365.25 * 86400, // Julian year in seconds (31,557,600 s)
});

export interface NuclidePreset {
  readonly symbol: string;
  readonly name: string;
  readonly atomicNumberZ: number;
  readonly massNumberA: number;
  readonly restMassU: number;
  readonly halfLifeS: number | null;
}

export const NUCLIDE_PRESETS: Readonly<Record<string, NuclidePreset>> = deepFreeze({
  'n-1': { symbol: 'n', name: 'Neutron', atomicNumberZ: 0, massNumberA: 1, restMassU: 1.008665, halfLifeS: 611 },
  'H-1': { symbol: 'p', name: 'Protium (Proton)', atomicNumberZ: 1, massNumberA: 1, restMassU: 1.007276, halfLifeS: null },
  'H-2': { symbol: 'D', name: 'Deuterium', atomicNumberZ: 1, massNumberA: 2, restMassU: 2.013553, halfLifeS: null },
  'H-3': { symbol: 'T', name: 'Tritium', atomicNumberZ: 1, massNumberA: 3, restMassU: 3.015501, halfLifeS: 12.32 * 365.25 * 86400 },
  'He-4': { symbol: 'He', name: 'Helium-4 (Hạt α)', atomicNumberZ: 2, massNumberA: 4, restMassU: 4.001506, halfLifeS: null },
  'Li-7': { symbol: 'Li', name: 'Lithium-7', atomicNumberZ: 3, massNumberA: 7, restMassU: 7.014358, halfLifeS: null },
  'Be-9': { symbol: 'Be', name: 'Beryllium-9', atomicNumberZ: 4, massNumberA: 9, restMassU: 9.009988, halfLifeS: null },
  'C-12': { symbol: 'C', name: 'Carbon-12', atomicNumberZ: 6, massNumberA: 12, restMassU: 11.996709, halfLifeS: null },
  'C-14': { symbol: 'C', name: 'Carbon-14', atomicNumberZ: 6, massNumberA: 14, restMassU: 13.99995, halfLifeS: 5730 * 365.25 * 86400 },
  'N-14': { symbol: 'N', name: 'Nitrogen-14', atomicNumberZ: 7, massNumberA: 14, restMassU: 13.999234, halfLifeS: null },
  'O-16': { symbol: 'O', name: 'Oxygen-16', atomicNumberZ: 8, massNumberA: 16, restMassU: 15.990526, halfLifeS: null },
  'O-17': { symbol: 'O', name: 'Oxygen-17', atomicNumberZ: 8, massNumberA: 17, restMassU: 16.994743, halfLifeS: null },
  'Na-24': { symbol: 'Na', name: 'Sodium-24', atomicNumberZ: 11, massNumberA: 24, restMassU: 23.98492, halfLifeS: 15 * 3600 },
  'Fe-56': { symbol: 'Fe', name: 'Iron-56', atomicNumberZ: 26, massNumberA: 56, restMassU: 55.920679, halfLifeS: null },
  'Co-60': { symbol: 'Co', name: 'Cobalt-60', atomicNumberZ: 27, massNumberA: 60, restMassU: 59.91901, halfLifeS: 5.27 * 365.25 * 86400 },
  'I-131': { symbol: 'I', name: 'Iodine-131', atomicNumberZ: 53, massNumberA: 131, restMassU: 130.87705, halfLifeS: 8.02 * 86400 },
  'Cs-137': { symbol: 'Cs', name: 'Cesium-137', atomicNumberZ: 55, massNumberA: 137, restMassU: 136.87693, halfLifeS: 30.17 * 365.25 * 86400 },
  'Pb-206': { symbol: 'Pb', name: 'Lead-206', atomicNumberZ: 82, massNumberA: 206, restMassU: 205.92949, halfLifeS: null },
  'Po-210': { symbol: 'Po', name: 'Polonium-210', atomicNumberZ: 84, massNumberA: 210, restMassU: 209.93679, halfLifeS: 138.38 * 86400 },
  'Ra-226': { symbol: 'Ra', name: 'Radium-226', atomicNumberZ: 88, massNumberA: 226, restMassU: 225.97713, halfLifeS: 1600 * 365.25 * 86400 },
  'U-235': { symbol: 'U', name: 'Uranium-235', atomicNumberZ: 92, massNumberA: 235, restMassU: 234.99342, halfLifeS: 7.038e8 * 365.25 * 86400 },
  'U-238': { symbol: 'U', name: 'Uranium-238', atomicNumberZ: 92, massNumberA: 238, restMassU: 238.00031, halfLifeS: 4.468e9 * 365.25 * 86400 },
});

export interface MetalWorkFunctionPreset {
  readonly symbol: string;
  readonly name: string;
  readonly workFunctionEv: number;
  readonly thresholdWavelengthNm: number;
}

export const METAL_WORK_FUNCTIONS: Readonly<Record<string, MetalWorkFunctionPreset>> = deepFreeze({
  Cs: { symbol: 'Cs', name: 'Xesi (Cesium)', workFunctionEv: 2.14, thresholdWavelengthNm: 579.37 },
  K: { symbol: 'K', name: 'Kali (Potassium)', workFunctionEv: 2.29, thresholdWavelengthNm: 541.42 },
  Na: { symbol: 'Na', name: 'Natri (Sodium)', workFunctionEv: 2.48, thresholdWavelengthNm: 499.94 },
  Ca: { symbol: 'Ca', name: 'Canxi (Calcium)', workFunctionEv: 2.87, thresholdWavelengthNm: 432.0 },
  Zn: { symbol: 'Zn', name: 'Kẽm (Zinc)', workFunctionEv: 3.55, thresholdWavelengthNm: 349.25 },
  Al: { symbol: 'Al', name: 'Nhôm (Aluminum)', workFunctionEv: 4.08, thresholdWavelengthNm: 303.88 },
  Cu: { symbol: 'Cu', name: 'Đồng (Copper)', workFunctionEv: 4.47, thresholdWavelengthNm: 277.37 },
  Ag: { symbol: 'Ag', name: 'Bạc (Silver)', workFunctionEv: 4.73, thresholdWavelengthNm: 262.12 },
  W: { symbol: 'W', name: 'Vonfram (Tungsten)', workFunctionEv: 4.55, thresholdWavelengthNm: 272.49 },
  Pt: { symbol: 'Pt', name: 'Bạch kim (Platinum)', workFunctionEv: 5.65, thresholdWavelengthNm: 219.44 },
});

export const ELEMENT_SYMBOLS: readonly string[] = deepFreeze([
  'n', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne',
  'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca',
  'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn',
  'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr', 'Rb', 'Sr', 'Y', 'Zr',
  'Nb', 'Mo', 'Tc', 'Ru', 'Rh', 'Pd', 'Ag', 'Cd', 'In', 'Sn',
  'Sb', 'Te', 'I', 'Xe', 'Cs', 'Ba', 'La', 'Ce', 'Pr', 'Nd',
  'Pm', 'Sm', 'Eu', 'Gd', 'Tb', 'Dy', 'Ho', 'Er', 'Tm', 'Yb',
  'Lu', 'Hf', 'Ta', 'W', 'Re', 'Os', 'Ir', 'Pt', 'Au', 'Hg',
  'Tl', 'Pb', 'Bi', 'Po', 'At', 'Rn', 'Fr', 'Ra', 'Ac', 'Th',
  'Pa', 'U', 'Np', 'Pu', 'Am', 'Cm',
]);

export const BOHR_ORBIT_NAMES: readonly string[] = deepFreeze([
  '', 'K', 'L', 'M', 'N', 'O', 'P', 'Q',
]);
