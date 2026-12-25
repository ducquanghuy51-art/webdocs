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
import { formatNumberVi, parseMathValue, toPlainMath } from '../shared/math-text.js';
import type { NumberLineData, NumberLineInterval } from './types.js';

export const numberLineSchema: readonly DomainFieldSpec[] = [
  { name: 'min', kind: 'number', required: true },
  { name: 'max', kind: 'number', required: true },
];

const MAX_ITEMS = 8;
/** Hai vạch gần hơn một phần này của trục thì số ghi dưới vạch không đủ chỗ. */
const CLOSEST_TICKS = 1 / 25;

function expectFlag(issues: IssueList, value: unknown, path: string): void {
  if (value !== undefined && typeof value !== 'boolean') issues.push({ path, message: 'Chỉ nhận true hoặc false.' });
}

export function validateNumberLine(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', ['min', 'max', 'ticks', 'intervals', 'points']);
  const { min, max, ticks, intervals, points } = input;
  const hasRange = [expectNumber(issues, min, 'min'), expectNumber(issues, max, 'max')].every(Boolean);
  if (hasRange && (min as number) >= (max as number)) {
    issues.push({ path: 'max', message: `Cần lớn hơn min (${min}), đang là ${max}.` });
    return issues;
  }
  const inside = hasRange ? { min: min as number, max: max as number } : {};

  if (ticks !== undefined && expectList(issues, ticks, 'ticks', { min: 0, max: 25 })) {
    ticks.forEach((tick, index) => {
      if (!expectNumber(issues, tick, `ticks[${index}]`, inside) || !hasRange || index === 0) return;
      const gap = tick - Number(ticks[index - 1]);
      if (gap < ((max as number) - (min as number)) * CLOSEST_TICKS) {
        issues.push({
          path: `ticks[${index}]`,
          message: gap <= 0 ? 'Các vạch phải tăng dần.' : 'Vạch quá sát vạch trước, số ghi dưới vạch sẽ đè nhau.',
        });
      }
    });
  }
  if (intervals !== undefined && expectList(issues, intervals, 'intervals', { min: 0, max: MAX_ITEMS })) {
    intervals.forEach((interval, index) => {
      const path = `intervals[${index}]`;
      if (!expectRecord(issues, interval, path)) return;
      expectKnownKeys(issues, interval, path, ['start', 'end', 'startInclusive', 'endInclusive', 'label']);
      const { start, end, startInclusive, endInclusive, label } = interval;
      const ends = (
        [
          ['start', start, startInclusive, '-∞'],
          ['end', end, endInclusive, '+∞'],
        ] as const
      ).map(([side, value, inclusive, infinity]) => {
        expectFlag(issues, inclusive, `${path}.${side}Inclusive`);
        if (value !== undefined) return expectNumber(issues, value, `${path}.${side}`, inside);
        if (inclusive === true) {
          issues.push({ path: `${path}.${side}Inclusive`, message: `Phía ${infinity} luôn là đầu mở.` });
        }
        return false;
      });
      if (ends.every(Boolean) && (start as number) >= (end as number)) {
        issues.push({ path: `${path}.end`, message: `Cần lớn hơn start (${start}), đang là ${end}. Một điểm thì khai ở points.` });
      }
      if (label !== undefined) expectText(issues, label, `${path}.label`);
    });
  }
  if (points !== undefined && expectList(issues, points, 'points', { min: 0, max: MAX_ITEMS })) {
    points.forEach((point, index) => {
      const path = `points[${index}]`;
      if (!expectRecord(issues, point, path)) return;
      expectKnownKeys(issues, point, path, ['value', 'label', 'hollow']);
      expectNumber(issues, point.value, `${path}.value`, inside);
      expectFlag(issues, point.hollow, `${path}.hollow`);
      if (point.label !== undefined) expectText(issues, point.label, `${path}.label`);
    });
  }
  return issues;
}

/** Ký hiệu khoảng theo SGK: `[−2; 3)`, `(−∞; 1)`. */
export function intervalNotation({ start, end, startInclusive, endInclusive }: NumberLineInterval): string {
  const from = formatNumberVi(start ?? -Infinity);
  const to = formatNumberVi(end ?? Infinity);
  return `${startInclusive ? '[' : '('}${from}; ${to}${endInclusive ? ']' : ')'}`;
}

const close = (a: number, b: number) => a === b || Math.abs(a - b) <= 5e-3 * Math.max(1, Math.abs(a));

type Ends = Pick<NumberLineInterval, 'start' | 'end' | 'startInclusive' | 'endInclusive'>;

/** `[a; b)`, `(−∞; 1)`; `undefined` khi nhãn không phải ký hiệu khoảng bằng số. */
function readBrackets(text: string): Ends | undefined {
  const match = /^([[(])([^;]+);([^;]+)([\])])$/.exec(text);
  if (!match) return undefined;
  const [start, end] = [parseMathValue(match[2]), parseMathValue(match[3])];
  return start === undefined || end === undefined ? undefined : { start, end, startInclusive: match[1] === '[', endInclusive: match[4] === ']' };
}

