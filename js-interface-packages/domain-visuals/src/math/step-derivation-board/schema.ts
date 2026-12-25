import { expectKnownKeys, expectList, expectNumber, expectRecord, expectText, type ContractIssue, type IssueList } from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import { formatNumberVi } from '../shared/math-text.js';
import { equationSides, numericSidesAgree, satisfies, statedSolution } from './checks.js';
import type { StepDerivationBoardData } from './types.js';
import { MAX_STEPS } from './limits.js';

export const STEP_DERIVATION_BOARD_FIELDS: readonly DomainFieldSpec[] = [{ name: 'steps', kind: 'array', required: true }];

export function validateStepDerivationBoard(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, '')) return issues;
  expectKnownKeys(issues, input, '', ['steps', 'activeStep']);
  if (!expectList(issues, input.steps, 'steps', { min: 1, max: MAX_STEPS })) return issues;
  input.steps.forEach((step, i) => {
    const path = `steps[${i}]`;
    if (!expectRecord(issues, step, path)) return;
    expectKnownKeys(issues, step, path, ['expression', 'reason']);
    expectText(issues, step.expression, `${path}.expression`);
    if (step.reason !== undefined) expectText(issues, step.reason, `${path}.reason`);
  });
  if (input.activeStep !== undefined) expectNumber(issues, input.activeStep, 'activeStep', { min: 0, max: input.steps.length - 1, integer: true });
  return issues;
}

export const stepDerivationBoardRules: readonly ScienceRule<StepDerivationBoardData>[] = [
  {
    id: 'numeric-equalities-hold',
    statementVi: 'Đẳng thức chỉ gồm số phải đúng.',
    check: ({ steps }) =>
      steps.flatMap(({ expression }, i) => {
        const sides = equationSides(expression);
        return sides && !numericSidesAgree(sides) ? [{ path: `steps[${i}].expression`, message: `Hai vế của "${expression}" không bằng nhau.` }] : [];
      }),
  },
  {
    id: 'solution-satisfies-equation',
    statementVi: 'Nghiệm kết luận dạng "x = …" phải thỏa phương trình ban đầu.',
    check: ({ steps }) => {
      const first = equationSides(steps[0].expression);
      const names = first && [...new Set(first.flatMap((side) => side.variables))];
      if (!first || names?.length !== 1) return [];
      return steps.slice(1).flatMap(({ expression }, i) => {
        const sides = equationSides(expression);
        const solution = sides && statedSolution(sides);
        if (!solution || solution[0] !== names[0] || satisfies(first, ...solution)) return [];
        return [{ path: `steps[${i + 1}].expression`, message: `${solution[0]} = ${formatNumberVi(solution[1], 4)} không thỏa phương trình ở bước 1.` }];
      });
    },
  },
];
