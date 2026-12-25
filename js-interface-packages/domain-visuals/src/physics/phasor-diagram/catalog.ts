import type { DomainCatalogItem } from '../../catalog.js';

export const phasorDiagramCatalog: DomainCatalogItem = {
  id: 'PhasorDiagramView',
  baseName: 'PhasorDiagram',
  domain: 'physics',
  domainLabelVi: 'Vật lý',
  titleVi: 'Giản đồ vector quay (Phasor)',
  descriptionVi: 'Biểu diễn biên độ và độ lệch pha giữa các đại lượng điều hòa hoặc mạch RLC.',
  computePackages: ['fastelectromagnetics'],
  defaultProps: {
    phasors: [
      { label: 'UR', magnitude: 80, angleDeg: 0 },
      { label: 'UL', magnitude: 90, angleDeg: 90 },
      { label: 'UC', magnitude: 30, angleDeg: -90 },
      { label: 'U', magnitude: 100, angleDeg: 36.87 },
    ],
    phaseAngleLabel: 'φ = 36.9°',
  },
  props: [{ name: 'phasors', type: 'readonly PhasorVectorSpec[]', required: true, description: 'Danh sách vector quay.' }],
};
