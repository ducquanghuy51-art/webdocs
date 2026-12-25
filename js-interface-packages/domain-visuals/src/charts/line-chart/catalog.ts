import type { DomainCatalogItem } from '../../catalog.js';

export const lineChartCatalog: DomainCatalogItem = {
  id: 'LineChartView',
  baseName: 'LineChart',
  domain: 'charts',
  domainLabelVi: 'Thống kê & Biểu đồ',
  titleVi: 'Biểu đồ đường đa chuỗi',
  descriptionVi: 'Biểu đồ đường biểu diễn xu hướng theo thời gian hoặc biến liên tục.',
  computePackages: ['faststats'],
  defaultProps: {
    series: [{ label: 'y(t)', points: [{ x: 0, y: 1 }, { x: 1, y: 2.5 }, { x: 2, y: 4.1 }, { x: 3, y: 6.2 }] }],
  },
  props: [{ name: 'series', type: 'readonly LineChartSeries[]', required: true, description: 'Các chuỗi điểm.' }],
};
