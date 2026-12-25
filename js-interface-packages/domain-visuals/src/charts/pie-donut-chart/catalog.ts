import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { chartCatalogItem, chartUsage } from '../shared/profile-parts.js';
import { describePieDonutChart } from './describe.js';
import { DEFAULT_INNER_RATIO, MAX_INNER_RATIO, MAX_SLICES } from './limits.js';
import { pieDonutChartScienceRules, validatePieDonutChart } from './schema.js';
import type { PieDonutChartData } from './types.js';

const TYPICAL: PieDonutChartData = {
  slices: [
    { label: 'Toán', value: 42 },
    { label: 'Vật lý', value: 28 },
    { label: 'Hóa học', value: 18 },
    { label: 'Tin học', value: 12 },
  ],
  centerLabel: '100%',
};

/** Sáu nhóm, nhiều lát rất nhỏ nằm sát nhau và tên dài. */
const EDGE: PieDonutChartData = {
  slices: [
    { label: 'Nông nghiệp, lâm nghiệp và thủy sản', value: 86 },
    { label: 'Công nghiệp chế biến, chế tạo', value: 9 },
    { label: 'Xây dựng', value: 2 },
    { label: 'Dịch vụ lưu trú', value: 1.5 },
    { label: 'Khai khoáng', value: 1 },
    { label: 'Khác', value: 0.5 },
  ],
  innerRadiusRatio: 0,
  centerLabel: 'Cơ cấu năm 2025',
};

export const pieDonutChartProfile: DomainVisualProfile<PieDonutChartData> = {
  identity: {
    id: 'PieDonutChartView',
    nameVi: 'Biểu đồ tròn / Vành khuyên (Donut)',
    subject: 'charts',
    topicVi: 'Cơ cấu tỉ lệ',
    purposeVi: 'Thấy mỗi thành phần chiếm bao nhiêu phần của tổng thể.',
  },
  props: {
    slices: {
      descriptionVi: 'Các thành phần, vẽ theo chiều kim đồng hồ từ đỉnh.',
      validVi: `Từ 1 đến ${MAX_SLICES} nhóm, tổng lớn hơn 0.`,
      type: 'danh sách lát',
      required: true,
      fields: {
        label: { descriptionVi: 'Tên thành phần trong chú giải.', validVi: 'Chữ, không trùng nhau.', type: 'chữ', required: true },
        value: { descriptionVi: 'Độ lớn của thành phần.', validVi: 'Số không âm.', type: 'số', required: true },
      },
    },
    innerRadiusRatio: {
      descriptionVi: 'Bán kính lỗ so với bán kính ngoài.',
      validVi: `Từ 0 (tròn) đến ${String(MAX_INNER_RATIO).replace('.', ',')}; mặc định ${String(DEFAULT_INNER_RATIO).replace('.', ',')}.`,
      type: 'số',
      required: false,
    },
    centerLabel: { descriptionVi: 'Chữ giữa vành; biểu đồ tròn hoặc lỗ quá nhỏ thì đặt trên chú giải.', validVi: 'Chữ ngắn.', type: 'chữ', required: false },
  },
  validate: validatePieDonutChart,
  rules: pieDonutChartScienceRules,
  compute: { packages: ['faststats'], noteVi: 'Giá trị do người soạn nhập hoặc lấy từ bảng tần số; hình tính phần trăm, các lát bằng nhau hết thì ghi cùng một số.' },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: {
      input: { slices: [{ label: 'A', value: -5, color: 'accent' }, { label: 'B', value: 10 }] },
      expectedPaths: ['slices[0].color', 'slices[0].value'],
    },
  },
  reveal: {
    0: ['legend', 'badge', 'center-label'],
    25: ['legend', 'badge', 'center-label', 'slice'],
    75: ['legend', 'badge', 'center-label', 'slice'],
    100: ['legend', 'badge', 'center-label', 'slice'],
  },
  describe: describePieDonutChart,
  usage: chartUsage('PieDonutChartView', TYPICAL, 'Biểu đồ vành khuyên cơ cấu bốn môn học'),
};

export const pieDonutChartCatalog = chartCatalogItem(pieDonutChartProfile);
