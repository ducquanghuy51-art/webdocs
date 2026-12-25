import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { catalogItemOf, physicsUsage } from '../shared/profile-parts.js';
import { describeCollisionTrack } from './describe.js';
import { MAX_BODY_LABEL, MAX_UNIT } from './model.js';
import { collisionTrackRules } from './rules.js';
import { validateCollisionTrack } from './schema.js';
import type { CollisionTrackData } from './types.js';

const TYPICAL: CollisionTrackData = {
  elastic: true,
  massUnit: 'kg',
  velocityUnit: 'm/s',
  bodies: [
    { label: 'A', mass: 2, velocityBefore: 3, velocityAfter: 0 },
    { label: 'B', mass: 2, velocityBefore: 0, velocityAfter: 3 },
  ],
};
/** Va chạm mềm ngược chiều: p = 3500·4 − 1500·16 = −10000 = 5000·(−2). */
const EDGE: CollisionTrackData = {
  elastic: false,
  massUnit: 'kg',
  velocityUnit: 'm/s',
  showMomentumBar: true,
  bodies: [
    { label: 'Tải', mass: 3500, velocityBefore: 4, velocityAfter: -2 },
    { label: 'Con', mass: 1500, velocityBefore: -16, velocityAfter: -2 },
  ],
};

const BEFORE = ['before-title', 'before-track', 'before-body', 'before-value', 'velocity'];
const AFTER = [...BEFORE, 'after-title', 'after-track', 'after-body', 'after-value'];

export const collisionTrackProfile: DomainVisualProfile<CollisionTrackData> = {
  identity: {
    id: 'CollisionTrackView',
    nameVi: 'Va chạm một chiều',
    subject: 'physics',
    topicVi: 'Động lượng và va chạm',
    purposeVi: 'So sánh vận tốc, động lượng và động năng của hai vật trước và sau va chạm.',
  },
  props: {
    bodies: {
      descriptionVi: 'Hai vật: vật bên trái rồi vật bên phải.',
      validVi: 'Đúng 2 vật, lại gần nhau trước va chạm, tổng động lượng bảo toàn, động năng không tăng.',
      type: 'danh sách vật',
      required: true,
      fields: {
        label: { descriptionVi: 'Tên vật.', validVi: `Không quá ${MAX_BODY_LABEL} chữ.`, type: 'chữ', required: true },
        mass: { descriptionVi: 'Khối lượng.', validVi: 'Số dương.', type: 'số', required: true },
        velocityBefore: { descriptionVi: 'Vận tốc trước va chạm, dương là sang phải.', validVi: 'Số hữu hạn.', type: 'số', required: true },
        velocityAfter: { descriptionVi: 'Vận tốc sau va chạm, dương là sang phải.', validVi: 'Số hữu hạn.', type: 'số', required: true },
      },
    },
    elastic: {
      descriptionVi: 'Va chạm đàn hồi hay không.',
      validVi: 'true thì động năng phải bảo toàn, false thì phải giảm; bỏ trống thì không ghi loại va chạm.',
      type: 'đúng/sai',
      required: false,
    },
    massUnit: { descriptionVi: 'Đơn vị khối lượng.', validVi: `Không quá ${MAX_UNIT} chữ, ví dụ "kg". Bỏ trống thì không ghi đơn vị.`, type: 'chữ', required: false },
    velocityUnit: { descriptionVi: 'Đơn vị vận tốc.', validVi: `Không quá ${MAX_UNIT} chữ, ví dụ "m/s". Bỏ trống thì không ghi đơn vị.`, type: 'chữ', required: false },
    showMomentumBar: { descriptionVi: 'Vẽ hai thanh tổng động lượng trước và sau.', validVi: 'true hoặc false.', type: 'đúng/sai', required: false },
  },
  validate: validateCollisionTrack,
  rules: collisionTrackRules,
  compute: {
    packages: ['fastmechanicdynamics'],
    noteVi: 'Khối lượng và vận tốc do người soạn nhập hoặc lấy từ fastmechanicdynamics; hình tính tổng động lượng, động năng và kiểm bảo toàn.',
  },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: {
      // Động lượng trước va chạm là 6, sau va chạm là 8.
      input: { bodies: [{ ...TYPICAL.bodies[0], velocityAfter: 1 }, TYPICAL.bodies[1]] },
      expectedPaths: ['bodies'],
    },
  },
  reveal: { 0: [], 25: BEFORE, 75: AFTER, 100: [...AFTER, 'summary'] },
  describe: describeCollisionTrack,
  usage: physicsUsage('CollisionTrackView', TYPICAL, 'Va chạm đàn hồi của hai vật cùng khối lượng: vận tốc đổi chỗ cho nhau'),
};

export const collisionTrackCatalog = catalogItemOf(collisionTrackProfile);
