import type { DomainCatalogItem } from '../../catalog.js';

export const geometryCanvasCatalog: DomainCatalogItem = {
  id: 'GeometryCanvasView',
  baseName: 'GeometryCanvas',
  domain: 'math',
  domainLabelVi: 'Toán học',
  titleVi: 'Khung hình học phẳng',
  descriptionVi: 'Dựng điểm, đoạn thẳng và đường tròn hình học Euclid trên mặt phẳng.',
  computePackages: ['fastgeo'],
  defaultProps: {
    points: [
      { id: 'A', x: 0, y: 0, label: 'A' },
      { id: 'B', x: 4, y: 0, label: 'B' },
      { id: 'C', x: 2, y: 3, label: 'C' },
    ],
    segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }],
  },
  props: [
    { name: 'points', type: 'readonly GeometryPoint[]', required: true, description: 'Các điểm hình học có tọa độ.' },
    { name: 'segments', type: 'readonly { from: string; to: string }[]', required: false, description: 'Các đoạn nối.' },
    { name: 'circles', type: 'readonly { cx: number; cy: number; r: number }[]', required: false, description: 'Các đường tròn.' },
  ],
};
