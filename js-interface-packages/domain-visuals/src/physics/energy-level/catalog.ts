import type { DomainCatalogItem } from '../../catalog.js';

export const energyLevelCatalog: DomainCatalogItem = {
  id: 'EnergyLevelView',
  baseName: 'EnergyLevel',
  domain: 'physics',
  domainLabelVi: 'Vật lý',
  titleVi: 'Giản đồ mức năng lượng lượng tử',
  descriptionVi: 'Các mức năng lượng dừng và chuyển dời bức xạ/hấp thụ photon.',
  computePackages: ['fastnuclearquantum'],
  defaultProps: {
    levels: [
      { label: 'n = 1', energyEv: -13.6 },
      { label: 'n = 2', energyEv: -3.4 },
      { label: 'n = 3', energyEv: -1.51 },
    ],
  },
  props: [{ name: 'levels', type: 'readonly EnergyLevelItem[]', required: true, description: 'Các mức năng lượng.' }],
};
