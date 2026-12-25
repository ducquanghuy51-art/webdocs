import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { catalogItemOf, figureUsage } from '../shared/profile-parts.js';
import { describeNumberLine } from './describe.js';
import { numberLineRules, validateNumberLine } from './schema.js';
import type { NumberLineData } from './types.js';

const TYPICAL: NumberLineData = {
  min: -5,
  max: 5,
  intervals: [{ start: -2, end: 3, startInclusive: true, endInclusive: false, label: '[-2; 3)' }],
};

/** Tập nghiệm của (x − 1)(x² − 2)/(x − 3) ≥ 0. */
const EDGE: NumberLineData = {
  min: -4,
  max: 5,
  intervals: [
    { end: -Math.SQRT2, endInclusive: true, label: '(-∞; -\\sqrt{2}]' },
    { start: 1, end: Math.SQRT2, startInclusive: true, endInclusive: true, label: '[1; \\sqrt{2}]' },
    { start: 3, label: '(3; +∞)' },
  ],
  points: [{ value: -3, label: 'x = -3' }],
};

const ALWAYS = ['axis', 'scale', 'excluded', 'tick-label', 'endpoint', 'interval-label'];
const ALL = [...ALWAYS, 'interval', 'point', 'point-label'];

export const numberLineProfile: DomainVisualProfile<NumberLineData> = {
  identity: {
    id: 'NumberLineView',
    nameVi: 'Trục số và khoảng nghiệm',
    subject: 'math',
    topicVi: 'Tập hợp số, khoảng, đoạn và tập nghiệm bất phương trình',
    purposeVi: 'Thấy tập nghiệm nằm ở đâu trên trục số và đầu mút nào được lấy; phần không thuộc tập bị gạch chéo như sách giáo khoa.',
  },
  props: {
    min: { descriptionVi: 'Số nhỏ nhất trên trục.', validVi: 'Số nhỏ hơn max.', type: 'số', required: true },
    max: { descriptionVi: 'Số lớn nhất trên trục.', validVi: 'Số lớn hơn min.', type: 'số', required: true },
    ticks: {
      descriptionVi: 'Các vạch muốn ghi số. Bỏ trống thì trục tự chia tròn số.',
      validVi: 'Các số tăng dần trong đoạn [min; max], tối đa 25 vạch.',
      type: 'danh sách số',
      required: false,
    },
    intervals: {
      descriptionVi: 'Các khoảng, đoạn cần tô. Hai khoảng chồng nhau được vẽ thành hai tầng.',
      validVi: 'Tối đa 8 khoảng.',
      type: 'danh sách khoảng',
      required: false,
      fields: {
        start: { descriptionVi: 'Đầu trái.', validVi: 'Số trong [min; max]; bỏ trống là −∞.', type: 'số', required: false },
        end: { descriptionVi: 'Đầu phải.', validVi: 'Số lớn hơn start; bỏ trống là +∞.', type: 'số', required: false },
        startInclusive: { descriptionVi: 'Lấy đầu trái (ngoặc vuông; không lấy thì ngoặc tròn).', validVi: 'true hoặc false; mặc định false.', type: 'đúng/sai', required: false },
        endInclusive: { descriptionVi: 'Lấy đầu phải (ngoặc vuông; không lấy thì ngoặc tròn).', validVi: 'true hoặc false; mặc định false.', type: 'đúng/sai', required: false },
        label: { descriptionVi: 'Tên khoảng.', validVi: 'Ví dụ "[-2; 3)", "-2 ≤ x < 3" hoặc "S"; ngoặc và bất đẳng thức bằng số được đối chiếu với đầu lấy, không lấy.', type: 'công thức', required: false },
      },
    },
    points: {
      descriptionVi: 'Các điểm riêng cần đánh dấu.',
      validVi: 'Tối đa 8 điểm.',
      type: 'danh sách điểm',
      required: false,
      fields: {
        value: { descriptionVi: 'Vị trí trên trục.', validVi: 'Số trong [min; max].', type: 'số', required: true },
        label: { descriptionVi: 'Tên điểm.', validVi: 'Ví dụ "x_0" hoặc "\\sqrt{2}".', type: 'công thức', required: false },
        hollow: { descriptionVi: 'Điểm không lấy (hai ngoặc tròn quay lưng vào nhau); điểm lấy là chấm đặc.', validVi: 'true hoặc false; mặc định false.', type: 'đúng/sai', required: false },
      },
    },
  },
  validate: validateNumberLine,
  rules: numberLineRules,
  compute: { packages: ['fastcalc'], noteVi: 'computeDomain của fastcalc cho các khoảng xác định; đưa vào hình bằng adaptDomainToNumberLineProps.' },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: {
      // Khoảng được tô mở ở đầu trái (ngoặc tròn) nhưng nhãn ghi ngoặc vuông.
      input: { ...TYPICAL, intervals: [{ start: -2, end: 3, label: '[-2; 3)' }] },
      expectedPaths: ['intervals[0].label'],
    },
  },
  reveal: { 0: ALWAYS, 25: ALL, 75: ALL, 100: ALL },
  describe: describeNumberLine,
  usage: figureUsage('NumberLineView', TYPICAL, 'Nửa khoảng [−2; 3) trên trục số'),
};

export const numberLineCatalog = catalogItemOf(numberLineProfile);
