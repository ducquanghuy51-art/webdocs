import type { DomainCatalogItem } from '../../catalog.js';

export const riemannSumCatalog: DomainCatalogItem = {
  id: 'RiemannSumView',
  baseName: 'RiemannSum',
  domain: 'math',
  domainLabelVi: 'Toán học',
  titleVi: 'Tổng tích phân Riemann',
  descriptionVi: 'Xấp xỉ diện tích dưới đường cong bằng n hình chữ nhật (trái/phải/giữa).',
  computePackages: ['fastcalc'],
  defaultProps: { fn: (x: number) => x * x, a: 0, b: 2, n: 6, rule: 'midpoint', exactValue: 8 / 3 },
  props: [
    { name: 'fn', type: '(x: number) => number', required: true, description: 'Hàm số f(x).' },
    { name: 'a', type: 'number', required: true, description: 'Cận dưới tích phân.' },
    { name: 'b', type: 'number', required: true, description: 'Cận trên tích phân.' },
    { name: 'n', type: 'number', required: true, description: 'Số phân hoạch.' },
  ],
};
