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
import { boxesOf, centerX, centerY, checkLinearScale, type DrawnValue } from '../shared/drawing-checks.js';
import { optionalBoolean, optionalNumber } from '../shared/optional-checks.js';
import { decimalsOf, formatVi, roundingTolerance } from '../shared/vi-number.js';
import { hasNumericValues, moments, probabilitySum } from './moments.js';
import { MAX_POINTS } from './limits.js';
import type { DiscretePMFChartData } from './types.js';

export const discretePMFChartSchema: readonly DomainFieldSpec[] = [{ name: 'points', kind: 'array', required: true }];

export function validateDiscretePMFChart(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', ['points', 'highlightKs', 'showCumulative', 'expectedValue', 'variance', 'tailProbability']);
  optionalBoolean(issues, input.showCumulative, 'showCumulative');
  optionalNumber(issues, input.expectedValue, 'expectedValue');
  optionalNumber(issues, input.variance, 'variance', { min: 0 });
  optionalNumber(issues, input.tailProbability, 'tailProbability', { min: 0, max: 1 });
  if (!expectList(issues, input.points, 'points', { max: MAX_POINTS })) return issues;

  const seen: unknown[] = [];
  input.points.forEach((point, index) => {
    const path = `points[${index}]`;
    if (!expectRecord(issues, point, path)) return;
    expectKnownKeys(issues, point, path, ['k', 'probability']);
    const validK = typeof point.k === 'number' ? expectNumber(issues, point.k, `${path}.k`) : expectText(issues, point.k, `${path}.k`);
    if (validK) {
      const previous = seen[seen.length - 1];
      if (seen.includes(point.k)) issues.push({ path: `${path}.k`, message: `Giá trị ${point.k} đã có ở mục khác.` });
      else if (typeof point.k === 'number' && typeof previous === 'number' && point.k < previous) {
        issues.push({ path: `${path}.k`, message: 'Các giá trị số phải tăng dần để hàm phân phối tích lũy đúng.' });
      }
      seen.push(point.k);
    }
    expectNumber(issues, point.probability, `${path}.probability`, { min: 0, max: 1 });
  });

  if (input.highlightKs !== undefined && expectList(issues, input.highlightKs, 'highlightKs', { min: 0 })) {
    input.highlightKs.forEach((k, index) => {
      if (!seen.includes(k)) issues.push({ path: `highlightKs[${index}]`, message: `Không có giá trị ${String(k)} trong bảng phân phối.` });
    });
  }
  return issues;
}

/** Tổng được lệch đúng bằng sai số làm tròn của các xác suất đã ghi, không quá 0,005. */
const checkSum = ({ points, tailProbability = 0 }: DiscretePMFChartData): readonly ContractIssue[] => {
  const written = [...points.map((point) => point.probability), tailProbability];
  const rounding = written.reduce((sum, value) => sum + (decimalsOf(value) > 0 ? 0.5 * 10 ** -decimalsOf(value) : 0), 0);
  const total = probabilitySum(points) + tailProbability;
  return Math.abs(total - 1) <= Math.max(Math.min(rounding, 0.005), 1e-9)
    ? []
    : [{ path: 'points', message: `Tổng xác suất phải bằng 1, đang là ${formatVi(total)}. Nếu cắt đuôi phân phối, ghi tailProbability.` }];
};

