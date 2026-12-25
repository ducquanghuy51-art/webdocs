import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { MIN_CURVE_POINTS } from '../../contracts/science.js';
import { catalogItemOf, figureUsage } from '../shared/profile-parts.js';
import { describeCoordinatePlane } from './describe.js';
import { MAX_CURVES, MAX_POINTS, coordinatePlaneRules, validateCoordinatePlane } from './schema.js';
import type { CoordinatePlaneData } from './types.js';

const TYPICAL: CoordinatePlaneData = {
  xMin: -3,
  xMax: 3,
  yMin: -1,
  yMax: 5,
  curves: [{ kind: 'curve', label: 'y = x^2', expression: 'x^2' }],
};

/** Đồ thị có tiệm cận, đường gấp khúc và các giao điểm. */
const EDGE: CoordinatePlaneData = {
  xMin: -4,
  xMax: 5,
  yMin: -4,
  yMax: 6,
  curves: [
    { kind: 'curve', label: 'y = \\frac{x + 1}{x - 1}', expression: '\\frac{x + 1}{x - 1}' },
    { kind: 'data', label: 'y = |x|', points: [{ x: -4, y: 4 }, { x: 0, y: 0 }, { x: 5, y: 5 }] },
  ],
  points: [
    { x: 1 + Math.SQRT2, y: 1 + Math.SQRT2, label: 'A' },
    { x: 0, y: -1, label: 'B(0; -1)' },
  ],
};

const GRID = ['frame', 'x-axis', 'y-axis', 'x-tick', 'y-tick', 'axis-name', 'origin'];
const PLOT = [...GRID, 'curve', 'point', 'point-label'];

export const coordinatePlaneProfile: DomainVisualProfile<CoordinatePlaneData> = {
  identity: {
    id: 'CoordinatePlaneView',
    nameVi: 'Mặt phẳng tọa độ Oxy',
    subject: 'math',
    topicVi: 'Hàm số và đồ thị',
    purposeVi: 'Thấy hình dạng đồ thị, giao điểm và điểm đặc biệt đúng vị trí trên hệ trục.',
  },
  props: {
    xMin: { descriptionVi: 'Đầu trái của trục Ox.', validVi: 'Số nhỏ hơn xMax.', type: 'số', required: true },
    xMax: { descriptionVi: 'Đầu phải của trục Ox.', validVi: 'Số lớn hơn xMin.', type: 'số', required: true },
    yMin: { descriptionVi: 'Đầu dưới của trục Oy.', validVi: 'Số nhỏ hơn yMax.', type: 'số', required: true },
    yMax: { descriptionVi: 'Đầu trên của trục Oy.', validVi: 'Số lớn hơn yMin.', type: 'số', required: true },
    curves: {
      descriptionVi: 'Các đường cần vẽ, phân biệt bằng màu và kiểu nét.',
      validVi: `Tối đa ${MAX_CURVES} đường; danh sách rỗng khi chỉ vẽ điểm.`,
      type: 'danh sách đường',
      required: true,
      fields: {
        kind: {
          descriptionVi: 'Đồ thị hàm trơn hay các điểm nối thẳng.',
          validVi: '"curve" cho đồ thị của một hàm; "data" cho số đo hoặc đường gấp khúc như y = |x|.',
          type: 'lựa chọn',
          required: true,
        },
        expression: {
          descriptionVi: 'Công thức theo x; hình tự lấy mẫu, ngắt nét ở tiệm cận và đánh chấm rỗng ở chỗ khuyết.',
          validVi: 'Ví dụ "x^2", "\\frac{x+1}{x-1}", "\\sin x". Dùng thay cho points.',
          type: 'công thức',
          required: false,
        },
        points: {
          descriptionVi: 'Các điểm theo thứ tự nối.',
          validVi: `Với "curve" cần từ ${MIN_CURVE_POINTS} điểm lấy trên hàm.`,
          type: 'danh sách điểm',
          required: false,
          fields: {
            x: { descriptionVi: 'Hoành độ.', validVi: 'Số hữu hạn.', type: 'số', required: true },
            y: { descriptionVi: 'Tung độ.', validVi: 'Số hữu hạn.', type: 'số', required: true },
          },
        },
        label: {
          descriptionVi: 'Tên đường, đặt cạnh đường.',
          validVi: 'Ví dụ "y = x^2", "(P): y = x^2", "d: 2x - y + 1 = 0" hoặc "(C)". Phương trình đọc được thì đối chiếu với đường đã vẽ; phương trình có tham số hoặc ký hiệu chưa hỗ trợ không được kiểm.',
          type: 'công thức',
          required: false,
        },
      },
    },
    points: {
      descriptionVi: 'Các điểm đặc biệt: đỉnh, giao điểm.',
      validVi: `Tối đa ${MAX_POINTS} điểm nằm trong khung nhìn.`,
      type: 'danh sách điểm',
      required: false,
      fields: {
        x: { descriptionVi: 'Hoành độ.', validVi: 'Số trong [xMin; xMax].', type: 'số', required: true },
        y: { descriptionVi: 'Tung độ.', validVi: 'Số trong [yMin; yMax].', type: 'số', required: true },
        label: { descriptionVi: 'Tên điểm.', validVi: 'Ví dụ "A" hoặc "A(1; 2)".', type: 'công thức', required: false },
      },
    },
  },
  validate: validateCoordinatePlane,
  rules: coordinatePlaneRules,
  compute: {
    packages: ['fastcalc', 'fastgeo'],
    noteVi: 'fastcalc cho nghiệm, giao điểm và mẫu của hàm phức tạp; công thức đơn giản ghi thẳng vào expression.',
  },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: {
      // Ba điểm của y = x² nối thẳng thành chữ V.
      input: { ...TYPICAL, curves: [{ kind: 'data', label: 'y = x^2', points: [{ x: -2, y: 4 }, { x: 0, y: 0 }, { x: 2, y: 4 }] }] },
      expectedPaths: ['curves[0].kind'],
    },
  },
  reveal: { 0: GRID, 25: PLOT, 75: [...PLOT, 'curve-label'], 100: [...PLOT, 'curve-label'] },
  describe: describeCoordinatePlane,
  usage: figureUsage('CoordinatePlaneView', TYPICAL, 'Đồ thị hàm số y = x²'),
};

export const coordinatePlaneCatalog = catalogItemOf(coordinatePlaneProfile);
