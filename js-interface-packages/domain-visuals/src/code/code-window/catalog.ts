import type { DomainCatalogItem } from '../../catalog.js';
import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { codeUsage } from '../shared/usage.js';
import { describeCodeWindow } from './describe.js';
import { codeWindowRules, validateCodeWindow } from './schema.js';
import type { CodeWindowData } from './types.js';

const typical: CodeWindowData = {
  code: 'function sum(xs: number[]) {\n  let total = 0;\n  for (const x of xs) total += x;\n  return total;\n}',
  language: 'ts',
  highlightLines: [3],
};

export const codeWindowProfile: DomainVisualProfile<CodeWindowData> = {
  identity: {
    id: 'CodeWindowView',
    nameVi: 'Cửa sổ mã nguồn',
    subject: 'code',
    topicVi: 'Đọc hiểu mã nguồn',
    purposeVi: 'Người học đọc đúng đoạn mã và nhìn ra ngay những dòng đang được bàn tới.',
  },
  props: {
    code: {
      type: 'chữ',
      required: true,
      descriptionVi: 'Mã nguồn, hiện nguyên từng ký tự; dấu xuống dòng ở cuối không sinh thêm dòng.',
      validVi: 'chuỗi có ít nhất một ký tự khác khoảng trắng',
    },
    language: {
      type: 'chữ',
      required: false,
      descriptionVi: 'Tên ngôn ngữ in ở góc khung, đồng thời quyết định cú pháp chú thích. Bỏ trống thì không gắn nhãn ngôn ngữ.',
      validVi: 'ví dụ "ts", "python", "sql", "c"',
    },
    highlightLines: {
      type: 'danh sách số',
      required: false,
      descriptionVi: 'Số thứ tự các dòng cần nhấn, đếm từ 1.',
      validVi: 'số nguyên không lặp, không quá số dòng của đoạn mã',
    },
  },
  validate: validateCodeWindow,
  rules: codeWindowRules,
  compute: { packages: [], noteVi: 'Người soạn nhập mã và chọn dòng cần nhấn; hình không chạy mã.' },
  samples: {
    typical,
    edge: {
      code: 'def merge(intervals: list[tuple[int, int]], *, inclusive: bool = True) -> list[tuple[int, int]]:\n\t"""Gộp các khoảng chồng nhau.\n\tDanh sách rỗng trả về rỗng."""\n\n\treturn []  # tổng = 0',
      language: 'python',
      highlightLines: [1, 5],
    },
    invalid: { input: { code: 'a = 1\nb = 2', highlightLines: [5] }, expectedPaths: ['highlightLines[0]'] },
  },
  reveal: {
    0: ['header', 'line'],
    25: ['header', 'line'],
    75: ['header', 'line', 'highlight'],
    100: ['header', 'line', 'highlight'],
  },
  describe: describeCodeWindow,
  usage: codeUsage('CodeWindowView', typical, 'Hàm tính tổng, nhấn dòng cộng dồn'),
};

export const codeWindowCatalog: DomainCatalogItem = {
  id: 'CodeWindowView',
  baseName: 'CodeWindow',
  domain: 'code',
  domainLabelVi: 'Lập trình & Thuật toán',
  titleVi: 'Cửa sổ mã nguồn',
  descriptionVi: 'Khung hiển thị đoạn mã có đánh số dòng, ngôn ngữ và tô sáng dòng đang chạy.',
  computePackages: [],
  defaultProps: { code: 'function sum(a: number, b: number) {\n  return a + b;\n}', language: 'ts' },
  props: [
    { name: 'code', type: 'string', required: true, description: 'Nội dung mã nguồn.' },
    { name: 'language', type: 'string', required: false, description: 'Tên ngôn ngữ hiển thị.' },
    { name: 'highlightLines', type: 'readonly number[]', required: false, description: 'Các dòng cần nhấn, đếm từ 1.' },
  ],
};
