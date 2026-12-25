import { deepFreeze } from '../internal/utils/freeze.js';
import type {
  CrystalLatticeType,
  ElectrodePotentialRecord,
  FlameColorRecord,
  HalogenElementRecord,
  PhysicalState,
  SolubilityClass,
  SubstanceCategory,
  TransitionMetalRecord,
} from '../types/index.js';

export interface SubstanceReferenceRecord {
  readonly formula: string;
  readonly name: string;
  readonly category: SubstanceCategory;
  readonly state: PhysicalState;
  readonly color: string;
  readonly colorHex: string;
  readonly molarMass: number;
  readonly solubility: SolubilityClass;
  readonly odor?: string | undefined;
  readonly note?: string | undefined;
}

export const INORGANIC_SUBSTANCES: readonly SubstanceReferenceRecord[] = deepFreeze([
  // Simple substances (Halogens, Sulfur, Metals)
  { formula: 'F2', name: 'Fluorine', category: 'element', state: 'gas', color: 'Lục nhạt', colorHex: '#D9F99D', molarMass: 37.996, solubility: 'decomposes', odor: 'Hắc, cực độc', note: 'Phản ứng nổ với H2 ngay trong bóng tối, bốc cháy với nước' },
  { formula: 'Cl2', name: 'Chlorine', category: 'element', state: 'gas', color: 'Vàng lục', colorHex: '#A3E635', molarMass: 70.906, solubility: 'slightly-soluble', odor: 'Xốc, độc', note: 'Nặng gấp ~2.5 lần không khí' },
  { formula: 'Br2', name: 'Bromine', category: 'element', state: 'liquid', color: 'Nâu đỏ', colorHex: '#9A3412', molarMass: 159.808, solubility: 'slightly-soluble', odor: 'Hắc, gây bỏng sâu', note: 'Dễ bay hơi tạo hơi màu nâu đỏ' },
  { formula: 'I2', name: 'Iodine', category: 'element', state: 'solid', color: 'Đen tím', colorHex: '#4C1D95', molarMass: 253.809, solubility: 'slightly-soluble', odor: 'Hăng nhẹ', note: 'Thăng hoa khi đun nóng, làm xanh hồ tinh bột' },
  { formula: 'S', name: 'Sulfur', category: 'element', state: 'solid', color: 'Vàng tươi', colorHex: '#EAB308', molarMass: 32.06, solubility: 'insoluble', note: 'Vòng S8, vừa có tính oxi hóa vừa có tính khử' },
  { formula: 'N2', name: 'Nitrogen', category: 'element', state: 'gas', color: 'Không màu', colorHex: '#E2E8F0', molarMass: 28.014, solubility: 'slightly-soluble', odor: 'Không mùi', note: 'Liên kết ba N≡N rất bền (Eb = 945 kJ/mol)' },
  // Gases
  { formula: 'NH3', name: 'Ammonia', category: 'base', state: 'gas', color: 'Không màu', colorHex: '#F1F5F9', molarMass: 17.031, solubility: 'soluble', odor: 'Khai, xốc', note: 'Tan rất mạnh trong nước, làm quỳ tím ẩm hóa xanh' },
  { formula: 'NO', name: 'Nitrogen monoxide', category: 'oxide', state: 'gas', color: 'Không màu', colorHex: '#E2E8F0', molarMass: 30.006, solubility: 'insoluble', note: 'Hóa nâu ngay trong không khí tạo NO2' },
  { formula: 'NO2', name: 'Nitrogen dioxide', category: 'oxide', state: 'gas', color: 'Nâu đỏ', colorHex: '#B45309', molarMass: 46.005, solubility: 'decomposes', odor: 'Hắc, độc', note: 'Gây mưa acid và sương mù quang hóa' },
  { formula: 'N2O', name: 'Dinitrogen monoxide', category: 'oxide', state: 'gas', color: 'Không màu', colorHex: '#E2E8F0', molarMass: 44.013, solubility: 'slightly-soluble', odor: 'Ngọt nhẹ', note: 'Khí cười' },
  { formula: 'SO2', name: 'Sulfur dioxide', category: 'oxide', state: 'gas', color: 'Không màu', colorHex: '#CBD5E1', molarMass: 64.066, solubility: 'soluble', odor: 'Mùi hắc sốc', note: 'Làm mất màu nước bromine và dung dịch KMnO4' },
  { formula: 'H2S', name: 'Hydrogen sulfide', category: 'acid', state: 'gas', color: 'Không màu', colorHex: '#CBD5E1', molarMass: 34.082, solubility: 'slightly-soluble', odor: 'Trứng thối', note: 'Chất khử mạnh, độc' },
  { formula: 'CO2', name: 'Carbon dioxide', category: 'oxide', state: 'gas', color: 'Không màu', colorHex: '#E2E8F0', molarMass: 44.009, solubility: 'slightly-soluble', odor: 'Không mùi', note: 'Làm đục nước vôi trong Ca(OH)2' },
  // Precipitates
  { formula: 'AgCl', name: 'Silver chloride', category: 'precipitate', state: 'solid', color: 'Trắng', colorHex: '#F8FAFC', molarMass: 143.32, solubility: 'insoluble', note: 'Kết tủa trắng không tan trong HNO3 loãng, hóa đen ngoài sáng' },
  { formula: 'AgBr', name: 'Silver bromide', category: 'precipitate', state: 'solid', color: 'Vàng nhạt', colorHex: '#FEF08A', molarMass: 187.77, solubility: 'insoluble', note: 'Kết tủa vàng nhạt nhận biết ion Br-' },
  { formula: 'AgI', name: 'Silver iodide', category: 'precipitate', state: 'solid', color: 'Vàng đậm', colorHex: '#FACC15', molarMass: 234.77, solubility: 'insoluble', note: 'Kết tủa vàng đậm nhận biết ion I-' },
  { formula: 'BaSO4', name: 'Barium sulfate', category: 'precipitate', state: 'solid', color: 'Trắng', colorHex: '#F8FAFC', molarMass: 233.39, solubility: 'insoluble', note: 'Kết tủa trắng bền, không tan trong acid mạnh' },
  { formula: 'CaCO3', name: 'Calcium carbonate', category: 'precipitate', state: 'solid', color: 'Trắng', colorHex: '#F8FAFC', molarMass: 100.09, solubility: 'insoluble', note: 'Đá vôi, tan trong acid và nước có CO2 dư' },
  { formula: 'BaCO3', name: 'Barium carbonate', category: 'precipitate', state: 'solid', color: 'Trắng', colorHex: '#F8FAFC', molarMass: 197.34, solubility: 'insoluble', note: 'Tan trong acid giải phóng CO2' },
  { formula: 'Cu(OH)2', name: 'Copper(II) hydroxide', category: 'precipitate', state: 'solid', color: 'Xanh lam', colorHex: '#2563EB', molarMass: 97.56, solubility: 'insoluble', note: 'Tan trong NH3 dư tạo phức màu xanh thẫm [Cu(NH3)4(H2O)2]2+' },
  { formula: 'Fe(OH)2', name: 'Iron(II) hydroxide', category: 'precipitate', state: 'solid', color: 'Trắng xanh', colorHex: '#BBF7D0', molarMass: 89.86, solubility: 'insoluble', note: 'Hóa nâu đỏ ngoài không khí thành Fe(OH)3' },
  { formula: 'Fe(OH)3', name: 'Iron(III) hydroxide', category: 'precipitate', state: 'solid', color: 'Nâu đỏ', colorHex: '#9A3412', molarMass: 106.87, solubility: 'insoluble', note: 'Nhiệt phân tạo Fe2O3 màu đỏ nâu' },
  { formula: 'Al(OH)3', name: 'Aluminium hydroxide', category: 'precipitate', state: 'solid', color: 'Keo trắng', colorHex: '#F1F5F9', molarMass: 78.0, solubility: 'insoluble', note: 'Hydroxide lưỡng tính, tan trong kiềm mạnh nhưng không tan trong NH3' },
  { formula: 'CuS', name: 'Copper(II) sulfide', category: 'precipitate', state: 'solid', color: 'Đen', colorHex: '#1E293B', molarMass: 95.61, solubility: 'insoluble', note: 'Không tan trong HCl và H2SO4 loãng' },
  // Aqueous ions
  { formula: 'Cu2+', name: 'Ion Copper(II)', category: 'ion', state: 'aqueous', color: 'Xanh lam', colorHex: '#0284C7', molarMass: 63.546, solubility: 'soluble', note: 'Tồn tại dạng phức aqua [Cu(H2O)6]2+' },
  { formula: 'Fe2+', name: 'Ion Iron(II)', category: 'ion', state: 'aqueous', color: 'Lục nhạt', colorHex: '#86EFAC', molarMass: 55.845, solubility: 'soluble', note: 'Dễ bị oxi hóa bởi KMnO4/H+ hoặc O2 không khí' },
  { formula: 'Fe3+', name: 'Ion Iron(III)', category: 'ion', state: 'aqueous', color: 'Vàng nâu', colorHex: '#D97706', molarMass: 55.845, solubility: 'soluble', note: 'Tạo màu đỏ máu với ion SCN-' },
  { formula: 'MnO4-', name: 'Ion Permanganate', category: 'ion', state: 'aqueous', color: 'Tím đậm', colorHex: '#7E22CE', molarMass: 118.936, solubility: 'soluble', note: 'Chất oxi hóa mạnh dùng chuẩn độ Fe2+' },
  { formula: 'Cr2O7^2-', name: 'Ion Dichromate', category: 'ion', state: 'aqueous', color: 'Da cam', colorHex: '#EA580C', molarMass: 215.988, solubility: 'soluble', note: 'Chuyển sang CrO4^2- (vàng) trong môi trường kiềm' },
  { formula: 'CrO4^2-', name: 'Ion Chromate', category: 'ion', state: 'aqueous', color: 'Vàng tươi', colorHex: '#FACC15', molarMass: 115.994, solubility: 'soluble', note: 'Chuyển sang Cr2O7^2- (da cam) trong môi trường acid' },
  { formula: 'Co2+', name: 'Ion Cobalt(II)', category: 'ion', state: 'aqueous', color: 'Hồng phấn', colorHex: '#F472B6', molarMass: 58.933, solubility: 'soluble', note: '[Co(H2O)6]2+ hồng chuyển xanh lam [CoCl4]2- khi thêm HCl đặc' },
  { formula: 'Ni2+', name: 'Ion Nickel(II)', category: 'ion', state: 'aqueous', color: 'Xanh lục', colorHex: '#22C55E', molarMass: 58.693, solubility: 'soluble', note: 'Dung dịch muối Ni2+ có màu lục đặc trưng' },
  // Key compounds
  { formula: 'NaOH', name: 'Sodium hydroxide', category: 'base', state: 'solid', color: 'Trắng', colorHex: '#F8FAFC', molarMass: 39.997, solubility: 'soluble', note: 'Xút ăn da, dễ chảy rữa, hấp thụ CO2' },
  { formula: 'NaHCO3', name: 'Sodium hydrogencarbonate', category: 'salt', state: 'solid', color: 'Trắng', colorHex: '#F8FAFC', molarMass: 84.007, solubility: 'soluble', note: 'Baking soda, lưỡng tính, dễ bị nhiệt phân' },
  { formula: 'Na2CO3', name: 'Sodium carbonate', category: 'salt', state: 'solid', color: 'Trắng', colorHex: '#F8FAFC', molarMass: 105.988, solubility: 'soluble', note: 'Soda, sản xuất theo quy trình Solvay, làm mềm mọi loại nước cứng' },
  { formula: 'CaSO4·2H2O', name: 'Thạch cao sống (Gypsum)', category: 'salt', state: 'solid', color: 'Trắng', colorHex: '#F8FAFC', molarMass: 172.17, solubility: 'slightly-soluble', note: 'Nung 160°C thành thạch cao nung CaSO4·0.5H2O' },
]);

