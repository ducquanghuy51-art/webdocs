import type { DomainCatalogItem } from '../../catalog.js';
import type { DomainPropDocs, DomainVisualProfile } from '../../contracts/domain-visual.js';
import { codeUsage } from '../shared/usage.js';
import { describeTraceTable } from './describe.js';
import { traceTableRules, validateTraceTable } from './schema.js';
import type { TraceTableData } from './types.js';

// Tìm 31 trong [2, 5, 8, 12, 16, 24, 31, 40].
const typical: TraceTableData = {
  columns: ['lo', 'mid', 'hi', 'arr[mid]'],
  steps: [
    { step: 1, values: { lo: 0, mid: 3, hi: 7, 'arr[mid]': 12 } },
    { step: 2, values: { lo: 4, mid: 5, hi: 7, 'arr[mid]': 24 } },
    { step: 3, values: { lo: 6, mid: 6, hi: 7, 'arr[mid]': 31 } },
  ],
};

// Dijkstra từ A trên đồ thị vô hướng A-B 4, A-C 2, C-B 1, B-D 5.
const dijkstra: TraceTableData = {
  columns: ['đỉnh đang xét', 'hàng đợi ưu tiên', 'd[A]', 'd[B]', 'd[C]', 'd[D]', 'đã chốt'],
  steps: [
    { step: 'đầu', values: { 'đỉnh đang xét': '', 'hàng đợi ưu tiên': '(A, 0)', 'd[A]': 0, 'd[B]': '∞', 'd[C]': '∞', 'd[D]': '∞', 'đã chốt': '{}' } },
    { step: '1', values: { 'đỉnh đang xét': 'A', 'hàng đợi ưu tiên': '(C, 2) (B, 4)', 'd[A]': 0, 'd[B]': 4, 'd[C]': 2, 'd[D]': '∞', 'đã chốt': '{A}' } },
    { step: '2', values: { 'đỉnh đang xét': 'C', 'hàng đợi ưu tiên': '(B, 3) (B, 4)', 'd[A]': 0, 'd[B]': 3, 'd[C]': 2, 'd[D]': '∞', 'đã chốt': '{A, C}' } },
    { step: '3', values: { 'đỉnh đang xét': 'B', 'hàng đợi ưu tiên': '(B, 4) (D, 8)', 'd[A]': 0, 'd[B]': 3, 'd[C]': 2, 'd[D]': 8, 'đã chốt': '{A, C, B}' } },
    { step: '4', values: { 'đỉnh đang xét': 'D', 'hàng đợi ưu tiên': '', 'd[A]': 0, 'd[B]': 3, 'd[C]': 2, 'd[D]': 8, 'đã chốt': '{A, C, B, D}' } },
  ],
};

// Khóa của `values` là tên cột do người soạn đặt nên không liệt kê được thành `fields`;
// hợp đồng chưa có kiểu tài liệu cho bảng tra tự do, phải ép kiểu ở đúng một mục này.
const valuesDoc = {
  type: 'đối tượng tên cột → giá trị',
  required: true,
  descriptionVi: 'Giá trị của từng cột sau bước này.',
  validVi: 'đúng một chữ hoặc số hữu hạn cho mỗi cột; chữ được để trống',
} as unknown as NonNullable<DomainPropDocs<TraceTableData>['steps']['fields']>['values'];

export const traceTableProfile: DomainVisualProfile<TraceTableData> = {
  identity: {
    id: 'TraceTableView',
    nameVi: 'Bảng vết thuật toán',
    subject: 'code',
    topicVi: 'Chạy tay thuật toán',
    purposeVi: 'Người học theo được biến nào đổi ở mỗi bước và giá trị của nó sau bước đó.',
  },
  props: {
    columns: {
      type: 'danh sách chữ',
      required: true,
      descriptionVi: 'Tên biến hoặc cấu trúc được theo dõi. Cột "Bước" có sẵn, không khai lại.',
      validVi: 'ít nhất một tên, không trùng nhau, không phải "step" hay "Bước"',
    },
    steps: {
      type: 'danh sách bước',
      required: true,
      descriptionVi: 'Trạng thái sau từng bước, theo thứ tự chạy.',
      validVi: 'ít nhất một bước',
      fields: {
        step: {
          type: 'số hoặc chữ',
          required: true,
          descriptionVi: 'Số thứ tự hoặc tên bước, in ở cột "Bước".',
          validVi: 'số tăng dần; tên không trùng nhau',
        },
        values: valuesDoc,
      },
    },
  },
  validate: validateTraceTable,
  rules: traceTableRules,
  compute: {
    packages: ['fastgraph'],
    noteVi: 'Vết duyệt đồ thị của fastgraph đi qua adaptGraphTraceToTableProps; bảng của thuật toán khác do người soạn nhập.',
  },
  samples: {
    typical,
    edge: dijkstra,
    invalid: {
      input: { columns: ['lo', 'hi'], steps: [{ step: 1, values: { lo: 0 } }] },
      expectedPaths: ['steps[0].values.hi'],
    },
  },
  reveal: {
    0: ['columns', 'active-row'],
    25: ['columns', 'active-row'],
    75: ['columns', 'active-row', 'row'],
    100: ['columns', 'active-row', 'row'],
  },
  describe: describeTraceTable,
  usage: codeUsage('TraceTableView', typical, 'Bảng vết tìm kiếm nhị phân'),
};

export const traceTableCatalog: DomainCatalogItem = {
  id: 'TraceTableView',
  baseName: 'TraceTable',
  domain: 'code',
  domainLabelVi: 'Lập trình & Thuật toán',
  titleVi: 'Bảng vết thuật toán (Trace Table)',
  descriptionVi: 'Theo dõi giá trị biến và hàng đợi ưu tiên qua từng bước chạy thuật toán.',
  computePackages: ['fastgraph'],
  defaultProps: {
    columns: ['lo', 'hi'],
    steps: [
      { step: 1, values: { lo: 0, hi: 7 } },
      { step: 2, values: { lo: 4, hi: 7 } },
    ],
  },
  props: [
    { name: 'columns', type: 'readonly string[]', required: true, description: 'Danh sách cột biến.' },
    { name: 'steps', type: 'readonly TraceTableStep[]', required: true, description: 'Các bước thực thi.' },
  ],
};
