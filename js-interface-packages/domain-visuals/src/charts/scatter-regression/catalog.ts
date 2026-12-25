import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { axisNameProps, chartCatalogItem, chartUsage } from '../shared/profile-parts.js';
import { describeScatterRegression } from './describe.js';
import { scatterRegressionScienceRules, validateScatterRegression } from './schema.js';
import type { ScatterRegressionData } from './types.js';

const TYPICAL: ScatterRegressionData = {
  xLabel: 'Thời gian t (s)',
  yLabel: 'Quãng đường s (m)',
  points: [{ x: 1, y: 2.1 }, { x: 2, y: 3.9 }, { x: 3, y: 6.2 }, { x: 4, y: 8 }],
  slope: 2,
  intercept: 0.05,
  rSquared: 0.998,
};

/** Tương quan nghịch, giá trị lớn và âm, bật mọi thành phần. */
const EDGE: ScatterRegressionData = {
  xLabel: 'Độ cao (m)',
  yLabel: 'Nhiệt độ (°C)',
  points: [
    { x: 0, y: 28.4 },
    { x: 500, y: 25.1 },
    { x: 900, y: 23.6 },
    { x: 1500, y: 18.9 },
    { x: 1600, y: 19.8 },
    { x: 2200, y: 15.2 },
    { x: 2800, y: 10.9 },
    { x: 3143, y: 9.4 },
    { x: 4300, y: 1.2 },
    { x: 5200, y: -3.4 },
  ],
  slope: -0.00623,
  intercept: 28.71,
  rSquared: 0.997,
  showEquation: true,
  showResiduals: true,
};

const flag = (descriptionVi: string, fallback: boolean) => ({
  descriptionVi,
  validVi: `true hoặc false; bỏ trống là ${fallback}.`,
  type: 'bật/tắt',
  required: false as const,
});
const coefficient = (descriptionVi: string, validVi: string) => ({ descriptionVi, validVi, type: 'số', required: false as const });

export const scatterRegressionProfile: DomainVisualProfile<ScatterRegressionData> = {
  identity: {
    id: 'ScatterRegressionView',
    nameVi: 'Biểu đồ phân tán và hồi quy',
    subject: 'charts',
    topicVi: 'Tương quan và hồi quy tuyến tính',
    purposeVi: 'Thấy hai đại lượng có liên hệ tuyến tính hay không, mạnh đến đâu và đường nào khớp nhất.',
  },
  props: {
    ...axisNameProps,
    points: {
      descriptionVi: 'Các cặp số đo.',
      validVi: 'Ít nhất một điểm; có đường hồi quy thì cần hai hoành độ khác nhau.',
      type: 'danh sách điểm',
      required: true,
      fields: {
        x: { descriptionVi: 'Hoành độ.', validVi: 'Số hữu hạn.', type: 'số', required: true },
        y: { descriptionVi: 'Tung độ.', validVi: 'Số hữu hạn.', type: 'số', required: true },
      },
    },
    slope: coefficient('Hệ số góc của đường hồi quy, để đối chiếu với các điểm; ghi thì vẽ đường.', 'Khớp với các điểm, sai số chỉ do làm tròn.'),
    intercept: coefficient('Tung độ gốc của đường hồi quy.', 'Ghi cùng slope; khớp với các điểm.'),
    rSquared: coefficient('Hệ số xác định R².', 'Từ 0 đến 1, khớp với các điểm.'),
    showEquation: flag('Ghi phương trình đường hồi quy; bật thì vẽ đường, hệ số tính từ các điểm.', false),
    showR2: flag('Ghi R² nếu có rSquared; ghi rõ true thì vẽ đường và tự tính R².', true),
    showResiduals: flag('Vẽ phần dư: đoạn thẳng đứng từ mỗi điểm tới đường; bật thì vẽ cả đường.', false),
  },
  validate: validateScatterRegression,
  rules: scatterRegressionScienceRules,
  compute: {
    packages: ['faststats'],
    noteVi: 'Hệ số góc, tung độ gốc và R² lấy từ `statRegression` của faststats hoặc do người soạn nhập; hình tính lại từ các điểm để kiểm và để vẽ.',
  },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: {
      input: { points: TYPICAL.points, slope: 1.98, intercept: 0.1, rSquared: 0.996 },
      expectedPaths: ['slope', 'rSquared'],
    },
  },
  reveal: {
    0: ['axis', 'tick', 'axis-title', 'r-squared'],
    25: ['axis', 'tick', 'axis-title', 'r-squared', 'point', 'regression-line'],
    75: ['axis', 'tick', 'axis-title', 'r-squared', 'point', 'regression-line'],
    100: ['axis', 'tick', 'axis-title', 'r-squared', 'point', 'regression-line'],
  },
  describe: describeScatterRegression,
  usage: chartUsage('ScatterRegressionView', TYPICAL, 'Biểu đồ phân tán và đường hồi quy của bốn cặp số đo'),
};

export const scatterRegressionCatalog = chartCatalogItem(scatterRegressionProfile);
