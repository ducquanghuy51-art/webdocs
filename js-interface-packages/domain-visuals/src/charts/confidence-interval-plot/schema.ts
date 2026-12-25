import {
  expectKnownKeys,
  expectList,
  expectNumber,
  expectRecord,
  expectText,
  type ContractIssue,
  type IssueList,
} from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import { upperQuantile } from '../shared/distribution.js';
import { boxesOf, centerX, checkCount, checkLinearScale, segmentsOf } from '../shared/drawing-checks.js';
import { optionalDomain, optionalNumber, optionalText, uniqueLabels } from '../shared/optional-checks.js';
import { formatVi, roundingTolerance } from '../shared/vi-number.js';
import { MAX_INTERVALS, plottedValues } from './model.js';
import type { ConfidenceIntervalPlotData } from './types.js';

export const confidenceIntervalPlotSchema: readonly DomainFieldSpec[] = [{ name: 'intervals', kind: 'array', required: true }];

export function validateConfidenceIntervalPlot(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', ['intervals', 'referenceValue', 'confidenceLevel', 'confidenceLabel', 'domain']);
  optionalNumber(issues, input.referenceValue, 'referenceValue');
  optionalNumber(issues, input.confidenceLevel, 'confidenceLevel', { min: 0.5, max: 0.9999 });
  optionalText(issues, input.confidenceLabel, 'confidenceLabel');
  optionalDomain(issues, input.domain, 'domain');
  if (!expectList(issues, input.intervals, 'intervals', { max: MAX_INTERVALS })) return issues;
  input.intervals.forEach((item, index) => {
    const path = `intervals[${index}]`;
    if (!expectRecord(issues, item, path)) return;
    expectKnownKeys(issues, item, path, ['label', 'estimate', 'lower', 'upper', 'standardError', 'degreesOfFreedom']);
    expectText(issues, item.label, `${path}.label`);
    for (const key of ['estimate', 'lower', 'upper']) expectNumber(issues, item[key], `${path}.${key}`);
    if (optionalNumber(issues, item.standardError, `${path}.standardError`, { min: 0 }) && input.confidenceLevel === undefined) {
      issues.push({ path: 'confidenceLevel', message: 'Đã ghi sai số chuẩn thì phải ghi độ tin cậy để tính lại hai đầu khoảng.' });
    }
    optionalNumber(issues, item.degreesOfFreedom, `${path}.degreesOfFreedom`, { min: 1 });
    if (item.degreesOfFreedom !== undefined && item.standardError === undefined) {
      issues.push({ path: `${path}.standardError`, message: 'Bậc tự do chỉ dùng cùng sai số chuẩn.' });
    }
  });
  uniqueLabels(issues, input.intervals, 'intervals');
  return issues;
}

const checkOrder: ScienceRule<ConfidenceIntervalPlotData>['check'] = ({ intervals }) =>
  intervals.flatMap(({ lower, estimate, upper }, index) => [
    ...(lower <= estimate
      ? []
      : [{ path: `intervals[${index}].lower`, message: `Cận dưới (${formatVi(lower)}) phải không lớn hơn ước lượng (${formatVi(estimate)}).` }]),
    ...(upper >= estimate && upper > lower
      ? []
      : [
          {
            path: `intervals[${index}].upper`,
            message: `Cận trên (${formatVi(upper)}) phải lớn hơn cận dưới (${formatVi(lower)}) và không nhỏ hơn ước lượng (${formatVi(estimate)}).`,
          },
        ]),
  ]);

/** Các độ tin cậy (phần trăm) mà đầu cột tự nêu: "95%", "CI 95", "tin cậy 0,95", "α = 5%". */
function claimedLevels(label: string): readonly number[] {
  const levels: number[] = [];
  const read = (digits: string, percent: boolean) => {
    const value = Number(digits.replace(',', '.'));
    return percent || value > 1 ? value : value * 100;
  };
  const rest = label
    .replace(/\{,\}/g, ',')
    .replace(/\\%/g, '%')
    .replace(/(?:α|\\alpha)\s*=\s*(\d+(?:[.,]\d+)?)\s*(%?)/g, (_, digits: string, percent: string) => {
      levels.push(100 - read(digits, percent === '%'));
      return '';
    });
  for (const [, digits] of rest.matchAll(/(\d+(?:[.,]\d+)?)\s*(?:%|phần trăm)/g)) levels.push(read(digits, true));
  for (const [, digits] of rest.matchAll(/(?:KTC|CI|tin cậy)\s*[:=]?\s*(\d+(?:[.,]\d+)?)(?![\d.,]*\s*(?:%|phần trăm))/gi)) {
    levels.push(read(digits, false));
  }
  return levels;
}

