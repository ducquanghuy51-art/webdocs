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
import { MAX_LEVELS, MAX_TRANSITIONS } from './model.js';
import type { EnergyLevelData, EnergyLevelItem, EnergyLevelTransition } from './types.js';

export const energyLevelSchema: readonly DomainFieldSpec[] = [
  { name: 'levels', kind: 'array', required: true },
  { name: 'transitions', kind: 'array', required: false },
];

const KEYS: readonly (keyof EnergyLevelData)[] = ['levels', 'transitions'];
const LEVEL_KEYS: readonly (keyof EnergyLevelItem)[] = ['label', 'energyEv'];
const TRANSITION_KEYS: readonly (keyof EnergyLevelTransition)[] = ['fromIndex', 'toIndex', 'label'];

export function validateEnergyLevel(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', KEYS);
  const { levels, transitions } = input;
  if (!expectList(issues, levels, 'levels', { min: 1, max: MAX_LEVELS })) return issues;
  levels.forEach((level, index) => {
    const path = `levels[${index}]`;
    if (!expectRecord(issues, level, path)) return;
    expectKnownKeys(issues, level, path, LEVEL_KEYS);
    expectText(issues, level.label, `${path}.label`);
    expectNumber(issues, level.energyEv, `${path}.energyEv`);
  });
  if (transitions === undefined || !expectList(issues, transitions, 'transitions', { max: MAX_TRANSITIONS })) return issues;
  transitions.forEach((transition, index) => {
    const path = `transitions[${index}]`;
    if (!expectRecord(issues, transition, path)) return;
    expectKnownKeys(issues, transition, path, TRANSITION_KEYS);
    for (const name of ['fromIndex', 'toIndex'] as const) {
      const value = transition[name];
      if (!Number.isInteger(value) || (value as number) < 0 || (value as number) >= levels.length) {
        issues.push({ path: `${path}.${name}`, message: `Phải là số nguyên từ 0 đến ${levels.length - 1}, ứng với một mức trong \`levels\`.` });
      }
    }
    if (transition.fromIndex === transition.toIndex) {
      issues.push({ path: `${path}.toIndex`, message: 'Chuyển dời phải đi giữa hai mức khác nhau.' });
    }
    if (transition.label !== undefined) expectText(issues, transition.label, `${path}.label`);
  });
  return issues;
}
