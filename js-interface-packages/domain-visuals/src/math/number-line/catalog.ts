import type { DomainCatalogItem } from '../../catalog.js';

export const numberLineCatalog: DomainCatalogItem = {
  id: 'NumberLineView',
  baseName: 'NumberLine',
  domain: 'math',
  domainLabelVi: 'Toán học',
  titleVi: 'Trục số & Khoảng nghiệm',
  descriptionVi: 'Biểu diễn tập hợp số, khoảng/đoạn đóng mở và điểm mốc trên trục số thực.',
  computePackages: ['fastcalc'],
  defaultProps: {
    min: -5,
    max: 5,
    intervals: [{ start: -2, end: 3, startInclusive: true, endInclusive: false, label: '[-2, 3)' }],
  },
  props: [
    { name: 'min', type: 'number', required: true, description: 'Giá trị nhỏ nhất trên trục.' },
    { name: 'max', type: 'number', required: true, description: 'Giá trị lớn nhất trên trục.' },
    { name: 'intervals', type: 'readonly NumberLineInterval[]', required: false, description: 'Các khoảng cần tô nhấn.' },
  ],
};
