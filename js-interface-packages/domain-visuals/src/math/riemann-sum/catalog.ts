import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { catalogItemOf, figureUsage } from '../shared/profile-parts.js';
import { describeRiemannSum } from './describe.js';
import { MAX_PIECES } from './limits.js';
import { riemannSumRules, validateRiemannSum } from './schema.js';
import type { RiemannSumData } from './types.js';

// Sách nhúng bằng JSON nên đoạn mẫu viết hàm dưới dạng biểu thức.
const EMBEDDED: RiemannSumData = { fn: 'x^2', a: 0, b: 2, n: 6, rule: 'midpoint', exactValue: 8 / 3 };
const PARTS = ['method', 'axis', 'curve', 'sum-area', 'sum-top', 'sample', 'result'];

export const riemannSumProfile: DomainVisualProfile<RiemannSumData> = {
  identity: {
    id: 'RiemannSumView',
    nameVi: 'Tổng tích phân Riemann',
    subject: 'math',
    topicVi: 'Tích phân và diện tích hình phẳng',
    purposeVi: 'Thấy tổng diện tích các hình chữ nhật hoặc hình thang tiến gần tích phân khi chia đoạn mịn dần.',
  },
  props: {
    fn: { descriptionVi: 'Hàm số lấy tích phân.', validVi: 'Hàm JavaScript, hoặc biểu thức theo x như "x^2" (sách dùng dạng này).', type: 'hàm số', required: true },
    a: { descriptionVi: 'Cận dưới.', validVi: 'Số hữu hạn.', type: 'số', required: true },
    b: { descriptionVi: 'Cận trên.', validVi: 'Số lớn hơn a.', type: 'số', required: true },
    n: { descriptionVi: 'Số đoạn chia đều.', validVi: `Số nguyên từ 1 đến ${MAX_PIECES}.`, type: 'số', required: true },
    rule: { descriptionVi: 'Cách lấy chiều cao.', validVi: '"left" (mặc định), "right", "midpoint" hoặc "trapezoid".', type: 'lựa chọn', required: false },
    exactValue: { descriptionVi: 'Giá trị đúng của tích phân để so sánh.', validVi: 'Phải khớp tích phân tính lại.', type: 'số', required: false },
  },
  validate: validateRiemannSum,
  rules: riemannSumRules,
  compute: {
    packages: ['fastcalc'],
    noteVi: 'Người soạn nhập hàm số, cận và giá trị đúng (có thể lấy từ fastcalc); tổng Riemann do hình tính, giá trị đúng được đối chiếu bằng quy tắc Simpson.',
  },
  samples: {
    typical: { ...EMBEDDED, fn: (x: number) => x * x },
    edge: { fn: 'sin x', a: -Math.PI, b: 2 * Math.PI, n: MAX_PIECES, rule: 'trapezoid', exactValue: -2 },
    invalid: { input: { ...EMBEDDED, exactValue: 3 }, expectedPaths: ['exactValue'] },
  },
  reveal: { 0: ['method', 'axis', 'curve', 'result'], 25: PARTS, 75: PARTS, 100: PARTS },
  describe: describeRiemannSum,
  usage: figureUsage('RiemannSumView', EMBEDDED, 'Tổng Riemann trung điểm của x² trên đoạn [0; 2]'),
};

export const riemannSumCatalog = catalogItemOf(riemannSumProfile);
