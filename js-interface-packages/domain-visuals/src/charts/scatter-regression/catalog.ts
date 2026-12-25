import type { DomainCatalogItem } from '../../catalog.js';

export const scatterRegressionCatalog: DomainCatalogItem = {
  id: 'ScatterRegressionView',
  baseName: 'ScatterRegression',
  domain: 'charts',
  domainLabelVi: 'Thống kê & Biểu đồ',
  titleVi: 'Biểu đồ phân tán & Hồi quy',
  descriptionVi: 'Biểu đồ điểm (x, y) kèm đường hồi quy tuyến tính và hệ số R².',
  computePackages: ['faststats'],
  defaultProps: {
    points: [{ x: 1, y: 2.1 }, { x: 2, y: 3.9 }, { x: 3, y: 6.2 }, { x: 4, y: 8.0 }],
    slope: 1.98,
    intercept: 0.1,
    rSquared: 0.996,
  },
  props: [
    { name: 'points', type: 'readonly ScatterPoint[]', required: true, description: 'Tập điểm quan sát.' },
    { name: 'slope', type: 'number', required: false, description: 'Hệ số góc hồi quy.' },
    { name: 'intercept', type: 'number', required: false, description: 'Tung độ gốc hồi quy.' },
  ],
};
