import type { DomainCatalogItem } from '../../catalog.js';
import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { SUBSHELL_ORDER, groundConfig, orbitalCount } from '../shared/elements.js';
import { chemistryUsage } from '../shared/usage.js';
import { describeOrbitalBox } from './describe.js';
import { orbitalBoxRules, validateOrbitalBox } from './schema.js';
import type { OrbitalBoxData, OrbitalBoxItem, OrbitalOccupancy } from './types.js';

/** Điền electron vào các ô theo quy tắc Hund. */
function fillBoxes(subshell: string, electrons: number): OrbitalBoxItem {
  const count = orbitalCount(subshell);
  const boxes = Array.from({ length: count }, (_, index): OrbitalOccupancy =>
    index < electrons - count ? 'both' : index < electrons ? 'up' : 'empty',
  );
  return { subshell, boxes };
}

const typical: OrbitalBoxData = {
  core: 'Ar',
  atomicNumber: 24,
  orbitals: [fillBoxes('3d', 5), fillBoxes('4s', 1)],
};
const oganesson = groundConfig(118);
const SAME_BOXES = ['core', 'subshell', 'electron', 'subshell-label'];

export const orbitalBoxProfile: DomainVisualProfile<OrbitalBoxData> = {
  identity: {
    id: 'OrbitalBoxView',
    nameVi: 'Ô lượng tử',
    subject: 'chemistry',
    topicVi: 'Cấu tạo nguyên tử',
    purposeVi: 'Người học thấy electron xếp vào từng ô lượng tử theo thứ tự năng lượng, quy tắc Hund và nguyên lý Pauli.',
  },
  props: {
    orbitals: {
      type: 'danh sách phân lớp',
      required: true,
      descriptionVi: 'Các phân lớp được vẽ, từ trái sang phải.',
      validVi: 'từ 1 đến 19 phân lớp, xếp theo năng lượng (4s trước 3d) hoặc theo lớp (3d trước 4s)',
      fields: {
        subshell: { type: 'chữ', required: true, descriptionVi: 'Tên phân lớp.', validVi: 'từ 1s đến 7p, ví dụ "3d"' },
        boxes: {
          type: 'danh sách lựa chọn',
          required: true,
          descriptionVi: 'Electron trong từng ô: một mũi tên lên, một mũi tên xuống, cặp ghép đôi hoặc ô trống.',
          validVi: 'up, down, both hoặc empty; s có 1 ô, p có 3, d có 5, f có 7',
        },
      },
    },
    core: {
      type: 'lựa chọn',
      required: false,
      descriptionVi: 'Khí hiếm thay cho các phân lớp bên trong, viết thành [Ar] ở đầu hình.',
      validVi: 'He, Ne, Ar, Kr, Xe hoặc Rn',
    },
    atomicNumber: {
      type: 'số',
      required: false,
      descriptionVi: 'Số hiệu nguyên tử Z, dùng để kiểm cấu hình.',
      validVi: 'số nguyên từ 1 đến 118; bỏ trống thì tính từ số electron đã vẽ',
    },
    charge: {
      type: 'số',
      required: false,
      descriptionVi: 'Điện tích của ion; phải đi cùng atomicNumber.',
      validVi: 'số nguyên từ −4 đến 8, nhỏ hơn Z',
      unit: 'e',
    },
  },
  validate: validateOrbitalBox,
  rules: orbitalBoxRules,
  compute: {
    packages: ['fastgeneralchemistry'],
    noteVi:
      'computeElectronConfiguration cấp số electron và chiều spin trong từng ô của mỗi phân lớp. Người soạn cũng có thể tự nhập; hình kiểm lại theo Z.',
  },
  samples: {
    typical,
    edge: { atomicNumber: 118, orbitals: SUBSHELL_ORDER.map((subshell) => fillBoxes(subshell, oganesson.get(subshell) ?? 0)) },
    // 3d⁴4s² là cấu hình điền máy móc; Cr thật có 3d⁵4s¹. Phân lớp 2p ghép đôi khi còn ô trống.
    invalid: {
      input: {
        atomicNumber: 24,
        orbitals: [
          { subshell: '1s', boxes: ['both'] },
          { subshell: '2s', boxes: ['both'] },
          { subshell: '2p', boxes: ['both', 'both', 'empty'] },
          { subshell: '3s', boxes: ['both'] },
          { subshell: '3p', boxes: ['both', 'both', 'both'] },
          { subshell: '4s', boxes: ['both'] },
          { subshell: '3d', boxes: ['up', 'up', 'up', 'up', 'empty'] },
        ],
      },
      expectedPaths: ['orbitals[2].boxes', 'orbitals[5].boxes', 'orbitals[6].boxes'],
    },
  },
  // Mọi phần có mặt từ đầu ở dạng mờ; tiến trình làm rõ dần từng phân lớp từ trái sang phải.
  reveal: { 0: SAME_BOXES, 25: SAME_BOXES, 75: SAME_BOXES, 100: SAME_BOXES },
  describe: describeOrbitalBox,
  usage: chemistryUsage('OrbitalBoxView', typical, 'Ô lượng tử của chromium'),
};

export const orbitalBoxCatalog: DomainCatalogItem = {
  id: 'OrbitalBoxView',
  baseName: 'OrbitalBox',
  domain: 'chemistry',
  domainLabelVi: 'Hóa học',
  titleVi: 'Ô lượng tử (Orbital Box)',
  descriptionVi: 'Biểu diễn cấu hình electron theo ô lượng tử và quy tắc Hund/Pauli.',
  computePackages: ['fastgeneralchemistry'],
  defaultProps: {
    orbitals: [
      { subshell: '1s', boxes: ['both'] },
      { subshell: '2s', boxes: ['both'] },
      { subshell: '2p', boxes: ['up', 'up', 'empty'] },
    ],
  },
  props: [
    { name: 'orbitals', type: 'readonly OrbitalBoxItem[]', required: true, description: 'Danh sách phân lớp orbital.' },
    { name: 'core', type: 'NobleGas', required: false, description: 'Khí hiếm thay cho các phân lớp bên trong.' },
    { name: 'atomicNumber', type: 'number', required: false, description: 'Số hiệu nguyên tử Z, dùng để kiểm cấu hình.' },
    { name: 'charge', type: 'number', required: false, description: 'Điện tích của ion.' },
  ],
};
