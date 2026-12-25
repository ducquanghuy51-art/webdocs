import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { catalogItemOf, figureUsage } from '../shared/profile-parts.js';
import { describeUnitCircle } from './describe.js';
import { MAX_ANGLE } from './limits.js';
import { unitCircleRules, validateUnitCircle } from './schema.js';
import type { UnitCircleData } from './types.js';

const TYPICAL: UnitCircleData = { angleDeg: 120, showSin: true, showCos: true, showTan: true };
const PARTS = ['circle', 'axis-label', 'radius', 'cos', 'sin', 'tan', 'angle-arc', 'angle-label', 'point', 'readout'];

export const unitCircleProfile: DomainVisualProfile<UnitCircleData> = {
  identity: {
    id: 'UnitCircleView',
    nameVi: 'Đường tròn đơn vị',
    subject: 'math',
    topicVi: 'Giá trị lượng giác của một góc',
    purposeVi: 'Thấy cos θ, sin θ là hoành độ, tung độ của điểm M và tan θ là đoạn cắt trên tiếp tuyến tại điểm (1; 0).',
  },
  props: {
    angleDeg: { descriptionVi: 'Góc lượng giác θ.', validVi: `Số từ −${MAX_ANGLE} đến ${MAX_ANGLE}; số âm quay theo chiều kim đồng hồ.`, type: 'số', unit: 'độ', required: true },
    showSin: { descriptionVi: 'Vẽ đoạn sin θ.', validVi: 'true (mặc định) hoặc false.', type: 'đúng/sai', required: false },
    showCos: { descriptionVi: 'Vẽ đoạn cos θ.', validVi: 'true (mặc định) hoặc false.', type: 'đúng/sai', required: false },
    showTan: { descriptionVi: 'Vẽ đoạn tan θ trên tiếp tuyến x = 1.', validVi: 'true hoặc false (mặc định).', type: 'đúng/sai', required: false },
    showCotAxis: { descriptionVi: 'Vẽ trục côtang y = 1 và đoạn cot θ.', validVi: 'true hoặc false (mặc định).', type: 'đúng/sai', required: false },
    angleLabel: { descriptionVi: 'Nhãn góc thay cho "θ = …°".', validVi: 'Tên góc hoặc số đo đúng với angleDeg, ví dụ "π/4".', type: 'công thức', required: false },
    pointLabel: { descriptionVi: 'Tên điểm trên đường tròn.', validVi: 'Ví dụ "M" hoặc "M(1/2; √3/2)"; tọa độ ghi bằng số được đối chiếu với góc.', type: 'chữ', required: false },
    specialAngles: { descriptionVi: 'Các góc đánh dấu chấm trên đường tròn.', validVi: 'Tối đa 48 số.', type: 'danh sách số', unit: 'độ', required: false },
  },
  validate: validateUnitCircle,
  rules: unitCircleRules,
  compute: {
    packages: ['fastcalc'],
    noteVi: 'Người soạn nhập góc (có thể tính bằng fastcalc); cos, sin, tan, cot do hình tính từ góc.',
  },
  samples: {
    typical: TYPICAL,
    edge: { angleDeg: 270, showTan: true, showCotAxis: true, angleLabel: '\\frac{3\\pi}{2}', pointLabel: 'M' },
    invalid: { input: { angleDeg: 45, angleLabel: '\\frac{\\pi}{3}' }, expectedPaths: ['angleLabel'] },
  },
  reveal: { 0: PARTS, 25: PARTS, 75: PARTS, 100: PARTS },
  describe: describeUnitCircle,
  usage: figureUsage('UnitCircleView', TYPICAL, 'Đường tròn đơn vị tại góc 120°'),
};

export const unitCircleCatalog = catalogItemOf(unitCircleProfile);
