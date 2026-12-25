import type { DomainCatalogItem } from '../../catalog.js';

export const histogramCatalog: DomainCatalogItem = {
  id: 'HistogramView',
  baseName: 'Histogram',
  domain: 'charts',
  domainLabelVi: 'Thống kê & Biểu đồ',
  titleVi: 'Biểu đồ tần số (Histogram)',
  descriptionVi: 'Biểu đồ phân bố tần số theo các khoảng lớp dữ liệu liên tục.',
  computePackages: ['faststats'],
  defaultProps: {
    bins: [
      { label: '0-2', count: 3 },
      { label: '2-4', count: 8 },
      { label: '4-6', count: 14 },
      { label: '6-8', count: 9 },
    ],
  },
  props: [{ name: 'bins', type: 'readonly HistogramBin[]', required: true, description: 'Các khoảng và tần số.' }],
};
