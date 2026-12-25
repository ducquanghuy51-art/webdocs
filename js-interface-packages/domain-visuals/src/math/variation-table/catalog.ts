import type { DomainCatalogItem } from '../../catalog.js';

export const variationTableCatalog: DomainCatalogItem = {
  id: 'VariationTableView',
  baseName: 'VariationTable',
  domain: 'math',
  domainLabelVi: 'Toán học',
  titleVi: 'Bảng biến thiên hàm số',
  descriptionVi: 'Hiển thị các khoảng đồng biến, nghịch biến, cực trị và giới hạn theo biến x.',
  computePackages: ['fastcalc'],
  defaultProps: {
    xValues: ['-∞', '-1', '1', '+∞'],
    derivativeSigns: ['+', '0', '-', '0', '+'],
    yValues: ['-∞', '2', '-2', '+∞'],
  },
  props: [
    { name: 'xValues', type: 'readonly string[]', required: true, description: 'Các mốc giá trị trên trục x.' },
    { name: 'derivativeSigns', type: 'readonly VariationSign[]', required: true, description: "Dấu của f'(x) (+, -, 0, ||)." },
    { name: 'yValues', type: 'readonly string[]', required: true, description: 'Giá trị tương ứng của f(x).' },
  ],
};
