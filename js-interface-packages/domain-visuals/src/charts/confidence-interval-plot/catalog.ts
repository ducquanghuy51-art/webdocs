import type { DomainCatalogItem } from '../../catalog.js';

export const confidenceIntervalPlotCatalog: DomainCatalogItem = {
  id: 'ConfidenceIntervalPlotView',
  baseName: 'ConfidenceIntervalPlot',
  domain: 'charts',
  domainLabelVi: 'Thống kê & Biểu đồ',
  titleVi: 'Biểu đồ khoảng tin cậy',
  descriptionVi: 'Forest plot hiển thị ước lượng điểm, biên khoảng tin cậy và giá trị tham chiếu.',
  computePackages: ['faststats'],
  defaultProps: {
    referenceValue: 0,
    intervals: [
      { label: 'Nhóm A', estimate: 1.2, lower: 0.4, upper: 2.0 },
      { label: 'Nhóm B', estimate: -0.3, lower: -1.1, upper: 0.5 },
    ],
  },
  props: [
    { name: 'intervals', type: 'readonly ConfidenceIntervalItem[]', required: true, description: 'Danh sách khoảng tin cậy.' },
    { name: 'referenceValue', type: 'number', required: false, description: 'Giá trị tham chiếu H₀.' },
  ],
};
