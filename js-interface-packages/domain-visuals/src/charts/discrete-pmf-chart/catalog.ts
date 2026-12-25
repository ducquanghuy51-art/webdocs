import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { chartCatalogItem, chartUsage } from '../shared/profile-parts.js';
import { describeDiscretePMFChart } from './describe.js';
import { MAX_POINTS } from './limits.js';
import { discretePMFChartScienceRules, validateDiscretePMFChart } from './schema.js';
import type { DiscretePMFChartData } from './types.js';

const TYPICAL: DiscretePMFChartData = {
  points: [
    { k: 0, probability: 0.1 },
    { k: 1, probability: 0.3 },
    { k: 2, probability: 0.4 },
    { k: 3, probability: 0.2 },
  ],
  highlightKs: [2],
  showCumulative: true,
  expectedValue: 1.7,
  variance: 0.81,
};

/** Poisson λ = 6 cắt ở k = 14: nhiều giá trị, có phần đuôi không vẽ. */
const EDGE: DiscretePMFChartData = {
  points: [
    0.0025, 0.0149, 0.0446, 0.0892, 0.1339, 0.1606, 0.1606, 0.1377, 0.1033, 0.0688, 0.0413, 0.0225, 0.0113, 0.0052, 0.0022,
  ].map((probability, k) => ({ k, probability })),
  tailProbability: 0.0014,
  showCumulative: true,
  highlightKs: [6],
};

export const discretePMFChartProfile: DomainVisualProfile<DiscretePMFChartData> = {
  identity: {
    id: 'DiscretePMFChartView',
    nameVi: 'Hàm khối xác suất (PMF)',
    subject: 'charts',
    topicVi: 'Biến ngẫu nhiên rời rạc',
    purposeVi: 'Thấy xác suất từng giá trị của biến ngẫu nhiên rời rạc và cách chúng cộng dồn thành hàm phân phối tích lũy.',
  },
  props: {
    points: {
      descriptionVi: 'Bảng phân phối xác suất.',
      validVi: `Từ 1 đến ${MAX_POINTS} giá trị, tổng xác suất bằng 1.`,
      type: 'danh sách giá trị',
      required: true,
      fields: {
        k: { descriptionVi: 'Giá trị của biến ngẫu nhiên.', validVi: 'Số tăng dần hoặc tên, không trùng.', type: 'số hoặc chữ', required: true },
        probability: { descriptionVi: 'Xác suất P(X = k).', validVi: 'Từ 0 đến 1.', type: 'số', required: true },
      },
    },
    highlightKs: { descriptionVi: 'Các giá trị thuộc biến cố đang xét.', validVi: 'Mỗi giá trị phải có trong bảng.', type: 'danh sách giá trị k', required: false },
    showCumulative: { descriptionVi: 'Vẽ thêm hàm phân phối tích lũy với trục phải.', validVi: 'true hoặc false.', type: 'đúng/sai', required: false },
    expectedValue: { descriptionVi: 'Kỳ vọng E[X], vẽ thành vạch đứng.', validVi: 'Phải khớp bảng phân phối; k phải là số.', type: 'số', required: false },
    variance: { descriptionVi: 'Phương sai Var(X).', validVi: 'Không âm, phải khớp bảng phân phối.', type: 'số', required: false },
    tailProbability: { descriptionVi: 'Xác suất của phần đuôi không vẽ.', validVi: 'Từ 0 đến 1.', type: 'số', required: false },
  },
  validate: validateDiscretePMFChart,
  rules: discretePMFChartScienceRules,
  compute: { packages: ['faststats'], noteVi: 'Xác suất lấy từ faststats hoặc do người soạn nhập; hình tính lại tổng, kỳ vọng và phương sai để đối chiếu.' },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: {
      input: { points: [{ k: 0, probability: -0.2 }, { k: 1, probability: 0.5, color: 'accent' }], highlightKs: [7] },
      expectedPaths: ['points[0].probability', 'points[1].color', 'highlightKs[0]'],
    },
  },
  reveal: {
    0: ['axis', 'tick', 'axis-title', 'category', 'legend'],
    25: ['axis', 'tick', 'axis-title', 'category', 'legend', 'stem', 'marker', 'cdf', 'cdf-jump'],
    75: ['axis', 'tick', 'axis-title', 'category', 'legend', 'stem', 'marker', 'cdf', 'cdf-jump', 'value', 'mean', 'moments'],
    100: ['axis', 'tick', 'axis-title', 'category', 'legend', 'stem', 'marker', 'cdf', 'cdf-jump', 'value', 'mean', 'moments'],
  },
  describe: describeDiscretePMFChart,
  usage: chartUsage('DiscretePMFChartView', TYPICAL, 'Hàm khối xác suất kèm hàm phân phối tích lũy'),
};

export const discretePMFChartCatalog = chartCatalogItem(discretePMFChartProfile);
