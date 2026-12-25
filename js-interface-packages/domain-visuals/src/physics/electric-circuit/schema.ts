import {
  expectKnownKeys,
  expectList,
  expectOneOf,
  expectRecord,
  expectText,
  type ContractIssue,
  type IssueList,
} from '../../contracts/checks.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import { CIRCUIT_KINDS, MAX_ELEMENTS } from './model.js';
import type { CircuitElement, ElectricCircuitData } from './types.js';

export const electricCircuitSchema: readonly DomainFieldSpec[] = [
  { name: 'elements', kind: 'array', required: true },
  { name: 'currentLabel', kind: 'string', required: false },
];

const KEYS: readonly (keyof ElectricCircuitData)[] = ['elements', 'currentLabel'];
const ELEMENT_KEYS: readonly (keyof CircuitElement)[] = ['id', 'kind', 'label', 'value', 'state'];

export function validateElectricCircuit(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', KEYS);
  const { elements, currentLabel } = input;
  if (currentLabel !== undefined) expectText(issues, currentLabel, 'currentLabel');
  if (!expectList(issues, elements, 'elements', { min: 2, max: MAX_ELEMENTS })) return issues;
  const seen = new Set<unknown>();
  elements.forEach((element, index) => {
    const path = `elements[${index}]`;
    if (!expectRecord(issues, element, path)) return;
    expectKnownKeys(issues, element, path, ELEMENT_KEYS);
    if (expectText(issues, element.id, `${path}.id`)) {
      if (seen.has(element.id)) issues.push({ path: `${path}.id`, message: `Trùng id "${element.id}" với phần tử trước.` });
      seen.add(element.id);
    }
    expectOneOf(issues, element.kind, `${path}.kind`, CIRCUIT_KINDS);
    expectText(issues, element.label, `${path}.label`);
    if (element.value !== undefined) expectText(issues, element.value, `${path}.value`);
    if (element.state !== undefined) {
      if (element.kind !== 'switch') issues.push({ path: `${path}.state`, message: 'Chỉ khóa mới có trạng thái đóng, mở.' });
      else expectOneOf(issues, element.state, `${path}.state`, ['open', 'closed'] as const);
    }
  });
  return issues;
}
