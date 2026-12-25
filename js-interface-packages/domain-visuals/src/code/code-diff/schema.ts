import type { DomainFieldSpec } from '../../schemas/index.js';
import {
  expectKnownKeys,
  expectList,
  expectOneOf,
  expectRecord,
  expectText,
  type ContractIssue,
  type IssueList,
} from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { CodeDiffData } from './types.js';

export const codeDiffFieldSpecs: readonly DomainFieldSpec[] = [{ name: 'lines', kind: 'array', required: true }];

export function validateCodeDiff(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, '')) return issues;
  expectKnownKeys(issues, input, '', ['lines', 'language']);
  if (input.language !== undefined) expectText(issues, input.language, 'language');
  if (!expectList(issues, input.lines, 'lines')) return issues;
  input.lines.forEach((line, index) => {
    const at = `lines[${index}]`;
    if (!expectRecord(issues, line, at)) return;
    expectKnownKeys(issues, line, at, ['type', 'text']);
    expectOneOf(issues, line.type, `${at}.type`, ['context', 'add', 'remove']);
    // Dòng trống là nội dung hợp lệ, khác với `expectText`.
    if (typeof line.text !== 'string') issues.push({ path: `${at}.text`, message: 'Cần nội dung chữ.' });
    else if (/[\r\n]/.test(line.text)) issues.push({ path: `${at}.text`, message: 'Mỗi mục chỉ một dòng, hãy tách dấu xuống dòng.' });
  });
  return issues;
}

export const codeDiffRules: readonly ScienceRule<CodeDiffData>[] = [
  {
    id: 'replacement-differs',
    statementVi: 'Một khối xóa rồi thêm phải thật sự khác nhau; dòng không đổi thì khai là "context".',
    check: ({ lines }) => {
      const issues: ContractIssue[] = [];
      let index = 0;
      while (index < lines.length) {
        const removed: string[] = [];
        const added: string[] = [];
        while (lines[index]?.type === 'remove') removed.push(lines[index++].text);
        const firstAdded = index;
        while (lines[index]?.type === 'add') added.push(lines[index++].text);
        if (removed.length > 0 && removed.length === added.length && removed.every((text, i) => text === added[i])) {
          issues.push({ path: `lines[${firstAdded}]`, message: 'Phần thêm giống hệt phần vừa xóa, không có thay đổi nào.' });
        }
        if (removed.length === 0 && added.length === 0) index += 1;
      }
      return issues;
    },
  },
];
