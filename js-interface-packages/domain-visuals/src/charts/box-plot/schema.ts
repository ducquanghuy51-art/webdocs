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
import type { DomainFieldSpec } from '../../schemas/index.js';
import { boxesOf, centerX, centerY, checkCount, checkLinearScale, segmentsOf, type DrawnValue } from '../shared/drawing-checks.js';
import { optionalBoolean, optionalDomain, optionalNumber, optionalText, uniqueLabels } from '../shared/optional-checks.js';
import { formatVi } from '../shared/vi-number.js';
import { MAX_GROUPS, fencesOf, isHighlighted, plottedValues } from './model.js';
import type { BoxPlotData, BoxPlotGroup } from './types.js';

export const boxPlotSchema: readonly DomainFieldSpec[] = [{ name: 'groups', kind: 'array', required: true }];

const FIVE_NUMBERS = ['min', 'q1', 'median', 'q3', 'max'] as const;
const NAMES = { min: 'đầu râu dưới', q1: 'Q₁', median: 'trung vị', q3: 'Q₃', max: 'đầu râu trên' } as const;

export function validateBoxPlot(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', ['xLabel', 'yLabel', 
    'groups',
    'orientation',
    'domain',
    'showOutliers',
    'showMean',
    'referenceLine',
    'highlightGroupId',
  ]);
  for (const name of ['xLabel', 'yLabel'] as const) optionalText(issues, input[name], name);
  if (input.orientation !== undefined) expectOneOf(issues, input.orientation, 'orientation', ['vertical', 'horizontal']);
  optionalDomain(issues, input.domain, 'domain');
  optionalBoolean(issues, input.showOutliers, 'showOutliers');
  optionalBoolean(issues, input.showMean, 'showMean');
  optionalNumber(issues, input.referenceLine, 'referenceLine');
  optionalText(issues, input.highlightGroupId, 'highlightGroupId');
  if (!expectList(issues, input.groups, 'groups', { max: MAX_GROUPS })) return issues;
  input.groups.forEach((group, index) => {
    const path = `groups[${index}]`;
    if (!expectRecord(issues, group, path)) return;
    expectKnownKeys(issues, group, path, ['id', 'label', ...FIVE_NUMBERS, 'mean', 'outliers']);
    optionalText(issues, group.id, `${path}.id`);
    expectText(issues, group.label, `${path}.label`);
    for (const key of FIVE_NUMBERS) expectNumber(issues, group[key], `${path}.${key}`);
    optionalNumber(issues, group.mean, `${path}.mean`);
    if (group.outliers !== undefined && expectList(issues, group.outliers, `${path}.outliers`, { min: 0 })) {
      group.outliers.forEach((value, order) => expectNumber(issues, value, `${path}.outliers[${order}]`));
    }
  });
  uniqueLabels(issues, input.groups, 'groups');
  return issues;
}

const perGroup =
  (check: (group: BoxPlotGroup, path: string) => readonly ContractIssue[]) =>
  ({ groups }: BoxPlotData): readonly ContractIssue[] =>
    groups.flatMap((group, index) => check(group, `groups[${index}]`));

const checkOrder = perGroup((group, path) =>
  FIVE_NUMBERS.slice(1).flatMap((key, index) => {
    const before = FIVE_NUMBERS[index];
    return group[key] >= group[before]
      ? []
      : [{ path: `${path}.${key}`, message: `Phải có ${NAMES[before]} ≤ ${NAMES[key]}, đang là ${formatVi(group[before])} và ${formatVi(group[key])}.` }];
  }),
);

const checkOutliers = perGroup((group, path) => {
  const { outliers = [], min, max, q1, q3 } = group;
  if (outliers.length === 0) return [];
  const { lower, upper } = fencesOf(group);
  // Hai hàng rào tính từ số thập phân nên cho phép sai số rất nhỏ.
  const slack = 1e-9 * Math.max(1, Math.abs(q1), Math.abs(q3));
  const range = `[${formatVi(lower)}; ${formatVi(upper)}]`;
  return [
    ...outliers.flatMap((value, order) =>
      value < lower + slack || value > upper - slack
        ? []
        : [{ path: `${path}.outliers[${order}]`, message: `${formatVi(value)} nằm trong ${range} nên không phải điểm ngoại lai theo quy tắc 1,5 lần khoảng tứ phân vị.` }],
    ),
    ...(min < lower - slack ? [{ path: `${path}.min`, message: `Đã ghi điểm ngoại lai thì râu dưới dừng trong ${range}, đang là ${formatVi(min)}.` }] : []),
    ...(max > upper + slack ? [{ path: `${path}.max`, message: `Đã ghi điểm ngoại lai thì râu trên dừng trong ${range}, đang là ${formatVi(max)}.` }] : []),
  ];
});