export const FLAME_TEST_COLORS: readonly FlameColorRecord[] = deepFreeze([
  { symbol: 'Li', ion: 'Li+', name: 'Lithium', colorVi: 'Đỏ tía', colorEn: 'Crimson red', colorHex: '#E11D48', wavelengthNm: 671 },
  { symbol: 'Na', ion: 'Na+', name: 'Sodium', colorVi: 'Vàng tươi', colorEn: 'Bright yellow', colorHex: '#F59E0B', wavelengthNm: 589 },
  { symbol: 'K', ion: 'K+', name: 'Potassium', colorVi: 'Tím nhạt', colorEn: 'Lilac violet', colorHex: '#A855F7', wavelengthNm: 766 },
  { symbol: 'Ca', ion: 'Ca2+', name: 'Calcium', colorVi: 'Đỏ cam', colorEn: 'Brick orange-red', colorHex: '#EA580C', wavelengthNm: 622 },
  { symbol: 'Sr', ion: 'Sr2+', name: 'Strontium', colorVi: 'Đỏ son', colorEn: 'Scarlet red', colorHex: '#DC2626', wavelengthNm: 650 },
  { symbol: 'Ba', ion: 'Ba2+', name: 'Barium', colorVi: 'Lục vàng', colorEn: 'Apple green', colorHex: '#84CC16', wavelengthNm: 524 },
  { symbol: 'Cu', ion: 'Cu2+', name: 'Copper', colorVi: 'Xanh lục lam', colorEn: 'Blue-green', colorHex: '#0D9488', wavelengthNm: 510 },
]);

