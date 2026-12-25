import type { DomainCatalogItem } from '../../catalog.js';

export const collisionTrackCatalog: DomainCatalogItem = {
  id: 'CollisionTrackView',
  baseName: 'CollisionTrack',
  domain: 'physics',
  domainLabelVi: 'Vật lý',
  titleVi: 'Bàn va chạm 1 chiều',
  descriptionVi: 'Đối chiếu trạng thái trước/sau va chạm kèm bảo toàn động lượng và động năng.',
  computePackages: ['fastmechanicdynamics'],
  defaultProps: {
    elastic: true,
    bodies: [
      { label: 'A', mass: 2, velocityBefore: 3, velocityAfter: 0 },
      { label: 'B', mass: 2, velocityBefore: 0, velocityAfter: 3 },
    ],
  },
  props: [
    { name: 'bodies', type: 'readonly [CollisionBody, CollisionBody]', required: true, description: 'Hai vật va chạm.' },
    { name: 'elastic', type: 'boolean', required: false, description: 'Va chạm đàn hồi hay không.' },
  ],
};
