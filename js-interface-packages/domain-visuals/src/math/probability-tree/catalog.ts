import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { catalogItemOf, figureUsage } from '../shared/profile-parts.js';
import { describeProbabilityTree } from './describe.js';
import { MAX_DEPTH, MAX_LEAVES } from './limits.js';
import { probabilityTreeRules, validateProbabilityTree } from './schema.js';
import type { ProbabilityTreeData } from './types.js';

const TYPICAL: ProbabilityTreeData = {
  root: {
    id: 'root',
    label: 'Ω',
    children: [
      {
        id: 'A',
        label: 'A',
        probability: '0.6',
        children: [
          { id: 'AB', label: 'B', outcome: 'P(A∩B)=0.42', probability: '0.7', emphasis: true },
          { id: 'ABc', label: 'B̄', outcome: 'P(A∩B̄)=0.18', probability: '0.3' },
        ],
      },
      {
        id: 'Ac',
        label: 'Ā',
        probability: '0.4',
        children: [
          { id: 'AcB', label: 'B', outcome: 'P(Ā∩B)=0.08', probability: '0.2' },
          { id: 'AcBc', label: 'B̄', outcome: 'P(Ā∩B̄)=0.32', probability: '0.8' },
        ],
      },
    ],
  },
};
const PARTS = ['node', 'node-label', 'outcome', 'branch', 'probability'];

export const probabilityTreeProfile: DomainVisualProfile<ProbabilityTreeData> = {
  identity: {
    id: 'ProbabilityTreeView',
    nameVi: 'Sơ đồ cây xác suất',
    subject: 'math',
    topicVi: 'Xác suất có điều kiện và công thức nhân',
    purposeVi: 'Đi theo từng nhánh để thấy xác suất đồng thời bằng tích các xác suất có điều kiện.',
  },
  props: {
    root: {
      descriptionVi: 'Nút gốc của cây.',
      validVi: `Tối đa ${MAX_DEPTH} tầng nhánh và ${MAX_LEAVES} kết cục.`,
      type: 'cây',
      required: true,
      fields: {
        id: { descriptionVi: 'Mã riêng của nút.', validVi: 'Không trùng trong cây.', type: 'chữ', required: true },
        label: { descriptionVi: 'Tên biến cố của nhánh đi vào nút.', validVi: 'Ví dụ "A", "B̄", "Đạt chuẩn"; không ghi chỉ một xác suất.', type: 'công thức', required: true },
        outcome: { descriptionVi: 'Kết cục ghi sau tên biến cố ở lá.', validVi: 'Ví dụ "P(A∩B)=0.42"; con số được đối chiếu với tích trên đường đi.', type: 'công thức', required: false },
        probability: { descriptionVi: 'Xác suất có điều kiện của nhánh đi vào nút.', validVi: '"0.6", "1/3", "60%" hoặc theo tham số "p"; các nhánh cùng gốc cộng lại bằng 1.', type: 'chữ', required: false },
        children: { descriptionVi: 'Các nút con.', validVi: 'Tối đa 8 nhánh.', type: 'danh sách nút', required: false, fields: 'recursive' },
        emphasis: { descriptionVi: 'Nhấn mạnh nút và nhánh đi vào.', validVi: 'true hoặc false.', type: 'đúng/sai', required: false },
      },
    },
    orientation: { descriptionVi: 'Hướng cây.', validVi: '"horizontal" (mặc định) hoặc "vertical".', type: 'lựa chọn', required: false },
  },
  validate: validateProbabilityTree,
  rules: probabilityTreeRules,
  compute: { packages: ['faststats'], noteVi: 'Người soạn nhập xác suất có điều kiện; hình kiểm tổng từng nút và tích trên từng đường đi.' },
  samples: {
    typical: TYPICAL,
    edge: {
      orientation: 'vertical',
      root: {
        id: 'r',
        label: 'Ω',
        children: [
          { id: 's', label: 'Sấp', probability: '1/2' },
          { id: 'n', label: 'Ngửa', probability: '1/2', emphasis: true },
        ],
      },
    },
    invalid: {
      input: { root: { id: 'r', label: 'Ω', children: [{ id: 'a', label: 'A', probability: '0.6' }, { id: 'b', label: 'B', probability: '0.5' }] } },
      expectedPaths: ['root.children'],
    },
  },
  reveal: { 0: ['node', 'node-label', 'outcome'], 25: PARTS, 75: PARTS, 100: PARTS },
  describe: describeProbabilityTree,
  usage: figureUsage('ProbabilityTreeView', TYPICAL, 'Cây xác suất hai giai đoạn với biến cố A và B'),
};

export const probabilityTreeCatalog = catalogItemOf(probabilityTreeProfile);
