import { createElement, type ReactNode } from 'react';
import {
  FastSceneView,
  VisualSpotlightEditorial,
} from '../../../src/lib';
import { computeChuanDoVaPinDienHoaDeckData } from './chuan-do-va-pin-dien-hoa.compute';

export function createChuanDoVaPinDienHoaSlides(): ReactNode[] {
  const data = computeChuanDoVaPinDienHoaDeckData();

  return [
    createElement(VisualSpotlightEditorial, {
      key: 'chuan-do-va-pin-dien-hoa-01',
      eyebrow: 'Hóa học · Hóa Ứng dụng (fastappliedchemistry)',
      title: 'Tách mức Trường Tinh thể [Fe(CN)₆]⁴⁻',
      figureNumber: 'Hình UD.1',
      figureCaption: `[Fe(CN)₆]⁴⁻: spin ${data.spinState}, ${data.unpairedElectrons} e độc thân, do CN⁻ tách mức mạnh (Δ₀ > P).`,
      diagramPreset: 'vector-projection',
      visual: createElement(FastSceneView, {
        scene: data.scene as never,
        theme: 'editorial',
      }),
      annotations: [
        {
          id: 'app-cft',
          badge: 'U1',
          title: 'Tách mức t₂g và e_g',
          detail: 'Trường bát diện: 3 orbital t₂g thấp, 2 orbital e_g cao.',
        },
        {
          id: 'app-spin',
          badge: 'U2',
          title: `Trạng thái ${data.spinState} (${data.unpairedElectrons} e độc thân)`,
          detail: '6 electron d ghép đôi ở t₂g nên phức chất nghịch từ.',
        },
      ],
    }),
  ];
}
