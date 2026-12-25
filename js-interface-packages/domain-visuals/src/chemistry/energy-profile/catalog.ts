import type { DomainCatalogItem } from '../../catalog.js';
import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { chemistryUsage } from '../shared/usage.js';
import { describeEnergyProfile } from './describe.js';
import { LABEL_LIMITS, energyProfileRules, validateEnergyProfile } from './schema.js';
import type { EnergyProfileData } from './types.js';

const typical: EnergyProfileData = {
  reactantsEnergy: 75,
  activationEnergy: 83,
  productsEnergy: 22,
  unit: 'kJ/mol',
  reactantsLabel: 'HO⁻ + CH₃Br',
  productsLabel: 'CH₃OH + Br⁻',
  transitionLabel: '[HO···CH₃···Br]‡',
};

const FRAME = ['axis', 'axis-label', 'level-label', 'reactants-level', 'products-level'];
const CURVE = [...FRAME, 'curve'];
const ALL = [...CURVE, 'peak-level', 'transition-label', 'activation-arrow', 'activation-label', 'enthalpy-arrow', 'enthalpy-label'];
const upTo = (name: keyof typeof LABEL_LIMITS) => `tối đa ${LABEL_LIMITS[name]} ký tự`;

export const energyProfileProfile: DomainVisualProfile<EnergyProfileData> = {
  identity: {
    id: 'EnergyProfileView',
    nameVi: 'Giản đồ năng lượng phản ứng',
    subject: 'chemistry',
    topicVi: 'Năng lượng và tốc độ phản ứng',
    purposeVi: 'Người học phân biệt năng lượng hoạt hóa với biến thiên enthalpy và thấy xúc tác chỉ hạ đỉnh, không đổi ΔH.',
  },
  props: {
    reactantsEnergy: { type: 'số', required: true, descriptionVi: 'Mức năng lượng của chất đầu.', validVi: 'số hữu hạn, cùng đơn vị với các mức khác', unit: 'kJ/mol' },
    activationEnergy: {
      type: 'số',
      required: true,
      descriptionVi: 'Năng lượng hoạt hóa Ea, tính từ mức chất đầu lên đỉnh. Không phải mức tuyệt đối của đỉnh.',
      validVi: 'số dương; phản ứng thu nhiệt thì phải lớn hơn ΔH',
      unit: 'kJ/mol',
    },
    productsEnergy: { type: 'số', required: true, descriptionVi: 'Mức năng lượng của sản phẩm.', validVi: 'số hữu hạn, thấp hơn đỉnh', unit: 'kJ/mol' },
    catalyzedActivationEnergy: {
      type: 'số',
      required: false,
      descriptionVi: 'Ea khi có xúc tác, cũng tính từ mức chất đầu. Có giá trị này thì hình vẽ thêm đường nét đứt.',
      validVi: 'nhỏ hơn activationEnergy, và đỉnh mới vẫn cao hơn sản phẩm',
      unit: 'kJ/mol',
    },
    unit: { type: 'chữ', required: false, descriptionVi: 'Đơn vị năng lượng, in ở trục và các nhãn tự sinh.', validVi: `${upTo('unit')}, ví dụ "kJ/mol"` },
    reactantsLabel: { type: 'chữ', required: false, descriptionVi: 'Tên hoặc công thức chất đầu; bỏ trống thì ghi "Chất đầu".', validVi: upTo('reactantsLabel') },
    productsLabel: { type: 'chữ', required: false, descriptionVi: 'Tên hoặc công thức sản phẩm; bỏ trống thì ghi "Sản phẩm".', validVi: upTo('productsLabel') },
    transitionLabel: { type: 'chữ', required: false, descriptionVi: 'Trạng thái chuyển tiếp ở đỉnh; bỏ trống thì ghi dấu ‡.', validVi: upTo('transitionLabel') },
    activationLabel: { type: 'chữ', required: false, descriptionVi: 'Nhãn cạnh mũi tên Ea; bỏ trống thì tự sinh từ activationEnergy.', validVi: `${upTo('activationLabel')}; con số phải bằng activationEnergy` },
    deltaHLabel: { type: 'chữ', required: false, descriptionVi: 'Nhãn cạnh mũi tên ΔH; bỏ trống thì tự sinh.', validVi: `${upTo('deltaHLabel')}; số và dấu phải khớp productsEnergy − reactantsEnergy` },
  },
  validate: validateEnergyProfile,
  rules: energyProfileRules,
  compute: {
    packages: ['fastgeneralchemistry', 'fastappliedchemistry'],
    noteVi: 'Người soạn nhập các mức năng lượng và Ea từ gói tính toán hoặc từ tài liệu. Hình chỉ lấy hiệu hai mức để ghi ΔH.',
  },
  samples: {
    typical,
    // Thu nhiệt rất nhẹ nên hai mức gần sát nhau, có xúc tác vàng, mọi nhãn đều dài.
    edge: {
      reactantsEnergy: 53,
      activationEnergy: 184,
      productsEnergy: 62.4,
      catalyzedActivationEnergy: 105,
      unit: 'kJ/mol',
      reactantsLabel: '2HI (hydrogen iodide, thể khí)',
      productsLabel: 'H₂ (khí) + I₂ (hơi iodine màu tím)',
      transitionLabel: '[H···I···H···I]‡ (chuyển tiếp)',
      activationLabel: 'Ea = 184,0 kJ/mol',
      deltaHLabel: 'ΔH° = +9,4 kJ/mol (thu nhiệt)',
    },
    // Nhầm mức tuyệt đối của đỉnh (158) với Ea (83).
    invalid: {
      input: { reactantsEnergy: 75, activationEnergy: 158, productsEnergy: 22, activationLabel: 'Ea = 83 kJ/mol', deltaHLabel: 'ΔH = −75 kJ/mol' },
      expectedPaths: ['activationLabel', 'deltaHLabel'],
    },
  },
  reveal: { 0: FRAME, 25: CURVE, 75: ALL, 100: ALL },
  describe: describeEnergyProfile,
  usage: chemistryUsage('EnergyProfileView', typical, 'Giản đồ năng lượng của phản ứng thế SN2, tỏa nhiệt'),
};

export const energyProfileCatalog: DomainCatalogItem = {
  id: 'EnergyProfileView',
  baseName: 'EnergyProfile',
  domain: 'chemistry',
  domainLabelVi: 'Hóa học',
  titleVi: 'Giản đồ năng lượng phản ứng',
  descriptionVi: 'Biến thiên enthalpy ΔH và năng lượng hoạt hóa Ea của phản ứng hóa học.',
  computePackages: ['fastgeneralchemistry', 'fastappliedchemistry'],
  defaultProps: { reactantsEnergy: 40, activationEnergy: 85, productsEnergy: 20 },
  props: [
    { name: 'reactantsEnergy', type: 'number', required: true, description: 'Năng lượng chất đầu.' },
    { name: 'activationEnergy', type: 'number', required: true, description: 'Năng lượng hoạt hóa, tính từ mức chất đầu.' },
    { name: 'productsEnergy', type: 'number', required: true, description: 'Năng lượng sản phẩm.' },
    { name: 'catalyzedActivationEnergy', type: 'number', required: false, description: 'Năng lượng hoạt hóa khi có xúc tác, tính từ mức chất đầu.' },
    { name: 'unit', type: 'string', required: false, description: 'Đơn vị năng lượng.' },
    { name: 'transitionLabel', type: 'string', required: false, description: 'Nhãn trạng thái chuyển tiếp.' },
    { name: 'activationLabel', type: 'string', required: false, description: 'Nhãn cạnh mũi tên Ea.' },
  ],
};
