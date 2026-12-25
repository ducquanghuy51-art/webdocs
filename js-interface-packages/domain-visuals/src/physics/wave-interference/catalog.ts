import type { DomainCatalogItem } from '../../catalog.js';

export const waveInterferenceCatalog: DomainCatalogItem = {
  id: 'WaveInterferenceView',
  baseName: 'WaveInterference',
  domain: 'physics',
  domainLabelVi: 'Vật lý',
  titleVi: 'Giao thoa hai sóng sin',
  descriptionVi: 'Chồng chất hai sóng thành phần và dạng sóng tổng hợp theo độ lệch pha.',
  computePackages: ['fastmechanicdynamics'],
  defaultProps: { phaseShift: Math.PI / 2 },
  props: [
    { name: 'phaseShift', type: 'number', required: false, description: 'Độ lệch pha Δφ (rad).' },
    { name: 'amplitude1', type: 'number', required: false, description: 'Biên độ sóng 1.' },
    { name: 'amplitude2', type: 'number', required: false, description: 'Biên độ sóng 2.' },
  ],
};
