import type { DomainCatalogItem } from '../../catalog.js';

export const probabilityTreeCatalog: DomainCatalogItem = {
  id: 'ProbabilityTreeView',
  baseName: 'ProbabilityTree',
  domain: 'math',
  domainLabelVi: 'Toán học',
  titleVi: 'Cây xác suất phân nhánh',
  descriptionVi: 'Biểu diễn không gian mẫu nhiều giai đoạn với xác suất điều kiện trên từng nhánh.',
  computePackages: ['faststats'],
  defaultProps: {
    root: {
      id: 'root',
      label: 'Ω',
      children: [
        {
          id: 'A',
          label: 'A',
          probability: '0.6',
          children: [
            { id: 'AB', label: 'P(A∩B)=0.42', probability: '0.7', highlight: true },
            { id: 'ABc', label: '0.18', probability: '0.3' },
          ],
        },
        {
          id: 'Ac',
          label: 'Ā',
          probability: '0.4',
          children: [
            { id: 'AcB', label: '0.08', probability: '0.2' },
            { id: 'AcBc', label: '0.32', probability: '0.8' },
          ],
        },
      ],
    },
  },
  props: [{ name: 'root', type: 'ProbabilityTreeNode', required: true, description: 'Nút gốc của cây xác suất.' }],
};
