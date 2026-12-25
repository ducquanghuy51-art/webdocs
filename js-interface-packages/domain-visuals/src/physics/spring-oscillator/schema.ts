import { expectKnownKeys, expectNumber, expectRecord, expectText, type ContractIssue, type IssueList } from '../../contracts/checks.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import { MAX_LABEL } from './model.js';

export const springOscillatorSchema: readonly DomainFieldSpec[] = [
  { name: 'amplitude', kind: 'number', required: true },
  { name: 'period', kind: 'number', required: true },
  { name: 'time', kind: 'number', required: false },
  { name: 'massLabel', kind: 'string', required: false },
  { name: 'springConstantLabel', kind: 'string', required: false },
];

const KEYS = springOscillatorSchema.map(({ name }) => name);

export function validateSpringOscillator(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', KEYS);
  for (const [name, noun] of [['amplitude', 'Biên độ'], ['period', 'Chu kì']] as const) {
    const value = input[name];
    if (expectNumber(issues, value, name) && value <= 0) issues.push({ path: name, message: `${noun} phải dương.` });
  }
  if (input.time !== undefined) expectNumber(issues, input.time, 'time', { min: 0 });
  for (const name of ['massLabel', 'springConstantLabel'] as const) {
    const value = input[name];
    if (value !== undefined && expectText(issues, value, name) && value.length > MAX_LABEL) {
      issues.push({ path: name, message: `Nhãn dài quá ${MAX_LABEL} chữ.` });
    }
  }
  return issues;
}
