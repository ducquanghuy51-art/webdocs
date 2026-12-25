import type { DomainCatalogItem } from '../../catalog.js';

export const titrationBenchCatalog: DomainCatalogItem = {
  id: 'TitrationBenchView',
  baseName: 'TitrationBench',
  domain: 'chemistry',
  domainLabelVi: 'Hóa học',
  titleVi: 'Đường cong chuẩn độ pH',
  descriptionVi: 'Đồ thị pH theo thể tích dung dịch chuẩn kèm điểm tương đương.',
  computePackages: ['fastappliedchemistry'],
  defaultProps: {
    points: [
      { volumeMl: 0, ph: 1.0 },
      { volumeMl: 12.5, ph: 2.2 },
      { volumeMl: 25.0, ph: 7.0 },
      { volumeMl: 35.0, ph: 12.0 },
    ],
    equivalencePoint: { volumeMl: 25.0, ph: 7.0 },
  },
  props: [{ name: 'points', type: 'readonly TitrationPoint[]', required: true, description: 'Chuỗi điểm (V, pH).' }],
};
