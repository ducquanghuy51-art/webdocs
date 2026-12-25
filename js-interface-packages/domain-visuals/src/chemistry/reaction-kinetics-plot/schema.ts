import type { DomainFieldSpec } from '../../schemas/index.js';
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
import { formatNumber } from '../shared/number.js';
import { monotoneCurve } from '../shared/smooth-curve.js';
import { DATA_TOLERANCE, findReactant, fitHalfLife, rateConstant, remainingFraction } from './model.js';
import { parseRateConstant, rateUnit, secondsPer } from './rate-constant.js';
import type { ReactionKineticsPlotData } from './types.js';

const MAX_SERIES = 6;

export const reactionKineticsPlotSchema: readonly DomainFieldSpec[] = [
  { name: 'series', kind: 'array', required: true },
  { name: 'rateConstantLabel', kind: 'string', required: false },
  { name: 'order', kind: 'number', required: false },
  { name: 'halfLife', kind: 'number', required: false },
  { name: 'reactantCoefficient', kind: 'number', required: false },
  { name: 'timeUnit', kind: 'string', required: false },
];

export function validateReactionKineticsPlot(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, '')) return issues;
  expectKnownKeys(issues, input, '', ['series', 'rateConstantLabel', 'order', 'halfLife', 'reactantCoefficient', 'timeUnit']);
  if (expectList(issues, input.series, 'series', { max: MAX_SERIES })) {
    input.series.forEach((item, s) => {
      const path = `series[${s}]`;
      if (!expectRecord(issues, item, path)) return;
      expectKnownKeys(issues, item, path, ['label', 'points']);
      expectText(issues, item.label, `${path}.label`);
      if (!expectList(issues, item.points, `${path}.points`, { min: 2 })) return;
      item.points.forEach((point, i) => {
        const at = `${path}.points[${i}]`;
        if (!expectRecord(issues, point, at)) return;
        expectKnownKeys(issues, point, at, ['time', 'concentration']);
        expectNumber(issues, point.time, `${at}.time`, { min: 0 });
        expectNumber(issues, point.concentration, `${at}.concentration`, { min: 0 });
      });
    });
  }
  if (input.order !== undefined && ![0, 1, 2].includes(input.order as number)) {
    issues.push({ path: 'order', message: 'Chỉ nhận bậc 0, 1 hoặc 2.' });
  }
  if (input.halfLife !== undefined && expectNumber(issues, input.halfLife, 'halfLife') && input.halfLife <= 0) {
    issues.push({ path: 'halfLife', message: 'Phải lớn hơn 0.' });
  }
  const coefficient = input.reactantCoefficient;
  if (coefficient !== undefined && expectNumber(issues, coefficient, 'reactantCoefficient') && coefficient <= 0) {
    issues.push({ path: 'reactantCoefficient', message: 'Phải lớn hơn 0.' });
  }
  for (const key of ['rateConstantLabel', 'timeUnit'] as const) {
    if (input[key] !== undefined) expectText(issues, input[key], key);
  }
  return issues;
}

