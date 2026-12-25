import {
  expectKnownKeys,
  expectNumber,
  expectOneOf,
  expectRecord,
  type ContractIssue,
  type IssueList,
} from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import { boxesOf, checkCount, checkLinearScale, segmentsOf } from '../shared/drawing-checks.js';
import { optionalNumber, optionalText } from '../shared/optional-checks.js';
import { formatVi, roundingTolerance } from '../shared/vi-number.js';
import { drawnStatistic, runTest } from './model.js';
import type { HypothesisTestStageData } from './types.js';

export const hypothesisTestStageSchema: readonly DomainFieldSpec[] = [{ name: 'statisticValue', kind: 'number', required: true }];

export function validateHypothesisTestStage(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', [
    'h0',
    'h1',
    'statisticLabel',
    'statisticValue',
    'degreesOfFreedom',
    'alpha',
    'tails',
    'criticalValue',
    'pValue',
  ]);
  for (const name of ['h0', 'h1', 'statisticLabel'] as const) optionalText(issues, input[name], name);
  expectNumber(issues, input.statisticValue, 'statisticValue');
  optionalNumber(issues, input.degreesOfFreedom, 'degreesOfFreedom', { min: 1 });
  optionalNumber(issues, input.alpha, 'alpha', { min: 0.0001, max: 0.25 });
  if (input.tails !== undefined) expectOneOf(issues, input.tails, 'tails', ['two-tailed', 'right-tailed', 'left-tailed']);
  optionalNumber(issues, input.criticalValue, 'criticalValue');
  optionalNumber(issues, input.pValue, 'pValue', { min: 0, max: 1 });
  return issues;
}

/** Đường cong chỉ là chuẩn tắc hoặc Student, nên tên thống kê phải ứng với đúng đường cong đó. */
const checkDistribution: ScienceRule<HypothesisTestStageData>['check'] = ({ statisticLabel = '', degreesOfFreedom }) => {
  const name = statisticLabel.trim();
  if (/^(χ|\\chi|chi|f\b|f_)/i.test(name)) {
    return [{ path: 'statisticLabel', message: `Hình chỉ vẽ phân phối chuẩn tắc và Student, không vẽ được phân phối của "${name}".` }];
  }
  if (/^t(\b|_)/i.test(name) && degreesOfFreedom === undefined) {
    return [{ path: 'degreesOfFreedom', message: 'Thống kê t cần bậc tự do để vẽ đúng phân phối Student.' }];
  }
  if (/^z(\b|_)/i.test(name) && degreesOfFreedom !== undefined) {
    return [{ path: 'statisticLabel', message: 'Có bậc tự do thì thống kê theo phân phối Student, không phải z.' }];
  }
  return [];
};

/** Phía mà đối thuyết chỉ ra qua dấu so sánh; `undefined` khi câu chữ không có dấu nào. */
function readAlternative(h1: string): 'two-tailed' | 'right-tailed' | 'left-tailed' | 'equality' | undefined {
  const text = h1
    .normalize('NFKC')
    .replace(/\\(?:neq?|not\s*=)(?![a-zA-Z])|!=|<>/g, '≠')
    .replace(/\\leq?(?:slant)?(?![a-zA-Z])|<=|[⩽≦]/g, '≤')
    .replace(/\\geq?(?:slant)?(?![a-zA-Z])|>=|[⩾≧]/g, '≥')
    .replace(/\\lt(?![a-zA-Z])/g, '<')
    .replace(/\\gt(?![a-zA-Z])/g, '>');
  if (/[≤≥]/.test(text)) return 'equality';
  const isNumber = (part = '') => /\d/.test(part) && /^[\s\d.,%$(){}+−-]+$/.test(part);
  const sides = new Set(
    [...text.matchAll(/[<>]/g)].map(({ 0: sign, index }) => {
      // "5 > μ" cũng là phía trái.
      const flipped = isNumber(text.slice(0, index).split(/hoặc|[;:]/).pop()) && !isNumber(text.slice(index + 1));
      return (sign === '<') !== flipped ? 'left-tailed' : 'right-tailed';
    }),
  );
  if (sides.size === 1) return [...sides][0] as 'left-tailed' | 'right-tailed';
  if (sides.size > 1 || text.includes('≠')) return 'two-tailed';
  return text.includes('=') ? 'equality' : undefined;
}

const SIDES = { 'two-tailed': 'hai phía', 'right-tailed': 'phía phải', 'left-tailed': 'phía trái' } as const;

