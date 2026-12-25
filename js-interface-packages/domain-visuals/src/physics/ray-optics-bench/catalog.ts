import type { DomainCatalogItem } from '../../catalog.js';

export const rayOpticsBenchCatalog: DomainCatalogItem = {
  id: 'RayOpticsBenchView',
  baseName: 'RayOpticsBench',
  domain: 'physics',
  domainLabelVi: 'Vật lý',
  titleVi: 'Bàn quang học thấu kính',
  descriptionVi: 'Vẽ đường truyền tia sáng qua thấu kính hội tụ/phân kỳ và ảnh tạo thành.',
  computePackages: ['fastelectromagnetics'],
  defaultProps: { focalLength: 100, objectDistance: 160, objectHeight: 45 },
  props: [
    { name: 'focalLength', type: 'number', required: true, description: 'Tiêu cự thấu kính.' },
    { name: 'objectDistance', type: 'number', required: true, description: 'Khoảng cách vật.' },
    { name: 'objectHeight', type: 'number', required: true, description: 'Chiều cao vật.' },
  ],
};
