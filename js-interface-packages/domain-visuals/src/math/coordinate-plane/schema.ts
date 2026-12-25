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
import { checkPlotSeries, type DrawnBox, type PlotSeries } from '../../contracts/science.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import { formatNumberVi, parseMathValue, toPlainMath } from '../shared/math-text.js';
import { pointLabelError } from '../shared/point-label.js';
import { equationOfLabel, type LabelEquation } from './labels.js';
import { functionOf, isInside, pointsOf } from './model.js';
import type { CoordinatePlaneData } from './types.js';

export const coordinatePlaneSchema: readonly DomainFieldSpec[] = [
  { name: 'xMin', kind: 'number', required: true },
  { name: 'xMax', kind: 'number', required: true },
  { name: 'yMin', kind: 'number', required: true },
  { name: 'yMax', kind: 'number', required: true },
  { name: 'curves', kind: 'array', required: true },
];

/** Bảng màu chuỗi của mỗi theme có sáu màu. */
export const MAX_CURVES = 6;
export const MAX_POINTS = 12;

function validatePoint(issues: IssueList, point: unknown, path: string, keys: readonly string[]): void {
  if (!expectRecord(issues, point, path)) return;
  expectKnownKeys(issues, point, path, keys);
  expectNumber(issues, point.x, `${path}.x`);
  expectNumber(issues, point.y, `${path}.y`);
  if (point.label !== undefined) expectText(issues, point.label, `${path}.label`);
}

export function validateCoordinatePlane(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', ['xMin', 'xMax', 'yMin', 'yMax', 'curves', 'points']);
  for (const [low, high] of [['xMin', 'xMax'], ['yMin', 'yMax']]) {
    const [from, to] = [input[low], input[high]];
    const valid = [expectNumber(issues, from, low), expectNumber(issues, to, high)].every(Boolean);
    if (valid && Number(from) >= Number(to)) issues.push({ path: high, message: `Cần lớn hơn ${low} (${from}), đang là ${to}.` });
  }
  if (expectList(issues, input.curves, 'curves', { min: 0, max: MAX_CURVES })) {
    input.curves.forEach((curve, index) => {
      const path = `curves[${index}]`;
      if (!expectRecord(issues, curve, path)) return;
      expectKnownKeys(issues, curve, path, ['kind', 'label', 'points', 'expression']);
      const hasKind = expectOneOf(issues, curve.kind, `${path}.kind`, ['curve', 'data']);
      if (curve.label !== undefined) expectText(issues, curve.label, `${path}.label`);
      if (curve.expression !== undefined) {
        if (curve.points !== undefined) issues.push({ path: `${path}.points`, message: 'Chỉ khai một trong hai: points hoặc expression.' });
        if (curve.kind === 'data') issues.push({ path: `${path}.kind`, message: 'Công thức là đồ thị của một hàm, đặt kind là "curve".' });
        if (expectText(issues, curve.expression, `${path}.expression`) && !functionOf(curve.expression)) {
          issues.push({ path: `${path}.expression`, message: `Không đọc được "${curve.expression}" thành hàm của x.` });
        }
        return;
      }
      if (!expectList(issues, curve.points, `${path}.points`)) return;
      const before = issues.length;
      curve.points.forEach((point, i) => validatePoint(issues, point, `${path}.points[${i}]`, ['x', 'y']));
      if (hasKind && issues.length === before) issues.push(...checkPlotSeries(curve as unknown as PlotSeries, path));
    });
  }
  if (input.points !== undefined && expectList(issues, input.points, 'points', { min: 0, max: MAX_POINTS })) {
    input.points.forEach((point, index) => validatePoint(issues, point, `points[${index}]`, ['x', 'y', 'label']));
  }
  return issues;
}

const checkVisible: ScienceRule<CoordinatePlaneData>['check'] = (data) => [
  ...data.curves.flatMap((curve, index) =>
    pointsOf(curve, data).some((point) => isInside(point, data))
      ? []
      : [{ path: `curves[${index}]`, message: 'Đường này nằm hoàn toàn ngoài khung nhìn; hãy sửa xMin, xMax, yMin, yMax.' }],
  ),
  ...(data.points ?? []).flatMap((point, index) =>
    isInside(point, data)
      ? []
      : [{ path: `points[${index}]`, message: `Điểm (${formatNumberVi(point.x)}; ${formatNumberVi(point.y)}) nằm ngoài khung nhìn.` }],
  ),
];

