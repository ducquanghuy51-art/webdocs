import { expectKnownKeys, expectList, expectNumber, expectRecord, expectText, type ContractIssue, type IssueList } from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import { reviewDerivation, type DerivationReview } from './checks.js';
import type { StepDerivationBoardData } from './types.js';
import { MAX_STEPS } from './limits.js';

export const stepDerivationBoardSchema: readonly DomainFieldSpec[] = [{ name: 'steps', kind: 'array', required: true }];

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

/** Video gọi lại phép kiểm ở mỗi khung hình nên giữ kết quả của vài bảng gần nhất. */
const REVIEWS = new Map<string, DerivationReview>();

export function reviewOf(steps: StepDerivationBoardData['steps']): DerivationReview {
  const key = JSON.stringify(steps);
  let found = REVIEWS.get(key);
  if (!found) {
    found = reviewDerivation(steps);
    if (REVIEWS.size >= 32) REVIEWS.delete(REVIEWS.keys().next().value!);
    REVIEWS.set(key, found);
  }
  return found;
}

export const stepDerivationBoardRules: readonly ScienceRule<StepDerivationBoardData>[] = [
  {
    id: 'steps-follow',
    statementVi:
      'Hệ thức chỉ gồm số phải đúng; hai bước một biến liền nhau có cùng tập nghiệm (trừ khi lý do nêu hệ quả, điều kiện, loại nghiệm); biểu thức sau dấu "=" bằng biểu thức trước; khai triển không thiếu hạng tử.',
    check: ({ steps }) => reviewOf(steps).issues.map(({ step, message }) => ({ path: `steps[${step}].expression`, message })),
  },
];
