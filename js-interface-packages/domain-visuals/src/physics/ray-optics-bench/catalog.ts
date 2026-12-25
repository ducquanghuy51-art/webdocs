import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { catalogItemOf, physicsUsage } from '../shared/profile-parts.js';
import { formatNumberVi } from '../shared/quantity-text.js';
import { describeRayOpticsBench } from './describe.js';
import { DISTANCE_RATIO } from './model.js';
import { rayOpticsBenchRules } from './rules.js';
import { validateRayOpticsBench } from './schema.js';
import type { RayOpticsBenchData } from './types.js';

/** Ảnh thật lớn hơn vật: d′ = 266,7. */
const TYPICAL: RayOpticsBenchData = { focalLength: 100, objectDistance: 160, objectHeight: 45 };
/** Kính lúp: vật trong khoảng tiêu cự cho ảnh ảo, cùng chiều, cao gấp 2,5 lần. */
const EDGE: RayOpticsBenchData = { focalLength: 10, objectDistance: 6, objectHeight: 2, lensKind: 'converging', unit: 'cm' };

const STILL = ['axis', 'lens', 'focus', 'object', 'object-label', 'point-label', 'readout'];
const ALL = [...STILL, 'ray-parallel', 'ray-central', 'ray-direction', 'ray-label', 'image', 'image-label'];

export const rayOpticsBenchProfile: DomainVisualProfile<RayOpticsBenchData> = {
  identity: {
    id: 'RayOpticsBenchView',
    nameVi: 'Ảnh của vật qua thấu kính mỏng',
    subject: 'physics',
    topicVi: 'Quang hình học, thấu kính',
    purposeVi: 'Dựng ảnh bằng hai tia đặc biệt và thấy ảnh thật hay ảo, cùng chiều hay ngược chiều, lớn hay nhỏ hơn vật.',
  },
  props: {
    focalLength: {
      descriptionVi: 'Tiêu cự của thấu kính.',
      validVi: 'Khác 0. Dương với thấu kính hội tụ, âm với thấu kính phân kỳ.',
      type: 'số',
      unit: 'theo `unit`',
      required: true,
    },
    objectDistance: {
      descriptionVi: 'Khoảng cách từ vật tới thấu kính. Ánh sáng đi từ trái sang phải, vật ở bên trái.',
      validVi: `Dương, từ ${formatNumberVi(DISTANCE_RATIO.min)} đến ${DISTANCE_RATIO.max} lần độ lớn tiêu cự.`,
      type: 'số',
      unit: 'theo `unit`',
      required: true,
    },
    objectHeight: {
      descriptionVi: 'Chiều cao vật. Trục dọc có thang riêng nên hình không cho biết tỉ lệ giữa chiều cao và khoảng cách.',
      validVi: 'Khác 0; âm khi vật nằm dưới trục chính.',
      type: 'số',
      unit: 'theo `unit`',
      required: true,
    },
    lensKind: {
      descriptionVi: 'Loại thấu kính.',
      validVi: 'converging (hội tụ) hoặc diverging (phân kỳ), phải khớp dấu của tiêu cự. Bỏ trống thì suy từ dấu.',
      type: 'loại thấu kính',
      required: false,
    },
    unit: {
      descriptionVi: 'Đơn vị độ dài in ở dòng số liệu.',
      validVi: 'Ví dụ "cm". Bỏ trống thì chỉ in số.',
      type: 'chữ',
      required: false,
    },
  },
  validate: validateRayOpticsBench,
  rules: rayOpticsBenchRules,
  compute: {
    packages: ['fastelectromagnetics'],
    noteVi: 'Tiêu cự, vị trí và chiều cao vật do người soạn nhập. Hình tính vị trí ảnh và độ phóng đại bằng công thức thấu kính mỏng.',
  },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    // Thấu kính phân kỳ mà tiêu cự dương.
    invalid: { input: { ...TYPICAL, lensKind: 'diverging' }, expectedPaths: ['focalLength'] },
  },
  reveal: { 0: STILL, 25: ALL, 75: ALL, 100: ALL },
  describe: describeRayOpticsBench,
  usage: physicsUsage('RayOpticsBenchView', TYPICAL, 'Vật đặt ngoài tiêu cự của thấu kính hội tụ cho ảnh thật, ngược chiều'),
};

export const rayOpticsBenchCatalog = catalogItemOf(rayOpticsBenchProfile);
