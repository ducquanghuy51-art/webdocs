import { createElement, type ReactNode } from 'react';
import {
  FastSceneView,
  VisualSpotlightEditorial,
} from '../../../src/lib';
import { computePhucChatBatDienDeckData } from './phuc-chat-bat-dien.compute';

export function createPhucChatBatDienSlides(): ReactNode[] {
  const data = computePhucChatBatDienDeckData();

  return [
    createElement(VisualSpotlightEditorial, {
      key: 'phuc-chat-bat-dien-01',
      kicker: 'Hóa học · Hóa Vô cơ (fastinorganicchemistry)',
      title: 'Cấu trúc Hình học Phức chất Bát diện',
      figureNumber: 'Hình VC.1',
      caption: `Phức chất ${data.formula} có hình học ${data.geometry} với nguyên tử trung tâm Cu²⁺ liên kết phối trí với 4 phối tử NH₃ và 2 phối tử H₂O.`,
      diagramPreset: 'vector-projection',
      visual: createElement(FastSceneView, {
        scene: data.scene as never,
        style: 'academic-editorial',
      }),
      annotations: [
        {
          id: 'inorg-center',
          code: 'P1',
          title: 'Nguyên tử trung tâm Cu²⁺',
          detail: 'Số phối trí bằng 6, lai hóa sp³d² tạo khung bát diện đều.',
        },
        {
          id: 'inorg-ligands',
          code: 'P2',
          title: 'Phối tử NH₃ & H₂O',
          detail: 'Các phối tử nhường cặp electron chưa liên kết vào orbital trống của ion kim loại chuyển tiếp.',
        },
      ],
    }),
  ];
}
