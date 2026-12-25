import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { axisNameProps, chartCatalogItem, chartUsage } from '../shared/profile-parts.js';
import { describeBarChart } from './describe.js';
import { MAX_BARS } from './limits.js';
import { barChartScienceRules, validateBarChart } from './schema.js';
import type { BarChartData } from './types.js';

const TYPICAL: BarChartData = {
  xLabel: 'Tổ',
  yLabel: 'Số sách quyên góp (quyển)',
  bars: [
    { label: 'Tổ 1', value: 42 },
    { label: 'Tổ 2', value: 68 },
    { label: 'Tổ 3', value: 55 },
  ],
};

/** Có giá trị âm, giá trị 0 và tên hạng mục dài. */
const EDGE: BarChartData = {
  xLabel: 'Ngành kinh tế',
  yLabel: 'Tốc độ tăng trưởng (%)',
  unit: '%',
  bars: [
    { label: 'Nông, lâm nghiệp và thủy sản', value: 3.8 },
    { label: 'Công nghiệp chế biến', value: 8.4 },
    { label: 'Khai khoáng', value: -7.2 },
    { label: 'Xây dựng', value: 7.8 },
    { label: 'Vận tải, kho bãi', value: 10.8 },
    { label: 'Lưu trú và ăn uống', value: 0 },
    { label: 'Hoạt động tài chính, ngân hàng', value: 7.1 },
  ],
};

export const barChartProfile: DomainVisualProfile<BarChartData> = {
  identity: {
    id: 'BarChartView',
    nameVi: 'Biểu đồ cột',
    subject: 'charts',
    topicVi: 'Biểu diễn số liệu rời rạc',
    purposeVi: 'So sánh giá trị giữa các hạng mục bằng chiều cao cột, thấy ngay hạng mục cao nhất và thấp nhất.',
  },
  props: {
    ...axisNameProps,
    bars: {
      descriptionVi: 'Các cột, vẽ từ trái sang phải theo thứ tự đã nhập.',
      validVi: `Từ 1 đến ${MAX_BARS} cột.`,
      type: 'danh sách cột',
      required: true,
      fields: {
        label: { descriptionVi: 'Tên hạng mục dưới cột.', validVi: 'Chữ, không trùng nhau.', type: 'chữ', required: true },
        value: {
          descriptionVi: 'Giá trị của cột.',
          validVi: 'Số hữu hạn; số âm vẽ xuống dưới vạch 0.',
          type: 'số',
          required: true,
        },
      },
    },
    unit: {
      descriptionVi: 'Đơn vị viết sau giá trị trên mỗi cột.',
      validVi: 'Chữ ngắn, ví dụ "%", "kg", "triệu đồng".',
      type: 'chữ',
      required: false,
    },
  },
  validate: validateBarChart,
  rules: barChartScienceRules,
  compute: { packages: ['faststats'], noteVi: 'Giá trị do người soạn nhập hoặc lấy từ bảng tần số của faststats; hình không tự tính.' },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: {
      input: { bars: [{ label: 'Tổ 1', value: '42' }, { label: 'Tổ 1', value: 68, color: 'accent' }] },
      expectedPaths: ['bars[0].value', 'bars[1].label', 'bars[1].color'],
    },
  },
  reveal: {
    0: ['axis', 'tick', 'axis-title', 'zero-line', 'category', 'value'],
    25: ['axis', 'tick', 'axis-title', 'zero-line', 'category', 'value', 'bar'],
    75: ['axis', 'tick', 'axis-title', 'zero-line', 'category', 'value', 'bar'],
    100: ['axis', 'tick', 'axis-title', 'zero-line', 'category', 'value', 'bar'],
  },
  describe: describeBarChart,
  usage: chartUsage('BarChartView', TYPICAL, 'Biểu đồ cột so sánh số sách quyên góp của ba tổ'),
};

export const barChartCatalog = chartCatalogItem(barChartProfile);