/** `x ≥ a`, `b > x`, `a ≤ x < b`; `undefined` khi nhãn không phải bất đẳng thức của x với số. */
function readInequality(text: string): Ends | undefined {
  const parts = text.replace(/⩽/g, '≤').replace(/⩾/g, '≥').replace(/<=/g, '≤').replace(/>=/g, '≥').split(/([<>≤≥])/);
  const sides = parts.filter((_, i) => i % 2 === 0).map((side) => side.trim());
  const signs = parts.filter((_, i) => i % 2 === 1);
  if (signs.length < 1 || signs.length > 2 || sides.filter((side) => side === 'x').length !== 1) return undefined;
  const at = sides.indexOf('x');
  if (signs.length === 2 && at !== 1) return undefined;
  let ends: Ends = {};
  for (const [i, sign] of signs.entries()) {
    const value = parseMathValue(sides[i === at ? i + 1 : i]);
    if (value === undefined) return undefined;
    // Dấu đọc từ trái sang: `a < x` chặn dưới, `x < a` chặn trên.
    const lower = (sign === '<' || sign === '≤') === (i + 1 === at);
    const inclusive = sign === '≤' || sign === '≥';
    ends = lower ? { ...ends, start: value, startInclusive: inclusive } : { ...ends, end: value, endInclusive: inclusive };
  }
  return signs.length === 2 && (ends.start === undefined || ends.end === undefined) ? undefined : ends;
}

const sameEnds = (said: Ends, drawn: Ends) =>
  close(said.start ?? -Infinity, drawn.start ?? -Infinity) &&
  close(said.end ?? Infinity, drawn.end ?? Infinity) &&
  Boolean(said.startInclusive) === Boolean(drawn.startInclusive) &&
  Boolean(said.endInclusive) === Boolean(drawn.endInclusive);

/** Nhãn viết ở dạng khoảng hoặc bất đẳng thức phải nói đúng khoảng được tô. */
const checkIntervalLabels: ScienceRule<NumberLineData>['check'] = ({ intervals = [] }) =>
  intervals.flatMap((interval, index) => {
    // Bỏ tên đứng trước: `S =`, `A:`, `x ∈`.
    const text = toPlainMath(interval.label ?? '')
      .trim()
      .replace(/^(?:\p{Lu}\p{L}*\s*[=:]|x\s*∈)\s*/u, '')
      .replace(/^x\s*∈\s*/, '');
    const path = `intervals[${index}].label`;
    const bracketed = /^[[(](.+)[\])]$/.exec(text);
    if (bracketed && bracketed[1].split(';').length !== 2) {
      return /[,;]/.test(bracketed[1]) ? [{ path, message: 'Hai đầu mút ngăn bằng dấu chấm phẩy, ví dụ "[-2; 3)".' }] : [];
    }
    const said = readBrackets(text) ?? readInequality(text);
    return !said || sameEnds(said, interval)
      ? []
      : [{ path, message: `Nhãn ghi "${toPlainMath(interval.label!)}" nhưng khoảng được tô là ${intervalNotation(interval)}.` }];
  });

/** Nhãn điểm là một số thì phải bằng chính giá trị của điểm. */
const checkPointLabels: ScienceRule<NumberLineData>['check'] = ({ points = [] }) =>
  points.flatMap(({ value, label }, index) => {
    const written = label === undefined ? undefined : parseMathValue(label.replace(/^\s*x\s*=/, ''));
    return written === undefined || close(written, value)
      ? []
      : [{ path: `points[${index}].label`, message: `Nhãn ghi "${toPlainMath(label!)}" nhưng điểm ở ${formatNumberVi(value)}.` }];
  });

/** Số dưới vạch, dải tô và điểm phải nằm trên cùng một thang đều. */
const checkScale: ScienceRule<NumberLineData>['checkDrawing'] = ({ segments, boxes }, { min, max, intervals = [] }) => {
  const axis = segments.find(({ part }) => part === 'scale');
  if (!axis) return [{ path: 'scale', message: 'Không tìm thấy trục.' }];
  const toX = (value: number) => axis.x1 + ((value - min) / (max - min)) * (axis.x2 - axis.x1);
  const bands = segments.filter(({ part }) => part === 'interval');
  return [
    ...boxes
      .filter(({ part }) => part === 'tick-label')
      .flatMap((box, index) => {
        const value = parseMathValue(box.text ?? '');
        return value !== undefined && Math.abs(box.x + box.width / 2 - toX(value)) < 1
          ? []
          : [{ path: `tick-label[${index}]`, message: `Số "${box.text}" không đứng đúng vị trí của nó trên trục.` }];
      }),
    ...(bands.length === intervals.length ? [] : [{ path: 'interval', message: `Cần ${intervals.length} dải, hình có ${bands.length}.` }]),
    ...bands.flatMap((band, index) => {
      const { start, end } = intervals[index] ?? {};
      const from = start === undefined ? band.x1 < axis.x1 : Math.abs(band.x1 - toX(start)) < 1;
      const to = end === undefined ? band.x2 > axis.x2 : Math.abs(band.x2 - toX(end)) < 1;
      return from && to ? [] : [{ path: `interval[${index}]`, message: 'Dải tô không khớp hai đầu mút của khoảng.' }];
    }),
  ];
};

export const numberLineRules: readonly ScienceRule<NumberLineData>[] = [
  { id: 'interval-label', statementVi: 'Nhãn của khoảng, viết bằng ngoặc hay bất đẳng thức, ghi đúng hai đầu mút và đúng ngoặc vuông, tròn.', check: checkIntervalLabels },
  { id: 'point-label', statementVi: 'Nhãn số của điểm bằng giá trị của điểm.', check: checkPointLabels },
  {
    id: 'linear-scale',
    statementVi: 'Vạch chia, dải tô và điểm nằm trên cùng một thang đều.',
    checkDrawing: checkScale,
  },
];
