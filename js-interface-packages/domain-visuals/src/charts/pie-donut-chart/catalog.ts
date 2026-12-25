import type { DomainCatalogItem } from '../../catalog.js';

export const pieDonutChartCatalog: DomainCatalogItem = {
  id: 'PieDonutChartView',
  baseName: 'PieDonutChart',
  domain: 'charts',
  domainLabelVi: 'Biểu đồ & Thống kê',
  titleVi: 'Biểu đồ tròn / Vành khuyên (Donut)',
  descriptionVi: 'Biểu diễn cơ cấu tỷ trọng phần trăm của các thành phần.',
  computePackages: ['faststats'],
  defaultProps: {
    slices: [
      { label: 'Toán', value: 42 },
      { label: 'Vật lý', value: 28 },
      { label: 'Hóa học', value: 18 },
      { label: 'Tin học', value: 12 },
    ],
    centerLabel: '100%',
  },
  props: [{ name: 'slices', type: 'readonly PieDonutSlice[]', required: true, description: 'Các lát cắt dữ liệu.' }],
};
