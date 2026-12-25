import type { DomainCatalogItem } from '../../catalog.js';

export const bohrAtomCatalog: DomainCatalogItem = {
  id: 'BohrAtomView',
  baseName: 'BohrAtom',
  domain: 'chemistry',
  domainLabelVi: 'Hóa học',
  titleVi: 'Mô hình nguyên tử Bohr',
  descriptionVi: 'Hiển thị hạt nhân và phân bố electron trên các lớp vỏ K, L, M, N.',
  computePackages: ['fastgeneralchemistry'],
  defaultProps: { symbol: 'C', atomicNumber: 6, shells: [2, 4] },
  props: [
    { name: 'symbol', type: 'string', required: true, description: 'Ký hiệu nguyên tố.' },
    { name: 'atomicNumber', type: 'number', required: true, description: 'Số hiệu nguyên tử Z.' },
    { name: 'shells', type: 'readonly number[]', required: true, description: 'Số electron từng lớp.' },
  ],
};
