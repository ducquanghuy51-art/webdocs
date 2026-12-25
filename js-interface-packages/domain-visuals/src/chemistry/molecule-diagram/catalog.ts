import type { DomainCatalogItem } from '../../catalog.js';
import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { chemistryUsage } from '../shared/usage.js';
import { describeMoleculeDiagram } from './describe.js';
import { moleculeDiagramRules, moleculeLimits, validateMoleculeDiagram } from './schema.js';
import type { MoleculeDiagramData } from './types.js';

/** Nước: hai liên kết O–H dài bằng nhau, góc H–O–H 104,5°. */
const typical: MoleculeDiagramData = {
  atoms: [
    { id: 'O', element: 'O', x: 240, y: 105, polarity: 'delta-', emphasis: true },
    { id: 'H1', element: 'H', x: 157, y: 169.25, polarity: 'delta+' },
    { id: 'H2', element: 'H', x: 323, y: 169.25, polarity: 'delta+' },
  ],
  bonds: [
    { from: 'O', to: 'H1', order: 1, label: '96 pm' },
    { from: 'O', to: 'H2', order: 1, label: '96 pm' },
  ],
};
const ATOMS = ['atom', 'atom-label', 'atom-mark'];
const ALL_PARTS = [...ATOMS, 'bond', 'bond-label'];

