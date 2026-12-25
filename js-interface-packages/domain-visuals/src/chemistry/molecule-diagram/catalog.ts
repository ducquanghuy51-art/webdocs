import type { DomainCatalogItem } from '../../catalog.js';

export const moleculeDiagramCatalog: DomainCatalogItem = {
  id: 'MoleculeDiagramView',
  baseName: 'MoleculeDiagram',
  domain: 'chemistry',
  domainLabelVi: 'Hóa học',
  titleVi: 'Công thức cấu tạo phân tử 2D',
  descriptionVi: 'Vẽ nguyên tử, liên kết đơn/đôi/ba và phức chất phối trí 2D.',
  computePackages: ['fastorganicchemistry', 'fastinorganicchemistry'],
  defaultProps: {
    atoms: [
      { id: 'O', element: 'O', x: 240, y: 110 },
      { id: 'H1', element: 'H', x: 170, y: 170 },
      { id: 'H2', element: 'H', x: 310, y: 170 },
    ],
    bonds: [
      { from: 'O', to: 'H1', order: 1 },
      { from: 'O', to: 'H2', order: 1 },
    ],
  },
  props: [
    { name: 'atoms', type: 'readonly MoleculeAtomNode[]', required: true, description: 'Các nguyên tử.' },
    { name: 'bonds', type: 'readonly MoleculeBondEdge[]', required: true, description: 'Các liên kết.' },
  ],
};
