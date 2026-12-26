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
      eyebrow: 'Vật lý · Lượng tử & Nguyên tử (fastnuclearquantum)',
      title: 'Mức Năng lượng Bohr & Hiệu ứng Quang điện',
      figureNumber: 'Hình VL.1',
      figureCaption: `Các mức năng lượng Bohr của nguyên tử hydro, n từ 1 đến ${BOHR_MAX_LEVEL}.`,
      visual: createElement(FastSceneView, {
        scene: data.scene as never,
        theme: 'editorial',
      }),
      annotations: [
        {
          id: 'bohr-e2',
          badge: 'B1',
          title: `E₂ = ${data.bohrEnergyEv} eV`,
          detail: `Chuyển 3 → 2 phát vạch Hα, λ ≈ ${data.hAlphaWavelengthNm} nm.`,
        },
        {
          id: 'pe-cs',
          badge: 'B2',
          title: `Cs: công thoát ${data.workFunctionEv} eV`,
          detail: `λ = ${INCIDENT_WAVELENGTH_NM} nm: K_max ≈ ${data.maxKineticEnergyEv.toFixed(2)} eV, U_h ≈ ${data.stoppingVoltageV.toFixed(2)} V.`,
        },
      ],
    }),
  ];
}
