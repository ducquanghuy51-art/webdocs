import type { DomainCatalogItem } from '../../catalog.js';

export const forceVectorCatalog: DomainCatalogItem = {
  id: 'ForceVectorView',
  baseName: 'ForceVector',
  domain: 'physics',
  domainLabelVi: 'Vật lý',
  titleVi: 'Sơ đồ vector lực',
  descriptionVi: 'Biểu diễn các vector lực tác dụng lên vật và hợp lực tổng hợp.',
  computePackages: ['fastmechanicdynamics'],
  defaultProps: {
    vectors: [
      { label: 'F₁', angleDeg: 0, magnitude: 30 },
      { label: 'F₂', angleDeg: 90, magnitude: 40 },
    ],
  },
  props: [{ name: 'vectors', type: 'readonly ForceVectorItem[]', required: true, description: 'Danh sách vector lực.' }],
};
