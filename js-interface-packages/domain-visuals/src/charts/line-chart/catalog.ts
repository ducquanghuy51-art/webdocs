import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { MIN_CURVE_POINTS } from '../../contracts/science.js';
import { chartCatalogItem, chartUsage } from '../shared/profile-parts.js';
import { describeLineChart } from './describe.js';
import { MAX_SERIES } from './limits.js';
import { lineChartScienceRules, validateLineChart } from './schema.js';
import type { LineChartData } from './types.js';

const monthly = (values: readonly number[]) => values.map((y, index) => ({ x: index + 1, y }));

const TYPICAL: LineChartData = {
  series: [{ label: 'Hà Nội', points: monthly([17, 18, 20.5, 24.5, 28, 30, 30, 29.5]) }],
  xLabel: 'Tháng',
  yLabel: 'Nhiệt độ (°C)',
};

const EDGE: LineChartData = {
  series: [
    { label: 'Hà Nội', points: monthly([17, 18, 20.5, 24.5, 28, 30, 30, 29.5]) },
    { label: 'Sa Pa', points: monthly([8.7, 10.3, 13.9, 17.1, 18.9, 19.9, 19.9, 19.6]) },
    { label: 'Huế', points: monthly([20, 21, 23.2, 26.1, 28.4, 29.4, 29.4, 29]) },
    { label: 'Đà Lạt', points: monthly([16.1, 17.2, 18.4, 19.4, 19.7, 19.4, 18.9, 18.8]) },
    { label: 'Thành phố Hồ Chí Minh', points: monthly([26, 26.8, 28, 29.2, 28.8, 27.8, 27.5, 27.4]) },
    { label: 'Đỉnh núi Mẫu Sơn', points: monthly([-1.2, 1.4, 6.8, 13.5, 18.6, 20.4, 21, 20.6]) },
  ],
  xLabel: 'Tháng',
  yLabel: 'Nhiệt độ (°C)',
};

export const lineChartProfile: DomainVisualProfile<LineChartData> = {
  identity: {
    id: 'LineChartView',
    nameVi: 'Biểu đồ đường đa chuỗi',
    subject: 'charts',
    topicVi: 'Biểu diễn số liệu theo thời gian',
    purposeVi: 'Thấy xu hướng tăng, giảm của một hoặc nhiều đại lượng theo thời gian hay theo một biến liên tục.',
  },
  props: {
    series: {
      descriptionVi: 'Các chuỗi số liệu, mỗi chuỗi một đường.',
      validVi: `Từ 1 đến ${MAX_SERIES} chuỗi; nhiều hơn thì gộp nhóm hoặc chia hình.`,
      type: 'danh sách chuỗi',
      required: true,
      fields: {
        label: {
          descriptionVi: 'Tên chuỗi, ghi ở cuối đường hoặc trong chú giải.',
          validVi: 'Chữ, không trùng nhau.',
          type: 'chữ',
          required: true,
        },
        points: {
          descriptionVi: 'Các điểm của chuỗi.',
          validVi: 'Ít nhất một điểm, hoành độ tăng dần.',
          type: 'danh sách điểm',
          required: true,
          fields: {
            x: { descriptionVi: 'Hoành độ.', validVi: 'Số hữu hạn, lớn hơn điểm trước.', type: 'số', required: true },
            y: { descriptionVi: 'Tung độ.', validVi: 'Số hữu hạn.', type: 'số', required: true },
          },
        },
        kind: {
          descriptionVi: 'Số liệu rời hay đường cong của một hàm trơn.',
          validVi: `"data" (mặc định) hoặc "curve"; "curve" cần từ ${MIN_CURVE_POINTS} điểm.`,
          type: 'lựa chọn',
          required: false,
        },
      },
    },
    xLabel: { descriptionVi: 'Tên trục ngang.', validVi: 'Chữ ngắn, kèm đơn vị nếu có.', type: 'chữ', required: false },
    yLabel: { descriptionVi: 'Tên trục đứng.', validVi: 'Chữ ngắn, kèm đơn vị nếu có.', type: 'chữ', required: false },
  },
  validate: validateLineChart,
  rules: lineChartScienceRules,
  compute: { packages: ['faststats'], noteVi: 'Điểm do người soạn nhập hoặc lấy từ dữ liệu của faststats; hình không nội suy thêm.' },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: {
      input: { series: [{ label: 'Hà Nội', points: [{ x: 1, y: 17 }, { x: 3, y: 20 }, { x: 2, y: 18 }] }] },
      expectedPaths: ['series[0].points[2].x'],
    },
  },
  reveal: {
    0: ['axis', 'axis-title', 'tick', 'series-point', 'series-label'],
    25: ['axis', 'axis-title', 'tick', 'series-point', 'series-label', 'series-line'],
    75: ['axis', 'axis-title', 'tick', 'series-point', 'series-label', 'series-line'],
    100: ['axis', 'axis-title', 'tick', 'series-point', 'series-label', 'series-line'],
  },
  describe: describeLineChart,
  usage: chartUsage('LineChartView', TYPICAL, 'Biểu đồ đường nhiệt độ trung bình tháng ở Hà Nội'),
};

export const lineChartCatalog = chartCatalogItem(lineChartProfile);
