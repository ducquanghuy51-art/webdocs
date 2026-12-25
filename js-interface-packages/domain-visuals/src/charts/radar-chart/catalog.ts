import type { DomainCatalogItem } from '../../catalog.js';

export const radarChartCatalog: DomainCatalogItem = {
  id: 'RadarChartView',
  baseName: 'RadarChart',
  domain: 'charts',
  domainLabelVi: 'Biểu đồ & Thống kê',
  titleVi: 'Biểu đồ mạng nhện (Radar)',
  descriptionVi: 'So sánh đa tiêu chí trên các trục đồng tâm.',
  computePackages: ['faststats'],
  defaultProps: {
    axes: ['Tốc độ', 'Độ chính xác', 'Bộ nhớ', 'Ổn định', 'Mở rộng'],
    series: [
      { label: 'Thuật toán A', values: [88, 92, 74, 90, 82] },
      { label: 'Thuật toán B', values: [72, 80, 91, 78, 86] },
    ],
    maxValue: 100,
  },
  props: [
    { name: 'axes', type: 'readonly string[]', required: true, description: 'Tên các trục chỉ số.' },
    { name: 'series', type: 'readonly RadarSeriesSpec[]', required: true, description: 'Các chuỗi dữ liệu so sánh.' },
  ],
};
