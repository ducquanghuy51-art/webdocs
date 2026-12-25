import type { DomainCatalogItem } from '../../catalog.js';

export const heatmapMatrixCatalog: DomainCatalogItem = {
  id: 'HeatmapMatrixView',
  baseName: 'HeatmapMatrix',
  domain: 'charts',
  domainLabelVi: 'Biểu đồ & Thống kê',
  titleVi: 'Bản đồ nhiệt ma trận (Heatmap)',
  descriptionVi: 'Hiển thị ma trận tương quan hoặc cường độ giá trị 2D theo thang màu.',
  computePackages: ['faststats'],
  defaultProps: {
    rowLabels: ['X1', 'X2', 'X3'],
    columnLabels: ['X1', 'X2', 'X3'],
    values: [
      [1, 0.78, -0.35],
      [0.78, 1, -0.18],
      [-0.35, -0.18, 1],
    ],
  },
  props: [
    { name: 'rowLabels', type: 'readonly string[]', required: true, description: 'Nhãn hàng.' },
    { name: 'columnLabels', type: 'readonly string[]', required: true, description: 'Nhãn cột.' },
    { name: 'values', type: 'readonly (readonly number[])[]', required: true, description: 'Ma trận số liệu.' },
  ],
};