const checkLabel: ScienceRule<ConfidenceIntervalPlotData>['check'] = ({ confidenceLabel, confidenceLevel }) => {
  if (confidenceLabel === undefined || confidenceLevel === undefined) return [];
  const claimed = claimedLevels(confidenceLabel);
  return claimed.length === 0 || claimed.some((level) => Math.abs(level - confidenceLevel * 100) < 1e-6)
    ? []
    : [{ path: 'confidenceLabel', message: `"${confidenceLabel}" trái với độ tin cậy ${formatVi(confidenceLevel * 100)}% của các khoảng.` }];
};

/** Sai lệch do làm tròn không được vượt phần này của bề rộng khoảng. */
const MAX_ROUNDING_SHARE = 0.05;

/** Hai đầu khoảng phải bằng ước lượng ± giá trị tới hạn × sai số chuẩn. */
const checkRecomputed: ScienceRule<ConfidenceIntervalPlotData>['check'] = ({ intervals, confidenceLevel }) =>
  intervals.flatMap(({ estimate, lower, upper, standardError, degreesOfFreedom }, index) => {
    if (standardError === undefined || confidenceLevel === undefined) return [];
    const quantile = upperQuantile((1 - confidenceLevel) / 2, degreesOfFreedom);
    const limit = MAX_ROUNDING_SHARE * Math.abs(upper - lower);
    const inherited = roundingTolerance(estimate, limit) + quantile * roundingTolerance(standardError, limit);
    return ([['lower', lower, -1], ['upper', upper, 1]] as const).flatMap(([key, written, sign]) => {
      const actual = estimate + sign * quantile * standardError;
      return Math.abs(written - actual) <= Math.min(roundingTolerance(written, limit) + inherited, limit)
        ? []
        : [
            {
              path: `intervals[${index}].${key}`,
              message: `Tính lại được ${formatVi(estimate)} ${sign < 0 ? '−' : '+'} ${formatVi(quantile, 3)} × ${formatVi(standardError)} = ${formatVi(actual)}, đang ghi ${formatVi(written)}.`,
            },
          ];
    });
  });

const checkDomain: ScienceRule<ConfidenceIntervalPlotData>['check'] = (data) => {
  const { domain } = data;
  const outside = domain && plottedValues(data).find((value) => value < domain[0] || value > domain[1]);
  return outside === undefined ? [] : [{ path: 'domain', message: `Miền trục không chứa giá trị ${formatVi(outside)}, hình sẽ bị cắt.` }];
};

const checkPositions: ScienceRule<ConfidenceIntervalPlotData>['checkDrawing'] = (drawing, { intervals, referenceValue }) => {
  const lines = segmentsOf(drawing, 'interval');
  const estimates = boxesOf(drawing, 'estimate');
  const reference = segmentsOf(drawing, 'reference');
  const counts = [
    ...checkCount('interval', lines.length, intervals.length),
    ...checkCount('estimate', estimates.length, intervals.length),
    ...checkCount('reference', reference.length, referenceValue === undefined ? 0 : 1),
  ];
  if (counts.length > 0) return counts;
  return checkLinearScale(
    [
      ...intervals.flatMap(({ lower, estimate, upper }, index) => [
        { path: `intervals[${index}].lower`, value: lower, at: lines[index].x1 },
        { path: `intervals[${index}].estimate`, value: estimate, at: centerX(estimates[index]) },
        { path: `intervals[${index}].upper`, value: upper, at: lines[index].x2 },
      ]),
      ...(referenceValue === undefined ? [] : [{ path: 'referenceValue', value: referenceValue, at: reference[0].x1 }]),
    ],
    'right',
  );
};

export const confidenceIntervalPlotScienceRules: readonly ScienceRule<ConfidenceIntervalPlotData>[] = [
  { id: 'interval-order', statementVi: 'Cận dưới ≤ ước lượng ≤ cận trên.', check: checkOrder },
  {
    id: 'recomputed-bounds',
    statementVi: 'Khi có sai số chuẩn, hai cận bằng ước lượng ± giá trị tới hạn × sai số chuẩn ở độ tin cậy đã ghi.',
    check: checkRecomputed,
  },
  { id: 'header-level', statementVi: 'Đầu cột không nêu độ tin cậy khác confidenceLevel.', check: checkLabel },
  { id: 'domain', statementVi: 'Miền trục chứa mọi giá trị được vẽ.', check: checkDomain },
  { id: 'positions', statementVi: 'Mọi giá trị nằm đúng chỗ trên một trục chia đều.', checkDrawing: checkPositions },
];
