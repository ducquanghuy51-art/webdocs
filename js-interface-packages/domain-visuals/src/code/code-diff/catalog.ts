import type { DomainCatalogItem } from '../../catalog.js';
import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { codeUsage } from '../shared/usage.js';
import { describeCodeDiff } from './describe.js';
import { codeDiffRules, validateCodeDiff } from './schema.js';
import type { CodeDiffData } from './types.js';

const typical: CodeDiffData = {
  lines: [
    { type: 'context', text: 'let lo = 0, hi = n - 1;' },
    { type: 'remove', text: 'while (lo < hi) {' },
    { type: 'add', text: 'while (lo <= hi) {' },
    { type: 'context', text: '  const mid = (lo + hi) >> 1;' },
  ],
  language: 'ts',
};

export const codeDiffProfile: DomainVisualProfile<CodeDiffData> = {
  identity: {
    id: 'CodeDiffView',
    nameVi: 'So sánh thay đổi mã',
    subject: 'code',
    topicVi: 'Sửa lỗi và tái cấu trúc',
    purposeVi: 'Người học thấy chính xác dòng nào bị bỏ, dòng nào được thêm và phần nào giữ nguyên.',
  },
  props: {
    lines: {
      type: 'danh sách dòng',
      required: true,
      descriptionVi: 'Các dòng theo thứ tự của bản so sánh.',
      validVi: 'ít nhất một dòng; dòng bị xóa đứng trước dòng thay nó',
      fields: {
        type: {
          type: 'chữ',
          required: true,
          descriptionVi: 'Giữ nguyên, thêm hay xóa.',
          validVi: '"context", "add" hoặc "remove"',
        },
        text: {
          type: 'chữ',
          required: true,
          descriptionVi: 'Nội dung dòng, hiện nguyên từng ký tự.',
          validVi: 'một dòng, không chứa dấu xuống dòng; được để trống',
        },
      },
    },
    language: {
      type: 'chữ',
      required: false,
      descriptionVi: 'Ngôn ngữ của đoạn mã, quyết định cú pháp chú thích. Bỏ trống thì nhận cả // và #.',
      validVi: 'ví dụ "ts", "python", "sql"',
    },
  },
  validate: validateCodeDiff,
  rules: codeDiffRules,
  compute: { packages: [], noteVi: 'Người soạn khai từng dòng và loại thay đổi; hình không tự so hai tệp.' },
  samples: {
    typical,
    edge: {
      lines: [
        { type: 'context', text: 'export async function loadUser(id: string, options: LoadOptions = {}): Promise<User | undefined> {' },
        { type: 'remove', text: '  const response = await fetch("/api/v1/users/" + id + "?include=profile,permissions,sessions");' },
        { type: 'add', text: '  const response = await fetch(`/api/v2/users/${encodeURIComponent(id)}`, { signal: options.signal });' },
        { type: 'context', text: '' },
        { type: 'add', text: '  if (!response.ok) return undefined;' },
        { type: 'context', text: '}' },
      ],
    },
    invalid: { input: { lines: [{ type: 'added', text: 'return x;' }] }, expectedPaths: ['lines[0].type'] },
  },
  reveal: {
    0: ['header', 'context'],
    25: ['header', 'context'],
    75: ['header', 'context', 'removed', 'added'],
    100: ['header', 'context', 'removed', 'added'],
  },
  describe: describeCodeDiff,
  usage: codeUsage('CodeDiffView', typical, 'Sửa điều kiện dừng của tìm kiếm nhị phân'),
};

export const codeDiffCatalog: DomainCatalogItem = {
  id: 'CodeDiffView',
  baseName: 'CodeDiff',
  domain: 'code',
  domainLabelVi: 'Lập trình & Thuật toán',
  titleVi: 'So sánh thay đổi mã (Diff)',
  descriptionVi: 'Hiển thị các dòng thêm (+), xóa (-) và giữ nguyên khi tái cấu trúc mã.',
  computePackages: [],
  defaultProps: {
    lines: [
      { type: 'remove', text: 'while (lo < hi) {' },
      { type: 'add', text: 'while (lo <= hi) {' },
    ],
  },
  props: [
    { name: 'lines', type: 'readonly CodeDiffLine[]', required: true, description: 'Danh sách dòng diff.' },
    { name: 'language', type: 'string', required: false, description: 'Ngôn ngữ của đoạn mã.' },
  ],
};
