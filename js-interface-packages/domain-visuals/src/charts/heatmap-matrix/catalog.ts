import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { chartCatalogItem, chartUsage } from '../shared/profile-parts.js';
import { describeHeatmapMatrix } from './describe.js';
import { MAX_SIDE } from './limits.js';
import { heatmapMatrixScienceRules, validateHeatmapMatrix } from './schema.js';
import type { HeatmapMatrixData } from './types.js';

const TYPICAL: HeatmapMatrixData = {
  rowLabels: ['Chiều cao', 'Cân nặng', 'Thời gian chạy'],
  columnLabels: ['Chiều cao', 'Cân nặng', 'Thời gian chạy'],
  values: [
    [1, 0.78, -0.35],
    [0.78, 1, -0.18],
    [-0.35, -0.18, 1],
  ],
  min: -1,
  max: 1,
};

/** Ma trận 12 × 12, thang một phía, số hàng nghìn. */
const EDGE: HeatmapMatrixData = {
  rowLabels: Array.from({ length: 12 }, (_, index) => `Trạm quan trắc ${index + 1}`),
  columnLabels: Array.from({ length: 12 }, (_, index) => `Tháng ${index + 1}`),
  values: Array.from({ length: 12 }, (_, r) => Array.from({ length: 12 }, (_, c) => 1200 + ((r * 37 + c * 91) % 800))),
};

export const heatmapMatrixProfile: DomainVisualProfile<HeatmapMatrixData> = {
  identity: {
    id: 'HeatmapMatrixView',
    nameVi: 'Bản đồ nhiệt ma trận (Heatmap)',
    subject: 'charts',
    topicVi: 'Ma trận số liệu và tương quan',
    purposeVi: 'Nhận ra ngay ô lớn, ô nhỏ và quy luật trong một ma trận số nhờ độ đậm của màu.',
  },
  props: {
    rowLabels: { descriptionVi: 'Tên các hàng.', validVi: `Từ 1 đến ${MAX_SIDE} tên.`, type: 'danh sách chữ', required: true },
    columnLabels: { descriptionVi: 'Tên các cột.', validVi: `Từ 1 đến ${MAX_SIDE} tên.`, type: 'danh sách chữ', required: true },
    values: { descriptionVi: 'Số liệu theo hàng rồi cột.', validVi: 'Số hữu hạn, đủ mọi ô.', type: 'ma trận số', required: true },
    min: { descriptionVi: 'Đầu dưới của thang màu.', validVi: 'Không lớn hơn giá trị nhỏ nhất.', type: 'số', required: false },
    max: { descriptionVi: 'Đầu trên của thang màu.', validVi: 'Không nhỏ hơn giá trị lớn nhất.', type: 'số', required: false },
  },
  validate: validateHeatmapMatrix,
  rules: heatmapMatrixScienceRules,
  compute: { packages: ['faststats'], noteVi: 'Ma trận do người soạn nhập hoặc lấy từ ma trận tương quan của faststats; hình không tự tính.' },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: {
      input: { rowLabels: ['A', 'B'], columnLabels: ['X', 'Y'], values: [[1, 2], [3]], color: 'accent' },
      expectedPaths: ['color', 'values[1]'],
    },
  },
  reveal: {
    0: ['row', 'column', 'scale', 'scale-tick', 'note'],
    25: ['row', 'column', 'scale', 'scale-tick', 'note', 'cell', 'value', 'negative'],
    75: ['row', 'column', 'scale', 'scale-tick', 'note', 'cell', 'value', 'negative'],
    100: ['row', 'column', 'scale', 'scale-tick', 'note', 'cell', 'value', 'negative'],
  },
  describe: describeHeatmapMatrix,
  usage: chartUsage('HeatmapMatrixView', TYPICAL, 'Bản đồ nhiệt ma trận tương quan'),
};

export const heatmapMatrixCatalog = chartCatalogItem(heatmapMatrixProfile);
