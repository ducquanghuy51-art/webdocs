import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { catalogItemOf, figureUsage } from '../shared/profile-parts.js';
import { describeVectorField2D } from './describe.js';
import { DENSITY } from './limits.js';
import { validateVectorField2D, vectorField2DRules } from './schema.js';
import type { VectorField2DData } from './types.js';

// Sách nhúng bằng JSON nên đoạn mẫu viết trường dưới dạng hai biểu thức.
const EMBEDDED: VectorField2DData = { field: ['-y', 'x'], density: 9 };
const PARTS = ['axis', 'x-span', 'y-span', 'field-name', 'vector', 'legend'];

export const vectorField2DProfile: DomainVisualProfile<VectorField2DData> = {
  identity: {
    id: 'VectorField2DView',
    nameVi: 'Trường vectơ 2D',
    subject: 'math',
    topicVi: 'Trường vectơ và hệ phương trình vi phân',
    purposeVi: 'Thấy hướng và độ lớn của F(x, y) thay đổi thế nào trên mặt phẳng.',
  },
  props: {
    field: { descriptionVi: 'Trường vectơ F(x, y).', validVi: 'Hàm trả về [Fx, Fy], hoặc hai biểu thức như ["-y", "x"] (sách dùng dạng này).', type: 'hàm trường', required: true },
    xMin: { descriptionVi: 'Cận trái của miền.', validVi: 'Số, mặc định −3.', type: 'số', required: false },
    xMax: { descriptionVi: 'Cận phải của miền.', validVi: 'Số lớn hơn xMin, mặc định 3.', type: 'số', required: false },
    yMin: { descriptionVi: 'Cận dưới của miền.', validVi: 'Số, mặc định −3.', type: 'số', required: false },
    yMax: { descriptionVi: 'Cận trên của miền.', validVi: 'Số lớn hơn yMin, mặc định 3.', type: 'số', required: false },
    density: { descriptionVi: 'Số mũi tên theo chiều ngang.', validVi: `Số nguyên từ ${DENSITY.min} đến ${DENSITY.max}, mặc định 11.`, type: 'số', required: false },
  },
  validate: validateVectorField2D,
  rules: vectorField2DRules,
  compute: { packages: ['fastcalc', 'fastgeo'], noteVi: 'Người soạn nhập trường vectơ; thành phần, độ lớn tại từng điểm lưới do hình tính.' },
  samples: {
    typical: { field: (x: number, y: number) => [-y, x] as const, density: 9 },
    edge: { field: ['x', '-y'], xMin: -10, xMax: 10, yMin: -5, yMax: 5, density: 17 },
    invalid: { input: { field: ['1/x', 'y'], density: 9 }, expectedPaths: ['field'] },
  },
  reveal: { 0: ['axis', 'x-span', 'y-span', 'field-name', 'legend'], 25: PARTS, 75: PARTS, 100: PARTS },
  describe: describeVectorField2D,
  usage: figureUsage('VectorField2DView', EMBEDDED, 'Trường vectơ quay F(x, y) = (−y; x)'),
};

export const vectorField2DCatalog = catalogItemOf(vectorField2DProfile);
