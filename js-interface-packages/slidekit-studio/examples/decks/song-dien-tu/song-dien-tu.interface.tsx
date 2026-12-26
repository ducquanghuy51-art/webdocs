import { createElement, type ReactNode } from 'react';
import {
  FastSceneView,
  VisualSpotlightEditorial,
} from '../../../src/lib';
import {
  EM_ELECTRIC_AMPLITUDE,
  EM_FREQUENCY_HZ,
  computeSongDienTuDeckData,
} from './song-dien-tu.compute';

export function createSongDienTuSlides(): ReactNode[] {
  const data = computeSongDienTuDeckData();

  return [
    createElement(VisualSpotlightEditorial, {
      key: 'song-dien-tu-01',
      eyebrow: 'Vật lý · Điện từ học (fastelectromagnetics)',
      title: 'Lan truyền Sóng Điện từ Phẳng',
      figureNumber: 'Hình ĐT.1',
      figureCaption: `Sóng điện từ tần số f = ${EM_FREQUENCY_HZ / 1e6} MHz, biên độ điện trường E₀ = ${EM_ELECTRIC_AMPLITUDE} V/m có bước sóng λ ≈ ${data.wavelengthM} m.`,
      diagramPreset: 'vector-projection',
      visual: createElement(FastSceneView, {
        scene: data.scene as never,
        theme: 'editorial',
      }),
      annotations: [
        {
          id: 'em-lambda',
          badge: 'E1',
          title: `Bước sóng λ ≈ ${data.wavelengthM} m`,
          detail: 'Lan truyền trong chân không với vận tốc ánh sáng c ≈ 3×10⁸ m/s.',
        },
        {
          id: 'em-orthogonal',
          badge: 'E2',
          title: 'Vuông pha không gian (E ⊥ B ⊥ v)',
          detail: `Vectơ E và B dao động cùng pha, biên độ từ trường B₀ = ${data.magneticAmplitudeT.toExponential(2)} T.`,
        },
      ],
    }),
  ];
}