const checkAlternative: ScienceRule<HypothesisTestStageData>['check'] = ({ h1, tails }) => {
  const expected = h1 === undefined ? undefined : readAlternative(h1);
  if (expected === 'equality') {
    return [{ path: 'h1', message: `Đối thuyết "${h1}" không được chứa dấu =, ≤ hay ≥; chỉ dùng <, > hoặc ≠.` }];
  }
  if (!expected || expected === (tails ?? 'two-tailed')) return [];
  const written = tails === undefined ? 'đang bỏ trống, tức là hai phía' : `đang ghi "${tails}"`;
  return [{ path: 'tails', message: `Đối thuyết "${h1}" là kiểm định ${SIDES[expected]}: cần tails "${expected}", ${written}.` }];
};

/** Giá trị ghi sẵn lệch quá mức này thì kết luận đọc trên hình có thể đổi, dù do làm tròn. */
const MAX_CRITICAL_ERROR = 0.01;
const MAX_P_ERROR = 0.005;

const checkRecomputed: ScienceRule<HypothesisTestStageData>['check'] = (data) => {
  const { criticalValue, pValue, tails = 'two-tailed' } = data;
  const test = runTest(data);
  // Hai phía thì người soạn ghi mốc bên phải.
  const critical = test.criticals[test.criticals.length - 1].value;
  const issues: ContractIssue[] = [];
  if (criticalValue !== undefined && Math.abs(criticalValue - critical) > roundingTolerance(criticalValue, MAX_CRITICAL_ERROR)) {
    issues.push({
      path: 'criticalValue',
      message: `Kiểm định ${SIDES[tails]} với α = ${formatVi(test.alpha)} có giá trị tới hạn ${formatVi(critical, 3)}, đang ghi ${formatVi(criticalValue)}.`,
    });
  }
  if (pValue !== undefined && Math.abs(pValue - test.pValue) > roundingTolerance(pValue, MAX_P_ERROR)) {
    issues.push({ path: 'pValue', message: `Tính lại từ thống kê được p = ${formatVi(test.pValue, 4)}, đang ghi ${formatVi(pValue)}.` });
  }
  return issues;
};

/** Mốc tới hạn và thống kê nằm đúng chỗ; miền tô bắt đầu đúng ở mốc và kéo tới mép trục. */
const checkRegions: ScienceRule<HypothesisTestStageData>['checkDrawing'] = (drawing, data) => {
  const test = runTest(data);
  const regions = boxesOf(drawing, 'rejection-region');
  const marks = segmentsOf(drawing, 'critical-line');
  const [axis] = segmentsOf(drawing, 'axis');
  const [statistic] = segmentsOf(drawing, 'statistic');
  const counts = [
    ...checkCount('rejection-region', regions.length, test.criticals.length),
    ...checkCount('critical-line', marks.length, test.criticals.length),
    ...checkCount('axis', axis ? 1 : 0, 1),
    ...checkCount('statistic', statistic ? 1 : 0, 1),
  ];
  if (counts.length > 0) return counts;
  return checkLinearScale(
    [
      { path: 'axis', value: -test.halfWidth, at: axis.x1 },
      { path: 'axis', value: test.halfWidth, at: axis.x2 },
      { path: 'statisticValue', value: drawnStatistic(data.statisticValue, test), at: statistic.x1 },
      ...test.criticals.flatMap(({ value, side }, index) => {
        const { x, width } = regions[index];
        return [
          { path: 'criticalValue', value, at: marks[index].x1 },
          { path: 'rejection-region', value: side === 'left' ? -test.halfWidth : value, at: x },
          { path: 'rejection-region', value: side === 'left' ? value : test.halfWidth, at: x + width },
        ];
      }),
    ],
    'right',
  );
};

export const hypothesisTestStageScienceRules: readonly ScienceRule<HypothesisTestStageData>[] = [
  { id: 'distribution', statementVi: 'Tên thống kê ứng với phân phối được vẽ: z là chuẩn tắc, t là Student có bậc tự do.', check: checkDistribution },
  { id: 'alternative', statementVi: 'Số phía của miền bác bỏ đúng với dấu so sánh trong đối thuyết H₁.', check: checkAlternative },
  {
    id: 'recomputed-values',
    statementVi: 'Giá trị tới hạn và p-value đúng bằng giá trị tính từ α, số phía và thống kê.',
    check: checkRecomputed,
  },
  { id: 'rejection-region', statementVi: 'Miền bác bỏ bắt đầu đúng ở giá trị tới hạn, ở đúng phía của kiểm định.', checkDrawing: checkRegions },
];
