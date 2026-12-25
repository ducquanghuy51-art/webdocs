import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { chartCatalogItem, chartUsage } from '../shared/profile-parts.js';
import { describeRadarChart } from './describe.js';
import { MAX_AXES, MAX_SERIES, MIN_AXES } from './limits.js';
import { radarChartScienceRules, validateRadarChart } from './schema.js';
import type { RadarChartData } from './types.js';

const TYPICAL: RadarChartData = {
  axes: ['Tốc độ', 'Độ chính xác', 'Bộ nhớ', 'Ổn định', 'Mở rộng'],
  series: [
    { label: 'Thuật toán A', values: [88, 92, 74, 90, 82] },
    { label: 'Thuật toán B', values: [72, 80, 91, 78, 86] },
  ],
  maxValue: 100,
};

/** Sáu chuỗi, tám trục tên dài, có giá trị 0 và giá trị chạm vành. */
const EDGE: RadarChartData = {
  axes: [
    'Khả năng tính toán',
    'Lập luận toán học',
    'Giải quyết vấn đề',
    'Giao tiếp toán học',
    'Sử dụng công cụ',
    'Mô hình hóa',
    'Tư duy phản biện',
    'Hợp tác nhóm',
  ],
  maxValue: 10,
  series: Array.from({ length: MAX_SERIES }, (_, s) => ({
    label: `Lớp 12A${s + 1} chuyên Toán`,
    values: Array.from({ length: 8 }, (_, i) => (s * 3 + i * 7) % 11),
  })),
};

export const radarChartProfile: DomainVisualProfile<RadarChartData> = {
  identity: {
    id: 'RadarChartView',
    nameVi: 'Biểu đồ mạng nhện (Radar)',
    subject: 'charts',
    topicVi: 'So sánh đa tiêu chí',
    purposeVi: 'So sánh vài đối tượng trên nhiều tiêu chí cùng thang đo, thấy mỗi đối tượng mạnh và yếu ở đâu.',
  },
  props: {
    axes: { descriptionVi: 'Tên các trục, xếp theo chiều kim đồng hồ từ đỉnh.', validVi: `Từ ${MIN_AXES} đến ${MAX_AXES} trục.`, type: 'danh sách chữ', required: true },
    series: {
      descriptionVi: 'Các đối tượng được so sánh.',
      validVi: `Từ 1 đến ${MAX_SERIES} chuỗi.`,
      type: 'danh sách chuỗi',
      required: true,
      fields: {
        label: { descriptionVi: 'Tên đối tượng trong chú giải.', validVi: 'Chữ, không trùng nhau.', type: 'chữ', required: true },
        values: { descriptionVi: 'Một giá trị cho mỗi trục.', validVi: 'Từ 0 đến maxValue.', type: 'danh sách số', required: true },
      },
    },
    maxValue: { descriptionVi: 'Giá trị ở vành ngoài cùng.', validVi: 'Số dương; bỏ trống thì lấy số tròn gần nhất không nhỏ hơn giá trị lớn nhất, tối đa 100.', type: 'số', required: false },
  },
  validate: validateRadarChart,
  rules: radarChartScienceRules,
  compute: { packages: ['faststats'], noteVi: 'Điểm số do người soạn nhập trên cùng một thang; hình không tự chuẩn hóa.' },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: {
      input: { axes: ['A', 'B', 'C'], series: [{ label: 'X', values: [1, -2], color: 'accent' }] },
      expectedPaths: ['series[0].color', 'series[0].values'],
    },
  },
  reveal: {
    0: ['ring', 'spoke', 'scale-tick', 'axis-label', 'legend'],
    25: ['ring', 'spoke', 'scale-tick', 'axis-label', 'legend', 'area', 'vertex'],
    75: ['ring', 'spoke', 'scale-tick', 'axis-label', 'legend', 'area', 'vertex'],
    100: ['ring', 'spoke', 'scale-tick', 'axis-label', 'legend', 'area', 'vertex'],
  },
  describe: describeRadarChart,
  usage: chartUsage('RadarChartView', TYPICAL, 'Biểu đồ mạng nhện so sánh hai thuật toán trên năm tiêu chí'),
};

export const radarChartCatalog = chartCatalogItem(radarChartProfile);
