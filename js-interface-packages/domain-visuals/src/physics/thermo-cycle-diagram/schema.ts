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
import { MAX_CYCLE_LABEL, MAX_STATES, PROCESS_KINDS } from './model.js';
import type { ThermoCycleDiagramData, ThermoStatePoint } from './types.js';

export const thermoCycleDiagramSchema: readonly DomainFieldSpec[] = [
  { name: 'states', kind: 'array', required: true },
  { name: 'cycleLabel', kind: 'string', required: false },
  { name: 'pressureUnit', kind: 'string', required: false },
  { name: 'volumeUnit', kind: 'string', required: false },
];

const KEYS: readonly (keyof ThermoCycleDiagramData)[] = ['states', 'cycleLabel', 'pressureUnit', 'volumeUnit'];
const STATE_KEYS: readonly (keyof ThermoStatePoint)[] = ['label', 'volume', 'pressure', 'nextProcess'];

export function validateThermoCycleDiagram(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', KEYS);
  const { states, cycleLabel } = input;
  for (const name of ['pressureUnit', 'volumeUnit'] as const) {
    if (input[name] !== undefined) expectText(issues, input[name], name);
  }
  if (cycleLabel !== undefined && expectText(issues, cycleLabel, 'cycleLabel') && cycleLabel.length > MAX_CYCLE_LABEL) {
    issues.push({ path: 'cycleLabel', message: `Dài quá ${MAX_CYCLE_LABEL} chữ nên không đủ chỗ trên hình; đưa phần giải thích vào lời dẫn.` });
  }
  if (!expectList(issues, states, 'states', { min: 2, max: MAX_STATES })) return issues;
  states.forEach((state, index) => {
    const path = `states[${index}]`;
    if (!expectRecord(issues, state, path)) return;
    expectKnownKeys(issues, state, path, STATE_KEYS);
    expectText(issues, state.label, `${path}.label`);
    for (const name of ['volume', 'pressure'] as const) {
      const value = state[name];
      if (expectNumber(issues, value, `${path}.${name}`) && value <= 0) {
        issues.push({ path: `${path}.${name}`, message: `${name === 'volume' ? 'Thể tích' : 'Áp suất'} của khí phải dương.` });
      }
    }
    if (state.nextProcess !== undefined) expectOneOf(issues, state.nextProcess, `${path}.nextProcess`, PROCESS_KINDS);
  });
  return issues;
}
