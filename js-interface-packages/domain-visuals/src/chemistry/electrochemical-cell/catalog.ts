import type { DomainCatalogItem } from '../../catalog.js';
import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { chemistryUsage } from '../shared/usage.js';
import { describeElectrochemicalCell } from './describe.js';
import { electrochemicalCellRules, validateElectrochemicalCell } from './schema.js';
import type { ElectrochemicalCellData } from './types.js';

const typical: ElectrochemicalCellData = {
  anodeLabel: 'Zn | Zn²⁺',
  cathodeLabel: 'Cu²⁺ | Cu',
  electrolyteLeft: 'ZnSO₄ 1 M',
  electrolyteRight: 'CuSO₄ 1 M',
  anodePotentialV: -0.76,
  cathodePotentialV: 0.34,
};

const always = ['anode', 'cathode', 'salt-bridge', 'solution', 'anode-label', 'cathode-label', 'salt-bridge-label', 'voltmeter', 'formula'];

export const electrochemicalCellProfile: DomainVisualProfile<ElectrochemicalCellData> = {
  identity: {
    id: 'ElectrochemicalCellView',
    nameVi: 'Pin điện hóa (Galvani)',
    subject: 'chemistry',
    topicVi: 'Pin điện và thế điện cực',
    purposeVi: 'Người học chỉ ra được cực âm, cực dương, chiều electron ở mạch ngoài và tính được suất điện động của pin.',
  },
  props: {
    anodeLabel: { type: 'chữ', required: true, descriptionVi: 'Cực âm (anot), nơi xảy ra sự oxi hóa.', validVi: 'điện cực có E° nhỏ hơn, ví dụ "Zn | Zn²⁺"' },
    cathodeLabel: { type: 'chữ', required: true, descriptionVi: 'Cực dương (catot), nơi xảy ra sự khử.', validVi: 'điện cực có E° lớn hơn, ví dụ "Cu²⁺ | Cu"' },
    electrolyteLeft: { type: 'chữ', required: false, descriptionVi: 'Dung dịch ở ngăn cực âm.', validVi: 'ngắn, ví dụ "ZnSO₄ 1 M"' },
    electrolyteRight: { type: 'chữ', required: false, descriptionVi: 'Dung dịch ở ngăn cực dương.', validVi: 'ngắn, ví dụ "CuSO₄ 1 M"' },
    anodePotentialV: { type: 'số', required: false, unit: 'V', descriptionVi: 'Thế điện cực chuẩn của cực âm.', validVi: 'khớp với điện cực; ghi cùng cathodePotentialV' },
    cathodePotentialV: { type: 'số', required: false, unit: 'V', descriptionVi: 'Thế điện cực chuẩn của cực dương.', validVi: 'lớn hơn của cực âm; ghi cùng anodePotentialV' },
    cellPotentialV: {
      type: 'số',
      required: false,
      unit: 'V',
      descriptionVi: 'Suất điện động ghi trên vôn kế.',
      validVi: 'lớn hơn 0; bỏ trống thì tính bằng E° cực dương trừ E° cực âm',
    },
    saltBridgeLabel: { type: 'chữ', required: false, descriptionVi: 'Tên ghi dưới cầu muối, mặc định "Cầu muối".', validVi: 'ngắn, ví dụ "Cầu muối KNO₃"' },
  },
  validate: validateElectrochemicalCell,
  rules: electrochemicalCellRules,
  compute: {
    packages: ['fastgeneralchemistry', 'fastappliedchemistry'],
    noteVi: 'Suất điện động tính từ hai thế điện cực. Kết quả của gói tính toán đi qua adaptAppliedCellToProps.',
  },
  samples: {
    typical,
    edge: {
      anodeLabel: 'Pt, H₂ (1 bar) | H⁺ 1 M',
      cathodeLabel: 'Cr₂O₇²⁻, Cr³⁺, H⁺ | Pt',
      electrolyteLeft: 'HCl 1 M',
      electrolyteRight: 'K₂Cr₂O₇, H₂SO₄',
      anodePotentialV: 0,
      cathodePotentialV: 1.33,
      cellPotentialV: 1.33,
      saltBridgeLabel: 'Cầu muối KNO₃ bão hòa',
    },
    // Đặt nhầm hai cực: đồng không thể là cực âm khi đi với kẽm.
    invalid: {
      input: { anodeLabel: 'Cu | Cu²⁺', cathodeLabel: 'Zn²⁺ | Zn', cellPotentialV: 1.1 },
      expectedPaths: ['anodeLabel'],
    },
  },
  reveal: {
    0: always,
    25: [...always, 'wire', 'electron-flow', 'electron-label'],
    75: [...always, 'wire', 'electron-flow', 'electron-label'],
    100: [...always, 'wire', 'electron-flow', 'electron-label'],
  },
  describe: describeElectrochemicalCell,
  usage: chemistryUsage('ElectrochemicalCellView', typical, 'Pin điện hóa kẽm – đồng'),
};

export const electrochemicalCellCatalog: DomainCatalogItem = {
  id: 'ElectrochemicalCellView',
  baseName: 'ElectrochemicalCell',
  domain: 'chemistry',
  domainLabelVi: 'Hóa học',
  titleVi: 'Pin điện hóa (Galvani)',
  descriptionVi: 'Sơ đồ pin gồm cực âm (anot), cực dương (catot), cầu muối và suất điện động.',
  computePackages: ['fastgeneralchemistry', 'fastappliedchemistry'],
  defaultProps: { ...typical },
  props: [
    { name: 'anodeLabel', type: 'string', required: true, description: 'Cực âm (anot).' },
    { name: 'cathodeLabel', type: 'string', required: true, description: 'Cực dương (catot).' },
    { name: 'electrolyteLeft', type: 'string', required: false, description: 'Dung dịch ở ngăn cực âm.' },
    { name: 'electrolyteRight', type: 'string', required: false, description: 'Dung dịch ở ngăn cực dương.' },
    { name: 'anodePotentialV', type: 'number', required: false, description: 'E° của cực âm (V).' },
    { name: 'cathodePotentialV', type: 'number', required: false, description: 'E° của cực dương (V).' },
    { name: 'cellPotentialV', type: 'number', required: false, description: 'Suất điện động (V); bỏ trống thì tự tính.' },
    { name: 'saltBridgeLabel', type: 'string', required: false, description: 'Tên cầu muối.' },
  ],
};
