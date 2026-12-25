import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { chartCatalogItem, chartUsage } from '../shared/profile-parts.js';
import { describeContingencyTable } from './describe.js';
import { MAX_ROWS, MAX_COLUMNS } from './limits.js';
import { contingencyTableScienceRules, validateContingencyTable } from './schema.js';
import type { ContingencyTableData } from './types.js';

const TYPICAL: ContingencyTableData = {
  rowLabels: ['Nam', 'Nữ'],
  columnLabels: ['Đạt', 'Chưa đạt'],
  counts: [
    [30, 10],
    [25, 15],
  ],
  expected: [
    [27.5, 12.5],
    [27.5, 12.5],
  ],
  highlightCell: [0, 0],
};

/** Nhiều hàng, nhiều cột, tên dài, số hàng nghìn. */
const EDGE: ContingencyTableData = {
  rowLabels: ['Khu vực thành thị', 'Khu vực nông thôn', 'Miền núi và hải đảo', 'Khu công nghiệp tập trung'],
  columnLabels: ['Xuất sắc', 'Giỏi', 'Khá', 'Trung bình', 'Yếu', 'Không xếp loại'],
  counts: [
    [1240, 3105, 4520, 2210, 180, 12],
    [860, 2540, 5020, 3305, 402, 30],
    [95, 410, 1230, 1105, 215, 0],
    [310, 720, 980, 640, 88, 7],
  ],
};

export const contingencyTableProfile: DomainVisualProfile<ContingencyTableData> = {
  identity: {
    id: 'ContingencyTableView',
    nameVi: 'Bảng tần số chéo (Chi-square)',
    subject: 'charts',
    topicVi: 'Liên hệ giữa hai biến định tính',
    purposeVi: 'Thấy hai biến định tính phân bố cùng nhau thế nào, so tần số quan sát với tần số kỳ vọng khi chúng độc lập.',
  },
  props: {
    rowLabels: { descriptionVi: 'Tên các hàng.', validVi: `Từ 1 đến ${MAX_ROWS} tên không trùng.`, type: 'danh sách chữ', required: true },
    columnLabels: { descriptionVi: 'Tên các cột.', validVi: `Từ 1 đến ${MAX_COLUMNS} tên không trùng.`, type: 'danh sách chữ', required: true },
    counts: { descriptionVi: 'Tần số quan sát theo hàng rồi cột.', validVi: 'Số nguyên không âm, đủ mọi ô.', type: 'ma trận số', required: true },
    expected: { descriptionVi: 'Tần số kỳ vọng khi hai biến độc lập.', validVi: 'Bằng tổng hàng × tổng cột : tổng chung.', type: 'ma trận số', required: false },
    showMarginals: { descriptionVi: 'Hiện hàng và cột tổng.', validVi: 'true hoặc false, mặc định true.', type: 'đúng/sai', required: false },
    highlightCell: { descriptionVi: 'Ô được đóng khung.', validVi: 'Hai số [hàng, cột] đếm từ 0.', type: 'danh sách số', required: false },
  },
  validate: validateContingencyTable,
  rules: contingencyTableScienceRules,
  compute: { packages: ['faststats'], noteVi: 'Tần số quan sát do người soạn nhập; kỳ vọng lấy từ kiểm định khi bình phương của faststats; tổng lề do hình cộng.' },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: {
      input: { rowLabels: ['Nam', 'Nữ'], columnLabels: ['Đạt', 'Chưa đạt'], counts: [[30, -1], [25]], highlightCell: [2, 0] },
      expectedPaths: ['counts[0][1]', 'counts[1]', 'highlightCell[0]'],
    },
  },
  reveal: {
    0: ['rule', 'column', 'row'],
    25: ['rule', 'column', 'row', 'cell', 'count', 'expected', 'highlight', 'row-total', 'column-total', 'total', 'note'],
    75: ['rule', 'column', 'row', 'cell', 'count', 'expected', 'highlight', 'row-total', 'column-total', 'total', 'note'],
    100: ['rule', 'column', 'row', 'cell', 'count', 'expected', 'highlight', 'row-total', 'column-total', 'total', 'note'],
  },
  describe: describeContingencyTable,
  usage: chartUsage('ContingencyTableView', TYPICAL, 'Bảng tần số chéo giới tính và kết quả'),
};

export const contingencyTableCatalog = chartCatalogItem(contingencyTableProfile);
