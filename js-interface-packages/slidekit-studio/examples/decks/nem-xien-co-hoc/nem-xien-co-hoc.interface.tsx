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
      kicker: 'Vật lý · Cơ học (fastmechanicdynamics)',
      title: 'Quỹ đạo Chuyển động Ném xiên',
      figureNumber: 'Hình CH.1',
      caption: `Vật ném với v₀ = ${PROJECTILE_V0} m/s, α = ${PROJECTILE_ANGLE_DEG}°, g = ${PROJECTILE_GRAVITY} m/s² đạt tầm xa L = ${data.range} m và độ cao cực đại H = ${data.maxHeight} m.`,
      diagramPreset: 'vector-projection',
      visual: createElement(FastSceneView, {
        scene: data.scene as never,
        style: 'academic-editorial',
      }),
      annotations: [
        {
          id: 'proj-range',
          code: 'C1',
          title: `Tầm ném xa L = ${data.range} m`,
          detail: `Thời gian bay toàn phần T = ${data.flightTime} s trên mặt phẳng ngang.`,
        },
        {
          id: 'proj-height',
          code: 'C2',
          title: `Độ cao cực đại H = ${data.maxHeight} m`,
          detail: 'Tại đỉnh parabol, thành phần vận tốc theo phương thẳng đứng triệt tiêu.',
        },
      ],
    }),
  ];
}