export const moleculeDiagramProfile: DomainVisualProfile<MoleculeDiagramData> = {
  identity: {
    id: 'MoleculeDiagramView',
    nameVi: 'Công thức cấu tạo phân tử',
    subject: 'chemistry',
    topicVi: 'Liên kết hóa học',
    purposeVi: 'Người học thấy các nguyên tử nối với nhau bằng liên kết nào, phân cực ra sao và hướng nào trong không gian.',
  },
  props: {
    atoms: {
      type: 'danh sách nguyên tử',
      required: true,
      descriptionVi: 'Các đỉnh của công thức.',
      validVi: `từ 1 đến ${moleculeLimits.atoms} đỉnh, mã không trùng, không nằm trùng chỗ`,
      fields: {
        id: { type: 'chữ', required: true, descriptionVi: 'Mã để liên kết trỏ tới.', validVi: 'chữ không trùng trong hình' },
        element: { type: 'chữ', required: true, descriptionVi: 'Nguyên tố hoặc nhóm nguyên tử; chữ số tự thành chỉ số dưới.', validVi: 'ví dụ "O", "CH3", "NH₃", "R"' },
        x: { type: 'số', required: true, descriptionVi: 'Hoành độ.', validVi: 'số hữu hạn; nằm ngoài khung thì cả hình được thu phóng đều cho vừa', unit: 'px' },
        y: { type: 'số', required: true, descriptionVi: 'Tung độ, hướng xuống.', validVi: 'số hữu hạn; tỉ lệ và góc liên kết luôn được giữ', unit: 'px' },
        charge: { type: 'chữ', required: false, descriptionVi: 'Điện tích hình thức, viết ở góc trên.', validVi: '"+", "−", "2+", "3−"…' },
        polarity: { type: 'lựa chọn', required: false, descriptionVi: 'Điện tích riêng phần, viết thành δ+ hoặc δ−.', validVi: 'delta+ hoặc delta-; phải có cả hai dấu' },
        emphasis: { type: 'đúng/sai', required: false, descriptionVi: 'Tô nền để nhấn nguyên tử đang xét.', validVi: 'true hoặc false' },
      },
    },
    bonds: {
      type: 'danh sách liên kết',
      required: true,
      descriptionVi: 'Các liên kết giữa hai đỉnh.',
      validVi: 'mỗi cặp đỉnh một mục; để trống khi chỉ có một đỉnh',
      fields: {
        id: { type: 'chữ', required: false, descriptionVi: 'Mã của liên kết, để nơi khác nhắc tới.', validVi: 'chữ bất kỳ' },
        from: { type: 'chữ', required: true, descriptionVi: 'Mã đỉnh đầu; là đầu nhọn của nét nêm.', validVi: 'một id trong atoms' },
        to: { type: 'chữ', required: true, descriptionVi: 'Mã đỉnh cuối.', validVi: 'một id trong atoms, khác from' },
        order: { type: 'số', required: false, descriptionVi: 'Bậc liên kết; bỏ trống là liên kết đơn.', validVi: '1, 2 hoặc 3; không vượt hóa trị' },
        label: { type: 'chữ', required: false, descriptionVi: 'Nhãn cạnh liên kết, thường là độ dài.', validVi: `tối đa ${moleculeLimits.bondLabel} ký tự, ví dụ "96 pm"` },
        dashed: { type: 'đúng/sai', required: false, descriptionVi: 'Nét đứt cho liên kết yếu như liên kết hydrogen.', validVi: 'true hoặc false' },
        stereo: { type: 'lựa chọn', required: false, descriptionVi: 'Nét nêm: đậm là hướng về người xem, gạch là hướng ra sau.', validVi: 'wedge hoặc hash, chỉ cho liên kết đơn' },
      },
    },
  },
  validate: validateMoleculeDiagram,
  rules: moleculeDiagramRules,
  compute: {
    packages: ['fastorganicchemistry', 'fastinorganicchemistry'],
    noteVi:
      'adaptOrganicMoleculeToProps lấy tọa độ và bậc liên kết từ fastorganicchemistry; adaptInorganicComplexToMoleculeProps xếp phối tử của phức chất từ fastinorganicchemistry. Nhãn, phân cực và nét nêm do người soạn nhập.',
  },
  samples: {
    typical,
    // Ethanol nối với nước bằng liên kết hydrogen: đủ nét nêm, nét đứt, nhãn và phân cực; tọa độ vượt khung nên phải thu nhỏ.
    edge: {
      atoms: [
        { id: 'c1', element: 'CH3', x: 59.4, y: 236.5 },
        { id: 'c2', element: 'C', x: 213.4, y: 235.2 },
        { id: 'h1', element: 'H', x: 296.9, y: 305.3 },
        { id: 'h2', element: 'H', x: 194.5, y: 342.5 },
        { id: 'o1', element: 'O', x: 260, y: 100, polarity: 'delta-', emphasis: true },
        { id: 'h3', element: 'H', x: 356, y: 100, polarity: 'delta+' },
        { id: 'o2', element: 'O', x: 536, y: 100, polarity: 'delta-', emphasis: true },
        { id: 'h4', element: 'H', x: 594.8, y: 24.1, polarity: 'delta+' },
        { id: 'h5', element: 'H', x: 594.8, y: 175.9, polarity: 'delta+' },
      ],
      bonds: [
        { from: 'c1', to: 'c2', label: '154 pm' },
        { from: 'c2', to: 'h1', stereo: 'wedge' },
        { from: 'c2', to: 'h2', stereo: 'hash' },
        { from: 'c2', to: 'o1', label: '143 pm' },
        { from: 'o1', to: 'h3' },
        { from: 'h3', to: 'o2', dashed: true, label: '≈ 180 pm' },
        { from: 'o2', to: 'h4' },
        { from: 'o2', to: 'h5' },
      ],
    },
    // Carbon có 5 liên kết và một liên kết trỏ tới nguyên tử không tồn tại.
    invalid: {
      input: {
        atoms: [
          { id: 'c', element: 'C', x: 200, y: 140 },
          { id: 'o1', element: 'O', x: 100, y: 140 },
          { id: 'o2', element: 'O', x: 300, y: 140 },
          { id: 'h', element: 'H', x: 200, y: 60 },
        ],
        bonds: [
          { from: 'c', to: 'o1', order: 2 },
          { from: 'c', to: 'o2', order: 2 },
          { from: 'c', to: 'h' },
          { from: 'c', to: 'o3' },
        ],
      },
      expectedPaths: ['atoms[0]', 'bonds[3].to'],
    },
  },
  reveal: { 0: ATOMS, 25: ALL_PARTS, 75: ALL_PARTS, 100: ALL_PARTS },
  describe: describeMoleculeDiagram,
  usage: chemistryUsage('MoleculeDiagramView', typical, 'Phân tử nước phân cực, góc liên kết 104,5 độ'),
};

export const moleculeDiagramCatalog: DomainCatalogItem = {
  id: 'MoleculeDiagramView',
  baseName: 'MoleculeDiagram',
  domain: 'chemistry',
  domainLabelVi: 'Hóa học',
  titleVi: 'Công thức cấu tạo phân tử 2D',
  descriptionVi: 'Vẽ nguyên tử, liên kết đơn/đôi/ba và phức chất phối trí 2D.',
  computePackages: ['fastorganicchemistry', 'fastinorganicchemistry'],
  defaultProps: { ...typical },
  props: [
    { name: 'atoms', type: 'readonly MoleculeAtomNode[]', required: true, description: 'Các nguyên tử.' },
    { name: 'bonds', type: 'readonly MoleculeDiagramBond[]', required: true, description: 'Các liên kết.' },
  ],
};
