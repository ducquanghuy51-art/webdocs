import type { DomainCatalogItem } from '../../catalog.js';

export const springOscillatorCatalog: DomainCatalogItem = {
  id: 'SpringOscillatorView',
  baseName: 'SpringOscillator',
  domain: 'physics',
  domainLabelVi: 'Vật lý',
  titleVi: 'Con lắc lò xo & Đồ thị x(t)',
  descriptionVi: 'Mô phỏng con lắc lò xo ngang đồng bộ cùng đồ thị dao động điều hòa.',
  computePackages: ['fastmechanicdynamics'],
  defaultProps: { amplitude: 0.1, period: 2 },
  props: [
    { name: 'amplitude', type: 'number', required: true, description: 'Biên độ dao động A.' },
    { name: 'period', type: 'number', required: true, description: 'Chu kỳ dao động T (s).' },
  ],
};
