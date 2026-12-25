import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { chartCatalogItem, chartUsage } from '../shared/profile-parts.js';
import { describeHypothesisTestStage } from './describe.js';
import { hypothesisTestStageScienceRules, validateHypothesisTestStage } from './schema.js';
import type { HypothesisTestStageData } from './types.js';

const TYPICAL: HypothesisTestStageData = { h0: 'μ = 0', h1: 'μ ≠ 0', statisticValue: 2.3, criticalValue: 1.96, pValue: 0.021 };

/** Kiểm định t phía trái với mẫu nhỏ, giả thuyết viết thành câu. */
const EDGE: HypothesisTestStageData = {
  h0: 'thời gian chờ trung bình tại phòng khám vẫn là 25 phút',
  h1: 'thời gian chờ trung bình tại phòng khám đã giảm xuống dưới 25 phút',
  statisticValue: -3.12,
  degreesOfFreedom: 9,
  tails: 'left-tailed',
  alpha: 0.01,
  criticalValue: -2.821,
  pValue: 0.0062,
};

const BASE = ['hypothesis', 'curve', 'axis', 'tick', 'critical-line', 'critical-value', 'statistic-value', 'legend'];

export const hypothesisTestStageProfile: DomainVisualProfile<HypothesisTestStageData> = {
  identity: {
    id: 'HypothesisTestStageView',
    nameVi: 'Kiểm định giả thuyết',
    subject: 'charts',
    topicVi: 'Kiểm định giả thuyết thống kê',
    purposeVi: 'Thấy thống kê kiểm định rơi vào miền bác bỏ hay không, và vì sao p-value dẫn tới kết luận.',
  },
  props: {
    h0: { descriptionVi: 'Giả thuyết H₀, không gồm chữ "H₀:".', validVi: 'Công thức hoặc câu chữ.', type: 'chữ', required: false },
    h1: { descriptionVi: 'Đối thuyết H₁, không gồm chữ "H₁:".', validVi: 'Công thức hoặc câu chữ.', type: 'chữ', required: false },
    statisticLabel: {
      descriptionVi: 'Ký hiệu của thống kê.',
      validVi: 'Bỏ trống thì viết z, hoặc t khi có bậc tự do.',
      type: 'chữ',
      required: false,
    },
    statisticValue: { descriptionVi: 'Giá trị thống kê kiểm định.', validVi: 'Số hữu hạn.', type: 'số', required: true },
    degreesOfFreedom: {
      descriptionVi: 'Bậc tự do của phân phối Student.',
      validVi: 'Từ 1; bỏ trống là phân phối chuẩn tắc.',
      type: 'số',
      required: false,
    },
    alpha: { descriptionVi: 'Mức ý nghĩa α.', validVi: 'Từ 0,0001 đến 0,25; bỏ trống là 0,05.', type: 'số', required: false },
    tails: {
      descriptionVi: 'Phía của miền bác bỏ.',
      validVi: '"two-tailed" (mặc định), "right-tailed" hoặc "left-tailed".',
      type: 'lựa chọn',
      required: false,
    },
    criticalValue: {
      descriptionVi: 'Giá trị tới hạn; bỏ trống thì hình tự tính.',
      validVi: 'Khớp với α và số phía; số âm khi kiểm định phía trái.',
      type: 'số',
      required: false,
    },
    pValue: {
      descriptionVi: 'p-value; bỏ trống thì hình tự tính.',
      validVi: 'Từ 0 đến 1, khớp với thống kê.',
      type: 'số',
      required: false,
    },
  },
  validate: validateHypothesisTestStage,
  rules: hypothesisTestStageScienceRules,
  compute: {
    packages: ['faststats'],
    noteVi: 'Thống kê, giá trị tới hạn và p-value lấy từ faststats hoặc do người soạn nhập; hình tính lại hai giá trị sau để kiểm và để vẽ.',
  },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: {
      input: { statisticValue: 1.2, criticalValue: 1.645, pValue: 0.014 },
      expectedPaths: ['criticalValue', 'pValue'],
    },
  },
  reveal: {
    0: BASE,
    25: [...BASE, 'rejection-region'],
    75: [...BASE, 'rejection-region', 'statistic', 'conclusion'],
    100: [...BASE, 'rejection-region', 'statistic', 'conclusion'],
  },
  describe: describeHypothesisTestStage,
  usage: chartUsage('HypothesisTestStageView', TYPICAL, 'Kiểm định hai phía với thống kê z = 2,3 và mức ý nghĩa 0,05'),
};

export const hypothesisTestStageCatalog = chartCatalogItem(hypothesisTestStageProfile);
