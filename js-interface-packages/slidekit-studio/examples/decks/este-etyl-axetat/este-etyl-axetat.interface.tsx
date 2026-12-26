import { createElement, type ReactNode } from 'react';
import {
  FastSceneView,
  VisualSpotlightEditorial,
} from '../../../src/lib';
import { computeEsteEtylAxetatDeckData } from './este-etyl-axetat.compute';

export function createEsteEtylAxetatSlides(): ReactNode[] {
  const data = computeEsteEtylAxetatDeckData();

  return [
    createElement(VisualSpotlightEditorial, {
      key: 'este-etyl-axetat-01',
      eyebrow: 'Hóa học · Hóa Hữu cơ (fastorganicchemistry)',
      title: 'Cấu tạo Phân tử Este Ethyl Acetate',
      figureNumber: 'Hình HC.1',
      figureCaption: `Phân tử ${data.iupacName} (M = ${data.molarMass} g/mol) chứa nhóm chức este -COO- đặc trưng.`,
      diagramPreset: 'vector-projection',
      visual: createElement(FastSceneView, {
        scene: data.scene as never,
        theme: 'editorial',
      }),
      annotations: [
        {
          id: 'org-ester',
          badge: 'H1',
          title: 'Nhóm chức Este (-COO-)',
          detail: 'Liên kết đôi C=O và liên kết đơn C-O-C quyết định tính chất thủy phân trong môi trường axit/kiềm.',
        },
        {
          id: 'org-mass',
          badge: 'H2',
          title: `Phân tử khối M = ${data.molarMass} g/mol`,
          detail: `Danh pháp IUPAC: ${data.iupacName}, công thức phân tử C₄H₈O₂.`,
        },
      ],
    }),
  ];
}
