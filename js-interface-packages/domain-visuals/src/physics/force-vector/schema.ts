import { TONES } from '@webdocs/scene-renderer/theme';
import {
  expectKnownKeys,
  expectList,
  expectNumber,
  expectOneOf,
  expectRecord,
  expectText,
  type ContractIssue,
  type IssueList,
} from '../../contracts/checks.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import type { ForceVectorData, ForceVectorItem } from './types.js';

export const forceVectorSchema: readonly DomainFieldSpec[] = [
  { name: 'vectors', kind: 'array', required: false },
  { name: 'inclineAngleDeg', kind: 'number', required: false },
  { name: 'bodyLabel', kind: 'string', required: false },
  { name: 'showResultant', kind: 'boolean', required: false },
];

export const INCLINE_RANGE = { min: 5, max: 75 } as const;
/** Mỗi vectơ một màu trong bảng sáu màu chuỗi. */
export const MAX_VECTORS = 6;

const KEYS: readonly (keyof ForceVectorData)[] = ['bodyLabel', 'inclineAngleDeg', 'vectors', 'showResultant'];
const VECTOR_KEYS: readonly (keyof ForceVectorItem)[] = [
  'label',
  'symbolLatex',
  'angleDeg',
  'magnitude',
  'valueLabel',
  'unit',
  'tone',
];

export function validateForceVector(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', KEYS);
  const { bodyLabel, inclineAngleDeg, vectors, showResultant } = input;
  if (bodyLabel !== undefined) expectText(issues, bodyLabel, 'bodyLabel');
  if (inclineAngleDeg !== undefined) expectNumber(issues, inclineAngleDeg, 'inclineAngleDeg', INCLINE_RANGE);
  if (showResultant !== undefined && typeof showResultant !== 'boolean') {
    issues.push({ path: 'showResultant', message: 'Chỉ nhận true hoặc false.' });
  }
  if (vectors === undefined) {
    if (inclineAngleDeg === undefined) {
      issues.push({ path: 'vectors', message: 'Cần danh sách lực, hoặc `inclineAngleDeg` để dựng bộ lực trên mặt nghiêng.' });
    }
    return issues;
  }
  if (!expectList(issues, vectors, 'vectors', { min: 1, max: MAX_VECTORS })) return issues;
  vectors.forEach((vector, index) => {
    const path = `vectors[${index}]`;
    if (!expectRecord(issues, vector, path)) return;
    expectKnownKeys(issues, vector, path, VECTOR_KEYS);
    expectText(issues, vector.label, `${path}.label`);
    expectNumber(issues, vector.angleDeg, `${path}.angleDeg`, { min: -360, max: 360 });
    if (expectNumber(issues, vector.magnitude, `${path}.magnitude`) && vector.magnitude <= 0) {
      issues.push({ path: `${path}.magnitude`, message: 'Độ lớn phải dương; lực ngược chiều thì cộng 180° vào góc.' });
    }
    for (const name of ['symbolLatex', 'valueLabel', 'unit'] as const) {
      if (vector[name] !== undefined) expectText(issues, vector[name], `${path}.${name}`);
    }
    if (vector.tone !== undefined) expectOneOf(issues, vector.tone, `${path}.tone`, TONES);
  });
  return issues;
}
