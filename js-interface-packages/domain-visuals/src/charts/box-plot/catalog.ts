import type { DomainCatalogItem } from '../../catalog.js';

export const boxPlotCatalog: DomainCatalogItem = {
  id: 'BoxPlotView',
  baseName: 'BoxPlot',
  domain: 'charts',
  domainLabelVi: 'Thống kê & Biểu đồ',
  titleVi: 'Biểu đồ hộp (Box Plot)',
  descriptionVi: 'Biểu đồ tứ phân vị (min, Q1, median, Q3, max) cho một hoặc nhiều nhóm.',
  computePackages: ['faststats'],
  defaultProps: {
    groups: [
      { label: 'Lớp A', min: 4, q1: 6, median: 7.5, q3: 8.5, max: 10 },
      { label: 'Lớp B', min: 3, q1: 5.5, median: 7, q3: 8, max: 9.5 },
    ],
  },
  props: [{ name: 'groups', type: 'readonly BoxPlotGroup[]', required: true, description: 'Các nhóm tứ phân vị.' }],
};
