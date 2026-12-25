import type { DomainCatalogItem } from '../../catalog.js';

export const hessCycleDiagramCatalog: DomainCatalogItem = {
  id: 'HessCycleDiagramView',
  baseName: 'HessCycleDiagram',
  domain: 'chemistry',
  domainLabelVi: 'Hóa học',
  titleVi: 'Chu trình nhiệt hóa học Hess',
  descriptionVi: 'Minh họa định luật Hess: tổng biến thiên enthalpy độc lập với lộ trình trung gian.',
  computePackages: ['fastthermodynamics', 'fastgeneralchemistry'],
  defaultProps: {
    states: ['C(r) + O₂(k)', 'CO₂(k)', 'CO(k) + ½O₂(k)'],
    steps: [
      { from: 0, to: 1, label: 'ΔH₁', enthalpy: '-393.5 kJ', highlight: true },
      { from: 0, to: 2, label: 'ΔH₂', enthalpy: '-110.5 kJ' },
      { from: 2, to: 1, label: 'ΔH₃', enthalpy: '-283.0 kJ' },
    ],
  },
  props: [
    { name: 'states', type: 'readonly string[]', required: true, description: 'Các trạng thái nhiệt động.' },
    { name: 'steps', type: 'readonly HessStepArrow[]', required: true, description: 'Các bước chuyển trạng thái.' },
  ],
};