export const STANDARD_ELECTRODE_POTENTIALS: readonly ElectrodePotentialRecord[] = deepFreeze([
  { couple: 'Li+/Li', oxidized: 'Li+', reduced: 'Li', metal: 'Li', electrons: 1, potentialV: -3.04, group: 'active' },
  { couple: 'K+/K', oxidized: 'K+', reduced: 'K', metal: 'K', electrons: 1, potentialV: -2.93, group: 'active' },
  { couple: 'Ba2+/Ba', oxidized: 'Ba2+', reduced: 'Ba', metal: 'Ba', electrons: 2, potentialV: -2.91, group: 'active' },
  { couple: 'Ca2+/Ca', oxidized: 'Ca2+', reduced: 'Ca', metal: 'Ca', electrons: 2, potentialV: -2.87, group: 'active' },
  { couple: 'Na+/Na', oxidized: 'Na+', reduced: 'Na', metal: 'Na', electrons: 1, potentialV: -2.71, group: 'active' },
  { couple: 'Mg2+/Mg', oxidized: 'Mg2+', reduced: 'Mg', metal: 'Mg', electrons: 2, potentialV: -2.37, group: 'active' },
  { couple: 'Al3+/Al', oxidized: 'Al3+', reduced: 'Al', metal: 'Al', electrons: 3, potentialV: -1.66, group: 'active' },
  { couple: 'Mn2+/Mn', oxidized: 'Mn2+', reduced: 'Mn', metal: 'Mn', electrons: 2, potentialV: -1.18, group: 'medium' },
  { couple: 'Zn2+/Zn', oxidized: 'Zn2+', reduced: 'Zn', metal: 'Zn', electrons: 2, potentialV: -0.76, group: 'medium' },
  { couple: 'Cr3+/Cr', oxidized: 'Cr3+', reduced: 'Cr', metal: 'Cr', electrons: 3, potentialV: -0.74, group: 'medium' },
  { couple: 'Fe2+/Fe', oxidized: 'Fe2+', reduced: 'Fe', metal: 'Fe', electrons: 2, potentialV: -0.44, group: 'medium' },
  { couple: 'Ni2+/Ni', oxidized: 'Ni2+', reduced: 'Ni', metal: 'Ni', electrons: 2, potentialV: -0.26, group: 'medium' },
  { couple: 'Sn2+/Sn', oxidized: 'Sn2+', reduced: 'Sn', metal: 'Sn', electrons: 2, potentialV: -0.14, group: 'medium' },
  { couple: 'Pb2+/Pb', oxidized: 'Pb2+', reduced: 'Pb', metal: 'Pb', electrons: 2, potentialV: -0.13, group: 'medium' },
  { couple: '2H+/H2', oxidized: 'H+', reduced: 'H2', metal: 'H', electrons: 2, potentialV: 0.0, group: 'reference' },
  { couple: 'Cu2+/Cu', oxidized: 'Cu2+', reduced: 'Cu', metal: 'Cu', electrons: 2, potentialV: 0.34, group: 'noble' },
  { couple: 'Fe3+/Fe2+', oxidized: 'Fe3+', reduced: 'Fe2+', metal: 'Fe3+', electrons: 1, potentialV: 0.77, group: 'noble' },
  { couple: 'Ag+/Ag', oxidized: 'Ag+', reduced: 'Ag', metal: 'Ag', electrons: 1, potentialV: 0.80, group: 'noble' },
  { couple: 'Hg2+/Hg', oxidized: 'Hg2+', reduced: 'Hg', metal: 'Hg', electrons: 2, potentialV: 0.85, group: 'noble' },
  { couple: 'Pt2+/Pt', oxidized: 'Pt2+', reduced: 'Pt', metal: 'Pt', electrons: 2, potentialV: 1.18, group: 'noble' },
  { couple: 'Au3+/Au', oxidized: 'Au3+', reduced: 'Au', metal: 'Au', electrons: 3, potentialV: 1.50, group: 'noble' },
]);

