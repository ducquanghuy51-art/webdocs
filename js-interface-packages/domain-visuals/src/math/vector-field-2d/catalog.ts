import type { DomainCatalogItem } from '../../catalog.js';

export const vectorField2DCatalog: DomainCatalogItem = {
  id: 'VectorField2DView',
  baseName: 'VectorField2D',
  domain: 'math',
  domainLabelVi: 'Toán học',
  titleVi: 'Trường vector 2D',
  descriptionVi: 'Lấy mẫu trường vector F(x, y) trên lưới tọa độ với màu theo độ lớn.',
  computePackages: ['fastcalc', 'fastgeo'],
  defaultProps: { field: (x: number, y: number) => [-y, x] as const, density: 9 },
  props: [
    { name: 'field', type: '(x: number, y: number) => readonly [number, number]', required: true, description: 'Hàm trường vector.' },
    { name: 'density', type: 'number', required: false, description: 'Mật độ lưới lấy mẫu.' },
  ],
};
