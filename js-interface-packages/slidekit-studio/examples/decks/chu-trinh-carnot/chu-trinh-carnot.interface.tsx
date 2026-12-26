import { createElement, type ReactNode } from 'react';
import {
  FastSceneView,
  VisualSpotlightEditorial,
} from '../../../src/lib';
import {
  CARNOT_TC_K,
  CARNOT_TH_K,
  computeChuTrinhCarnotDeckData,
} from './chu-trinh-carnot.compute';

export function createChuTrinhCarnotSlides(): ReactNode[] {
  const data = computeChuTrinhCarnotDeckData();

  return [
    createElement(VisualSpotlightEditorial, {
      key: 'chu-trinh-carnot-01',
      eyebrow: 'Vật lý · Nhiệt động lực học (fastthermodynamics)',
      title: 'Chu trình Carnot trên Giản đồ P-V',
      figureNumber: 'Hình ND.1',
      figureCaption: `Động cơ Carnot làm việc giữa hai nguồn nhiệt T_H = ${CARNOT_TH_K} K và T_C = ${CARNOT_TC_K} K có hiệu suất η = ${(data.efficiency * 100).toFixed(1)}% và công sinh ra A = ${data.netWorkJ} J.`,
      diagramPreset: 'vector-projection',
      visual: createElement(FastSceneView, {
        scene: data.scene as never,
        theme: 'editorial',
      }),
      annotations: [
        {
          id: 'carnot-eff',
          badge: 'N1',
          title: `Hiệu suất lý tưởng η = ${(data.efficiency * 100).toFixed(1)}%`,
          detail: 'Phụ thuộc duy nhất vào tỉ số nhiệt độ tuyệt đối 1 - T_C / T_H.',
        },
        {
          id: 'carnot-work',
          badge: 'N2',
          title: `Công cơ học A = ${data.netWorkJ} J`,
          detail: 'Tương ứng với diện tích hình kín giới hạn bởi 2 đường đẳng nhiệt và 2 đường đoạn nhiệt.',
        },
      ],
    }),
  ];
}
