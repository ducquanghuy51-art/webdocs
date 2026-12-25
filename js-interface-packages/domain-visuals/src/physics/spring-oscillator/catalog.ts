import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { catalogItemOf, physicsUsage } from '../shared/profile-parts.js';
import { describeSpringOscillator } from './describe.js';
import { MAX_LABEL, MAX_UNIT } from './model.js';
import { springOscillatorRules } from './rules.js';
import { validateSpringOscillator } from './schema.js';
import type { SpringOscillatorData } from './types.js';

const TYPICAL: SpringOscillatorData = { amplitude: 0.1, period: 2, unit: 'm' };
/** T = 2π√(0,25/25) = 0,628 s. */
const EDGE: SpringOscillatorData = {
  amplitude: 12.5,
  unit: 'cm',
  period: 0.628,
  time: 3.3,
  massLabel: 'm = 250 g',
  springConstantLabel: 'k = 25 N/m',
};

const BASE = ['wall', 'spring', 'mass', 'equilibrium', 'amplitude-mark', 'position', 'time-axis', 'level', 'time-mark', 'now', 'now-dot', 'parameter'];
const FULL = [...BASE, 'curve'];

export const springOscillatorProfile: DomainVisualProfile<SpringOscillatorData> = {
  identity: {
    id: 'SpringOscillatorView',
    nameVi: 'Con lắc lò xo và đồ thị x(t)',
    subject: 'physics',
    topicVi: 'Dao động điều hòa',
    purposeVi: 'Thấy vị trí vật trên lò xo chính là một điểm của đồ thị li độ x(t) tại cùng thời điểm.',
  },
  props: {
    amplitude: { descriptionVi: 'Biên độ A.', validVi: 'Số dương.', type: 'số', required: true },
    unit: { descriptionVi: 'Đơn vị của biên độ và li độ.', validVi: `Không quá ${MAX_UNIT} chữ, ví dụ "cm", "m". Bỏ trống thì li độ không ghi đơn vị.`, type: 'chữ', required: false },
    period: {
      descriptionVi: 'Chu kì T.',
      validVi: 'Số dương; khớp 2π√(m/k) khi hai nhãn m và k có ghi số.',
      type: 'số',
      unit: 's',
      required: true,
    },
    time: {
      descriptionVi: 'Thời điểm đang xét.',
      validVi: 'Số không âm. Bỏ trống thì chạy theo tiến trình trong hai chu kì đầu.',
      type: 'số',
      unit: 's',
      required: false,
    },
    massLabel: { descriptionVi: 'Nhãn khối lượng vật.', validVi: `Không quá ${MAX_LABEL} chữ, ví dụ "m = 0,5 kg".`, type: 'chữ', required: false },
    springConstantLabel: { descriptionVi: 'Nhãn độ cứng lò xo.', validVi: `Không quá ${MAX_LABEL} chữ, ví dụ "k = 5 N/m".`, type: 'chữ', required: false },
  },
  validate: validateSpringOscillator,
  rules: springOscillatorRules,
  compute: {
    packages: ['fastmechanicdynamics'],
    noteVi: 'Biên độ, chu kì do người soạn nhập hoặc lấy từ fastmechanicdynamics; hình tính li độ tại từng thời điểm và kiểm chu kì với m, k.',
  },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: { input: { amplitude: 0.1, period: 1, massLabel: 'm = 0,5 kg', springConstantLabel: 'k = 5 N/m' }, expectedPaths: ['period'] },
  },
  reveal: { 0: BASE, 25: FULL, 75: FULL, 100: FULL },
  describe: describeSpringOscillator,
  usage: physicsUsage('SpringOscillatorView', TYPICAL, 'Con lắc lò xo nằm ngang và đồ thị li độ theo thời gian'),
};

export const springOscillatorCatalog = catalogItemOf(springOscillatorProfile);
