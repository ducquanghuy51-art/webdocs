import type { DomainFieldSpec } from '../../schemas/index.js';
import { expectKnownKeys, expectList, expectNumber, expectOneOf, expectRecord, expectText, type ContractIssue, type IssueList } from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { DrawnBox } from '../../contracts/science.js';
import { comparableComposition, imbalance } from '../shared/composition.js';
import { formatNumber } from '../shared/number.js';
import { enthalpyDigits, enthalpyTerms, findRoute, routeEnthalpy } from './model.js';
import type { HessCycleDiagramData } from './types.js';

export const hessCycleDiagramSchema: readonly DomainFieldSpec[] = [
  { name: 'states', kind: 'array', required: true },
  { name: 'steps', kind: 'array', required: true },
  { name: 'enthalpyUnit', kind: 'string', required: false },
];

const MAX_STATES = 6;
const MAX_STEPS = 9;

export function validateHessCycleDiagram(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, '')) return issues;
  expectKnownKeys(issues, input, '', ['states', 'steps', 'enthalpyUnit']);
  const { states, steps } = input;
  if (input.enthalpyUnit !== undefined) expectOneOf(issues, input.enthalpyUnit, 'enthalpyUnit', ['kJ', 'kJ/mol']);
  const statesOk = expectList(issues, states, 'states', { min: 2, max: MAX_STATES });
  if (statesOk) states.forEach((state: unknown, i: number) => expectText(issues, state, `states[${i}]`));
  if (!expectList(issues, steps, 'steps', { min: 1, max: MAX_STEPS })) return issues;
  const pairs = new Map<string, number>();
  steps.forEach((step: unknown, i: number) => {
    const path = `steps[${i}]`;
    if (!expectRecord(issues, step, path)) return;
    expectKnownKeys(issues, step, path, ['from', 'to', 'label', 'enthalpy', 'emphasis']);
    expectText(issues, step.label, `${path}.label`);
    if (step.enthalpy !== undefined) expectNumber(issues, step.enthalpy, `${path}.enthalpy`);
    if (step.emphasis !== undefined && typeof step.emphasis !== 'boolean') issues.push({ path: `${path}.emphasis`, message: 'Phải là true hoặc false.' });
    const last = statesOk ? states.length - 1 : MAX_STATES - 1;
    let known = true;
    for (const end of ['from', 'to'] as const) {
      known = expectNumber(issues, step[end], `${path}.${end}`, { min: 0, max: last, integer: true }) && known;
    }
    if (!known) return;
    if (step.from === step.to) {
      issues.push({ path: `${path}.to`, message: 'Mũi tên phải nối hai trạng thái khác nhau.' });
      return;
    }
    const pair = [step.from, step.to].sort().join('-');
    pairs.set(pair, (pairs.get(pair) ?? 0) + 1);
    if (pairs.get(pair) === 3) issues.push({ path, message: 'Đã có hai mũi tên nối hai trạng thái này; hãy thêm trạng thái trung gian cho đường thứ ba.' });
  });
  return issues;
}

const distance = (box: DrawnBox, x: number, y: number) =>
  Math.hypot(Math.max(box.x - x, 0, x - box.x - box.width), Math.max(box.y - y, 0, y - box.y - box.height));

export const hessCycleDiagramRules: readonly ScienceRule<HessCycleDiagramData>[] = [
  {
    id: 'enthalpy-independent-of-path',
    statementVi: 'Tổng ΔH giữa hai trạng thái bằng nhau theo mọi đường; đi ngược mũi tên thì đổi dấu.',
    check: ({ steps, enthalpyUnit = 'kJ' }) => {
      const digits = enthalpyDigits(steps);
      return steps.flatMap((step, i) => {
        if (step.enthalpy === undefined) return [];
        const earlier = steps.slice(0, i).filter(({ enthalpy }) => enthalpy !== undefined);
        const route = findRoute(earlier, step.from, step.to);
        const total = route && routeEnthalpy(route);
        // Mỗi số đã làm tròn được lệch nửa đơn vị ở chữ số cuối.
        if (!route || total === undefined || Math.abs(total - step.enthalpy) <= (route.length + 1) * 0.5 * 10 ** -digits + 1e-9) return [];
        return [
          {
            path: `steps[${i}].enthalpy`,
            message: `Đi đường khác giữa hai trạng thái này được ${enthalpyTerms(route, digits)} = ${formatNumber(total, digits, true)} ${enthalpyUnit}, đang ghi ${formatNumber(step.enthalpy, digits, true)} ${enthalpyUnit}.`,
          },
        ];
      });
    },
  },
  {
    id: 'states-conserve-atoms',
    statementVi: 'Mọi trạng thái của chu trình có cùng số nguyên tử mỗi nguyên tố và cùng điện tích.',
    check: ({ states }) => {
      const known = states.flatMap((state, index) => {
        const composition = comparableComposition(state);
        return composition ? [{ index, composition }] : [];
      });
      return known.slice(1).flatMap(({ index, composition }) => {
        const off = imbalance(known[0].composition, composition);
        return off ? [{ path: `states[${index}]`, message: `Không cân bằng với "${states[known[0].index]}": ${off}.` }] : [];
      });
    },
  },
  {
    id: 'arrows-join-their-states',
    statementVi: 'Trên hình, mũi tên của mỗi bước đi từ trạng thái đầu tới trạng thái cuối.',
    checkDrawing: ({ boxes, segments }, { states, steps }) => {
      const drawnStates = boxes.filter(({ part }) => part === 'state');
      const arrows = segments.filter(({ part }) => part === 'step');
      if (drawnStates.length !== states.length) return [{ path: 'states', message: `Hình có ${drawnStates.length} ô, cần ${states.length}.` }];
      if (arrows.length !== steps.length) return [{ path: 'steps', message: `Hình có ${arrows.length} mũi tên, cần ${steps.length}.` }];
      const nearest = (x: number, y: number) => {
        const gaps = drawnStates.map((box) => distance(box, x, y));
        return gaps.indexOf(Math.min(...gaps));
      };
      return steps.flatMap(({ from, to }, i) => {
        const { x1, y1, x2, y2 } = arrows[i];
        return nearest(x1, y1) === from && nearest(x2, y2) === to ? [] : [{ path: `steps[${i}]`, message: 'Mũi tên trên hình không nối đúng hai trạng thái đã khai.' }];
      });
    },
  },
];
