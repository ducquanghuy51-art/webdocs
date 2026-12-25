import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { catalogItemOf, physicsUsage } from '../shared/profile-parts.js';
import { describeWaveInterference } from './describe.js';
import { MAX_WAVELENGTH_RATIO } from './model.js';
import { waveInterferenceRules } from './rules.js';
import { validateWaveInterference } from './validate.js';
import type { WaveInterferenceData } from './types.js';

const TYPICAL: WaveInterferenceData = { amplitude1: 1, amplitude2: 1, wavelength1: 2, wavelength2: 2, phaseShift: Math.PI / 2 };
const EDGE: WaveInterferenceData = { amplitude1: 2.5, amplitude2: 1.25, wavelength1: 6, wavelength2: 1, phaseShift: -2 };

const BASE = ['zero-axis', 'wave-name', 'wavelength', 'phase', 'interference'];
const FULL = [...BASE, 'wave-1', 'wave-2', 'wave-sum'];

const length = { validVi: `Số dương; hai bước sóng chênh nhau không quá ${MAX_WAVELENGTH_RATIO} lần.`, type: 'số', required: false } as const;
const amplitude = { validVi: 'Số không âm, mặc định 1; hai biên độ không cùng bằng 0.', type: 'số', required: false } as const;

export const waveInterferenceProfile: DomainVisualProfile<WaveInterferenceData> = {
  identity: {
    id: 'WaveInterferenceView',
    nameVi: 'Giao thoa hai sóng sin',
    subject: 'physics',
    topicVi: 'Sóng cơ, nguyên lí chồng chất',
    purposeVi: 'Thấy li độ tổng hợp bằng tổng hai li độ, và độ lệch pha quyết định hai sóng tăng cường hay triệt tiêu nhau.',
  },
  props: {
    amplitude1: { descriptionVi: 'Biên độ sóng 1.', ...amplitude },
    amplitude2: { descriptionVi: 'Biên độ sóng 2.', ...amplitude },
    wavelength1: { descriptionVi: 'Bước sóng của sóng 1, mặc định 1.', ...length },
    wavelength2: { descriptionVi: 'Bước sóng của sóng 2, mặc định 1.', ...length },
    phaseShift: {
      descriptionVi: 'Độ lệch pha của sóng 2 so với sóng 1.',
      validVi: 'Số từ −100 đến 100, mặc định 0.',
      type: 'số',
      unit: 'rad',
      required: false,
    },
  },
  validate: validateWaveInterference,
  rules: waveInterferenceRules,
  compute: {
    packages: ['fastmechanicdynamics'],
    noteVi: 'Biên độ, bước sóng, độ lệch pha do người soạn nhập hoặc lấy từ fastmechanicdynamics; hình tính li độ từng điểm và biên độ tổng hợp.',
  },
  samples: { typical: TYPICAL, edge: EDGE, invalid: { input: { wavelength1: 0 }, expectedPaths: ['wavelength1'] } },
  reveal: { 0: BASE, 25: FULL, 75: FULL, 100: FULL },
  describe: describeWaveInterference,
  usage: physicsUsage('WaveInterferenceView', TYPICAL, 'Hai sóng cùng bước sóng lệch pha π/2 và sóng tổng hợp'),
};

export const waveInterferenceCatalog = catalogItemOf(waveInterferenceProfile);
