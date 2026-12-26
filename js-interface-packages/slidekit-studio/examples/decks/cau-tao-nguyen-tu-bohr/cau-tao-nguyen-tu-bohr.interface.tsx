import { createElement, type ReactNode } from 'react';
import { FastSceneView, VisualSpotlightEditorial } from '../../../src/lib';
import {
  ATOMIC_NUMBER_Z,
  computeCauTaoNguyenTuBohrDeckData,
} from './cau-tao-nguyen-tu-bohr.compute';

export function createCauTaoNguyenTuBohrSlides(): ReactNode[] {
  const data = computeCauTaoNguyenTuBohrDeckData();

  return [
    createElement(VisualSpotlightEditorial, {
      key: 'cau-tao-nguyen-tu-bohr-01',
      eyebrow: 'Hóa học · Cấu tạo Nguyên tử (fastgeneralchemistry)',
      title: `Cấu hình electron và mô hình Bohr: ${data.symbol} (Z = ${ATOMIC_NUMBER_Z})`,
      figureNumber: 'Hình HH.1',
      figureCaption: `Electron phân bố trên các lớp của ${data.symbol}: 2, 8, 2.`,
      visual: createElement(FastSceneView, {
        scene: data.scene as never,
        theme: 'editorial',
      }),
      annotations: [
        {
          id: 'chem-config',
          badge: 'H1',
          title: `Cấu hình: ${data.condensedConfig}`,
          detail: `${data.valenceElectrons} electron lớp ngoài cùng, nguyên tố khối ${data.block}.`,
        },
        {
          id: 'chem-periodic',
          badge: 'H2',
          title: `Chu kì ${data.period}, nhóm IIA`,
          detail: 'Ba lớp electron; dễ nhường 2e để thành ion Mg²⁺.',
        },
      ],
    }),
  ];
}
