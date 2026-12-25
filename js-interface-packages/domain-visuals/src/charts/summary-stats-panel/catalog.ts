import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { chartCatalogItem, chartUsage } from '../shared/profile-parts.js';
import { describeSummaryStatsPanel } from './describe.js';
import { MAX_STATS } from './limits.js';
import { summaryStatsPanelScienceRules, validateSummaryStatsPanel } from './schema.js';
import type { SummaryStatsPanelData } from './types.js';

const TYPICAL: SummaryStatsPanelData = {
  data: [4, 5, 6, 7, 7, 8, 9, 10],
  divisor: 'n-1',
  stats: [
    { label: 'Cỡ mẫu', value: 8 },
    { label: 'Trung bình', value: 7 },
    { label: 'Trung vị', value: 7 },
    { label: 'Độ lệch chuẩn', value: 2 },
    { label: 'Nhỏ nhất', value: 4 },
    { label: 'Lớn nhất', value: 10 },
  ],
};

/** Tên dài, số rất lớn, rất nhỏ, số âm và giá trị bằng chữ. */
const EDGE: SummaryStatsPanelData = {
  subtitle: 'Khảo sát thu nhập hộ gia đình',
  divisor: 'n',
  columns: 2,
  stats: [
    { label: 'Cỡ mẫu', value: 1200000 },
    { label: 'Trung bình', value: 1234.567, unit: 'triệu đồng/năm' },
    { label: 'Độ lệch chuẩn của toàn bộ tổng thể khảo sát', value: 0.00012 },
    { label: 'Chênh lệch so với năm trước', value: -9876543, unit: 'đồng' },
    { label: 'Nhận xét', value: 'Phân phối lệch phải rõ rệt' },
    { label: 'x̄ có trọng số', value: 12.5 },
  ],
};

export const summaryStatsPanelProfile: DomainVisualProfile<SummaryStatsPanelData> = {
  identity: {
    id: 'SummaryStatsPanelView',
    nameVi: 'Bảng chỉ số thống kê mô tả',
    subject: 'charts',
    topicVi: 'Thống kê mô tả',
    purposeVi: 'Đọc nhanh cỡ mẫu, xu thế trung tâm và độ phân tán của một bộ số liệu.',
  },
  props: {
    stats: {
      descriptionVi: 'Các thẻ chỉ số, xếp theo hàng từ trái sang phải.',
      validVi: `Từ 1 đến ${MAX_STATS} chỉ số.`,
      type: 'danh sách chỉ số',
      required: true,
      fields: {
        label: { descriptionVi: 'Tên chỉ số, có thể là ký hiệu TeX.', validVi: 'Chữ, không trùng nhau.', type: 'chữ', required: true },
        value: { descriptionVi: 'Giá trị chỉ số.', validVi: 'Số hữu hạn hoặc chữ.', type: 'số hoặc chữ', required: true },
        unit: { descriptionVi: 'Đơn vị viết sau giá trị.', validVi: 'Chữ ngắn.', type: 'chữ', required: false },
        measure: {
          descriptionVi: 'Đại lượng được biểu diễn, khi tên thẻ không phải tên quen dùng.',
          validVi: '"count", "mean", "median", "stdDev", "variance", "min" hoặc "max".',
          type: 'chữ',
          required: false,
        },
      },
    },
    data: { descriptionVi: 'Số liệu gốc để đối chiếu các chỉ số.', validVi: 'Danh sách số hữu hạn.', type: 'danh sách số', required: false },
    divisor: {
      descriptionVi: 'Mẫu số của phương sai và độ lệch chuẩn.',
      validVi: '"n" hoặc "n-1"; bắt buộc khi có phương sai hay độ lệch chuẩn.',
      type: 'chữ',
      required: false,
    },
    columns: { descriptionVi: 'Số thẻ mỗi hàng.', validVi: 'Số nguyên từ 1 đến 6, mặc định 3.', type: 'số', required: false },
    subtitle: { descriptionVi: 'Dòng phụ dưới tiêu đề.', validVi: 'Chữ.', type: 'chữ', required: false },
  },
  validate: validateSummaryStatsPanel,
  rules: summaryStatsPanelScienceRules,
  compute: { packages: ['faststats'], noteVi: 'Chỉ số lấy từ faststats.statSummary hoặc do người soạn nhập; có số liệu gốc thì hình tính lại để đối chiếu.' },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: {
      input: { data: [1, 2, 3], stats: [{ label: 'Trung bình', value: 99, color: 'accent' }], divisor: 'n-2' },
      expectedPaths: ['divisor', 'stats[0].color'],
    },
  },
  reveal: {
    0: ['note'],
    25: ['note', 'card', 'label', 'value'],
    75: ['note', 'card', 'label', 'value'],
    100: ['note', 'card', 'label', 'value'],
  },
  describe: describeSummaryStatsPanel,
  usage: chartUsage('SummaryStatsPanelView', TYPICAL, 'Bảng chỉ số thống kê mô tả của tám số liệu'),
};

export const summaryStatsPanelCatalog = chartCatalogItem(summaryStatsPanelProfile);
