import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { catalogItemOf, figureUsage } from '../shared/profile-parts.js';
import { describeVariationTable } from './describe.js';
import { MAX_COLUMNS, validateVariationTable, variationTableRules } from './schema.js';
import type { VariationTableData } from './types.js';

/** y = x³ − 3x. */
const TYPICAL: VariationTableData = {
  xValues: ['-∞', '-1', '1', '+∞'],
  derivativeSigns: ['+', '0', '-', '0', '+'],
  yValues: ['-∞', '2', '-2', '+∞'],
};

/** y = (x² − x + 1)/(x − 1): hai cực trị nằm hai bên tiệm cận đứng. */
const EDGE: VariationTableData = {
  xValues: ['-∞', '0', '1', '2', '+∞'],
  derivativeSigns: ['+', '0', '-', '||', '-', '0', '+'],
  yValues: ['-∞', '-1', '-∞ || +∞', '3', '+∞'],
};

const labelDoc = (descriptionVi: string, sample: string) => ({
  descriptionVi,
  validVi: `Công thức ngắn. Bỏ trống thì ghi ${sample}.`,
  type: 'chữ',
  required: false as const,
});

export const variationTableProfile: DomainVisualProfile<VariationTableData> = {
  identity: {
    id: 'VariationTableView',
    nameVi: 'Bảng biến thiên hàm số',
    subject: 'math',
    topicVi: 'Khảo sát hàm số',
    purposeVi: 'Thấy hàm số tăng, giảm trên khoảng nào, đạt cực trị ở đâu và tiến tới giới hạn nào.',
  },
  props: {
    xValues: {
      descriptionVi: 'Các mốc trên hàng x: hai đầu tập xác định, điểm tới hạn, điểm không xác định.',
      validVi: `Từ 2 đến ${MAX_COLUMNS} mốc tăng dần, ví dụ "-∞", "-1", "1/2", "√2".`,
      type: 'danh sách giá trị',
      required: true,
    },
    derivativeSigns: {
      descriptionVi: 'Dấu của đạo hàm, xen kẽ khoảng và mốc như trên bảng.',
      validVi:
        '"+", "-", "0" hoặc "||" (không xác định). Có thể chỉ ghi dấu các khoảng; khi đó mốc được hiểu là 0, hoặc || nếu hàm không xác định tại đó.',
      type: 'danh sách dấu',
      required: true,
    },
    yValues: {
      descriptionVi: 'Giá trị hoặc giới hạn của hàm số tại từng mốc.',
      validVi: 'Mỗi mốc một giá trị. Nơi hàm không xác định ghi giới hạn hai bên: "-∞ || +∞"; chỉ có một bên thì bỏ trống bên kia: "|| -∞".',
      type: 'danh sách giá trị',
      required: true,
    },
    variableLabel: labelDoc('Tên biến ở đầu hàng thứ nhất.', '"x"'),
    derivativeLabel: labelDoc('Tên đạo hàm ở đầu hàng thứ hai.', '"f\'(x)"'),
    functionLabel: labelDoc('Tên hàm số ở đầu hàng thứ ba.', '"f(x)"'),
    highlightColumn: {
      descriptionVi: 'Mốc được tô nền để nhấn.',
      validVi: 'Số thứ tự của mốc, đếm từ 0.',
      type: 'số nguyên',
      required: false,
    },
  },
  validate: validateVariationTable,
  rules: variationTableRules,
  compute: {
    packages: ['fastcalc'],
    noteVi:
      'Mốc, dấu đạo hàm, giá trị và giới hạn lấy từ `buildVariationModel` của fastcalc qua `adaptVariationModelToProps`, hoặc do người soạn nhập.',
  },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: {
      // Đạo hàm dương trên (−∞; −1) mà giá trị lại đi từ +∞ xuống 2.
      input: { ...TYPICAL, yValues: ['+∞', '2', '-2', '+∞'] },
      expectedPaths: ['yValues[1]'],
    },
  },
  reveal: {
    0: ['frame', 'row-label', 'sign'],
    25: ['frame', 'row-label', 'sign', 'x-value', 'point-sign', 'value', 'arrow'],
    75: ['frame', 'row-label', 'sign', 'x-value', 'point-sign', 'value', 'arrow'],
    100: ['frame', 'row-label', 'sign', 'x-value', 'point-sign', 'value', 'arrow'],
  },
  describe: describeVariationTable,
  usage: figureUsage('VariationTableView', TYPICAL, 'Bảng biến thiên của hàm số y = x³ − 3x'),
};

export const variationTableCatalog = catalogItemOf(variationTableProfile);
