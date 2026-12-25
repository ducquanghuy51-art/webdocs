import {
  expectKnownKeys,
  expectList,
  expectNumber,
  expectRecord,
  type ContractIssue,
  type IssueList,
} from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import { boxesOf, centerX, centerY, checkCount, checkLinearScale, segmentsOf } from '../shared/drawing-checks.js';
import { optionalBoolean, optionalNumber, optionalText } from '../shared/optional-checks.js';
import { formatVi, roundingTolerance } from '../shared/vi-number.js';
import { fitLine, wantsLine } from './model.js';
import type { ScatterRegressionData } from './types.js';

export const scatterRegressionSchema: readonly DomainFieldSpec[] = [{ name: 'points', kind: 'array', required: true }];

export function validateScatterRegression(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', ['xLabel', 'yLabel', 'points', 'slope', 'intercept', 'rSquared', 'showEquation', 'showR2', 'showResiduals']);
  for (const name of ['xLabel', 'yLabel'] as const) optionalText(issues, input[name], name);
  optionalNumber(issues, input.slope, 'slope');
  optionalNumber(issues, input.intercept, 'intercept');
  optionalNumber(issues, input.rSquared, 'rSquared', { min: 0, max: 1 });
  for (const name of ['showEquation', 'showR2', 'showResiduals'] as const) optionalBoolean(issues, input[name], name);
  for (const [name, other] of [['slope', 'intercept'], ['intercept', 'slope']] as const) {
    if (input[name] === undefined && input[other] !== undefined) {
      issues.push({ path: name, message: `Đã ghi ${other} thì phải ghi cả ${name}, nếu không không vẽ được đường hồi quy.` });
    }
  }
  if (!expectList(issues, input.points, 'points')) return issues;
  input.points.forEach((point, index) => {
    const path = `points[${index}]`;
    if (!expectRecord(issues, point, path)) return;
    expectKnownKeys(issues, point, path, ['x', 'y']);
    expectNumber(issues, point.x, `${path}.x`);
    expectNumber(issues, point.y, `${path}.y`);
  });
  return issues;
}

/** Phần sai lệch của đường, so với bề cao đám điểm, đủ nhỏ để mắt không thấy. */
const VISIBLE_ERROR = 0.01;

const checkFit: ScienceRule<ScatterRegressionData>['check'] = (data) => {
  const { points, slope, intercept, rSquared, showR2 } = data;
  if (!wantsLine(data) && rSquared === undefined) return [];
  const fit = fitLine(points);
  if (!fit) {
    return [{ path: 'points', message: 'Cần ít nhất hai điểm có hoành độ khác nhau mới có đường hồi quy.' }];
  }
  const span = (values: readonly number[]) => Math.max(...values) - Math.min(...values);
  const height = span(points.map((point) => point.y));
  const width = span(points.map((point) => point.x));
  const issues: ContractIssue[] = [];
  const compare = (path: string, written: number | undefined, actual: number, limit: number, name: string) => {
    if (written === undefined || Math.abs(written - actual) <= roundingTolerance(written, limit)) return;
    issues.push({ path, message: `${name} tính từ các điểm là ${formatVi(actual)}, đang ghi ${formatVi(written)}.` });
  };
  compare('slope', slope, fit.slope, (VISIBLE_ERROR * height) / width, 'Hệ số góc');
  compare('intercept', intercept, fit.intercept, VISIBLE_ERROR * height, 'Tung độ gốc');
  if (rSquared !== undefined && fit.rSquared === undefined) {
    issues.push({ path: 'rSquared', message: 'Mọi tung độ bằng nhau nên R² không xác định; hãy bỏ trường này.' });
  } else {
    compare('rSquared', rSquared, fit.rSquared ?? 0, 0.005, 'R²');
  }
  if (showR2 === true && rSquared === undefined && fit.rSquared === undefined) {
    issues.push({ path: 'showR2', message: 'Mọi tung độ bằng nhau nên R² không xác định.' });
  }
  return issues;
};

const checkPositions: ScienceRule<ScatterRegressionData>['checkDrawing'] = (drawing, data) => {
  const { points, showResiduals = false } = data;
  const boxes = boxesOf(drawing, 'point');
  const lines = segmentsOf(drawing, 'regression-line');
  const residuals = segmentsOf(drawing, 'residual');
  const fit = wantsLine(data) ? fitLine(points) : undefined;
  const counts = [
    ...checkCount('point', boxes.length, points.length),
    ...checkCount('regression-line', lines.length, fit ? 1 : 0),
    ...checkCount('residual', residuals.length, fit && showResiduals ? points.length : 0),
  ];
  if (counts.length > 0) return counts;
  const at = (x: number) => (fit ? fit.slope * x + fit.intercept : 0);
  const [low, high] = [Math.min(...points.map((point) => point.x)), Math.max(...points.map((point) => point.x))];
  return [
    ...checkLinearScale(
      [
        ...boxes.map((box, index) => ({ path: `points[${index}].x`, value: points[index].x, at: centerX(box) })),
        ...lines.flatMap((line) => [
          { path: 'regression-line', value: low, at: line.x1 },
          { path: 'regression-line', value: high, at: line.x2 },
        ]),
      ],
      'right',
    ),
    ...checkLinearScale(
      [
        ...boxes.map((box, index) => ({ path: `points[${index}].y`, value: points[index].y, at: centerY(box) })),
        ...lines.flatMap((line) => [
          { path: 'regression-line', value: at(low), at: line.y1 },
          { path: 'regression-line', value: at(high), at: line.y2 },
        ]),
        ...residuals.map((line, index) => ({ path: `residual[${index}]`, value: at(points[index].x), at: line.y2 })),
      ],
      'up',
    ),
  ];
};

export const scatterRegressionScienceRules: readonly ScienceRule<ScatterRegressionData>[] = [
  { id: 'least-squares', statementVi: 'Hệ số góc, tung độ gốc và R² đúng bằng giá trị tính từ các điểm.', check: checkFit },
  { id: 'positions', statementVi: 'Các điểm, đường hồi quy và phần dư nằm đúng tọa độ.', checkDrawing: checkPositions },
];
