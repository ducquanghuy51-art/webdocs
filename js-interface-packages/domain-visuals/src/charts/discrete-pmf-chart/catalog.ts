import type { DomainCatalogItem } from '../../catalog.js';

export const discretePMFChartCatalog: DomainCatalogItem = {
  id: 'DiscretePMFChartView',
  baseName: 'DiscretePMFChart',
  domain: 'charts',
  domainLabelVi: 'Thống kê & Biểu đồ',
  titleVi: 'Hàm khối xác suất (PMF)',
  descriptionVi: 'Biểu đồ lollipop xác suất biến ngẫu nhiên rời rạc kèm đường tích lũy CDF.',
  computePackages: ['faststats'],
  defaultProps: {
    highlightKs: [2],
    showCumulative: true,
    points: [
      { k: 0, probability: 0.1 },
      { k: 1, probability: 0.3 },
      { k: 2, probability: 0.4 },
      { k: 3, probability: 0.2 },
    ],
  },
  props: [{ name: 'points', type: 'readonly PmfPoint[]', required: true, description: 'Các giá trị k và P(X=k).' }],
};
