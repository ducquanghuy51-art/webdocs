import { createElement, type ReactNode } from 'react';
import { FastSceneView, VisualSpotlightEditorial } from '../../../src/lib';
import { computeImo2025P2DeckData } from './imo-2025-p2.compute';

export function createImo2025P2Slides(): ReactNode[] {
  const data = computeImo2025P2DeckData();

  return [
    createElement(VisualSpotlightEditorial, {
      key: 'imo-2025-p2-01',
      eyebrow: 'Hình học Olympic · IMO 2025 Bài 2 (fastgeo)',
      title: 'Đường thẳng qua H song song AP tiếp xúc (BEF)',
      figureNumber: 'IMO 2025',
      figureCaption: `Ω(M; ${data.radii.rOmega}), Γ(N; ${data.radii.rGamma}), MN = ${data.radii.distanceMN}: một trường hợp dựng bằng fastgeo.`,
      visual: createElement(FastSceneView, {
        svg: data.svg,
        ariaLabel: 'Hai đường tròn Ω, Γ, đường tròn (BEF) và tiếp tuyến qua trực tâm H',
      }),
      annotations: [
        {
          id: 'imo-a1',
          badge: '01',
          title: 'Hai đường tròn Ω, Γ',
          detail: 'Cắt tại A, B; C, M, N, D thẳng hàng theo thứ tự.',
        },
        {
          id: 'imo-a2',
          badge: '02',
          title: 'P: tâm (ACD)',
          detail: 'AP cắt lại Ω tại E và cắt lại Γ tại F.',
        },
        {
          id: 'imo-a3',
          badge: '03',
          title: 'Cần chứng minh',
          detail: 'Đường qua trực tâm H của △PMN, song song AP, tiếp xúc (BEF).',
          emphasis: true,
        },
      ],
    }),
  ];
}
