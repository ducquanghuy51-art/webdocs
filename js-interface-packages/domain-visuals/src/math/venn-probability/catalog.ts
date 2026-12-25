import type { DomainCatalogItem } from '../../catalog.js';

export const vennProbabilityCatalog: DomainCatalogItem = {
  id: 'VennProbabilityView',
  baseName: 'VennProbability',
  domain: 'math',
  domainLabelVi: 'Toán học',
  titleVi: 'Biểu đồ Venn xác suất',
  descriptionVi: 'Minh họa quan hệ hợp, giao và phần bù giữa các biến cố trên không gian mẫu Ω.',
  computePackages: ['faststats'],
  defaultProps: {
    sets: [
      { label: 'A', value: 'P(A)=0.5' },
      { label: 'B', value: 'P(B)=0.4' },
    ],
    intersectionLabel: 'P(A∩B)=0.15',
  },
  props: [{ name: 'sets', type: 'readonly VennSetSpec[]', required: true, description: 'Danh sách tập hợp (2 hoặc 3).' }],
};
