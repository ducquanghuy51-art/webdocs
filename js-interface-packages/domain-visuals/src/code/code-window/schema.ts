import type { DomainFieldSpec } from '../../schemas/index.js';
import {
  expectKnownKeys,
  expectList,
  expectNumber,
  expectRecord,
  expectText,
  type ContractIssue,
  type IssueList,
} from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import { sourceLines } from './describe.js';
import type { CodeWindowData } from './types.js';

export const codeWindowFieldSpecs: readonly DomainFieldSpec[] = [{ name: 'code', kind: 'string', required: true }];

export function validateCodeWindow(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, '')) return issues;
  expectKnownKeys(issues, input, '', ['code', 'language', 'highlightLines']);
  expectText(issues, input.code, 'code');
  if (input.language !== undefined) expectText(issues, input.language, 'language');
  if (input.highlightLines !== undefined && expectList(issues, input.highlightLines, 'highlightLines', { min: 0 })) {
    input.highlightLines.forEach((line, index) => expectNumber(issues, line, `highlightLines[${index}]`, { min: 1, integer: true }));
  }
  return issues;
}

export const codeWindowRules: readonly ScienceRule<CodeWindowData>[] = [
  {
    id: 'highlighted-lines-exist',
    statementVi: 'Mỗi dòng được đánh dấu phải có thật trong đoạn mã và chỉ khai một lần.',
    check: ({ code, highlightLines = [] }) => {
      const count = sourceLines(code).length;
      return highlightLines.flatMap((line, index) => {
        const path = `highlightLines[${index}]`;
        if (line > count) return [{ path, message: `Đoạn mã có ${count} dòng, không có dòng ${line}.` }];
        return highlightLines.indexOf(line) === index ? [] : [{ path, message: `Dòng ${line} đã khai rồi.` }];
      });
    },
  },
];