const checkMean = perGroup(({ mean, min, max, outliers = [] }, path) => {
  const low = Math.min(min, ...outliers);
  const high = Math.max(max, ...outliers);
  return mean === undefined || (mean >= low && mean <= high)
    ? []
    : [{ path: `${path}.mean`, message: `Số trung bình phải nằm giữa ${formatVi(low)} và ${formatVi(high)}, đang là ${formatVi(mean)}.` }];
});

const checkReferences = (data: BoxPlotData): readonly ContractIssue[] => {
  const { domain, groups, highlightGroupId } = data;
  const outside = domain ? plottedValues(data).find((value) => value < domain[0] || value > domain[1]) : undefined;
  return [
    ...(outside === undefined ? [] : [{ path: 'domain', message: `Miền trục không chứa giá trị ${formatVi(outside)}, hình sẽ bị cắt.` }]),
    ...(highlightGroupId === undefined || groups.some((group) => isHighlighted(group, highlightGroupId))
      ? []
      : [{ path: 'highlightGroupId', message: `Không có nhóm nào tên "${highlightGroupId}".` }]),
  ];
};

/** Năm số, số trung bình và điểm ngoại lai của mọi nhóm nằm trên cùng một trục chia đều. */
const checkPositions: ScienceRule<BoxPlotData>['checkDrawing'] = (drawing, data) => {
  const { groups, orientation = 'vertical', showOutliers = true, showMean = false } = data;
  const vertical = orientation === 'vertical';
  const boxes = boxesOf(drawing, 'box');
  const whiskers = segmentsOf(drawing, 'whisker');
  const medians = segmentsOf(drawing, 'median');
  const spots = (part: string) => boxesOf(drawing, part).map((box) => (vertical ? centerY(box) : centerX(box)));
  const means = groups.flatMap(({ mean }, index) => (showMean && mean !== undefined ? [{ path: `groups[${index}].mean`, value: mean }] : []));
  const outliers = groups.flatMap(({ outliers: values = [] }, index) =>
    showOutliers ? values.map((value, order) => ({ path: `groups[${index}].outliers[${order}]`, value })) : [],
  );
  const counts = [
    ...checkCount('box', boxes.length, groups.length),
    ...checkCount('whisker', whiskers.length, groups.length),
    ...checkCount('median', medians.length, groups.length),
    ...checkCount('mean', spots('mean').length, means.length),
    ...checkCount('outlier', spots('outlier').length, outliers.length),
  ];
  if (counts.length > 0) return counts;
  const five = groups.flatMap((group, index): DrawnValue[] => {
    const box = boxes[index];
    const at = vertical
      ? { min: whiskers[index].y1, q1: box.y + box.height, median: medians[index].y1, q3: box.y, max: whiskers[index].y2 }
      : { min: whiskers[index].x1, q1: box.x, median: medians[index].x1, q3: box.x + box.width, max: whiskers[index].x2 };
    return FIVE_NUMBERS.map((key) => ({ path: `groups[${index}].${key}`, value: group[key], at: at[key] }));
  });
  return checkLinearScale(
    [
      ...five,
      ...means.map((item, index) => ({ ...item, at: spots('mean')[index] })),
      ...outliers.map((item, index) => ({ ...item, at: spots('outlier')[index] })),
    ],
    vertical ? 'up' : 'right',
  );
};

export const boxPlotScienceRules: readonly ScienceRule<BoxPlotData>[] = [
  { id: 'five-number-order', statementVi: 'Đầu râu dưới ≤ Q₁ ≤ trung vị ≤ Q₃ ≤ đầu râu trên.', check: checkOrder },
  {
    id: 'outlier-fence',
    statementVi: 'Điểm ngoại lai cách hộp hơn 1,5 lần khoảng tứ phân vị; khi có điểm ngoại lai, râu dừng trong khoảng đó.',
    check: checkOutliers,
  },
  { id: 'mean-range', statementVi: 'Số trung bình nằm giữa giá trị nhỏ nhất và lớn nhất.', check: checkMean },
  { id: 'references', statementVi: 'Miền trục chứa mọi giá trị được vẽ; nhóm được nhấn có thật.', check: checkReferences },
  { id: 'positions', statementVi: 'Mọi giá trị nằm đúng chỗ trên một trục chia đều.', checkDrawing: checkPositions },
];
