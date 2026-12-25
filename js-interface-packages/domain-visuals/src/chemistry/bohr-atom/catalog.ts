import type { DomainCatalogItem } from '../../catalog.js';
import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { chemistryUsage } from '../shared/usage.js';
import { describeBohrAtom } from './describe.js';
import { bohrAtomRules, validateBohrAtom } from './schema.js';
import type { BohrAtomData } from './types.js';

const typical: BohrAtomData = { symbol: 'Mg', atomicNumber: 12, shells: [2, 8, 2], condensedNotation: '[Ne] 3s2' };

export const bohrAtomProfile: DomainVisualProfile<BohrAtomData> = {
  identity: {
    id: 'BohrAtomView',
    nameVi: 'Mô hình nguyên tử Bohr',
    subject: 'chemistry',
    topicVi: 'Cấu tạo nguyên tử',
    purposeVi: 'Người học đếm được số electron trên từng lớp và nhận ra lớp ngoài cùng của nguyên tử hoặc ion.',
  },
  props: {
    symbol: {
      type: 'chữ',
      required: true,
      descriptionVi: 'Ký hiệu nguyên tố, viết trong hạt nhân.',
      validVi: 'ký hiệu IUPAC ứng với Z, ví dụ "Mg"',
    },
    atomicNumber: {
      type: 'số',
      required: true,
      descriptionVi: 'Số hiệu nguyên tử Z, bằng số proton trong hạt nhân.',
      validVi: 'số nguyên từ 1 đến 118',
    },
    shells: {
      type: 'danh sách số',
      required: true,
      descriptionVi: 'Số electron của từng lớp, từ lớp K ở trong ra ngoài.',
      validVi: 'từ 1 đến 7 số nguyên dương, đúng cấu hình cơ bản của nguyên tử hoặc ion',
    },
    charge: {
      type: 'số',
      required: false,
      descriptionVi: 'Điện tích của ion. Bỏ trống khi vẽ nguyên tử trung hòa.',
      validVi: 'số nguyên từ −4 đến 8, nhỏ hơn Z',
      unit: 'e',
    },
    condensedNotation: {
      type: 'chữ',
      required: false,
      descriptionVi: 'Cấu hình electron in dưới hình; số electron tự thành chỉ số trên.',
      validVi: 'cấu hình đầy đủ hoặc rút gọn theo khí hiếm, ví dụ "[Ne] 3s2"',
    },
  },
  validate: validateBohrAtom,
  rules: bohrAtomRules,
  compute: {
    packages: ['fastgeneralchemistry'],
    noteVi:
      'computeElectronConfiguration cấp ký hiệu, số electron từng lớp và cấu hình; adaptBohrConfigToProps chuyển sang dữ liệu của hình. Người soạn cũng có thể tự nhập.',
  },
  samples: {
    typical,
    edge: {
      symbol: 'Og',
      atomicNumber: 118,
      shells: [2, 8, 18, 32, 32, 18, 8],
      condensedNotation: '[Rn] 5f14 6d10 7s2 7p6',
    },
    // Lỗi hay gặp: điền máy móc 3d⁴4s² cho Cr, trong khi cấu hình thật là 3d⁵4s¹.
    invalid: {
      input: { symbol: 'Cr', atomicNumber: 24, shells: [2, 8, 12, 2], condensedNotation: '[Ar] 3d4 4s2' },
      expectedPaths: ['shells[2]', 'shells[3]', 'condensedNotation'],
    },
  },
  reveal: {
    0: ['nucleus', 'shell', 'shell-counts', 'notation'],
    25: ['nucleus', 'shell', 'shell-counts', 'notation', 'electron'],
    75: ['nucleus', 'shell', 'shell-counts', 'notation', 'electron'],
    100: ['nucleus', 'shell', 'shell-counts', 'notation', 'electron'],
  },
  describe: describeBohrAtom,
  usage: chemistryUsage('BohrAtomView', typical, 'Mô hình Bohr của nguyên tử magnesium'),
};

export const bohrAtomCatalog: DomainCatalogItem = {
  id: 'BohrAtomView',
  baseName: 'BohrAtom',
  domain: 'chemistry',
  domainLabelVi: 'Hóa học',
  titleVi: 'Mô hình nguyên tử Bohr',
  descriptionVi: 'Hiển thị hạt nhân và phân bố electron trên các lớp vỏ K, L, M, N.',
  computePackages: ['fastgeneralchemistry'],
  defaultProps: { symbol: 'C', atomicNumber: 6, shells: [2, 4] },
  props: [
    { name: 'symbol', type: 'string', required: true, description: 'Ký hiệu nguyên tố.' },
    { name: 'atomicNumber', type: 'number', required: true, description: 'Số hiệu nguyên tử Z.' },
    { name: 'shells', type: 'readonly number[]', required: true, description: 'Số electron từng lớp, từ lớp K trở ra.' },
    { name: 'charge', type: 'number', required: false, description: 'Điện tích của ion.' },
    { name: 'condensedNotation', type: 'string', required: false, description: 'Cấu hình electron in dưới hình.' },
  ],
};
