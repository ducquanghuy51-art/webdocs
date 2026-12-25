import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { axisNameProps, chartCatalogItem, chartUsage } from '../shared/profile-parts.js';
import { describeHistogram } from './describe.js';
import { MAX_BINS } from './model.js';
import { histogramScienceRules, validateHistogram } from './schema.js';
import type { HistogramData } from './types.js';

const TYPICAL: HistogramData = {
  xLabel: 'Thời gian tự học (giờ/tuần)',
  yLabel: 'Tần số (học sinh)',
  bins: [
    { from: 0, to: 2, count: 3 },
    { from: 2, to: 4, count: 8 },
    { from: 4, to: 6, count: 14 },
    { from: 6, to: 8, count: 9 },
  ],
};

/** Lớp rộng khác nhau, có lớp rỗng, bật cả hai đường và có lớp được nhấn. */
const EDGE: HistogramData = {
  xLabel: 'Thời gian đến trường (phút)',
  yLabel: 'Tần số (học sinh)',
  bins: [
    { from: 0, to: 10, count: 12 },
    { from: 10, to: 15, count: 21 },
    { from: 15, to: 20, count: 26 },
    { from: 20, to: 30, count: 18 },
    { from: 30, to: 40, count: 0 },
    { from: 40, to: 60, count: 5 },
  ],
  showPolygon: true,
  showOgive: true,
  highlightBins: [2],
};

const flag = (descriptionVi: string) => ({ descriptionVi, validVi: 'true hoặc false; bỏ trống là false.', type: 'bật/tắt', required: false as const });

export const histogramProfile: DomainVisualProfile<HistogramData> = {
  identity: {
    id: 'HistogramView',
    nameVi: 'Biểu đồ tần số ghép nhóm',
    subject: 'charts',
    topicVi: 'Mẫu số liệu ghép nhóm',
    purposeVi: 'Thấy số liệu tập trung ở khoảng nào, phân bố cân đối hay lệch, qua diện tích các cột liền nhau.',
  },
  props: {
    ...axisNameProps,
    bins: {
      descriptionVi: 'Các lớp số liệu, từ trái sang phải.',
      validVi: `Từ 1 đến ${MAX_BINS} lớp liền nhau.`,
      type: 'danh sách lớp',
      required: true,
      fields: {
        from: { descriptionVi: 'Đầu mút trái, thuộc lớp.', validVi: 'Bằng đầu mút phải của lớp trước.', type: 'số', required: true },
        to: { descriptionVi: 'Đầu mút phải, không thuộc lớp.', validVi: 'Lớn hơn đầu mút trái.', type: 'số', required: true },
        count: { descriptionVi: 'Tần số của lớp.', validVi: 'Số không âm; ít nhất một lớp lớn hơn 0.', type: 'số', required: true },
        label: {
          descriptionVi: 'Tên riêng của lớp, viết thay cho đầu mút.',
          validVi: 'Đặt cho mọi lớp hoặc bỏ trống ở mọi lớp.',
          type: 'chữ',
          required: false,
        },
      },
    },
    showPolygon: flag('Vẽ đường gấp khúc nối trung điểm cạnh trên của các cột.'),
    showOgive: flag('Vẽ đường tần suất tích lũy theo trục phần trăm bên phải.'),
    highlightBins: {
      descriptionVi: 'Các lớp được nhấn.',
      validVi: 'Số thứ tự của lớp, đếm từ 0.',
      type: 'danh sách số nguyên',
      required: false,
    },
  },
  validate: validateHistogram,
  rules: histogramScienceRules,
  compute: {
    packages: ['faststats'],
    noteVi: 'Đầu mút và tần số do người soạn nhập hoặc lấy từ phép ghép nhóm của faststats; mật độ tần số và tần suất tích lũy do hình tính từ đó.',
  },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: {
      input: { bins: [{ from: 0, to: 2, count: 3 }, { from: 3, to: 5, count: 8 }] },
      expectedPaths: ['bins[1].from'],
    },
  },
  reveal: {
    0: ['axis', 'tick', 'axis-title', 'bin-label'],
    25: ['axis', 'tick', 'axis-title', 'bin-label', 'bin'],
    75: ['axis', 'tick', 'axis-title', 'bin-label', 'bin'],
    100: ['axis', 'tick', 'axis-title', 'bin-label', 'bin'],
  },
  describe: describeHistogram,
  usage: chartUsage('HistogramView', TYPICAL, 'Biểu đồ tần số ghép nhóm số giờ tự học mỗi tuần'),
};

export const histogramCatalog = chartCatalogItem(histogramProfile);
