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
import { MAX_BODY_LABEL, MAX_UNIT } from './model.js';

export const collisionTrackSchema: readonly DomainFieldSpec[] = [
  { name: 'bodies', kind: 'array', required: true },
  { name: 'elastic', kind: 'boolean', required: false },
  { name: 'massUnit', kind: 'string', required: false },
  { name: 'velocityUnit', kind: 'string', required: false },
  { name: 'showMomentumBar', kind: 'boolean', required: false },
];

const KEYS = collisionTrackSchema.map(({ name }) => name);
const BODY_KEYS = ['label', 'mass', 'velocityBefore', 'velocityAfter'];

export function validateCollisionTrack(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', KEYS);
  for (const name of ['elastic', 'showMomentumBar']) {
    if (input[name] !== undefined && typeof input[name] !== 'boolean') issues.push({ path: name, message: 'Cần true hoặc false.' });
  }
  for (const name of ['massUnit', 'velocityUnit']) {
    const value = input[name];
    if (value !== undefined && expectText(issues, value, name) && value.length > MAX_UNIT) {
      issues.push({ path: name, message: `Đơn vị dài quá ${MAX_UNIT} chữ.` });
    }
  }
  if (!expectList(issues, input.bodies, 'bodies', { min: 2, max: 2 })) return issues;
  input.bodies.forEach((body, index) => {
    const path = `bodies[${index}]`;
    if (!expectRecord(issues, body, path)) return;
    expectKnownKeys(issues, body, path, BODY_KEYS);
    const { label, mass } = body;
    if (expectText(issues, label, `${path}.label`) && label.length > MAX_BODY_LABEL) {
      issues.push({ path: `${path}.label`, message: `Tên vật dài quá ${MAX_BODY_LABEL} chữ.` });
    }
    if (expectNumber(issues, mass, `${path}.mass`) && mass <= 0) issues.push({ path: `${path}.mass`, message: 'Khối lượng phải dương.' });
    expectNumber(issues, body.velocityBefore, `${path}.velocityBefore`);
    expectNumber(issues, body.velocityAfter, `${path}.velocityAfter`);
  });
  return issues;
}
