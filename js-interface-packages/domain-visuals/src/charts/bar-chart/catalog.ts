import type { DomainCatalogItem } from '../../catalog.js';

export const barChartCatalog: DomainCatalogItem = {
  id: 'BarChartView',
  baseName: 'BarChart',
  domain: 'charts',
  domainLabelVi: 'Thống kê & Biểu đồ',
  titleVi: 'Biểu đồ cột',
  descriptionVi: 'Biểu đồ cột đứng so sánh giá trị rời rạc giữa các hạng mục.',
  computePackages: ['faststats'],
  defaultProps: {
    bars: [{ label: 'Q1', value: 42 }, { label: 'Q2', value: 68 }, { label: 'Q3', value: 55 }],
  },
  props: [{ name: 'bars', type: 'readonly BarChartItem[]', required: true, description: 'Các cột dữ liệu.' }],
};
