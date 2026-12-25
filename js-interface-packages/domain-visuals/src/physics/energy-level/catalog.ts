import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { catalogItemOf, physicsUsage } from '../shared/profile-parts.js';
import { describeEnergyLevel } from './describe.js';
import { MAX_LEVELS, MAX_TRANSITIONS } from './model.js';
import { energyLevelRules } from './rules.js';
import { validateEnergyLevel } from './schema.js';
import type { EnergyLevelData } from './types.js';

/** Nguyên tử hydro: E = −13,6 eV / n². */
const TYPICAL: EnergyLevelData = {
  levels: [
    { label: 'n = 1', energyEv: -13.6 },
    { label: 'n = 2', energyEv: -3.4 },
    { label: 'n = 3', energyEv: -1.51 },
  ],
  transitions: [
    { fromIndex: 0, toIndex: 1, label: '10,2 eV' },
    { fromIndex: 2, toIndex: 0, label: '12,1 eV' },
  ],
};

/** Dãy Lyman và Balmer: sáu mức, các mức trên rất sát nhau. */
const EDGE: EnergyLevelData = {
  levels: [
    { label: 'n = 1', energyEv: -13.6 },
    { label: 'n = 2', energyEv: -3.4 },
    { label: 'n = 3', energyEv: -1.51 },
    { label: 'n = 4', energyEv: -0.85 },
    { label: 'n = 5', energyEv: -0.54 },
    { label: 'n = 6', energyEv: -0.38 },
  ],
  transitions: [
    { fromIndex: 1, toIndex: 0, label: '121,6 nm' },
    { fromIndex: 2, toIndex: 0, label: '102,6 nm' },
    { fromIndex: 2, toIndex: 1, label: '656,3 nm' },
    { fromIndex: 3, toIndex: 1, label: '486,1 nm' },
    { fromIndex: 4, toIndex: 1, label: '434,0 nm' },
    { fromIndex: 5, toIndex: 1, label: '410,2 nm' },
  ],
};

const LEVELS = ['level', 'level-label', 'level-energy'];
const MOVES = [...LEVELS, 'emission', 'absorption'];

export const energyLevelProfile: DomainVisualProfile<EnergyLevelData> = {
  identity: {
    id: 'EnergyLevelView',
    nameVi: 'Giản đồ mức năng lượng',
    subject: 'physics',
    topicVi: 'Vật lí nguyên tử, mẫu Bohr',
    purposeVi: 'So sánh các mức năng lượng dừng và thấy photon phát ra hoặc hấp thụ ứng với chuyển dời nào.',
  },
  props: {
    levels: {
      descriptionVi: 'Các mức năng lượng dừng. Các vạch được vẽ theo thang năng lượng; khi hai mức quá sát, hình nới ra và ghi chú không theo tỉ lệ.',
      validVi: `Từ 1 đến ${MAX_LEVELS} mức, năng lượng khác nhau.`,
      type: 'danh sách mức',
      required: true,
      fields: {
        label: { descriptionVi: 'Tên mức.', validVi: 'Ví dụ "n = 1" hoặc "K".', type: 'chữ', required: true },
        energyEv: {
          descriptionVi: 'Năng lượng của mức.',
          validVi: 'Số hữu hạn; mức liên kết có năng lượng âm.',
          type: 'số',
          unit: 'eV',
          required: true,
        },
      },
    },
    transitions: {
      descriptionVi: 'Các chuyển dời giữa hai mức. Phát xạ vẽ nét liền đi xuống, hấp thụ vẽ nét gạch đi lên.',
      validVi: `Tối đa ${MAX_TRANSITIONS} chuyển dời.`,
      type: 'danh sách chuyển dời',
      required: false,
      fields: {
        fromIndex: { descriptionVi: 'Vị trí của mức đầu trong `levels`.', validVi: 'Số nguyên, đếm từ 0.', type: 'số nguyên', required: true },
        toIndex: { descriptionVi: 'Vị trí của mức cuối trong `levels`.', validVi: 'Số nguyên, đếm từ 0, khác mức đầu.', type: 'số nguyên', required: true },
        label: {
          descriptionVi: 'Nhãn của photon.',
          validVi: 'Ví dụ "hf", "10,2 eV", "656 nm" hoặc "2,47·10¹⁵ Hz". Có số thì phải khớp hiệu hai mức, lệch không quá 1%.',
          type: 'chữ',
          required: false,
        },
      },
    },
  },
  validate: validateEnergyLevel,
  rules: energyLevelRules,
  compute: {
    packages: ['fastnuclearquantum'],
    noteVi:
      'Năng lượng các mức lấy từ fastnuclearquantum qua `adaptBohrLevelsToEnergyProps`, hoặc do người soạn nhập. Hình tính hiệu hai mức để kiểm năng lượng và bước sóng photon.',
  },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    // Hiệu hai mức là 10,2 eV, không phải 12,1 eV.
    invalid: {
      input: { levels: TYPICAL.levels, transitions: [{ fromIndex: 1, toIndex: 0, label: '12,1 eV' }] },
      expectedPaths: ['transitions[0].label'],
    },
  },
  reveal: { 0: LEVELS, 25: MOVES, 75: [...MOVES, 'transition-label'], 100: [...MOVES, 'transition-label'] },
  describe: describeEnergyLevel,
  usage: physicsUsage('EnergyLevelView', TYPICAL, 'Ba mức năng lượng đầu của nguyên tử hydro và hai chuyển dời'),
};

export const energyLevelCatalog = catalogItemOf(energyLevelProfile);
