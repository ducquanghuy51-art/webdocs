import type { DomainCatalogItem } from '../../catalog.js';

export const unitCircleCatalog: DomainCatalogItem = {
  id: 'UnitCircleView',
  baseName: 'UnitCircle',
  domain: 'math',
  domainLabelVi: 'Toán học',
  titleVi: 'Đường tròn đơn vị',
  descriptionVi: 'Minh họa góc lượng giác θ và các giá trị sin θ, cos θ, tan θ trực quan.',
  computePackages: ['fastcalc'],
  defaultProps: { angleDeg: 120, showSin: true, showCos: true, showTan: true },
  props: [
    { name: 'angleDeg', type: 'number', required: true, description: 'Góc hiển thị theo độ.' },
    { name: 'showSin', type: 'boolean', required: false, description: 'Hiển thị đoạn sin θ.' },
    { name: 'showCos', type: 'boolean', required: false, description: 'Hiển thị đoạn cos θ.' },
    { name: 'showTan', type: 'boolean', required: false, description: 'Hiển thị đoạn tan θ.' },
  ],
};
