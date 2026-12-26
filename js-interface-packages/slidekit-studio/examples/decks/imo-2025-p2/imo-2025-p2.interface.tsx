import { createElement, type ReactNode } from 'react';
import { FastSceneView, VisualSpotlightEditorial } from '../../../src/lib';
import { computeImo2025P2DeckData } from './imo-2025-p2.compute';

export function createImo2025P2Slides(): ReactNode[] {
  const data = computeImo2025P2DeckData();

  return [
    createElement(VisualSpotlightEditorial, {
      key: 'imo-2025-p2-01',
      eyebrow: 'Hình học Olympic · IMO 2025 Bài 2 (fastgeo)',
      title: 'Tiếp tuyến qua Trực tâm H song song AP với Đường tròn (BEF)',
      figureNumber: 'IMO 2025 · P2',
      figureCaption: `Dựng trực tiếp bằng fastgeo: Ω(M, ${data.radii.rOmega}), Γ(N, ${data.radii.rGamma}), MN = ${data.radii.distanceMN}. Kiểm chứng tiếp xúc isTangent(ℓ_H, (BEF)) = ${String(data.isTangentVerified)} (R_(BEF) = ${data.circumradiusBEF}).`,
      diagramPreset: 'vector-projection',
      visual: createElement(FastSceneView, {
        svg: data.svg,
        ariaLabel: 'Hình vẽ bài toán hình học IMO 2025 Bài 2 dựng bằng fastgeo',
        className: 'w-full h-full',
      }),
      annotations: [
        {
          id: 'imo-a1',
          badge: '01',
          title: 'Hai đường tròn Ω(M) & Γ(N)',
          detail: `Cắt nhau tại A(${data.points.A.x}, ${data.points.A.y}) và B(${data.points.B.x}, ${data.points.B.y}); C, M, N, D thẳng hàng.`,
        },
        {
          id: 'imo-a2',
          badge: '02',
          title: 'Tâm ngoại tiếp P của △ACD',
          detail: `Đường thẳng AP cắt lại Ω tại E(${data.points.E.x}, ${data.points.E.y}) và Γ tại F(${data.points.F.x}, ${data.points.F.y}).`,
        },
        {
          id: 'imo-a3',
          badge: '03',
          title: 'Trực tâm H & Tiếp tuyến ℓ_H',
          detail: `H(${data.points.H.x}, ${data.points.H.y}) là trực tâm △PMN; đường thẳng ℓ_H // AP tiếp xúc với (BEF): ${data.isTangentVerified ? 'ĐÚNG' : 'SAI'}.`,
        },
      ],
    }),
  ];
}
