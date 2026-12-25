import type { DomainCatalogItem } from '../../catalog.js';

export const coordinatePlaneCatalog: DomainCatalogItem = {
  id: 'CoordinatePlaneView',
  baseName: 'CoordinatePlane',
  domain: 'math',
  domainLabelVi: 'Toán học',
  titleVi: 'Mặt phẳng tọa độ Oxy',
  descriptionVi: 'Hệ trục tọa độ Descartes vẽ một hoặc nhiều đường cong hàm số.',
  computePackages: ['fastcalc', 'fastgeo'],
  defaultProps: {
    xMin: -3,
    xMax: 3,
    yMin: -1,
    yMax: 5,
    curves: [{ label: 'y = x²', points: [{ x: -2, y: 4 }, { x: 0, y: 0 }, { x: 2, y: 4 }] }],
  },
  props: [
    { name: 'xMin', type: 'number', required: true, description: 'Cận trái trục Ox.' },
    { name: 'xMax', type: 'number', required: true, description: 'Cận phải trục Ox.' },
    { name: 'yMin', type: 'number', required: true, description: 'Cận dưới trục Oy.' },
    { name: 'yMax', type: 'number', required: true, description: 'Cận trên trục Oy.' },
    { name: 'curves', type: 'readonly CoordinateCurveItem[]', required: true, description: 'Danh sách đường cong.' },
  ],
};