export interface MetalDatabaseEntry {
  readonly symbol: string;
  readonly name: string;
  readonly atomicMass: number;
  readonly valence: number;
  readonly maxAcidValence: number;
  readonly standardPotentialV: number;
  readonly lattice: CrystalLatticeType;
  readonly densityGcm3: number;
  readonly meltingPointC: number;
  readonly reactsWithColdWater: boolean;
  readonly passivatedInColdConcAcid: boolean;
  readonly extractionMethod: 'molten-electrolysis' | 'pyrometallurgy' | 'hydrometallurgy' | 'aqueous-electrolysis';
}

export const METALS_DATABASE: Readonly<Record<string, MetalDatabaseEntry>> = deepFreeze({
  Li: { symbol: 'Li', name: 'Lithium', atomicMass: 6.94, valence: 1, maxAcidValence: 1, standardPotentialV: -3.04, lattice: 'BCC', densityGcm3: 0.534, meltingPointC: 180.5, reactsWithColdWater: true, passivatedInColdConcAcid: false, extractionMethod: 'molten-electrolysis' },
  Na: { symbol: 'Na', name: 'Sodium', atomicMass: 22.99, valence: 1, maxAcidValence: 1, standardPotentialV: -2.71, lattice: 'BCC', densityGcm3: 0.968, meltingPointC: 97.8, reactsWithColdWater: true, passivatedInColdConcAcid: false, extractionMethod: 'molten-electrolysis' },
  K: { symbol: 'K', name: 'Potassium', atomicMass: 39.10, valence: 1, maxAcidValence: 1, standardPotentialV: -2.93, lattice: 'BCC', densityGcm3: 0.862, meltingPointC: 63.5, reactsWithColdWater: true, passivatedInColdConcAcid: false, extractionMethod: 'molten-electrolysis' },
  Be: { symbol: 'Be', name: 'Beryllium', atomicMass: 9.012, valence: 2, maxAcidValence: 2, standardPotentialV: -1.85, lattice: 'HCP', densityGcm3: 1.85, meltingPointC: 1287, reactsWithColdWater: false, passivatedInColdConcAcid: false, extractionMethod: 'molten-electrolysis' },
  Mg: { symbol: 'Mg', name: 'Magnesium', atomicMass: 24.305, valence: 2, maxAcidValence: 2, standardPotentialV: -2.37, lattice: 'HCP', densityGcm3: 1.738, meltingPointC: 650, reactsWithColdWater: false, passivatedInColdConcAcid: false, extractionMethod: 'molten-electrolysis' },
  Ca: { symbol: 'Ca', name: 'Calcium', atomicMass: 40.078, valence: 2, maxAcidValence: 2, standardPotentialV: -2.87, lattice: 'FCC', densityGcm3: 1.55, meltingPointC: 842, reactsWithColdWater: true, passivatedInColdConcAcid: false, extractionMethod: 'molten-electrolysis' },
  Sr: { symbol: 'Sr', name: 'Strontium', atomicMass: 87.62, valence: 2, maxAcidValence: 2, standardPotentialV: -2.89, lattice: 'FCC', densityGcm3: 2.64, meltingPointC: 777, reactsWithColdWater: true, passivatedInColdConcAcid: false, extractionMethod: 'molten-electrolysis' },
  Ba: { symbol: 'Ba', name: 'Barium', atomicMass: 137.33, valence: 2, maxAcidValence: 2, standardPotentialV: -2.91, lattice: 'BCC', densityGcm3: 3.51, meltingPointC: 727, reactsWithColdWater: true, passivatedInColdConcAcid: false, extractionMethod: 'molten-electrolysis' },
  Al: { symbol: 'Al', name: 'Aluminium', atomicMass: 26.982, valence: 3, maxAcidValence: 3, standardPotentialV: -1.66, lattice: 'FCC', densityGcm3: 2.70, meltingPointC: 660.3, reactsWithColdWater: false, passivatedInColdConcAcid: true, extractionMethod: 'molten-electrolysis' },
  Zn: { symbol: 'Zn', name: 'Zinc', atomicMass: 65.38, valence: 2, maxAcidValence: 2, standardPotentialV: -0.76, lattice: 'HCP', densityGcm3: 7.14, meltingPointC: 419.5, reactsWithColdWater: false, passivatedInColdConcAcid: false, extractionMethod: 'pyrometallurgy' },
  Cr: { symbol: 'Cr', name: 'Chromium', atomicMass: 51.996, valence: 2, maxAcidValence: 3, standardPotentialV: -0.74, lattice: 'BCC', densityGcm3: 7.19, meltingPointC: 1907, reactsWithColdWater: false, passivatedInColdConcAcid: true, extractionMethod: 'pyrometallurgy' },
  Fe: { symbol: 'Fe', name: 'Iron', atomicMass: 55.845, valence: 2, maxAcidValence: 3, standardPotentialV: -0.44, lattice: 'BCC', densityGcm3: 7.874, meltingPointC: 1538, reactsWithColdWater: false, passivatedInColdConcAcid: true, extractionMethod: 'pyrometallurgy' },
  Ni: { symbol: 'Ni', name: 'Nickel', atomicMass: 58.693, valence: 2, maxAcidValence: 2, standardPotentialV: -0.26, lattice: 'FCC', densityGcm3: 8.908, meltingPointC: 1455, reactsWithColdWater: false, passivatedInColdConcAcid: false, extractionMethod: 'pyrometallurgy' },
  Sn: { symbol: 'Sn', name: 'Tin', atomicMass: 118.71, valence: 2, maxAcidValence: 2, standardPotentialV: -0.14, lattice: 'BCC', densityGcm3: 7.265, meltingPointC: 231.9, reactsWithColdWater: false, passivatedInColdConcAcid: false, extractionMethod: 'pyrometallurgy' },
  Pb: { symbol: 'Pb', name: 'Lead', atomicMass: 207.2, valence: 2, maxAcidValence: 2, standardPotentialV: -0.13, lattice: 'FCC', densityGcm3: 11.34, meltingPointC: 327.5, reactsWithColdWater: false, passivatedInColdConcAcid: false, extractionMethod: 'pyrometallurgy' },
  Cu: { symbol: 'Cu', name: 'Copper', atomicMass: 63.546, valence: 2, maxAcidValence: 2, standardPotentialV: 0.34, lattice: 'FCC', densityGcm3: 8.96, meltingPointC: 1084.6, reactsWithColdWater: false, passivatedInColdConcAcid: false, extractionMethod: 'aqueous-electrolysis' },
  Ag: { symbol: 'Ag', name: 'Silver', atomicMass: 107.868, valence: 1, maxAcidValence: 1, standardPotentialV: 0.80, lattice: 'FCC', densityGcm3: 10.49, meltingPointC: 961.8, reactsWithColdWater: false, passivatedInColdConcAcid: false, extractionMethod: 'hydrometallurgy' },
  Au: { symbol: 'Au', name: 'Gold', atomicMass: 196.967, valence: 3, maxAcidValence: 3, standardPotentialV: 1.50, lattice: 'FCC', densityGcm3: 19.30, meltingPointC: 1064.2, reactsWithColdWater: false, passivatedInColdConcAcid: false, extractionMethod: 'hydrometallurgy' },
});

