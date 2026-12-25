import type { DomainCatalogItem } from '../../catalog.js';
import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { chemistryUsage } from '../shared/usage.js';
import { describeHessCycleDiagram } from './describe.js';
import { hessCycleDiagramRules, validateHessCycleDiagram } from './schema.js';
import type { HessCycleDiagramData } from './types.js';

const typical: HessCycleDiagramData = {
  states: ['C(s) + O₂(g)', 'CO₂(g)', 'CO(g) + ½O₂(g)'],
  steps: [
    { from: 0, to: 1, label: 'ΔH₁', enthalpy: -393.5, emphasis: true },
    { from: 0, to: 2, label: 'ΔH₂', enthalpy: -110.5 },
    { from: 2, to: 1, label: 'ΔH₃', enthalpy: -283 },
  ],
};

const always = ['state', 'state-label', 'step-label'];

export const hessCycleDiagramProfile: DomainVisualProfile<HessCycleDiagramData> = {
  identity: {
    id: 'HessCycleDiagramView',
    nameVi: 'Chu trình nhiệt hóa học Hess',
    subject: 'chemistry',
    topicVi: 'Năng lượng hóa học',
    purposeVi: 'Người học tính được ΔH của một phản ứng bằng cách đi đường vòng qua các trạng thái trung gian.',
  },
  props: {
    states: { type: 'danh sách chữ', required: true, descriptionVi: 'Các trạng thái, mỗi trạng thái ghi đủ chất và thể.', validVi: 'từ 2 đến 6 trạng thái, ví dụ "C(s) + O₂(g)"' },
    steps: {
      type: 'danh sách bước',
      required: true,
      descriptionVi: 'Các mũi tên nối hai trạng thái.',
      validVi: 'từ 1 đến 9 bước; tổng ΔH theo mọi đường phải bằng nhau',
      fields: {
        from: { type: 'số', required: true, descriptionVi: 'Trạng thái đầu, đếm từ 0.', validVi: 'số thứ tự có trong states' },
        to: { type: 'số', required: true, descriptionVi: 'Trạng thái cuối, đếm từ 0.', validVi: 'khác from' },
        label: { type: 'chữ', required: true, descriptionVi: 'Tên bước.', validVi: 'ký hiệu riêng cho từng bước như "ΔH₁" thì hình viết được đẳng thức Hess' },
        enthalpy: { type: 'số', required: false, unit: 'kJ', descriptionVi: 'Biến thiên enthalpy theo chiều mũi tên.', validVi: 'âm khi tỏa nhiệt, dương khi thu nhiệt' },
        emphasis: { type: 'đúng/sai', required: false, descriptionVi: 'Làm nổi bước cần chú ý; đẳng thức Hess được viết cho bước này.', validVi: 'true hoặc false' },
      },
    },
    enthalpyUnit: { type: 'chữ', required: false, descriptionVi: 'Đơn vị chung của các ΔH, mặc định kJ.', validVi: '"kJ" hoặc "kJ/mol"' },
  },
  validate: validateHessCycleDiagram,
  rules: hessCycleDiagramRules,
  compute: { packages: ['fastthermodynamics', 'fastgeneralchemistry'], noteVi: 'Các gói tính ΔH của từng bước; hình cộng lại theo đường vòng và báo khi hai đường không khớp.' },
  samples: {
    typical,
    edge: {
      states: ['CH₄(g) + 2O₂(g)', 'CO₂(g) + 2H₂O(l)', 'CO₂(g) + 2H₂O(g)', 'C(s) + 2H₂(g) + 2O₂(g)'],
      steps: [
        { from: 0, to: 1, label: 'ΔH₁', enthalpy: -890.3, emphasis: true },
        { from: 3, to: 0, label: 'ΔH₂', enthalpy: -74.8 },
        { from: 3, to: 2, label: 'ΔH₃', enthalpy: -877.1 },
        { from: 2, to: 1, label: 'ΔH₄', enthalpy: -88 },
      ],
      enthalpyUnit: 'kJ',
    },
    // Quên đổi dấu khi cộng: −110,5 + (−283,0) không bằng −172,5.
    invalid: {
      input: {
        states: ['C(s) + O₂(g)', 'CO₂(g)', 'CO(g) + ½O₂(g)'],
        steps: [
          { from: 0, to: 2, label: 'ΔH₂', enthalpy: -110.5 },
          { from: 2, to: 1, label: 'ΔH₃', enthalpy: -283 },
          { from: 0, to: 1, label: 'ΔH₁', enthalpy: -172.5 },
        ],
      },
      expectedPaths: ['steps[2].enthalpy'],
    },
  },
  reveal: {
    0: always,
    25: [...always, 'step'],
    75: [...always, 'step'],
    100: [...always, 'step', 'equation'],
  },
  describe: describeHessCycleDiagram,
  usage: chemistryUsage('HessCycleDiagramView', typical, 'Chu trình Hess tính nhiệt đốt cháy carbon'),
};

export const hessCycleDiagramCatalog: DomainCatalogItem = {
  id: 'HessCycleDiagramView',
  baseName: 'HessCycleDiagram',
  domain: 'chemistry',
  domainLabelVi: 'Hóa học',
  titleVi: 'Chu trình nhiệt hóa học Hess',
  descriptionVi: 'Minh họa định luật Hess: tổng biến thiên enthalpy độc lập với lộ trình trung gian.',
  computePackages: ['fastthermodynamics', 'fastgeneralchemistry'],
  defaultProps: { ...typical },
  props: [
    { name: 'states', type: 'readonly string[]', required: true, description: 'Các trạng thái nhiệt động.' },
    { name: 'steps', type: 'readonly HessStepArrow[]', required: true, description: 'Các bước chuyển trạng thái, kèm ΔH dạng số.' },
    { name: 'enthalpyUnit', type: "'kJ' | 'kJ/mol'", required: false, description: 'Đơn vị chung của ΔH.' },
  ],
};
