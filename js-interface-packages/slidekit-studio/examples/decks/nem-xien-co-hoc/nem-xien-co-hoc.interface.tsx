import { createElement, type ReactNode } from 'react';
import {
  FastSceneView,
  VisualSpotlightEditorial,
} from '../../../src/lib';
import {
  PROJECTILE_ANGLE_DEG,
  PROJECTILE_GRAVITY,
  PROJECTILE_V0,
  computeNemXienCoHocDeckData,
} from './nem-xien-co-hoc.compute';

export function createNemXienCoHocSlides(): ReactNode[] {
  const data = computeNemXienCoHocDeckData();

  return [
    createElement(VisualSpotlightEditorial, {
      key: 'nem-xien-co-hoc-01',
      eyebrow: 'Vật lý · Cơ học (fastmechanicdynamics)',
      title: 'Quỹ đạo Chuyển động Ném xiên',
      figureNumber: 'Hình CH.1',
      figureCaption: `v₀ = ${PROJECTILE_V0} m/s, α = ${PROJECTILE_ANGLE_DEG}°, g = ${PROJECTILE_GRAVITY} m/s²: tầm xa L = ${data.range} m, độ cao H = ${data.maxHeight} m.`,
      diagramPreset: 'vector-projection',
      visual: createElement(FastSceneView, {
        scene: data.scene as never,
        theme: 'editorial',
      }),
      annotations: [
        {
          id: 'proj-range',
          badge: 'C1',
          title: `Tầm ném xa L = ${data.range} m`,
          detail: `Thời gian bay toàn phần T = ${data.flightTime} s trên mặt phẳng ngang.`,
        },
        {
          id: 'proj-height',
          badge: 'C2',
          title: `Độ cao cực đại H = ${data.maxHeight} m`,
          detail: 'Ở đỉnh parabol, vận tốc theo phương đứng bằng không.',
        },
      ],
    }),
  ];
}