export const HALOGEN_DATA: readonly HalogenElementRecord[] = deepFreeze([
  { symbol: 'F', formula: 'F2', atomicNumber: 9, atomicMass: 18.998, electronegativity: 3.98, standardPotentialV: 2.87, stateAt25C: 'gas', colorVi: 'Lục nhạt', colorHex: '#D9F99D', boilingPointC: -188.1, meltingPointC: -219.7, oxidizingRank: 1 },
  { symbol: 'Cl', formula: 'Cl2', atomicNumber: 17, atomicMass: 35.45, electronegativity: 3.16, standardPotentialV: 1.36, stateAt25C: 'gas', colorVi: 'Vàng lục', colorHex: '#A3E635', boilingPointC: -34.0, meltingPointC: -101.5, oxidizingRank: 2 },
  { symbol: 'Br', formula: 'Br2', atomicNumber: 35, atomicMass: 79.904, electronegativity: 2.96, standardPotentialV: 1.07, stateAt25C: 'liquid', colorVi: 'Nâu đỏ', colorHex: '#9A3412', boilingPointC: 58.8, meltingPointC: -7.2, oxidizingRank: 3 },
  { symbol: 'I', formula: 'I2', atomicNumber: 53, atomicMass: 126.904, electronegativity: 2.66, standardPotentialV: 0.54, stateAt25C: 'solid', colorVi: 'Đen tím', colorHex: '#4C1D95', boilingPointC: 184.3, meltingPointC: 113.7, oxidizingRank: 4 },
]);

