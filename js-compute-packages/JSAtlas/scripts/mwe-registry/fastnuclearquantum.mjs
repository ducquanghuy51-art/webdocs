export const FASTNUCLEARQUANTUM_MWES = {
  "configureGlobal": {
    "exampleCode": "import { configureGlobal, getGlobalSetup } from 'fastnuclearquantum';\nconst { theme, tolerance } = getGlobalSetup();\nconst applied = configureGlobal({ theme: 'exam-universal', tolerance: 1e-6 });\nconst result = { theme: applied.theme, tolerance: applied.tolerance };\nconfigureGlobal({ theme, tolerance });\nreturn result;",
  },
  "getGlobalSetup": {
    "exampleCode": "import { getGlobalSetup } from 'fastnuclearquantum';\nconst { locale, theme, tolerance } = getGlobalSetup();\nreturn { locale, theme, tolerance };",
  },
  "FastNuclearQuantumError": {
    "exampleCode": "import { FastNuclearQuantumError } from 'fastnuclearquantum/errors';\nconst error = new FastNuclearQuantumError('INVALID_INPUT', 'demo', 'Khối lượng phải dương', { field: 'mass' });\nreturn { name: error.name, code: error.code, operation: error.operation, message: error.message };",
  },
  createPhotocell: {
    title: 'Khởi tạo tế bào quang điện & tính hiệu ứng quang điện',
    summary: 'Tạo tế bào quang điện với công thoát kim loại, tạo photon và tính động năng cực đại electron quang điện.',
    signature: 'createPhotocell(id: Identifier, options: PhotocellOptions): Photocell',
    exampleCode: `import { createPhotocell, createPhoton, computePhotoelectricEffect, METAL_WORK_FUNCTIONS } from 'fastnuclearquantum';

const cs = METAL_WORK_FUNCTIONS['Cs'];
const cell = createPhotocell('cell_Cs', {
  material: cs.name,
  workFunctionEv: cs.workFunctionEv,
  quantumEfficiency: 0.02,
});
const uv = createPhoton('uv_300', { wavelengthNm: 300 });
const result = computePhotoelectricEffect(cell, uv);
return { occurs: result.occurs, maxKineticEnergyEv: Number(result.maxKineticEnergyEv.toFixed(4)) };`,
  },

  computeBohrState: {
    title: 'Trạng thái dừng Bohr & chuyển dời quang phổ',
    summary: 'Tính năng lượng, bán kính quỹ đạo dừng Bohr và bước sóng vạch quang phổ H-alpha (3 -> 2).',
    signature: 'computeBohrState(atom: AtomBohr): BohrStateResult',
    exampleCode: `import { createAtomBohr, computeBohrState, computeSpectralTransition } from 'fastnuclearquantum';

const h2 = createAtomBohr('H_n2', { atomicNumberZ: 1, levelN: 2 });
const state = computeBohrState(h2);
const hAlpha = computeSpectralTransition(1, 3, 2);
return { energyEv: Number(state.energyEv.toFixed(2)), hAlphaNm: Number(hAlpha.wavelengthNm.toFixed(1)) };`,
    scenarios: [
      {
        id: 'compute',
        label: 'Tính mức n=2 và vạch H-alpha',
        kind: 'compute',
        code: `import { createAtomBohr, computeBohrState, computeSpectralTransition } from 'fastnuclearquantum';

const h2 = createAtomBohr('H_n2', { atomicNumberZ: 1, levelN: 2 });
const state = computeBohrState(h2);
const hAlpha = computeSpectralTransition(1, 3, 2);
return { energyEv: Number(state.energyEv.toFixed(2)), hAlphaNm: Number(hAlpha.wavelengthNm.toFixed(1)) };`,
        expectedOutput: 'energyEv: -3.4 eV, hAlphaNm ≈ 656.1 nm (đỏ)',
      },
      {
        id: 'visual',
        label: 'Vẽ 3 quỹ đạo dừng Bohr đầu tiên (SVG)',
        kind: 'visual',
        code: `import { createAtomBohr, computeBohrState } from 'fastnuclearquantum';
import { createSceneBuilder } from 'fastnuclearquantum/ir';
import { renderSvg } from 'fastnuclearquantum/svg';

const radii = [1, 2, 3].map((n) => computeBohrState(createAtomBohr('H' + n, { atomicNumberZ: 1, levelN: n })).radiusMeters * 1e10);
const builder = createSceneBuilder({ width: 320, height: 320, theme: 'sgk-vietnam' })
  .setViewport({ x: [-6, 6], y: [-6, 6] })
  .addCircle({ id: 'nucleus', center: [0, 0], radiusPx: 6, fill: '#dc2626' });
radii.forEach((r, idx) => builder.addCircle({ id: 'orbit_' + idx, center: [0, 0], radiusPx: Math.round(r * 20), stroke: '#2563eb', width: 1.5 }));
const scene = builder.build();
const svg = renderSvg(scene);
return { svg, scene, radiiAngstrom: radii.map((r) => Number(r.toFixed(2))) };`,
        expectedOutput: 'SVG 3 vòng quỹ đạo Bohr tỉ lệ n² (0.53 Å, 2.12 Å, 4.76 Å)',
      },
      {
        id: 'edge',
        label: 'Ion giống Hydro He+ (Z=2)',
        kind: 'edge',
        code: `import { createAtomBohr, computeBohrState } from 'fastnuclearquantum';

const he1 = createAtomBohr('He_n1', { atomicNumberZ: 2, levelN: 1 });
const state = computeBohrState(he1);
return { energyEv: Number(state.energyEv.toFixed(2)) };`,
        expectedOutput: 'energyEv: -54.4 eV (gấp Z² = 4 lần nguyên tử H)',
      },
    ],
  },

  computeBindingEnergy: {
    title: 'Độ hụt khối & năng lượng liên kết hạt nhân',
    summary: 'Khởi tạo hạt nhân He-4 từ bảng đồng vị chuẩn và tính năng lượng liên kết toàn phần.',
    signature: 'computeBindingEnergy(nucleus: Nucleus): BindingEnergyResult',
    exampleCode: `import { createNucleus, computeBindingEnergy, NUCLIDE_PRESETS } from 'fastnuclearquantum';

const pHe = NUCLIDE_PRESETS['He-4'];
const he4 = createNucleus('He4', {
  symbol: pHe.symbol,
  atomicNumberZ: pHe.atomicNumberZ,
  massNumberA: pHe.massNumberA,
  restMassU: pHe.restMassU,
});
const be = computeBindingEnergy(he4);
return { bindingEnergyMeV: Number(be.bindingEnergyMeV.toFixed(2)) };`,
  },

  computeRadioactiveDecay: {
    title: 'Định luật phóng xạ & tỉ lệ đồng vị',
    summary: 'Tính phần khối lượng còn lại của mẫu C-14 sau 2 chu kỳ bán rã.',
    signature: 'computeRadioactiveDecay(sample: RadioactiveSample, elapsedTimeS: number): RadioactiveDecayResult',
    exampleCode: `import { createRadioactiveSample, computeRadioactiveDecay, PHYSICS_CONSTANTS } from 'fastnuclearquantum';

const halfLifeS = 5730 * PHYSICS_CONSTANTS.year_s;
const sample = createRadioactiveSample('c14_sample', {
  isotope: 'C-14',
  atomicNumberZ: 6,
  massNumberA: 14,
  halfLifeS,
  initialMassG: 10,
});
const after2T = computeRadioactiveDecay(sample, 2 * halfLifeS);
return { fractionRemaining: Number(after2T.fractionRemaining.toFixed(2)) };`,
  },

  buildBohrEnergyScene: {
    title: 'Dựng SceneIR mức năng lượng Bohr & render SVG',
    summary: 'Tạo SceneIR các mức năng lượng nguyên tử Hydro theo mẫu Bohr và xuất SVG.',
    signature: 'buildBohrEnergyScene(input?: BuildBohrEnergySceneInput): SceneIR',
    exampleCode: `import { buildBohrEnergyScene } from 'fastnuclearquantum/ir';
import { renderSvg } from 'fastnuclearquantum/svg';

const scene = buildBohrEnergyScene({ atomicNumberZ: 1, maxLevelN: 5, theme: 'sgk-vietnam' });
return { svg: renderSvg(scene) };`,
  },

  buildPhotoelectricScene: {
    title: 'Dựng SceneIR hiệu ứng quang điện & render SVG',
    summary: 'Tạo SceneIR đồ thị động năng cực đại theo tần số ánh sáng kích thích và xuất SVG.',
    signature: 'buildPhotoelectricScene(input: BuildPhotoelectricSceneInput): SceneIR',
    exampleCode: `import { createPhotocell, createPhoton } from 'fastnuclearquantum';
import { buildPhotoelectricScene } from 'fastnuclearquantum/ir';
import { renderSvg } from 'fastnuclearquantum/svg';

const cell = createPhotocell('cell_K', { material: 'K', workFunctionEv: 2.29 });
const ph = createPhoton('ph_400', { wavelengthNm: 400 });
const scene = buildPhotoelectricScene({ photocell: cell, photon: ph, mode: 'kinetic-frequency' });
return { svg: renderSvg(scene) };`,
  },
};