export const reactionKineticsPlotRules: readonly ScienceRule<ReactionKineticsPlotData>[] = [
  {
    id: 'time-increases',
    statementVi: 'Thời gian của các số liệu tăng dần.',
    check: ({ series }) =>
      series.flatMap(({ points }, s) =>
        points.slice(1).flatMap(({ time }, i) =>
          time > points[i].time ? [] : [{ path: `series[${s}].points[${i + 1}].time`, message: `Phải lớn hơn ${formatNumber(points[i].time)} của điểm trước.` }],
        ),
      ),
  },
  {
    id: 'reactant-follows-order',
    statementVi:
      'Nồng độ chất phản ứng theo đúng định luật tốc độ: bậc 0 giảm theo đường thẳng, bậc 1 giảm theo hàm mũ, bậc 2 giảm theo hypebol.',
    check: ({ series, order, halfLife }) => {
      if (order === undefined) return [];
      const reactant = findReactant(series);
      if (reactant < 0) return [{ path: 'order', message: 'Cần một chất có nồng độ giảm dần thì mới xét được bậc phản ứng.' }];
      const { points } = series[reactant];
      const period = halfLife ?? fitHalfLife(order, points);
      // Chất đã hết ngay ở số liệu thứ hai thì chưa đủ để suy ra tốc độ.
      if (period === undefined) return [{ path: `series[${reactant}].points`, message: 'Thêm số liệu lúc chất phản ứng chưa hết để xác định tốc độ.' }];
      const [first] = points;
      return points.flatMap(({ time, concentration }, i) => {
        const expected = first.concentration * remainingFraction(order, time - first.time, period);
        return Math.abs(concentration - expected) <= first.concentration * DATA_TOLERANCE
          ? []
          : [
              {
                path: `series[${reactant}].points[${i}].concentration`,
                message: `Phản ứng bậc ${order}${halfLife === undefined ? '' : ` có chu kì bán hủy ${formatNumber(halfLife)}`} thì lúc ${formatNumber(time)} còn ${formatNumber(expected, 3)}, đang ghi ${formatNumber(concentration, 3)}.`,
              },
            ];
      });
    },
  },
  {
    id: 'half-life-halves-concentration',
    statementVi: 'Sau một chu kì bán hủy, nồng độ chất phản ứng còn đúng một nửa nồng độ đầu.',
    check: ({ series, order, halfLife }) => {
      if (halfLife === undefined) return [];
      const reactant = findReactant(series);
      if (reactant < 0) return [{ path: 'halfLife', message: 'Cần một chất có nồng độ giảm dần thì mới có chu kì bán hủy.' }];
      const { points } = series[reactant];
      const [first, last] = [points[0], points[points.length - 1]];
      const at = first.time + halfLife;
      if (order !== undefined) return [];
      if (at > last.time) {
        return last.concentration >= first.concentration * (0.5 - DATA_TOLERANCE)
          ? []
          : [{ path: 'halfLife', message: `Tới lúc ${formatNumber(last.time)} nồng độ đã giảm quá nửa, nên chu kì bán hủy phải ngắn hơn ${formatNumber(halfLife)}.` }];
      }
      const found = monotoneCurve(points.map(({ time, concentration }) => ({ x: time, y: concentration })))(at);
      return Math.abs(found - first.concentration / 2) <= first.concentration * DATA_TOLERANCE * 2
        ? []
        : [{ path: 'halfLife', message: `Lúc ${formatNumber(at)}, số liệu cho nồng độ ${formatNumber(found, 3)}, chưa phải một nửa của ${formatNumber(first.concentration, 3)}.` }];
    },
    checkDrawing: ({ boxes, segments }) => {
      const mark = boxes.find(({ part }) => part === 'half-life');
      const axis = boxes.find(({ part }) => part === 'plot-area');
      const curve = segments.filter(({ part }) => part === 'series-reactant');
      if (!mark || !axis || curve.length === 0) return [];
      const center = mark.y + mark.height / 2;
      const base = axis.y + axis.height;
      return Math.abs((base - center) * 2 - (base - curve[0].y1)) <= 2
        ? []
        : [{ path: 'halfLife', message: 'Trên hình, điểm chu kì bán hủy không ở giữa trục hoành và nồng độ đầu.' }];
    },
  },
  {
    id: 'rate-constant-matches-half-life',
    statementVi: 'Hằng số tốc độ khớp chu kì bán hủy, với a là hệ số tỉ lượng của A: k = [A]₀/(2a·t½) (bậc 0), k = ln2/(a·t½) (bậc 1), k = 1/(a[A]₀t½) (bậc 2).',
    check: ({ series, order, halfLife, reactantCoefficient, rateConstantLabel, timeUnit = 's' }) => {
      const written = rateConstantLabel === undefined ? undefined : parseRateConstant(rateConstantLabel.normalize('NFC'));
      if (!written || order === undefined) return [];
      const fail = (message: string) => [{ path: 'rateConstantLabel', message }];
      const { dimension } = written;
      const wanted = 1 - order;
      if (written.unit && !(dimension && dimension.time === -1 && Math.abs(dimension.mol - wanted) < 1e-9 && Math.abs(dimension.litre + wanted) < 1e-9)) {
        return fail(`Phản ứng bậc ${order} thì k có đơn vị ${rateUnit(order, timeUnit)}, đang ghi "${written.unit}".`);
      }
      const reactant = findReactant(series);
      if (reactant < 0) return [];
      const { points } = series[reactant];
      // Không khai t½ thì đối chiếu với tốc độ suy ra từ chính số liệu.
      const period = halfLife ?? fitHalfLife(order, points);
      const initial = points[0].concentration;
      if (!period || !initial) return [];
      // Nhãn ghi đơn vị thời gian khác của hình thì đổi về đơn vị của hình.
      const figureSeconds = secondsPer(timeUnit);
      const value = dimension && figureSeconds ? (written.value * figureSeconds) / dimension.seconds : written.value;
      const expected = rateConstant(order, initial, period, reactantCoefficient);
      return Math.abs(value - expected) <= expected * DATA_TOLERANCE
        ? []
        : fail(
            `Từ ${halfLife === undefined ? 'số liệu' : 'chu kì bán hủy'} tính được k = ${Number(expected.toPrecision(3)).toString().replace('.', ',')} ${rateUnit(order, timeUnit)}, đang ghi "${rateConstantLabel}".`,
          );
    },
  },
];
