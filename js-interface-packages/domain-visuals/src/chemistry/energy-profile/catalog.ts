import type { DomainCatalogItem } from '../../catalog.js';

export const energyProfileCatalog: DomainCatalogItem = {
  id: 'EnergyProfileView',
  baseName: 'EnergyProfile',
  domain: 'chemistry',
  domainLabelVi: 'Hóa học',
  titleVi: 'Giản đồ năng lượng phản ứng',
  descriptionVi: 'Biến thiên enthalpy ΔH và năng lượng hoạt hóa Ea của phản ứng hóa học.',
  computePackages: ['fastgeneralchemistry', 'fastappliedchemistry'],
  defaultProps: { reactantsEnergy: 40, activationEnergy: 85, productsEnergy: 20 },
  props: [
    { name: 'reactantsEnergy', type: 'number', required: true, description: 'Năng lượng chất đầu.' },
    { name: 'activationEnergy', type: 'number', required: true, description: 'Năng lượng hoạt hóa.' },
    { name: 'productsEnergy', type: 'number', required: true, description: 'Năng lượng sản phẩm.' },
  ],
};