export const TRANSITION_METALS_3D: readonly TransitionMetalRecord[] = deepFreeze([
  {
    symbol: 'Sc', name: 'Scandium', atomicNumber: 21, atomicMass: 44.956,
    electronConfig: '1s2 2s2 2p6 3s2 3p6 3d1 4s2', shortConfig: '[Ar] 3d1 4s2', dElectrons: 1, isException: false,
    oxidationStates: [3],
    commonIons: [{ formula: 'Sc3+', oxidationState: 3, colorVi: 'Không màu', colorHex: '#E2E8F0' }],
    densityGcm3: 2.99, meltingPointC: 1541,
  },
  {
    symbol: 'Ti', name: 'Titanium', atomicNumber: 22, atomicMass: 47.867,
    electronConfig: '1s2 2s2 2p6 3s2 3p6 3d2 4s2', shortConfig: '[Ar] 3d2 4s2', dElectrons: 2, isException: false,
    oxidationStates: [2, 3, 4],
    commonIons: [
      { formula: 'Ti3+', oxidationState: 3, colorVi: 'Tím đỏ', colorHex: '#9333EA' },
      { formula: 'Ti4+', oxidationState: 4, colorVi: 'Không màu', colorHex: '#E2E8F0' },
    ],
    densityGcm3: 4.51, meltingPointC: 1668,
  },
  {
    symbol: 'V', name: 'Vanadium', atomicNumber: 23, atomicMass: 50.942,
    electronConfig: '1s2 2s2 2p6 3s2 3p6 3d3 4s2', shortConfig: '[Ar] 3d3 4s2', dElectrons: 3, isException: false,
    oxidationStates: [2, 3, 4, 5],
    commonIons: [
      { formula: 'V2+', oxidationState: 2, colorVi: 'Tím', colorHex: '#7C3AED' },
      { formula: 'V3+', oxidationState: 3, colorVi: 'Xanh lục', colorHex: '#16A34A' },
      { formula: 'VO2+', oxidationState: 4, colorVi: 'Xanh lam', colorHex: '#2563EB' },
      { formula: 'VO2^+', oxidationState: 5, colorVi: 'Vàng', colorHex: '#EAB308' },
    ],
    densityGcm3: 6.11, meltingPointC: 1910,
  },
  {
    symbol: 'Cr', name: 'Chromium', atomicNumber: 24, atomicMass: 51.996,
    electronConfig: '1s2 2s2 2p6 3s2 3p6 3d5 4s1', shortConfig: '[Ar] 3d5 4s1', dElectrons: 5, isException: true,
    oxidationStates: [2, 3, 6],
    commonIons: [
      { formula: 'Cr2+', oxidationState: 2, colorVi: 'Xanh lam', colorHex: '#3B82F6' },
      { formula: 'Cr3+', oxidationState: 3, colorVi: 'Xanh lục / Tím xám', colorHex: '#15803D' },
      { formula: 'CrO4^2-', oxidationState: 6, colorVi: 'Vàng tươi', colorHex: '#FACC15' },
      { formula: 'Cr2O7^2-', oxidationState: 6, colorVi: 'Da cam', colorHex: '#EA580C' },
    ],
    densityGcm3: 7.19, meltingPointC: 1907,
  },
  {
    symbol: 'Mn', name: 'Manganese', atomicNumber: 25, atomicMass: 54.938,
    electronConfig: '1s2 2s2 2p6 3s2 3p6 3d5 4s2', shortConfig: '[Ar] 3d5 4s2', dElectrons: 5, isException: false,
    oxidationStates: [2, 4, 6, 7],
    commonIons: [
      { formula: 'Mn2+', oxidationState: 2, colorVi: 'Hồng rất nhạt', colorHex: '#FBCFE8' },
      { formula: 'MnO4^2-', oxidationState: 6, colorVi: 'Lục đậm', colorHex: '#15803D' },
      { formula: 'MnO4-', oxidationState: 7, colorVi: 'Tím đậm', colorHex: '#7E22CE' },
    ],
    densityGcm3: 7.44, meltingPointC: 1246,
  },
  {
    symbol: 'Fe', name: 'Iron', atomicNumber: 26, atomicMass: 55.845,
    electronConfig: '1s2 2s2 2p6 3s2 3p6 3d6 4s2', shortConfig: '[Ar] 3d6 4s2', dElectrons: 6, isException: false,
    oxidationStates: [2, 3],
    commonIons: [
      { formula: 'Fe2+', oxidationState: 2, colorVi: 'Lục nhạt', colorHex: '#86EFAC' },
      { formula: 'Fe3+', oxidationState: 3, colorVi: 'Vàng nâu', colorHex: '#D97706' },
    ],
    densityGcm3: 7.874, meltingPointC: 1538,
  },
  {
    symbol: 'Co', name: 'Cobalt', atomicNumber: 27, atomicMass: 58.933,
    electronConfig: '1s2 2s2 2p6 3s2 3p6 3d7 4s2', shortConfig: '[Ar] 3d7 4s2', dElectrons: 7, isException: false,
    oxidationStates: [2, 3],
    commonIons: [
      { formula: 'Co2+', oxidationState: 2, colorVi: 'Hồng phấn', colorHex: '#F472B6' },
      { formula: '[CoCl4]2-', oxidationState: 2, colorVi: 'Xanh lam đậm', colorHex: '#1D4ED8' },
    ],
    densityGcm3: 8.90, meltingPointC: 1495,
  },
  {
    symbol: 'Ni', name: 'Nickel', atomicNumber: 28, atomicMass: 58.693,
    electronConfig: '1s2 2s2 2p6 3s2 3p6 3d8 4s2', shortConfig: '[Ar] 3d8 4s2', dElectrons: 8, isException: false,
    oxidationStates: [2],
    commonIons: [
      { formula: 'Ni2+', oxidationState: 2, colorVi: 'Xanh lục', colorHex: '#22C55E' },
    ],
    densityGcm3: 8.908, meltingPointC: 1455,
  },
  {
    symbol: 'Cu', name: 'Copper', atomicNumber: 29, atomicMass: 63.546,
    electronConfig: '1s2 2s2 2p6 3s2 3p6 3d10 4s1', shortConfig: '[Ar] 3d10 4s1', dElectrons: 10, isException: true,
    oxidationStates: [1, 2],
    commonIons: [
      { formula: 'Cu2+', oxidationState: 2, colorVi: 'Xanh lam', colorHex: '#0284C7' },
      { formula: '[Cu(NH3)4(H2O)2]2+', oxidationState: 2, colorVi: 'Xanh thẫm', colorHex: '#1E3A8A' },
    ],
    densityGcm3: 8.96, meltingPointC: 1084.6,
  },
  {
    symbol: 'Zn', name: 'Zinc', atomicNumber: 30, atomicMass: 65.38,
    electronConfig: '1s2 2s2 2p6 3s2 3p6 3d10 4s2', shortConfig: '[Ar] 3d10 4s2', dElectrons: 10, isException: false,
    oxidationStates: [2],
    commonIons: [
      { formula: 'Zn2+', oxidationState: 2, colorVi: 'Không màu', colorHex: '#E2E8F0' },
    ],
    densityGcm3: 7.14, meltingPointC: 419.5,
  },
]);

