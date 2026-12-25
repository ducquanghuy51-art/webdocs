import { expectKnownKeys, expectNumber, expectRecord, expectText, type ContractIssue, type IssueList } from '../../contracts/checks.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import { MAX_HALF_LIVES, MAX_UNIT } from './model.js';

export const nuclearDecayCurveSchema: readonly DomainFieldSpec[] = [
  { name: 'halfLife', kind: 'number', required: true },
  { name: 'initialAmount', kind: 'number', required: false },
  { name: 'unit', kind: 'string', required: false },
  { name: 'timeUnit', kind: 'string', required: false },
  { name: 'maxHalfLives', kind: 'number', required: false },
];

const KEYS = nuclearDecayCurveSchema.map(({ name }) => name);

export function validateNuclearDecayCurve(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', KEYS);
  const { halfLife, initialAmount, maxHalfLives } = input;
  if (expectNumber(issues, halfLife, 'halfLife') && halfLife <= 0) issues.push({ path: 'halfLife', message: 'Chu kì bán rã phải dương.' });
  if (initialAmount !== undefined && expectNumber(issues, initialAmount, 'initialAmount') && initialAmount <= 0) {
    issues.push({ path: 'initialAmount', message: 'Lượng ban đầu phải dương.' });
  }
  if (maxHalfLives !== undefined) expectNumber(issues, maxHalfLives, 'maxHalfLives', { min: 2, max: MAX_HALF_LIVES, integer: true });
  for (const name of ['unit', 'timeUnit']) {
    const value = input[name];
    if (value !== undefined && expectText(issues, value, name) && value.length > MAX_UNIT) {
      issues.push({ path: name, message: `Đơn vị dài quá ${MAX_UNIT} chữ.` });
    }
  }
  return issues;
}
