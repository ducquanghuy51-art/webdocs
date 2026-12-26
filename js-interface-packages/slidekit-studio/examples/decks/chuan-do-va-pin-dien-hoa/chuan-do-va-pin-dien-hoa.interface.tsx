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
      figureCaption: `Phức chất [Fe(CN)₆]⁴⁻ có trạng thái spin ${data.spinState} với ${data.unpairedElectrons} electron độc thân do phối tử CN⁻ gây tách mức mạnh (Δ₀ > P).`,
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
          detail: 'Trong trường bát diện, 5 orbital d tách thành 3 orbital t₂g năng lượng thấp và 2 orbital e_g năng lượng cao.',
        },
        {
          id: 'app-spin',
          badge: 'U2',
          title: `Trạng thái ${data.spinState} (${data.unpairedElectrons} e độc thân)`,
          detail: 'Toàn bộ 6 electron d ghép đôi ở phân mức t₂g nên phức chất có tính nghịch từ.',
        },
      ],
    }),
  ];
}
