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
import { renderSvg } from 'fastnuclearquantum/svg';

export const BOHR_MAX_LEVEL = 5;
export const INCIDENT_WAVELENGTH_NM = 300;

export function computeQuangDienBohrDeckData() {
  const atomN2 = createAtomBohr('H_n2', { atomicNumberZ: 1, levelN: 2 });
  const bohrState = computeBohrState(atomN2);
  const hAlpha = computeSpectralTransition(1, 3, 2);

  const cs = METAL_WORK_FUNCTIONS['Cs'];
  const cell = createPhotocell('cell_Cs', {
    material: cs.name,
    workFunctionEv: cs.workFunctionEv,
    quantumEfficiency: 0.02,
  });
  const photon = createPhoton('uv_300', { wavelengthNm: INCIDENT_WAVELENGTH_NM });
  const photoelectric = computePhotoelectricEffect(cell, photon);

  const scene = buildBohrEnergyScene({
    atomicNumberZ: 1,
    maxLevelN: BOHR_MAX_LEVEL,
    theme: 'sgk-vietnam',
    // 16:9 như khung hình của slide, nếu cao hơn thì tiêu đề trong hình bị cắt.
    width: 480,
    height: 280,
  });
  const svg = renderSvg(scene, { background: null });

  return {
    bohrEnergyEv: Number(bohrState.energyEv.toFixed(3)),
    hAlphaWavelengthNm: Number(hAlpha.wavelengthNm.toFixed(2)),
    photoelectricOccurs: photoelectric.occurs,
    workFunctionEv: cs.workFunctionEv,
    maxKineticEnergyEv: Number(photoelectric.maxKineticEnergyEv.toFixed(4)),
    stoppingVoltageV: Number(photoelectric.stoppingVoltageV.toFixed(4)),
    scene,
    svg,
  };
}
