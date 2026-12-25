import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { catalogItemOf, physicsUsage } from '../shared/profile-parts.js';
import { describeNuclearDecay } from './describe.js';
import { MAX_HALF_LIVES, MAX_UNIT } from './model.js';
import { nuclearDecayCurveRules } from './rules.js';
import { validateNuclearDecayCurve } from './schema.js';
import type { NuclearDecayCurveData } from './types.js';

/** Coban 60. */
const TYPICAL: NuclearDecayCurveData = { halfLife: 5.27, initialAmount: 100, unit: '%', timeUnit: 'năm', maxHalfLives: 4 };
/** Cacbon 14, số chu kì nhiều nhất. */
const EDGE: NuclearDecayCurveData = { halfLife: 5730, initialAmount: 12500, unit: 'hạt', timeUnit: 'năm', maxHalfLives: MAX_HALF_LIVES };

const BASE = ['time-axis', 'amount-axis', 'axis-title', 'n0-mark', 'amount-label', 'half-life-guide', 'half-life-point', 'time-label', 'formula'];
const FULL = [...BASE, 'curve'];

export const nuclearDecayCurveProfile: DomainVisualProfile<NuclearDecayCurveData> = {
  identity: {
    id: 'NuclearDecayCurveView',
    nameVi: 'Đường cong phân rã phóng xạ',
    subject: 'physics',
    topicVi: 'Vật lí hạt nhân, phóng xạ',
    purposeVi: 'Thấy cứ sau mỗi chu kì bán rã, số hạt nhân còn lại giảm đi một nửa.',
  },
  props: {
    halfLife: { descriptionVi: 'Chu kì bán rã T.', validVi: 'Số dương.', type: 'số', unit: 'theo `timeUnit`', required: true },
    initialAmount: { descriptionVi: 'Lượng ban đầu N₀.', validVi: 'Số dương, mặc định 100.', type: 'số', unit: 'theo `unit`', required: false },
    unit: { descriptionVi: 'Đơn vị của lượng chất.', validVi: `Không quá ${MAX_UNIT} chữ, mặc định "%".`, type: 'chữ', required: false },
    timeUnit: { descriptionVi: 'Đơn vị thời gian.', validVi: `Không quá ${MAX_UNIT} chữ, ví dụ "năm", "ngày".`, type: 'chữ', required: false },
    maxHalfLives: { descriptionVi: 'Số chu kì bán rã trên trục thời gian.', validVi: `Số nguyên từ 2 đến ${MAX_HALF_LIVES}, mặc định 4.`, type: 'số', required: false },
  },
  validate: validateNuclearDecayCurve,
  rules: nuclearDecayCurveRules,
  compute: {
    packages: ['fastnuclearquantum'],
    noteVi: 'Chu kì bán rã và lượng ban đầu do người soạn nhập hoặc lấy từ fastnuclearquantum; hình tính N = N₀·2^(−t/T).',
  },
  samples: { typical: TYPICAL, edge: EDGE, invalid: { input: { halfLife: -5.27 }, expectedPaths: ['halfLife'] } },
  reveal: { 0: BASE, 25: FULL, 75: FULL, 100: FULL },
  describe: describeNuclearDecay,
  usage: physicsUsage('NuclearDecayCurveView', TYPICAL, 'Đường cong phân rã của coban 60 với chu kì bán rã 5,27 năm'),
};

export const nuclearDecayCurveCatalog = catalogItemOf(nuclearDecayCurveProfile);
