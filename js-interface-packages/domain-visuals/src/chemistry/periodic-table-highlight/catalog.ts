import type { DomainCatalogItem } from '../../catalog.js';
import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { chemistryUsage } from '../shared/usage.js';
import { describePeriodicTableHighlight } from './describe.js';
import { periodicTableHighlightRules, periodicTableLimits, validatePeriodicTableHighlight } from './schema.js';
import type { PeriodicTableHighlightData } from './types.js';

const typical: PeriodicTableHighlightData = {
  highlighted: [{ symbol: 'C', atomicNumber: 6, group: 14, period: 2, label: 'phi kim, tạo 4 liên kết' }],
};
const ALL_PARTS = ['cell', 'highlighted-cell', 'group-number', 'period-number', 'legend', 'f-series-note'];

export const periodicTableHighlightProfile: DomainVisualProfile<PeriodicTableHighlightData> = {
  identity: {
    id: 'PeriodicTableHighlightView',
    nameVi: 'Bảng tuần hoàn thu gọn',
    subject: 'chemistry',
    topicVi: 'Bảng tuần hoàn các nguyên tố',
    purposeVi: 'Người học xác định được nhóm và chu kỳ của các nguyên tố đang xét trên bảng tuần hoàn.',
  },
  props: {
    highlighted: {
      type: 'danh sách nguyên tố',
      required: true,
      descriptionVi: 'Các nguyên tố được đánh dấu.',
      validVi: `từ 1 đến 118 nguyên tố, không lặp; tối đa ${periodicTableLimits.labels} nguyên tố có ghi chú`,
      fields: {
        symbol: { type: 'chữ', required: true, descriptionVi: 'Ký hiệu nguyên tố.', validVi: 'ký hiệu IUPAC ứng với Z' },
        atomicNumber: { type: 'số', required: true, descriptionVi: 'Số hiệu nguyên tử Z.', validVi: 'số nguyên từ 1 đến 118' },
        group: { type: 'số', required: true, descriptionVi: 'Số nhóm theo IUPAC.', validVi: 'số nguyên từ 1 đến 18, đúng với Z; lanthanide và actinide ghi 3' },
        period: { type: 'số', required: true, descriptionVi: 'Số chu kỳ.', validVi: 'số nguyên từ 1 đến 7, đúng với Z' },
        label: { type: 'chữ', required: false, descriptionVi: 'Ghi chú in ở chú giải của bảng.', validVi: `tối đa ${periodicTableLimits.labelLength} ký tự` },
      },
    },
  },
  validate: validatePeriodicTableHighlight,
  rules: periodicTableHighlightRules,
  compute: {
    packages: ['fastgeneralchemistry', 'fastinorganicchemistry'],
    noteVi: 'locateInPeriodicTable cấp ký hiệu, số hiệu, nhóm và chu kỳ. Ghi chú do người soạn nhập.',
  },
  samples: {
    typical,
    edge: {
      highlighted: [
        { symbol: 'H', atomicNumber: 1, group: 1, period: 1, label: 'nguyên tố nhẹ nhất' },
        { symbol: 'Fe', atomicNumber: 26, group: 8, period: 4, label: 'kim loại chuyển tiếp' },
        { symbol: 'La', atomicNumber: 57, group: 3, period: 6, label: 'mở đầu họ lanthanide' },
        { symbol: 'Hg', atomicNumber: 80, group: 12, period: 6, label: 'kim loại lỏng ở nhiệt độ phòng' },
        { symbol: 'U', atomicNumber: 92, group: 3, period: 7, label: 'nhiên liệu hạt nhân' },
        { symbol: 'Og', atomicNumber: 118, group: 18, period: 7, label: 'nguyên tố nặng nhất đã biết' },
      ],
    },
    invalid: {
      input: { highlighted: [{ symbol: 'Co', atomicNumber: 6, group: 4, period: 3 }] },
      expectedPaths: ['highlighted[0].symbol', 'highlighted[0].group', 'highlighted[0].period'],
    },
  },
  // Bảng có đủ từ đầu; tiến trình chỉ làm đậm dần các ô được đánh dấu.
  reveal: { 0: ALL_PARTS, 25: ALL_PARTS, 75: ALL_PARTS, 100: ALL_PARTS },
  describe: describePeriodicTableHighlight,
  usage: chemistryUsage('PeriodicTableHighlightView', typical, 'Vị trí của carbon trong bảng tuần hoàn'),
};

export const periodicTableHighlightCatalog: DomainCatalogItem = {
  id: 'PeriodicTableHighlightView',
  baseName: 'PeriodicTableHighlight',
  domain: 'chemistry',
  domainLabelVi: 'Hóa học',
  titleVi: 'Bảng tuần hoàn thu gọn',
  descriptionVi: 'Đánh dấu vị trí các nguyên tố theo chu kỳ và nhóm trên bảng tuần hoàn.',
  computePackages: ['fastgeneralchemistry', 'fastinorganicchemistry'],
  defaultProps: { highlighted: [{ symbol: 'C', atomicNumber: 6, group: 14, period: 2 }] },
  props: [{ name: 'highlighted', type: 'readonly PeriodicHighlightElement[]', required: true, description: 'Nguyên tố cần tô nhấn.' }],
};