export const SOLUBILITY_MATRIX: Readonly<Record<string, Readonly<Record<string, SolubilityClass>>>> = deepFreeze({
  'Na+':  { 'NO3-': 'soluble', 'Cl-': 'soluble', 'Br-': 'soluble', 'I-': 'soluble', 'SO4^2-': 'soluble', 'CO3^2-': 'soluble', 'PO4^3-': 'soluble', 'OH-': 'soluble', 'S^2-': 'soluble' },
  'K+':   { 'NO3-': 'soluble', 'Cl-': 'soluble', 'Br-': 'soluble', 'I-': 'soluble', 'SO4^2-': 'soluble', 'CO3^2-': 'soluble', 'PO4^3-': 'soluble', 'OH-': 'soluble', 'S^2-': 'soluble' },
  'NH4+': { 'NO3-': 'soluble', 'Cl-': 'soluble', 'Br-': 'soluble', 'I-': 'soluble', 'SO4^2-': 'soluble', 'CO3^2-': 'soluble', 'PO4^3-': 'soluble', 'OH-': 'soluble', 'S^2-': 'soluble' },
  'Mg2+': { 'NO3-': 'soluble', 'Cl-': 'soluble', 'Br-': 'soluble', 'I-': 'soluble', 'SO4^2-': 'soluble', 'CO3^2-': 'insoluble', 'PO4^3-': 'insoluble', 'OH-': 'insoluble', 'S^2-': 'decomposes' },
  'Ca2+': { 'NO3-': 'soluble', 'Cl-': 'soluble', 'Br-': 'soluble', 'I-': 'soluble', 'SO4^2-': 'slightly-soluble', 'CO3^2-': 'insoluble', 'PO4^3-': 'insoluble', 'OH-': 'slightly-soluble', 'S^2-': 'decomposes' },
  'Ba2+': { 'NO3-': 'soluble', 'Cl-': 'soluble', 'Br-': 'soluble', 'I-': 'soluble', 'SO4^2-': 'insoluble', 'CO3^2-': 'insoluble', 'PO4^3-': 'insoluble', 'OH-': 'soluble', 'S^2-': 'soluble' },
  'Al3+': { 'NO3-': 'soluble', 'Cl-': 'soluble', 'Br-': 'soluble', 'I-': 'soluble', 'SO4^2-': 'soluble', 'CO3^2-': 'decomposes', 'PO4^3-': 'insoluble', 'OH-': 'insoluble', 'S^2-': 'decomposes' },
  'Zn2+': { 'NO3-': 'soluble', 'Cl-': 'soluble', 'Br-': 'soluble', 'I-': 'soluble', 'SO4^2-': 'soluble', 'CO3^2-': 'insoluble', 'PO4^3-': 'insoluble', 'OH-': 'insoluble', 'S^2-': 'insoluble' },
  'Fe2+': { 'NO3-': 'soluble', 'Cl-': 'soluble', 'Br-': 'soluble', 'I-': 'soluble', 'SO4^2-': 'soluble', 'CO3^2-': 'insoluble', 'PO4^3-': 'insoluble', 'OH-': 'insoluble', 'S^2-': 'insoluble' },
  'Fe3+': { 'NO3-': 'soluble', 'Cl-': 'soluble', 'Br-': 'soluble', 'I-': 'decomposes', 'SO4^2-': 'soluble', 'CO3^2-': 'decomposes', 'PO4^3-': 'insoluble', 'OH-': 'insoluble', 'S^2-': 'decomposes' },
  'Cu2+': { 'NO3-': 'soluble', 'Cl-': 'soluble', 'Br-': 'soluble', 'I-': 'decomposes', 'SO4^2-': 'soluble', 'CO3^2-': 'insoluble', 'PO4^3-': 'insoluble', 'OH-': 'insoluble', 'S^2-': 'insoluble' },
  'Ag+':  { 'NO3-': 'soluble', 'Cl-': 'insoluble', 'Br-': 'insoluble', 'I-': 'insoluble', 'SO4^2-': 'slightly-soluble', 'CO3^2-': 'insoluble', 'PO4^3-': 'insoluble', 'OH-': 'decomposes', 'S^2-': 'insoluble' },
  'Pb2+': { 'NO3-': 'soluble', 'Cl-': 'slightly-soluble', 'Br-': 'slightly-soluble', 'I-': 'insoluble', 'SO4^2-': 'insoluble', 'CO3^2-': 'insoluble', 'PO4^3-': 'insoluble', 'OH-': 'insoluble', 'S^2-': 'insoluble' },
});
