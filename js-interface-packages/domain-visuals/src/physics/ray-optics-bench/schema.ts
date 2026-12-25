import {
  expectKnownKeys,
  expectNumber,
  expectOneOf,
  expectRecord,
  expectText,
  type ContractIssue,
  type IssueList,
} from '../../contracts/checks.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import type { RayOpticsBenchData } from './types.js';

export const rayOpticsBenchSchema: readonly DomainFieldSpec[] = [
  { name: 'focalLength', kind: 'number', required: true },
  { name: 'objectDistance', kind: 'number', required: true },
  { name: 'objectHeight', kind: 'number', required: true },
  { name: 'lensKind', kind: 'string', required: false },
  { name: 'unit', kind: 'string', required: false },
];

const KEYS: readonly (keyof RayOpticsBenchData)[] = ['focalLength', 'objectDistance', 'objectHeight', 'lensKind', 'unit'];

export function validateRayOpticsBench(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', KEYS);
  const { focalLength, objectDistance, objectHeight, lensKind, unit } = input;
  if (expectNumber(issues, focalLength, 'focalLength') && focalLength === 0) {
    issues.push({ path: 'focalLength', message: 'Tiêu cự phải khác 0.' });
  }
  if (expectNumber(issues, objectDistance, 'objectDistance') && objectDistance <= 0) {
    issues.push({ path: 'objectDistance', message: 'Khoảng cách vật phải dương: hình chỉ vẽ vật thật, đặt trước thấu kính.' });
  }
  if (expectNumber(issues, objectHeight, 'objectHeight') && objectHeight === 0) {
    issues.push({ path: 'objectHeight', message: 'Chiều cao vật phải khác 0.' });
  }
  if (lensKind !== undefined) expectOneOf(issues, lensKind, 'lensKind', ['converging', 'diverging'] as const);
  if (unit !== undefined) expectText(issues, unit, 'unit');
  return issues;
}
