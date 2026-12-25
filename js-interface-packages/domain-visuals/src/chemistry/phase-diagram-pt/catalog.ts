import type { DomainCatalogItem } from '../../catalog.js';
import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { chemistryUsage } from '../shared/usage.js';
import { describePhaseDiagramPT } from './describe.js';
import { phaseDiagramPTRules, validatePhaseDiagramPT } from './schema.js';
import type { PhaseDiagramPTData } from './types.js';

const typical: PhaseDiagramPTData = {
  substance: 'H₂O',
  triplePoint: { t: 0.35, p: 0.2 },
  criticalPoint: { t: 0.85, p: 0.75 },
  state: { t: 0.6, p: 0.6, label: 'A' },
};

const scale = 'từ 0,05 đến 0,95 theo thang của trục';
const everything = ['axes', 'sublimation', 'melting', 'region', 'vaporization', 'triple-point', 'critical-point', 'region-label', 'triple-label', 'critical-label', 'state'];

export const phaseDiagramPTProfile: DomainVisualProfile<PhaseDiagramPTData> = {
  identity: {
    id: 'PhaseDiagramPTView',
    nameVi: 'Giản đồ pha P–T',
    subject: 'chemistry',
    topicVi: 'Trạng thái và chuyển pha',
    purposeVi: 'Người học đọc được chất ở thể nào tại một nhiệt độ, áp suất, và ý nghĩa của điểm ba, điểm tới hạn.',
  },
  props: {
    triplePoint: {
      type: 'điểm',
      required: true,
      descriptionVi: 'Điểm ba, nơi ba thể cùng tồn tại.',
      validVi: 'thấp hơn điểm tới hạn ở cả hai trục',
      fields: {
        t: { type: 'số', required: true, descriptionVi: 'Vị trí trên trục nhiệt độ.', validVi: scale },
        p: { type: 'số', required: true, descriptionVi: 'Vị trí trên trục áp suất.', validVi: scale },
        label: { type: 'chữ', required: false, descriptionVi: 'Tên ghi cạnh điểm, mặc định "Điểm ba".', validVi: 'ví dụ "Điểm ba (0,01 °C; 611 Pa)"' },
      },
    },
    criticalPoint: {
      type: 'điểm',
      required: true,
      descriptionVi: 'Điểm tới hạn, nơi đường hóa hơi dừng lại.',
      validVi: 'cao hơn điểm ba ở cả hai trục',
      fields: {
        t: { type: 'số', required: true, descriptionVi: 'Vị trí trên trục nhiệt độ.', validVi: scale },
        p: { type: 'số', required: true, descriptionVi: 'Vị trí trên trục áp suất.', validVi: scale },
        label: { type: 'chữ', required: false, descriptionVi: 'Tên ghi cạnh điểm, mặc định "Điểm tới hạn".', validVi: 'ví dụ "Điểm tới hạn (374 °C; 221 bar)"' },
      },
    },
    meltingTopT: {
      type: 'số',
      required: false,
      descriptionVi: 'Vị trí đường nóng chảy ở mép trên; quyết định đường nghiêng trái hay phải.',
      validVi: 'nhỏ hơn điểm ba với nước, lớn hơn điểm ba với hầu hết các chất; bỏ trống thì chọn theo substance',
    },
    substance: { type: 'chữ', required: false, descriptionVi: 'Công thức hoặc tên chất, ghi ở góc hình.', validVi: 'ví dụ "H₂O", "CO₂"' },
    state: {
      type: 'điểm',
      required: false,
      descriptionVi: 'Trạng thái đang xét.',
      validVi: 'nằm trong vùng của pha nếu mang tên pha',
      fields: {
        t: { type: 'số', required: true, descriptionVi: 'Vị trí trên trục nhiệt độ.', validVi: 'từ 0 đến 1' },
        p: { type: 'số', required: true, descriptionVi: 'Vị trí trên trục áp suất.', validVi: 'từ 0 đến 1' },
        label: { type: 'chữ', required: false, descriptionVi: 'Tên điểm. Trùng tên vùng thì không ghi lại lần nữa.', validVi: 'ngắn, ví dụ "A"' },
      },
    },
  },
  validate: validatePhaseDiagramPT,
  rules: phaseDiagramPTRules,
  compute: { packages: [], noteVi: 'Giản đồ định tính: người soạn nhập vị trí theo thang 0..1 của trục, hình không vẽ theo tỉ lệ thật.' },
  samples: {
    typical,
    edge: {
      substance: 'CO₂',
      triplePoint: { t: 0.42, p: 0.28, label: 'Điểm ba (−56,6 °C; 5,2 bar)' },
      criticalPoint: { t: 0.8, p: 0.7, label: 'Điểm tới hạn (31 °C; 73,8 bar)' },
      meltingTopT: 0.52,
      state: { t: 0.72, p: 0.08, label: 'Điều kiện thường' },
    },
    // Nước mà đường nóng chảy nghiêng phải, và điểm mang tên "Lỏng" lại nằm trong vùng khí.
    invalid: {
      input: {
        substance: 'H₂O',
        triplePoint: { t: 0.35, p: 0.2 },
        criticalPoint: { t: 0.85, p: 0.75 },
        meltingTopT: 0.45,
        state: { t: 0.7, p: 0.2, label: 'Lỏng' },
      },
      expectedPaths: ['meltingTopT', 'state'],
    },
  },
  reveal: {
    0: ['axes'],
    25: ['axes', 'sublimation', 'melting'],
    75: everything,
    100: everything,
  },
  describe: describePhaseDiagramPT,
  usage: chemistryUsage('PhaseDiagramPTView', typical, 'Giản đồ pha của nước'),
};

export const phaseDiagramPTCatalog: DomainCatalogItem = {
  id: 'PhaseDiagramPTView',
  baseName: 'PhaseDiagramPT',
  domain: 'chemistry',
  domainLabelVi: 'Hóa học',
  titleVi: 'Giản đồ pha P–T',
  descriptionVi: 'Biểu diễn vùng Rắn–Lỏng–Khí, điểm ba, điểm tới hạn và trạng thái chất.',
  computePackages: [],
  defaultProps: { ...typical },
  props: [
    { name: 'triplePoint', type: 'PhasePoint', required: true, description: 'Tọa độ điểm ba (0..1).' },
    { name: 'criticalPoint', type: 'PhasePoint', required: true, description: 'Tọa độ điểm tới hạn (0..1).' },
    { name: 'meltingTopT', type: 'number', required: false, description: 'Vị trí đường nóng chảy ở mép trên.' },
    { name: 'substance', type: 'string', required: false, description: 'Công thức hoặc tên chất.' },
    { name: 'state', type: 'PhasePoint', required: false, description: 'Trạng thái đang xét.' },
  ],
};
