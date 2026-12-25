import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { chartCatalogItem, chartUsage } from '../shared/profile-parts.js';
import { describeConfidenceIntervalPlot } from './describe.js';
import { MAX_INTERVALS } from './model.js';
import { confidenceIntervalPlotScienceRules, validateConfidenceIntervalPlot } from './schema.js';
import type { ConfidenceIntervalPlotData } from './types.js';

const TYPICAL: ConfidenceIntervalPlotData = {
  referenceValue: 0,
  confidenceLevel: 0.95,
  intervals: [
    { label: 'Nhóm A', estimate: 1.2, lower: 0.4, upper: 2 },
    { label: 'Nhóm B', estimate: -0.3, lower: -1.1, upper: 0.5 },
  ],
};

/** Mẫu nhỏ nên dùng phân phối Student; hai cận tính lại được từ sai số chuẩn. */
const EDGE: ConfidenceIntervalPlotData = {
  referenceValue: 7.5,
  confidenceLevel: 0.95,
  intervals: [
    { label: 'Trường THPT chuyên Lê Hồng Phong', estimate: 7.82, lower: 7.18, upper: 8.46, standardError: 0.284, degreesOfFreedom: 9 },
    { label: 'Trường THPT Trần Phú', estimate: 8.3, lower: 7.68, upper: 8.92, standardError: 0.29, degreesOfFreedom: 14 },
    { label: 'Trường THPT Nguyễn Trãi', estimate: 7.35, lower: 6.78, upper: 7.92, standardError: 0.28, degreesOfFreedom: 30 },
    { label: 'Cả ba trường', estimate: 7.84, lower: 7.51, upper: 8.17, standardError: 0.168 },
  ],
};

export const confidenceIntervalPlotProfile: DomainVisualProfile<ConfidenceIntervalPlotData> = {
  identity: {
    id: 'ConfidenceIntervalPlotView',
    nameVi: 'Biểu đồ khoảng tin cậy',
    subject: 'charts',
    topicVi: 'Ước lượng khoảng',
    purposeVi: 'So sánh ước lượng và khoảng tin cậy giữa các nhóm, thấy khoảng nào chứa giá trị theo giả thuyết.',
  },
  props: {
    intervals: {
      descriptionVi: 'Các khoảng tin cậy, mỗi khoảng một hàng.',
      validVi: `Từ 1 đến ${MAX_INTERVALS} khoảng.`,
      type: 'danh sách khoảng',
      required: true,
      fields: {
        label: { descriptionVi: 'Tên nhóm.', validVi: 'Chữ, không trùng nhau.', type: 'chữ', required: true },
        estimate: { descriptionVi: 'Ước lượng điểm.', validVi: 'Nằm giữa hai cận.', type: 'số', required: true },
        lower: { descriptionVi: 'Cận dưới.', validVi: 'Không lớn hơn ước lượng.', type: 'số', required: true },
        upper: { descriptionVi: 'Cận trên.', validVi: 'Không nhỏ hơn ước lượng.', type: 'số', required: true },
        standardError: {
          descriptionVi: 'Sai số chuẩn, dùng để kiểm hai cận.',
          validVi: 'Số không âm; cần có confidenceLevel.',
          type: 'số',
          required: false,
        },
        degreesOfFreedom: {
          descriptionVi: 'Bậc tự do khi khoảng tính theo phân phối Student.',
          validVi: 'Từ 1; bỏ trống là phân phối chuẩn tắc.',
          type: 'số',
          required: false,
        },
      },
    },
    referenceValue: { descriptionVi: 'Giá trị theo giả thuyết H₀.', validVi: 'Số hữu hạn.', type: 'số', required: false },
    confidenceLevel: {
      descriptionVi: 'Độ tin cậy chung của các khoảng.',
      validVi: 'Từ 0,5 đến 0,9999; ví dụ 0,95.',
      type: 'số',
      required: false,
    },
    confidenceLabel: {
      descriptionVi: 'Đầu cột số, viết thay cho độ tin cậy.',
      validVi: 'Chữ; bỏ trống thì ghi theo confidenceLevel.',
      type: 'chữ',
      required: false,
    },
    domain: {
      descriptionVi: 'Hai đầu trục số; bỏ trống thì tự chọn.',
      validVi: 'Hai số tăng dần, chứa mọi giá trị được vẽ.',
      type: 'cặp số',
      required: false,
    },
  },
  validate: validateConfidenceIntervalPlot,
  rules: confidenceIntervalPlotScienceRules,
  compute: {
    packages: ['faststats'],
    noteVi: 'Ước lượng và hai cận lấy từ phép suy luận của faststats hoặc do người soạn nhập; có sai số chuẩn thì hình tính lại hai cận để kiểm.',
  },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: {
      input: {
        confidenceLevel: 0.95,
        intervals: [
          { label: 'Nhóm A', estimate: 1.2, lower: 1.4, upper: 2 },
          { label: 'Nhóm B', estimate: 5, lower: 4.2, upper: 5.8, standardError: 0.5 },
        ],
      },
      expectedPaths: ['intervals[0].lower', 'intervals[1].lower', 'intervals[1].upper'],
    },
  },
  reveal: {
    0: ['axis', 'tick', 'category', 'header', 'estimate', 'reference', 'reference-label'],
    25: ['axis', 'tick', 'category', 'header', 'estimate', 'reference', 'reference-label', 'interval'],
    75: ['axis', 'tick', 'category', 'header', 'estimate', 'reference', 'reference-label', 'interval', 'cap', 'value'],
    100: ['axis', 'tick', 'category', 'header', 'estimate', 'reference', 'reference-label', 'interval', 'cap', 'value'],
  },
  describe: describeConfidenceIntervalPlot,
  usage: chartUsage('ConfidenceIntervalPlotView', TYPICAL, 'Khoảng tin cậy 95% của hai nhóm so với giá trị 0'),
};

export const confidenceIntervalPlotCatalog = chartCatalogItem(confidenceIntervalPlotProfile);
