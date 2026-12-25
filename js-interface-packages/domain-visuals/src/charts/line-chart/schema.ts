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
import type { ScienceRule } from '../../contracts/domain-visual.js';
import { checkPlotSeries } from '../../contracts/science.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import { boxesOf, centerX, centerY, checkCount, checkLinearScale } from '../shared/drawing-checks.js';
import { optionalText, uniqueLabels } from '../shared/optional-checks.js';
import { MAX_SERIES, marksEveryPoint } from './limits.js';
import type { LineChartData } from './types.js';

export const lineChartSchema: readonly DomainFieldSpec[] = [{ name: 'series', kind: 'array', required: true }];

export function validateLineChart(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', ['series', 'xLabel', 'yLabel']);
  optionalText(issues, input.xLabel, 'xLabel');
  optionalText(issues, input.yLabel, 'yLabel');
  if (Array.isArray(input.series) && input.series.length > MAX_SERIES) {
    issues.push({
      path: 'series',
      message: `Hình chỉ phân biệt rõ ${MAX_SERIES} chuỗi, đang có ${input.series.length}; hãy gộp nhóm hoặc chia thành nhiều hình.`,
    });
    return issues;
  }
  if (!expectList(issues, input.series, 'series')) return issues;
  input.series.forEach((series, index) => {
    const path = `series[${index}]`;
    if (!expectRecord(issues, series, path)) return;
    expectKnownKeys(issues, series, path, ['label', 'points', 'kind']);
    expectText(issues, series.label, `${path}.label`);
    if (series.kind !== undefined) expectOneOf(issues, series.kind, `${path}.kind`, ['data', 'curve']);
    if (!expectList(issues, series.points, `${path}.points`)) return;
    series.points.forEach((point, order) => {
      const at = `${path}.points[${order}]`;
      if (!expectRecord(issues, point, at)) return;
      expectKnownKeys(issues, point, at, ['x', 'y']);
      expectNumber(issues, point.x, `${at}.x`);
      expectNumber(issues, point.y, `${at}.y`);
    });
  });
  uniqueLabels(issues, input.series, 'series');
  return issues;
}

const checkOrder: ScienceRule<LineChartData>['check'] = ({ series }) =>
  series.flatMap(({ points }, index) =>
    points.flatMap(({ x }, order) =>
      order > 0 && x <= points[order - 1].x
        ? [
            {
              path: `series[${index}].points[${order}].x`,
              message: `Hoành độ phải tăng dần: ${x} không lớn hơn ${points[order - 1].x}.`,
            },
          ]
        : [],
    ),
  );

const checkDensity: ScienceRule<LineChartData>['check'] = ({ series }) =>
  series.flatMap(({ kind = 'data', points }, index) => checkPlotSeries({ kind, points }, `series[${index}]`));

/** Mọi ký hiệu điểm nằm đúng tọa độ của nó trên cả hai trục. */
const checkPoints: ScienceRule<LineChartData>['checkDrawing'] = (drawing, { series }) => {
  const marked = series.flatMap((item, index) =>
    item.points.flatMap((point, order) =>
      marksEveryPoint(item) || order === item.points.length - 1
        ? [{ point, path: `series[${index}].points[${order}]` }]
        : [],
    ),
  );
  const boxes = boxesOf(drawing, 'series-point');
  const counts = checkCount('series-point', boxes.length, marked.length);
  if (counts.length > 0) return counts;
  return [
    ...checkLinearScale(boxes.map((box, i) => ({ path: `${marked[i].path}.x`, value: marked[i].point.x, at: centerX(box) })), 'right'),
    ...checkLinearScale(boxes.map((box, i) => ({ path: `${marked[i].path}.y`, value: marked[i].point.y, at: centerY(box) })), 'up'),
  ];
};

export const lineChartScienceRules: readonly ScienceRule<LineChartData>[] = [
  { id: 'x-increasing', statementVi: 'Trong mỗi chuỗi, hoành độ tăng dần nên mỗi x có một giá trị.', check: checkOrder },
  { id: 'curve-density', statementVi: 'Đường cong đủ điểm để không gãy; số liệu rời thì đánh dấu từng điểm.', check: checkDensity },
  { id: 'point-position', statementVi: 'Mọi điểm nằm đúng tọa độ trên hai trục chia đều.', checkDrawing: checkPoints },
];
