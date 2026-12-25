import type { DomainCatalogItem } from '../../catalog.js';
import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { chemistryUsage } from '../shared/usage.js';
import { describeTitrationBench } from './describe.js';
import { titrationBenchRules, validateTitrationBench } from './schema.js';
import type { TitrationBenchData } from './types.js';

const typical: TitrationBenchData = {
  setup: { kind: 'strong-acid-strong-base', analyteVolumeMl: 25, analyteConcentrationM: 0.1, titrantConcentrationM: 0.1 },
};

export const titrationBenchProfile: DomainVisualProfile<TitrationBenchData> = {
  identity: {
    id: 'TitrationBenchView',
    nameVi: 'Đường cong chuẩn độ pH',
    subject: 'chemistry',
    topicVi: 'Chuẩn độ acid – base',
    purposeVi: 'Người học thấy pH đổi chậm rồi nhảy vọt quanh điểm tương đương, từ đó chọn được chất chỉ thị.',
  },
  props: {
    setup: {
      type: 'đối tượng',
      required: false,
      descriptionVi: 'Nồng độ và thể tích của phép chuẩn độ; hình tự tính cả đường cong và điểm tương đương.',
      validVi: 'có khi không khai "points"',
      fields: {
        kind: {
          type: 'lựa chọn',
          required: true,
          descriptionVi: 'Chất cần chuẩn độ, rồi tới dung dịch chuẩn.',
          validVi: 'strong-acid-strong-base, weak-acid-strong-base, strong-base-strong-acid hoặc weak-base-strong-acid',
        },
        analyteVolumeMl: { type: 'số', required: true, unit: 'mL', descriptionVi: 'Thể tích dung dịch cần chuẩn độ.', validVi: 'từ 0,1 đến 10000' },
        analyteConcentrationM: { type: 'số', required: true, unit: 'mol/L', descriptionVi: 'Nồng độ dung dịch cần chuẩn độ.', validVi: 'từ 0,0001 đến 1' },
        titrantConcentrationM: { type: 'số', required: true, unit: 'mol/L', descriptionVi: 'Nồng độ dung dịch chuẩn.', validVi: 'từ 0,0001 đến 1' },
        pKa: {
          type: 'số',
          required: false,
          descriptionVi: 'pKa của acid yếu, hoặc của acid liên hợp khi chuẩn độ base yếu.',
          validVi: 'từ 1 đến 13; bắt buộc với chất yếu, bỏ trống với chất mạnh',
        },
        maxTitrantVolumeMl: {
          type: 'số',
          required: false,
          unit: 'mL',
          descriptionVi: 'Thể tích dung dịch chuẩn ở cuối trục ngang.',
          validVi: 'lớn hơn thể tích tương đương; bỏ trống thì lấy gấp đôi',
        },
      },
    },
    points: {
      type: 'danh sách điểm',
      required: false,
      descriptionVi: 'Số liệu đo; hình đánh dấu từng điểm và nối trơn qua đúng các điểm đó.',
      validVi: 'từ 2 điểm, thể tích tăng dần, pH đi một chiều; có khi không khai "setup"',
      fields: {
        volumeMl: { type: 'số', required: true, unit: 'mL', descriptionVi: 'Thể tích dung dịch chuẩn đã thêm.', validVi: 'từ 0 trở lên' },
        ph: { type: 'số', required: true, descriptionVi: 'pH đo được.', validVi: 'từ 0 đến 14' },
      },
    },
    equivalencePoint: {
      type: 'đối tượng',
      required: false,
      descriptionVi: 'Điểm tương đương. Có "setup" thì hình tự tính; chỉ ghi khi muốn đổi tên điểm.',
      validVi: 'nằm trên đường chuẩn độ, đúng chỗ pH nhảy vọt',
      fields: {
        volumeMl: { type: 'số', required: true, unit: 'mL', descriptionVi: 'Thể tích tương đương.', validVi: 'trong khoảng số liệu' },
        ph: { type: 'số', required: true, descriptionVi: 'pH tại điểm tương đương.', validVi: 'từ 0 đến 14' },
        label: { type: 'chữ', required: false, descriptionVi: 'Tên điểm, thay cho "Điểm tương đương".', validVi: 'một dòng ngắn' },
      },
    },
  },
  validate: validateTitrationBench,
  rules: titrationBenchRules,
  compute: {
    packages: ['fastappliedchemistry'],
    noteVi:
      'Với "setup", hình tự giải cân bằng điện tích. Số liệu lấy từ fastappliedchemistry thì đưa vào "points" qua adaptAppliedTitrationToProps.',
  },
  samples: {
    typical,
    edge: {
      setup: {
        kind: 'weak-base-strong-acid',
        analyteVolumeMl: 50,
        analyteConcentrationM: 0.02,
        titrantConcentrationM: 0.05,
        pKa: 9.25,
        maxTitrantVolumeMl: 30,
      },
      equivalencePoint: { volumeMl: 20, ph: 5.55, label: 'Điểm tương đương của phép chuẩn độ ammonia' },
    },
    // Bốn điểm quá thưa: nối lại thành đường gần thẳng, mất hẳn bước nhảy pH.
    invalid: {
      input: {
        points: [
          { volumeMl: 0, ph: 1 },
          { volumeMl: 12.5, ph: 2.2 },
          { volumeMl: 25, ph: 7 },
          { volumeMl: 35, ph: 12 },
        ],
        equivalencePoint: { volumeMl: 25, ph: 7 },
      },
      expectedPaths: ['points'],
    },
  },
  reveal: {
    0: ['axes'],
    25: ['axes', 'curve'],
    75: ['axes', 'curve', 'equivalence', 'equivalence-label'],
    100: ['axes', 'curve', 'equivalence', 'equivalence-label'],
  },
  describe: describeTitrationBench,
  usage: chemistryUsage('TitrationBenchView', typical, 'Đường chuẩn độ HCl bằng NaOH'),
};

export const titrationBenchCatalog: DomainCatalogItem = {
  id: 'TitrationBenchView',
  baseName: 'TitrationBench',
  domain: 'chemistry',
  domainLabelVi: 'Hóa học',
  titleVi: 'Đường cong chuẩn độ pH',
  descriptionVi: 'Đồ thị pH theo thể tích dung dịch chuẩn kèm điểm tương đương.',
  computePackages: ['fastappliedchemistry'],
  defaultProps: { ...typical },
  props: [
    { name: 'setup', type: 'TitrationSetup', required: false, description: 'Nồng độ và thể tích để tính đường cong.' },
    { name: 'points', type: 'readonly TitrationPoint[]', required: false, description: 'Số liệu (V, pH), dùng thay cho setup.' },
    { name: 'equivalencePoint', type: 'EquivalencePoint', required: false, description: 'Điểm tương đương của số liệu.' },
  ],
};
