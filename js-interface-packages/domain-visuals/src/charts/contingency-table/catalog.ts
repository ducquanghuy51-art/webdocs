import type { DomainCatalogItem } from '../../catalog.js';

export const contingencyTableCatalog: DomainCatalogItem = {
  id: 'ContingencyTableView',
  baseName: 'ContingencyTable',
  domain: 'charts',
  domainLabelVi: 'Thống kê & Biểu đồ',
  titleVi: 'Bảng tần số chéo (Chi-square)',
  descriptionVi: 'Ma trận tần số quan sát, tổng lề hàng/cột và tần số kỳ vọng.',
  computePackages: ['faststats'],
  defaultProps: { rowLabels: ['Nam', 'Nữ'], columnLabels: ['Đạt', 'Chưa đạt'], counts: [[30, 10], [25, 15]] },
  props: [
    { name: 'rowLabels', type: 'readonly string[]', required: true, description: 'Nhãn các hàng.' },
    { name: 'columnLabels', type: 'readonly string[]', required: true, description: 'Nhãn các cột.' },
    { name: 'counts', type: 'readonly (readonly number[])[]', required: true, description: 'Ma trận tần số quan sát.' },
  ],
};
