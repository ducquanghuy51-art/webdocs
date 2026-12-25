import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { catalogItemOf, figureUsage } from '../shared/profile-parts.js';
import { describeStepDerivationBoard } from './describe.js';
import { MAX_STEPS } from './limits.js';
import { stepDerivationBoardRules, validateStepDerivationBoard } from './schema.js';
import type { StepDerivationBoardData } from './types.js';

const TYPICAL: StepDerivationBoardData = {
  steps: [
    { expression: '2x + 3 = 7', reason: 'Phương trình ban đầu' },
    { expression: '2x = 4', reason: 'Trừ 3 hai vế' },
    { expression: 'x = 2', reason: 'Chia 2 hai vế' },
  ],
};
const PARTS = ['step-card', 'step-number', 'expression', 'reason'];

export const stepDerivationBoardProfile: DomainVisualProfile<StepDerivationBoardData> = {
  identity: {
    id: 'StepDerivationBoardView',
    nameVi: 'Bảng biến đổi từng bước',
    subject: 'math',
    topicVi: 'Biến đổi đại số và giải phương trình',
    purposeVi: 'Theo dõi từng phép biến đổi và lý do của nó, từ đề bài đến kết luận.',
  },
  props: {
    steps: {
      descriptionVi: 'Các bước biến đổi theo thứ tự.',
      validVi: `Từ 1 đến ${MAX_STEPS} bước.`,
      type: 'danh sách bước',
      required: true,
      fields: {
        expression: { descriptionVi: 'Biểu thức của bước.', validVi:
          'LaTeX hoặc Unicode. Được thử số: hệ thức số, phương trình và bất phương trình một biến giữa hai bước, biểu thức sau dấu "=", khai triển thiếu hạng tử. Bước khác (hai biến trở lên, ký hiệu chưa hỗ trợ) không kiểm được và được nêu trong mô tả trợ năng.', type: 'công thức', required: true },
        reason: { descriptionVi: 'Lý do biến đổi.', validVi: 'Một câu ngắn. Biến đổi làm đổi tập nghiệm phải nêu rõ: "bình phương hai vế", "loại …", "điều kiện …", "trường hợp …".', type: 'chữ', required: false },
      },
    },
    activeStep: { descriptionVi: 'Bước đang nhấn mạnh.', validVi: 'Số nguyên đếm từ 0, nhỏ hơn số bước.', type: 'số', required: false },
  },
  validate: validateStepDerivationBoard,
  rules: stepDerivationBoardRules,
  compute: { packages: ['fastcalc'], noteVi: 'Người soạn nhập từng bước (có thể lấy từ fastcalc); hình thử số các bước kiểm được và nêu rõ bước không kiểm được.' },
  samples: {
    typical: TYPICAL,
    edge: {
      activeStep: 1,
      steps: [
        { expression: 'x^2 + \\frac{b}{a}x + \\frac{b^2}{4a^2} = \\frac{b^2}{4a^2} - \\frac{c}{a}', reason: 'Cộng cùng một lượng vào hai vế để vế trái thành bình phương của một tổng' },
        { expression: 'x_{1,2} = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} \\quad \\text{khi } \\Delta = b^2 - 4ac \\ge 0 \\text{ và } a \\ne 0', reason: 'Khai căn hai vế' },
      ],
    },
    invalid: { input: { steps: [TYPICAL.steps[0], { expression: 'x = 3' }] }, expectedPaths: ['steps[1].expression'] },
  },
  reveal: { 0: [], 25: PARTS, 75: PARTS, 100: PARTS },
  describe: describeStepDerivationBoard,
  usage: figureUsage('StepDerivationBoardView', TYPICAL, 'Các bước giải phương trình 2x + 3 = 7'),
};

export const stepDerivationBoardCatalog = catalogItemOf(stepDerivationBoardProfile);
