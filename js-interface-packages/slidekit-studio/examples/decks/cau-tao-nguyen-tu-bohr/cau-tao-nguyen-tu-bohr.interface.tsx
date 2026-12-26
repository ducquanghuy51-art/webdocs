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
      title: `Cấu hình Electron & Mô hình Bohr: ${data.symbol} (Z = ${ATOMIC_NUMBER_Z})`,
      figureNumber: 'Hình HH.1',
      figureCaption: `Nguyên tố ${data.symbol} (Z = ${ATOMIC_NUMBER_Z}): ${data.condensedConfig}, Chu kỳ ${data.period}, Nhóm ${data.group}, Khối ${data.block}.`,
      diagramPreset: 'vector-projection',
      visual: createElement(FastSceneView, {
        scene: data.scene as never,
        theme: 'editorial',
      }),
      annotations: [
        {
          id: 'chem-config',
          badge: 'H1',
          title: `Cấu hình thu gọn: ${data.condensedConfig}`,
          detail: `Số electron lớp ngoài cùng: ${data.valenceElectrons}e (khối ${data.block}).`,
        },
        {
          id: 'chem-periodic',
          badge: 'H2',
          title: `Vị trí Bảng tuần hoàn: Chu kỳ ${data.period}, Nhóm ${data.group}`,
          detail: `Dựng trực tiếp từ computeElectronConfiguration(${ATOMIC_NUMBER_Z}) và buildBohrAtomScene(${ATOMIC_NUMBER_Z}).`,
        },
      ],
    }),
  ];
}
