import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { catalogItemOf, figureUsage } from '../shared/profile-parts.js';
import { describeSignTable } from './describe.js';
import { MAX_MARKS, MAX_ROWS, signTableRules, validateSignTable } from './schema.js';
import type { SignTableData } from './types.js';

/** f(x) = (x − 1)(x − 3). */
const TYPICAL: SignTableData = {
  xValues: ['-∞', '1', '3', '+∞'],
  rows: [
    { label: 'x - 1', signs: ['-', '0', '+', '+', '+'] },
    { label: 'x - 3', signs: ['-', '-', '-', '0', '+'] },
    { label: 'f(x)', signs: ['+', '0', '-', '0', '+'], role: 'result' },
  ],
};

/** f(x) = (x² − 4)(3 − 2x)/(x − 1): có nghiệm phân số và một điểm không xác định. */
const EDGE: SignTableData = {
  xValues: ['-∞', '-2', '1', '3/2', '2', '+∞'],
  rows: [
    { label: 'x^2 - 4', signs: ['+', '0', '-', '-', '-', '-', '-', '0', '+'] },
    { label: '3 - 2x', signs: ['+', '+', '+', '+', '+', '0', '-', '-', '-'] },
    { label: 'x - 1', signs: ['-', '-', '-', '0', '+', '+', '+', '+', '+'], role: 'denominator' },
    { label: '\\frac{(x^2 - 4)(3 - 2x)}{x - 1}', signs: ['-', '0', '+', '||', '-', '0', '+', '0', '-'], role: 'result' },
  ],
};

const PARTS = ['frame', 'row-label', 'x-value', 'sign', 'point-sign'];

export const signTableProfile: DomainVisualProfile<SignTableData> = {
  identity: {
    id: 'SignTableView',
    nameVi: 'Bảng xét dấu biểu thức',
    subject: 'math',
    topicVi: 'Dấu của nhị thức, tam thức và bất phương trình',
    purposeVi: 'Thấy dấu của từng nhân tử và của cả biểu thức trên mỗi khoảng, để đọc ra tập nghiệm.',
  },
  props: {
    xValues: {
      descriptionVi: 'Hai đầu khoảng xét và các nghiệm của mọi nhân tử.',
      validVi: `Từ 2 đến ${MAX_MARKS} mốc tăng dần, ví dụ "-∞", "1", "3/2", "√2".`,
      type: 'danh sách giá trị',
      required: true,
    },
    rows: {
      descriptionVi: 'Mỗi nhân tử một dòng; dòng cuối là biểu thức cần xét dấu.',
      validVi: `Từ 1 đến ${MAX_ROWS} dòng.`,
      type: 'danh sách dòng',
      required: true,
      fields: {
        label: {
          descriptionVi: 'Biểu thức của dòng. Dấu được tính lại từ nhãn này để kiểm.',
          validVi: 'Biểu thức theo biến của bảng: "x - 1", "x^2 - 4", "\\sqrt{x} - 2".',
          type: 'công thức',
          required: true,
        },
        signs: {
          descriptionVi: 'Dấu xen kẽ khoảng và mốc, từ trái sang phải.',
          validVi:
            '"+", "-", "0", "||". Tại mốc mà dòng khác 0 thì ghi lại dấu của khoảng. Có boundaries thì chỉ ghi dấu các khoảng.',
          type: 'danh sách dấu',
          required: true,
        },
        boundaries: {
          descriptionVi: 'Cách ghi tách riêng: ký hiệu tại từng mốc bên trong.',
          validVi: '"0", "||" hoặc chuỗi rỗng khi dòng khác 0 tại mốc.',
          type: 'danh sách ký hiệu',
          required: false,
        },
        role: {
          descriptionVi: 'Vai trò của dòng trong tích.',
          validVi: '"factor" (mặc định), "denominator" cho nhân tử ở mẫu, "result" cho dòng cuối.',
          type: 'lựa chọn',
          required: false,
        },
        expression: {
          descriptionVi: 'Biểu thức dạng tích, thương các đa thức, dùng khi nhãn chỉ là một cái tên như g(x).',
          validVi: 'Ít nhất một nhân tử.',
          type: 'biểu thức',
          required: false,
          fields: {
            factors: {
              descriptionVi: 'Các nhân tử đa thức.',
              validVi: 'Ít nhất một mục.',
              type: 'danh sách nhân tử',
              required: true,
              fields: {
                coefficients: {
                  descriptionVi: 'Hệ số từ bậc cao nhất xuống.',
                  validVi: '[1, 0, -2] là x² − 2.',
                  type: 'danh sách số',
                  required: true,
                },
                inDenominator: {
                  descriptionVi: 'Nhân tử nằm ở mẫu.',
                  validVi: 'true hoặc false.',
                  type: 'đúng/sai',
                  required: false,
                },
              },
            },
          },
        },
      },
    },
    variableLabel: {
      descriptionVi: 'Tên biến ở hàng đầu.',
      validVi: 'Một chữ cái. Bỏ trống thì ghi "x".',
      type: 'chữ',
      required: false,
    },
  },
  validate: validateSignTable,
  rules: signTableRules,
  compute: {
    packages: ['fastcalc'],
    noteVi: 'Nghiệm của từng nhân tử lấy từ fastcalc hoặc do người soạn nhập; dấu trên bảng được hình tính lại từ biểu thức để đối chiếu.',
  },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: {
      input: {
        ...TYPICAL,
        // x − 1 dương trên (1; 3); tích phải âm trên khoảng đó.
        rows: [TYPICAL.rows[0], TYPICAL.rows[1], { ...TYPICAL.rows[2], signs: ['+', '0', '+', '0', '+'] }],
      },
      expectedPaths: ['rows[2].signs[2]'],
    },
  },
  // Các dòng chưa tới lượt hiện mờ, không ẩn hẳn, để người học thấy trước khung bảng.
  reveal: { 0: PARTS, 25: PARTS, 75: PARTS, 100: PARTS },
  describe: describeSignTable,
  usage: figureUsage('SignTableView', TYPICAL, 'Bảng xét dấu của f(x) = (x − 1)(x − 3)'),
};

export const signTableCatalog = catalogItemOf(signTableProfile);
