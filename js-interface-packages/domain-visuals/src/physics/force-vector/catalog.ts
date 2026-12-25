import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { catalogItemOf, physicsUsage } from '../shared/profile-parts.js';
import { describeForceVector } from './describe.js';
import { INCLINE_RANGE, MAX_VECTORS } from './model.js';
import { forceVectorRules } from './rules.js';
import { validateForceVector } from './schema.js';
import type { ForceVectorData } from './types.js';

/** Hai lực vuông góc 30 N và 40 N, hợp lực 50 N. */
const TYPICAL: ForceVectorData = {
  vectors: [
    { label: 'F₁', angleDeg: 0, magnitude: 30 },
    { label: 'F₂', angleDeg: 90, magnitude: 40 },
  ],
};

/** Vật 5,0 kg trượt xuống mặt nghiêng 30°, μ = 0,20, g = 9,8 m/s²: N = 42,4 N, F = 8,5 N, a = 3,2 m/s². */
const EDGE: ForceVectorData = {
  bodyLabel: 'm = 5,0 kg',
  inclineAngleDeg: 30,
  vectors: [
    { label: 'Phản lực', symbolLatex: 'N', angleDeg: 120, magnitude: 42.4, valueLabel: '42,4', unit: 'N', tone: 'info' },
    { label: 'Trọng lực', symbolLatex: 'P', angleDeg: 270, magnitude: 49, valueLabel: '49,0', unit: 'N', tone: 'danger' },
    { label: 'Lực ma sát trượt', symbolLatex: 'F_{\\text{ms}}', angleDeg: 30, magnitude: 8.5, valueLabel: '8,5', unit: 'N', tone: 'warning' },
    { label: 'Gia tốc', symbolLatex: 'a', angleDeg: 210, magnitude: 3.2, valueLabel: '3,2', unit: 'm/s²', tone: 'success' },
  ],
};

export const forceVectorProfile: DomainVisualProfile<ForceVectorData> = {
  identity: {
    id: 'ForceVectorView',
    nameVi: 'Sơ đồ vectơ lực',
    subject: 'physics',
    topicVi: 'Động lực học chất điểm',
    purposeVi: 'Thấy các lực tác dụng lên vật, hướng và độ lớn của từng lực, và hợp lực của chúng.',
  },
  props: {
    bodyLabel: {
      descriptionVi: 'Tên hoặc khối lượng của vật.',
      validVi: 'Nhãn ngắn, ví dụ "m" hoặc "m = 5,0 kg". Bỏ trống thì ghi "m".',
      type: 'chữ',
      required: false,
    },
    inclineAngleDeg: {
      descriptionVi: 'Góc của mặt phẳng nghiêng, dốc lên về bên phải.',
      validVi: `Từ ${INCLINE_RANGE.min} đến ${INCLINE_RANGE.max}. Bỏ trống thì vẽ vật tự do.`,
      type: 'số',
      unit: 'độ',
      required: false,
    },
    vectors: {
      descriptionVi: 'Các lực tác dụng lên vật; có thể kèm gia tốc hoặc vận tốc.',
      validVi: `Từ 1 đến ${MAX_VECTORS} vectơ. Bỏ trống khi đã có góc nghiêng thì hình dựng bộ lực của vật nằm yên: trọng lực, phản lực, ma sát.`,
      type: 'danh sách vectơ',
      required: false,
      fields: {
        label: {
          descriptionVi: 'Tên lực, hoặc chính ký hiệu.',
          validVi: 'Ví dụ "Phản lực", "F₁". Tên "Trọng lực", "Phản lực", "ma sát" được kiểm hướng.',
          type: 'chữ',
          required: true,
        },
        symbolLatex: {
          descriptionVi: 'Ký hiệu in cạnh mũi tên.',
          validVi: 'Mã LaTeX, ví dụ F_{\\text{ms}}. Bỏ trống thì in tên lực.',
          type: 'công thức LaTeX',
          required: false,
        },
        angleDeg: {
          descriptionVi: 'Hướng của vectơ, tính từ phương ngang bên phải, ngược chiều kim đồng hồ.',
          validVi: 'Từ −360 đến 360. Trọng lực là 270.',
          type: 'số',
          unit: 'độ',
          required: true,
        },
        magnitude: {
          descriptionVi: 'Độ lớn; mũi tên dài tỉ lệ với số này.',
          validVi: 'Số dương, mọi lực cùng một thang.',
          type: 'số',
          unit: 'theo `unit`',
          required: true,
        },
        valueLabel: {
          descriptionVi: 'Chữ số in cạnh ký hiệu.',
          validVi: 'Ví dụ "42,4". Phải cùng thang với độ lớn.',
          type: 'chữ',
          required: false,
        },
        unit: {
          descriptionVi: 'Đơn vị in sau chữ số.',
          validVi: '"N" cho lực. "m/s²" hoặc "m/s" là gia tốc, vận tốc: vẽ tách khỏi vật và không cộng vào hợp lực.',
          type: 'chữ',
          required: false,
        },
        tone: {
          descriptionVi: 'Sắc thái của mũi tên.',
          validVi: 'neutral, info, success, warning hoặc danger. Bỏ trống thì lấy màu theo thứ tự.',
          type: 'sắc thái',
          required: false,
        },
      },
    },
    showResultant: {
      descriptionVi: 'Vẽ hợp lực, kèm hình bình hành khi có đúng hai lực.',
      validVi: 'true hoặc false. Mặc định bật với vật tự do, tắt với mặt nghiêng.',
      type: 'đúng/sai',
      required: false,
    },
  },
  validate: validateForceVector,
  rules: forceVectorRules,
  compute: {
    packages: ['fastmechanicdynamics'],
    noteVi:
      'Lực lấy từ fastmechanicdynamics qua `adaptMechanicsForcesToProps`, hoặc do người soạn nhập. Hình chỉ cộng vectơ để vẽ hợp lực và dựng bộ lực cân bằng khi chỉ có góc nghiêng.',
  },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: {
      // Phản lực vẽ thẳng đứng thay vì vuông góc với mặt nghiêng.
      input: {
        inclineAngleDeg: 30,
        vectors: [
          { label: 'Trọng lực', symbolLatex: 'P', angleDeg: 270, magnitude: 49 },
          { label: 'Phản lực', symbolLatex: 'N', angleDeg: 90, magnitude: 42.4 },
        ],
      },
      expectedPaths: ['vectors[1].angleDeg'],
    },
  },
  reveal: {
    0: ['body', 'body-label'],
    25: ['body', 'body-label', 'force', 'force-label'],
    75: ['body', 'body-label', 'force', 'force-label', 'guide', 'resultant', 'resultant-label'],
    100: ['body', 'body-label', 'force', 'force-label', 'guide', 'resultant', 'resultant-label'],
  },
  describe: describeForceVector,
  usage: physicsUsage('ForceVectorView', TYPICAL, 'Hai lực vuông góc tác dụng lên một vật và hợp lực của chúng'),
};

export const forceVectorCatalog = catalogItemOf(forceVectorProfile);