const checkMoments = (data: DiscretePMFChartData): readonly ContractIssue[] => {
  const { points, expectedValue, variance, tailProbability = 0 } = data;
  if (expectedValue === undefined && variance === undefined) return [];
  if (!hasNumericValues(points)) {
    return [{ path: expectedValue !== undefined ? 'expectedValue' : 'variance', message: 'Chỉ tính được khi mọi giá trị k là số.' }];
  }
  const { mean, variance: spread } = moments(data);
  // Xác suất đã làm tròn kéo theo sai số của tổng, lớn dần theo |k|.
  const slack = points.reduce((sum, { k, probability }) => sum + Math.abs(Number(k)) * 0.5 * 10 ** -Math.max(3, decimalsOf(probability)), 0);
  const matches = (written: number, computed: number) =>
    Math.abs(written - computed) <= roundingTolerance(written, 0.01 * Math.max(1, Math.abs(computed))) + Math.min(slack, 0.02);

  if (tailProbability > 0) {
    // Phần đuôi nằm bên phải nên chỉ kiểm được cận dưới của kỳ vọng.
    return [
      ...(expectedValue !== undefined && expectedValue < mean - 0.005
        ? [{ path: 'expectedValue', message: `Kỳ vọng không thể nhỏ hơn ${formatVi(mean, 3)} tính từ phần đã vẽ.` }]
        : []),
      ...(variance !== undefined ? [{ path: 'variance', message: 'Không tính lại được phương sai khi phân phối còn phần đuôi.' }] : []),
    ];
  }
  return [
    ...(expectedValue !== undefined && !matches(expectedValue, mean)
      ? [{ path: 'expectedValue', message: `Kỳ vọng tính từ bảng là ${formatVi(mean)}, đang ghi ${formatVi(expectedValue)}.` }]
      : []),
    ...(variance !== undefined && !matches(variance, spread)
      ? [{ path: 'variance', message: `Phương sai tính từ bảng là ${formatVi(spread)}, đang ghi ${formatVi(variance)}.` }]
      : []),
  ];
};

/** Chiều cao que tỉ lệ xác suất, hoành độ tỉ lệ giá trị k, bậc thang đúng xác suất tích lũy. */
const checkStems = ({ points, showCumulative }: DiscretePMFChartData, drawing: Parameters<NonNullable<ScienceRule<DiscretePMFChartData>['checkDrawing']>>[0]) => {
  const markers = boxesOf(drawing, 'marker');
  const stems = drawing.segments.filter((segment) => segment.part === 'stem');
  if (stems.length === 0) return [];
  if (stems.length !== points.length || markers.length !== points.length) {
    return [{ path: 'points', message: `Hình phải có ${points.length} que xác suất.` }];
  }
  const heights: DrawnValue[] = points.map(({ probability }, index) => ({
    path: `points[${index}].probability`,
    value: probability,
    at: centerY(markers[index]),
  }));
  const issues = [...checkLinearScale([{ path: 'axis', value: 0, at: stems[0].y1 }, ...heights], 'up')];
  if (hasNumericValues(points)) {
    issues.push(...checkLinearScale(points.map(({ k }, index) => ({ path: `points[${index}].k`, value: Number(k), at: centerX(markers[index]) })), 'right'));
  }
  if (showCumulative) {
    const steps = drawing.segments.filter((segment) => segment.part === 'cdf').slice(1);
    let total = 0;
    const levels = points.map(({ probability }, index) => ({ path: `points[${index}].probability`, value: (total += probability), at: steps[index]?.y1 ?? NaN }));
    if (steps.length !== points.length || steps.some((step) => step.y1 !== step.y2)) {
      issues.push({ path: 'showCumulative', message: 'Hàm phân phối tích lũy phải là hàm bậc thang.' });
    } else {
      issues.push(...checkLinearScale([{ path: 'axis', value: 0, at: stems[0].y1 }, ...levels], 'up'));
    }
  }
  return issues;
};

export const discretePMFChartScienceRules: readonly ScienceRule<DiscretePMFChartData>[] = [
  { id: 'total-probability', statementVi: 'Xác suất không âm và tổng bằng 1.', check: checkSum },
  { id: 'moments', statementVi: 'Kỳ vọng và phương sai đã ghi khớp giá trị tính từ bảng phân phối.', check: checkMoments },
  {
    id: 'true-scale',
    statementVi: 'Que xác suất đúng tỉ lệ; hàm phân phối tích lũy là bậc thang trên trục từ 0 đến 1.',
    checkDrawing: (drawing, data) => checkStems(data, drawing),
  },
];
