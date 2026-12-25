import type { DomainCatalogItem } from '../../catalog.js';

export const signTableCatalog: DomainCatalogItem = {
  id: 'SignTableView',
  baseName: 'SignTable',
  domain: 'math',
  domainLabelVi: 'Toán học',
  titleVi: 'Bảng xét dấu biểu thức',
  descriptionVi: 'Bảng xét dấu nhiều nhân tử và dấu tích/thương của biểu thức đại số.',
  computePackages: ['fastcalc'],
  defaultProps: {
    xValues: ['-∞', '1', '3', '+∞'],
    rows: [
      { label: 'x - 1', signs: ['-', '0', '+', '+', '+'] },
      { label: 'f(x)', signs: ['+', '0', '-', '0', '+'] },
    ],
  },
  props: [
    { name: 'xValues', type: 'readonly string[]', required: true, description: 'Các nghiệm và biên khoảng.' },
    { name: 'rows', type: 'readonly SignTableRow[]', required: true, description: 'Danh sách dòng nhân tử và dấu.' },
  ],
};
