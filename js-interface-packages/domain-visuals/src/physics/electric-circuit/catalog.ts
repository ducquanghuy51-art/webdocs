import type { DomainCatalogItem } from '../../catalog.js';

export const electricCircuitCatalog: DomainCatalogItem = {
  id: 'ElectricCircuitView',
  baseName: 'ElectricCircuit',
  domain: 'physics',
  domainLabelVi: 'Vật lý',
  titleVi: 'Sơ đồ mạch điện',
  descriptionVi: 'Vẽ mạch điện gồm nguồn, điện trở, tụ điện, cuộn cảm và chiều dòng điện.',
  computePackages: ['fastelectromagnetics'],
  defaultProps: {
    elements: [
      { id: 'u', kind: 'source', label: 'U', value: '12V' },
      { id: 'r1', kind: 'resistor', label: 'R₁', value: '4Ω' },
      { id: 'r2', kind: 'resistor', label: 'R₂', value: '2Ω' },
    ],
  },
  props: [{ name: 'elements', type: 'readonly CircuitElement[]', required: true, description: 'Các phần tử mạch.' }],
};
