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

/** Nhãn dạng `y = …` phải là phương trình của chính đường đã vẽ, kể cả ở giữa hai điểm liền nhau. */
const checkEquations: ScienceRule<CoordinatePlaneData>['check'] = (data) =>
  data.curves.flatMap((curve, index): readonly ContractIssue[] => {
    const { label } = curve;
    if (!label || !/^\s*(?:y|[a-zA-Z]\(x\))\s*=/.test(label)) return [];
    const valueAt = functionOf(label);
    if (!valueAt) return [];
    const points = pointsOf(curve, data).filter((point) => isInside(point, data));
    const tolerance = (data.yMax - data.yMin) * 0.01;
    const differs = ({ x, y }: { readonly x: number; readonly y: number }) => !(Math.abs(valueAt(x) - y) <= tolerance);
    const text = toPlainMath(label);
    const wrong = points.find(differs);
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
      points.slice(1).some((point, i) => differs({ x: (point.x + points[i].x) / 2, y: (point.y + points[i].y) / 2 }));
    return bent
      ? [{ path: `curves[${index}].kind`, message: `Nối thẳng các điểm này không ra đồ thị "${text}". Đặt kind là "curve" và lấy đủ mẫu, hoặc khai expression.` }]
      : [];
  });

/** Nhãn dạng `A(1; 2)` phải ghi đúng tọa độ của điểm. */
const checkPointLabels: ScienceRule<CoordinatePlaneData>['check'] = ({ points = [] }) =>
  points.flatMap(({ x, y, label }, index) => {
    const match = label && /\(([^();]+)([;,])([^();]+)\)\s*$/.exec(toPlainMath(label));
    if (!match) return [];
    const path = `points[${index}].label`;
    if (match[2] === ',') return [{ path, message: 'Hai tọa độ ngăn bằng dấu chấm phẩy, ví dụ "A(1; 2)".' }];
    const wrong = [[match[1], x] as const, [match[3], y] as const].some(([text, value]) => {
      const written = parseMathValue(text);
      return written !== undefined && Math.abs(written - value) > 5e-3 * Math.max(1, Math.abs(value));
    });
    return wrong ? [{ path, message: `Nhãn ghi "${toPlainMath(label!)}" nhưng điểm ở (${formatNumberVi(x)}; ${formatNumberVi(y)}).` }] : [];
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
