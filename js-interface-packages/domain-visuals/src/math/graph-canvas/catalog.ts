import type { DomainCatalogItem } from '../../catalog.js';

export const graphCanvasCatalog: DomainCatalogItem = {
  id: 'GraphCanvasView',
  baseName: 'GraphCanvas',
  domain: 'math',
  domainLabelVi: 'Toán học',
  titleVi: 'Đồ thị đỉnh & cạnh',
  descriptionVi: 'Trực quan hóa đồ thị có hướng/vô hướng, trọng số cạnh và đường đi.',
  computePackages: ['fastgraph'],
  defaultProps: {
    nodes: [
      { id: 'S', label: 'S', x: 100, y: 120 },
      { id: 'M', label: 'M', x: 260, y: 60 },
      { id: 'T', label: 'T', x: 420, y: 120 },
    ],
    edges: [
      { from: 'S', to: 'M', label: '2' },
      { from: 'M', to: 'T', label: '3' },
      { from: 'S', to: 'T', label: '9' },
    ],
  },
  props: [
    { name: 'nodes', type: 'readonly GraphNodeItem[]', required: true, description: 'Danh sách đỉnh đồ thị.' },
    { name: 'edges', type: 'readonly GraphEdgeItem[]', required: true, description: 'Danh sách cạnh nối.' },
  ],
};
