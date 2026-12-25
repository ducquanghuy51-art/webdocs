import { createElement, type ReactNode } from 'react';
import {
  FastSceneView,
  VisualSpotlightEditorial,
} from '../../../src/lib';
import {
  BOHR_MAX_LEVEL,
  INCIDENT_WAVELENGTH_NM,
  computeQuangDienBohrDeckData,
} from './quang-dien-bohr.compute';

export function createQuangDienBohrSlides(): ReactNode[] {
  const data = computeQuangDienBohrDeckData();

  return [
    createElement(VisualSpotlightEditorial, {
      key: 'quang-dien-bohr-01',
      kicker: 'Vật lý · Lượng tử & Nguyên tử (fastnuclearquantum)',
      title: 'Mức Năng lượng Bohr & Hiệu ứng Quang điện',
      figureNumber: 'Hình VL.1',
      caption: `Nguyên tử Hydro (n ≤ ${BOHR_MAX_LEVEL}, E₂ = ${data.bohrEnergyEv} eV, Hα ≈ ${data.hAlphaWavelengthNm} nm) và hiệu ứng quang điện trên Cs ở λ = ${INCIDENT_WAVELENGTH_NM} nm (K_max ≈ ${data.maxKineticEnergyEv} eV).`,
      diagramPreset: 'vector-projection',
      visual: createElement(FastSceneView, {
        scene: data.scene as never,
        style: 'academic-editorial',
      }),
      annotations: [
        {
          id: 'bohr-e2',
          code: 'B1',
          title: `Quỹ đạo dừng n = 2 (E₂ = ${data.bohrEnergyEv} eV)`,
          detail: `Chuyển dời 3 → 2 phát xạ vạch Hα có bước sóng ${data.hAlphaWavelengthNm} nm trong dãy Balmer.`,
        },
        {
          id: 'pe-cs',
          code: 'B2',
          title: `Quang điện trên Cs (A = ${data.workFunctionEv} eV)`,
          detail: `Photon λ = ${INCIDENT_WAVELENGTH_NM} nm gây bức xạ quang điện (${data.photoelectricOccurs ? 'xảy ra' : 'không xảy ra'}) với U_h = ${data.stoppingVoltageV} V.`,
        },
      ],
    }),
  ];
}
