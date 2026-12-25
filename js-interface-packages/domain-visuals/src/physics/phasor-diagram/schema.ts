import {
  expectKnownKeys,
  expectList,
  expectNumber,
  expectRecord,
  expectText,
  type ContractIssue,
  type IssueList,
} from '../../contracts/checks.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import { MAX_PHASORS, MAX_PHASOR_LABEL } from './model.js';

export const phasorDiagramSchema: readonly DomainFieldSpec[] = [
  { name: 'phasors', kind: 'array', required: true },
  { name: 'referenceLabel', kind: 'string', required: false },
  { name: 'phaseAngleLabel', kind: 'string', required: false },
];

const KEYS = phasorDiagramSchema.map(({ name }) => name);
const PHASOR_KEYS = ['label', 'magnitude', 'angleDeg', 'dashed', 'resultant'];

export function validatePhasorDiagram(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', KEYS);
  for (const name of ['referenceLabel', 'phaseAngleLabel']) {
    const value = input[name];
    if (value !== undefined && expectText(issues, value, name) && value.length > MAX_PHASOR_LABEL) {
      issues.push({ path: name, message: `Nhãn dài quá ${MAX_PHASOR_LABEL} chữ.` });
    }
  }
  if (!expectList(issues, input.phasors, 'phasors', { min: 1, max: MAX_PHASORS })) return issues;
  input.phasors.forEach((phasor, index) => {
    const path = `phasors[${index}]`;
    if (!expectRecord(issues, phasor, path)) return;
    expectKnownKeys(issues, phasor, path, PHASOR_KEYS);
    const { label, magnitude } = phasor;
    if (expectText(issues, label, `${path}.label`) && label.length > MAX_PHASOR_LABEL) {
      issues.push({ path: `${path}.label`, message: `Nhãn dài quá ${MAX_PHASOR_LABEL} chữ.` });
    }
    expectNumber(issues, magnitude, `${path}.magnitude`, { min: 0 });
    expectNumber(issues, phasor.angleDeg, `${path}.angleDeg`, { min: -360, max: 360 });
    for (const name of ['dashed', 'resultant']) {
      if (phasor[name] !== undefined && typeof phasor[name] !== 'boolean') issues.push({ path: `${path}.${name}`, message: 'Cần true hoặc false.' });
    }
  });
  if (issues.length === 0 && input.phasors.every((phasor) => (phasor as { magnitude: number }).magnitude === 0)) {
    issues.push({ path: 'phasors', message: 'Mọi vectơ đều có độ dài 0.' });
  }
  return issues;
}
