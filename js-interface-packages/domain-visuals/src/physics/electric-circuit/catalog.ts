import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { catalogItemOf, physicsUsage } from '../shared/profile-parts.js';
import { describeElectricCircuit } from './describe.js';
import { MAX_ELEMENTS, MAX_SIDE_CHARS } from './model.js';
import { electricCircuitRules } from './rules.js';
import { validateElectricCircuit } from './schema.js';
import type { ElectricCircuitData } from './types.js';

const TYPICAL: ElectricCircuitData = {
  elements: [
    { id: 'u', kind: 'source', label: 'U', value: '12 V' },
    { id: 'r1', kind: 'resistor', label: 'R₁', value: '4 Ω' },
    { id: 'r2', kind: 'resistor', label: 'R₂', value: '2 Ω' },
  ],
  currentLabel: 'I = 2 A',
};

/** Đủ tám phần tử, giá trị dài. */
const EDGE: ElectricCircuitData = {
  elements: [
    { id: 'u', kind: 'ac-source', label: 'u', value: '220 V' },
    { id: 'k', kind: 'switch', label: 'K' },
    { id: 'r1', kind: 'resistor', label: 'R₁', value: '2,2 kΩ' },
    { id: 'l', kind: 'inductor', label: 'L', value: '0,35 H' },
    { id: 'r2', kind: 'resistor', label: 'R₂', value: '470 Ω' },
    { id: 'c1', kind: 'capacitor', label: 'C₁', value: '31,8 µF' },
    { id: 'c2', kind: 'capacitor', label: 'C₂', value: '2,2 µF' },
    { id: 'r3', kind: 'resistor', label: 'R₃', value: '1,5 kΩ' },
  ],
  currentLabel: 'i',
};

const PARTS = ['wire', 'element', 'element-label', 'element-value', 'current', 'current-label'];

export const electricCircuitProfile: DomainVisualProfile<ElectricCircuitData> = {
  identity: {
    id: 'ElectricCircuitView',
    nameVi: 'Sơ đồ mạch điện',
    subject: 'physics',
    topicVi: 'Dòng điện, mạch điện',
    purposeVi: 'Đọc được các phần tử của một mạch nối tiếp, giá trị của chúng và chiều dòng điện trong mạch.',
  },
  props: {
    elements: {
      descriptionVi: 'Các phần tử mắc nối tiếp thành một vòng. Nửa đầu danh sách nằm ở cạnh trên, nửa sau ở cạnh dưới, từ trái sang phải.',
      validVi: `Từ 2 đến ${MAX_ELEMENTS} phần tử, có ít nhất một nguồn và một điện trở, tụ điện hoặc cuộn cảm. Tổng số chữ trên một cạnh không quá ${MAX_SIDE_CHARS}.`,
      type: 'danh sách phần tử',
      required: true,
      fields: {
        id: { descriptionVi: 'Mã phân biệt phần tử.', validVi: 'Không trùng nhau.', type: 'chữ', required: true },
        kind: {
          descriptionVi: 'Loại phần tử.',
          validVi: 'source (nguồn một chiều), ac-source (nguồn xoay chiều), resistor, capacitor, inductor hoặc switch.',
          type: 'loại phần tử',
          required: true,
        },
        label: { descriptionVi: 'Ký hiệu của phần tử.', validVi: 'Ngắn, ví dụ "R₁", "C", "K".', type: 'chữ', required: true },
        value: {
          descriptionVi: 'Giá trị kèm đơn vị.',
          validVi: 'Nguồn ghi V, điện trở Ω, tụ điện F, cuộn cảm H; dùng được tiền tố như kΩ, µF.',
          type: 'chữ',
          required: false,
        },
        state: {
          descriptionVi: 'Trạng thái của khóa.',
          validVi: 'open (mở) hoặc closed (đóng, mặc định). Khóa mở thì hình không vẽ dòng điện.',
          type: 'trạng thái khóa',
          required: false,
        },
      },
    },
    currentLabel: {
      descriptionVi: 'Nhãn cạnh mũi tên chỉ chiều dòng điện.',
      validVi: 'Ví dụ "I" (mặc định) hoặc "I = 2 A". Có số thì phải đúng: một chiều bằng tổng suất điện động chia tổng điện trở; xoay chiều không vượt U : R. Nguồn một chiều với tụ điện (hoặc chỉ có cuộn cảm) không có dòng ổn định: bỏ trống, hoặc ghi "i" cho dòng tức thời.',
      type: 'chữ',
      required: false,
    },
  },
  validate: validateElectricCircuit,
  rules: electricCircuitRules,
  compute: {
    packages: ['fastelectromagnetics'],
    noteVi:
      'Giá trị phần tử do người soạn nhập hoặc lấy từ fastelectromagnetics qua `adaptEmCircuitToProps`. Cường độ dòng điện ghi trên hình được tính lại bằng định luật Ohm khi mạch một chiều có đủ số.',
  },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    // 12 V trên 6 Ω cho 2 A, không phải 3 A.
    invalid: { input: { ...TYPICAL, currentLabel: 'I = 3 A' }, expectedPaths: ['currentLabel'] },
  },
  reveal: { 0: PARTS, 25: PARTS, 75: PARTS, 100: PARTS },
  describe: describeElectricCircuit,
  usage: physicsUsage('ElectricCircuitView', TYPICAL, 'Mạch điện gồm nguồn 12 V nối tiếp với hai điện trở 4 Ω và 2 Ω'),
};

export const electricCircuitCatalog = catalogItemOf(electricCircuitProfile);
