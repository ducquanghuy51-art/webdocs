import type { DomainCatalogItem } from '../../catalog.js';

export const thermoCycleDiagramCatalog: DomainCatalogItem = {
  id: 'ThermoCycleDiagramView',
  baseName: 'ThermoCycleDiagram',
  domain: 'physics',
  domainLabelVi: 'Vật lý',
  titleVi: 'Chu trình nhiệt động P–V',
  descriptionVi: 'Biểu diễn các trạng thái và chu trình biến đổi khí lý tưởng trên đồ thị P–V.',
  computePackages: ['fastthermodynamics'],
  defaultProps: {
    states: [
      { label: '1', volume: 1, pressure: 4 },
      { label: '2', volume: 3, pressure: 4 },
      { label: '3', volume: 3, pressure: 1.5 },
      { label: '4', volume: 1, pressure: 1.5 },
    ],
  },
  props: [{ name: 'states', type: 'readonly ThermoStatePoint[]', required: true, description: 'Các điểm trạng thái.' }],
};