/** Điểm (x; y) có nằm trên đường mà phương trình ở nhãn mô tả, trong phạm vi 1% khung nhìn. */
function satisfiesLabel(equation: LabelEquation, { xMin, xMax, yMin, yMax }: CoordinatePlaneData) {
  const [width, height] = [xMax - xMin, yMax - yMin];
  const step = 1e-6;
  return ({ x, y }: { readonly x: number; readonly y: number }): boolean => {
    if (equation.kind === 'function') {
      return equation.sides.every((valueAt) => {
        // Ở chỗ khuyết, chính công thức ở nhãn cũng không xác định: so với giới hạn hai phía.
        const near = width * step;
        const value = Number.isFinite(valueAt(x)) ? valueAt(x) : (valueAt(x - near) + valueAt(x + near)) / 2;
        return Math.abs(value - y) <= height * 0.01;
      });
    }
    return equation.residuals.every((residual) => {
      const value = residual(x, y);
      // Khoảng cách xấp xỉ tới đường |F| / |∇F|, đo theo tỉ lệ của khung.
      const slope = Math.hypot(
        ((residual(x + width * step, y) - residual(x - width * step, y)) / (2 * step)),
        ((residual(x, y + height * step) - residual(x, y - height * step)) / (2 * step)),
      );
      return Math.abs(value) <= Math.max(slope * 0.01, 1e-9);
    });
  };
}

/** Nhãn viết phương trình thì phải là phương trình của chính đường đã vẽ, kể cả ở giữa hai điểm liền nhau. */
const checkEquations: ScienceRule<CoordinatePlaneData>['check'] = (data) =>
  data.curves.flatMap((curve, index): readonly ContractIssue[] => {
    const { label } = curve;
    const equation = label ? equationOfLabel(label) : undefined;
    if (!label || !equation) return [];
    const points = pointsOf(curve, data).filter((point) => isInside(point, data));
    const onLine = satisfiesLabel(equation, data);
    const text = toPlainMath(label);
    const wrong = points.find((point) => !onLine(point));
    if (wrong) {
      return [
        {
          path: `curves[${index}].label`,
          message: `Nhãn ghi "${text}" nhưng đường đi qua (${formatNumberVi(wrong.x, 3)}; ${formatNumberVi(wrong.y, 3)}).`,
        },
      ];
    }
    const bent =
      curve.kind === 'data' &&
      points.slice(1).some((point, i) => !onLine({ x: (point.x + points[i].x) / 2, y: (point.y + points[i].y) / 2 }));
    return bent
      ? [{ path: `curves[${index}].kind`, message: `Nối thẳng các điểm này không ra đồ thị "${text}". Đặt kind là "curve" và lấy đủ mẫu, hoặc khai expression.` }]
      : [];
  });

/** Nhãn dạng `A(1; 2)` phải ghi đúng tọa độ của điểm. */
const checkPointLabels: ScienceRule<CoordinatePlaneData>['check'] = ({ points = [] }) =>
  points.flatMap(({ x, y, label }, index) => {
    const message = label === undefined ? undefined : pointLabelError(label, x, y);
    return message ? [{ path: `points[${index}].label`, message }] : [];
  });

/** Số trên hai trục cách đều theo giá trị; vạch 0 trùng với trục. */
const checkScale: ScienceRule<CoordinatePlaneData>['checkDrawing'] = ({ boxes, segments }, data) =>
  (['x', 'y'] as const).flatMap((axis) => {
    const centerOf = (box: DrawnBox) => (axis === 'x' ? box.x + box.width / 2 : box.y + box.height / 2);
    const ticks = boxes
      .filter(({ part }) => part === `${axis}-tick`)
      .map((box) => ({ at: centerOf(box), value: parseMathValue(box.text ?? '') }));
    const other = segments.find(({ part }) => part === (axis === 'x' ? 'y-axis' : 'x-axis'));
    const [low, high] = axis === 'x' ? [data.xMin, data.xMax] : [data.yMin, data.yMax];
    if (low <= 0 && high >= 0 && other) ticks.push({ at: axis === 'x' ? other.x1 : other.y1, value: 0 });
    const [first] = ticks;
    const last = ticks.find(({ value }) => value !== first.value);
    if (!first || !last) return [];
    const scale = (last.at - first.at) / (last.value! - first.value!);
    return ticks.flatMap(({ at, value }) =>
      value !== undefined && Math.abs(first.at + (value - first.value!) * scale - at) < 1
        ? []
        : [{ path: `${axis}-tick`, message: `Vạch ${value} đặt sai chỗ trên trục ${axis}.` }],
    );
  });

export const coordinatePlaneRules: readonly ScienceRule<CoordinatePlaneData>[] = [
  { id: 'visible', statementVi: 'Mọi đường và điểm đều có phần nằm trong khung nhìn.', check: checkVisible },
  { id: 'equation', statementVi: 'Đường đã vẽ thỏa mãn phương trình ghi ở nhãn của nó.', check: checkEquations },
  { id: 'point-label', statementVi: 'Tọa độ ghi ở nhãn điểm bằng tọa độ của điểm.', check: checkPointLabels },
  { id: 'linear-scale', statementVi: 'Vạch chia cách đều theo giá trị; vạch 0 trùng với trục tọa độ.', checkDrawing: checkScale },
];
