import type { DomainCatalogItem } from '../../catalog.js';

export const electrochemicalCellCatalog: DomainCatalogItem = {
  id: 'ElectrochemicalCellView',
  baseName: 'ElectrochemicalCell',
  domain: 'chemistry',
  domainLabelVi: 'Hóa học',
  titleVi: 'Pin điện hóa (Galvani)',
  descriptionVi: 'Sơ đồ bán pin cực âm (Anode), cực dương (Cathode), cầu muối và suất điện động.',
  computePackages: ['fastappliedchemistry'],
  defaultProps: { anodeLabel: 'Zn | Zn²⁺', cathodeLabel: 'Cu²⁺ | Cu', cellPotentialV: 1.1 },
  props: [
    { name: 'anodeLabel', type: 'string', required: true, description: 'Nhãn điện cực Anode.' },
    { name: 'cathodeLabel', type: 'string', required: true, description: 'Nhãn điện cực Cathode.' },
    { name: 'cellPotentialV', type: 'number', required: false, description: 'Suất điện động E°pin (V).' },
  ],
};
