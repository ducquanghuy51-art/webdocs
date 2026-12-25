import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { catalogItemOf, figureUsage } from '../shared/profile-parts.js';
import { describeVennProbability } from './describe.js';
import { validateVennProbability, vennProbabilityRules } from './schema.js';
import type { VennProbabilityData } from './types.js';

const TYPICAL: VennProbabilityData = {
  sets: [
    { label: 'A', value: 'P(A)=0.5' },
    { label: 'B', value: 'P(B)=0.4' },
  ],
  intersectionLabel: 'P(A∩B)=0.15',
};
const PARTS = ['universe', 'set', 'set-label', 'intersection', 'intersection-label', 'formula'];
const FRAME = ['universe', 'set', 'set-label', 'formula'];

export const vennProbabilityProfile: DomainVisualProfile<VennProbabilityData> = {
  identity: {
    id: 'VennProbabilityView',
    nameVi: 'Biểu đồ Venn xác suất',
    subject: 'math',
    topicVi: 'Biến cố hợp, giao và công thức cộng',
    purposeVi: 'Thấy phần chung và phần riêng của các biến cố để hiểu vì sao phải trừ phần giao khi cộng xác suất.',
  },
  props: {
    sets: {
      descriptionVi: 'Các biến cố.',
      validVi: 'Đúng 2 hoặc 3 mục.',
      type: 'danh sách biến cố',
      required: true,
      fields: {
        label: { descriptionVi: 'Tên biến cố.', validVi: 'Ví dụ "A", "Toán".', type: 'chữ', required: true },
        value: { descriptionVi: 'Xác suất hoặc số phần tử.', validVi: 'Ví dụ "P(A)=0.5", "20", "25 học sinh". Phần giao bằng biến cố nhỏ thì vẽ hình tròn lồng nhau.', type: 'công thức', required: false },
      },
    },
    intersectionLabel: { descriptionVi: 'Giá trị phần giao (ba biến cố: giao của cả ba).', validVi: 'Không lớn hơn biến cố nhỏ nhất và không làm miền nào âm. Ghi P(A∪B) thì được đối chiếu như phần hợp.', type: 'công thức', required: false },
    universeLabel: { descriptionVi: 'Tên không gian mẫu.', validVi: 'Mặc định "Ω". Ghi số như "40 HS" thì các biến cố không được vượt số đó.', type: 'chữ', required: false },
    emphasizeIntersection: { descriptionVi: 'Gạch chéo phần giao.', validVi: 'true (mặc định) hoặc false.', type: 'đúng/sai', required: false },
  },
  validate: validateVennProbability,
  rules: vennProbabilityRules,
  compute: { packages: ['faststats'], noteVi: 'Người soạn nhập xác suất; hình kiểm các miền nhất quán và tính P(A∪B) khi có hai biến cố.' },
  samples: {
    typical: TYPICAL,
    edge: {
      sets: [
        { label: 'Toán', value: 'P(T)=0.6' },
        { label: 'Vật lý', value: 'P(L)=0.5' },
        { label: 'Hóa học', value: 'P(H)=0.4' },
      ],
      intersectionLabel: 'P(T∩L∩H)=0.1',
    },
    invalid: { input: { ...TYPICAL, intersectionLabel: 'P(A∩B)=0.45' }, expectedPaths: ['intersectionLabel'] },
  },
  reveal: { 0: ['universe', 'formula'], 25: FRAME, 75: PARTS, 100: PARTS },
  describe: describeVennProbability,
  usage: figureUsage('VennProbabilityView', TYPICAL, 'Biểu đồ Venn của hai biến cố A và B'),
};

export const vennProbabilityCatalog = catalogItemOf(vennProbabilityProfile);
