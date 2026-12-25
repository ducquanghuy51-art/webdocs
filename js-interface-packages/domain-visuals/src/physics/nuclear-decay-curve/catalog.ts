import type { DomainCatalogItem } from '../../catalog.js';

export const nuclearDecayCurveCatalog: DomainCatalogItem = {
  id: 'NuclearDecayCurveView',
  baseName: 'NuclearDecayCurve',
  domain: 'physics',
  domainLabelVi: 'Vật lý',
  titleVi: 'Đường cong phân rã phóng xạ',
  descriptionVi: 'Đồ thị số hạt nhân còn lại N(t) = N₀ · 2^(-t/T) theo các chu kỳ bán rã.',
  computePackages: ['fastnuclearquantum'],
  defaultProps: {
    halfLife: 5.27,
    initialAmount: 100,
    unit: '%',
    timeUnit: 'năm',
    maxHalfLives: 4,
  },
  props: [{ name: 'halfLife', type: 'number', required: true, description: 'Chu kỳ bán rã T½.' }],
};
