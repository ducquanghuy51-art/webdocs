import type { DomainCatalogItem } from '../../catalog.js';

export const summaryStatsPanelCatalog: DomainCatalogItem = {
  id: 'SummaryStatsPanelView',
  baseName: 'SummaryStatsPanel',
  domain: 'charts',
  domainLabelVi: 'Thống kê & Biểu đồ',
  titleVi: 'Bảng chỉ số thống kê mô tả',
  descriptionVi: 'Lưới thẻ tóm tắt các chỉ số mẫu (n, trung bình, độ lệch chuẩn, phương sai...).',
  computePackages: ['faststats'],
  defaultProps: {
    stats: [
      { label: 'n', value: 30 },
      { label: 'Trung bình', value: 4.25 },
      { label: 'Độ lệch chuẩn', value: 1.2 },
    ],
  },
  props: [{ name: 'stats', type: 'readonly SummaryStatItem[]', required: true, description: 'Danh sách chỉ số.' }],
};
