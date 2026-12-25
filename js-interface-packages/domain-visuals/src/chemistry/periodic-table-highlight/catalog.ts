import type { DomainCatalogItem } from '../../catalog.js';

export const periodicTableHighlightCatalog: DomainCatalogItem = {
  id: 'PeriodicTableHighlightView',
  baseName: 'PeriodicTableHighlight',
  domain: 'chemistry',
  domainLabelVi: 'Hóa học',
  titleVi: 'Bảng tuần hoàn thu gọn',
  descriptionVi: 'Đánh dấu vị trí các nguyên tố theo chu kỳ và nhóm trên bảng tuần hoàn.',
  computePackages: ['fastgeneralchemistry', 'fastinorganicchemistry'],
  defaultProps: { highlighted: [{ symbol: 'C', atomicNumber: 6, group: 14, period: 2 }] },
  props: [{ name: 'highlighted', type: 'readonly PeriodicHighlightElement[]', required: true, description: 'Nguyên tố cần tô nhấn.' }],
};
