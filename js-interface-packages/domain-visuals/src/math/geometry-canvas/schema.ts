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
import { angleDegrees, pointsById } from './model.js';
import type { GeometryCanvasData } from './types.js';

export const geometryCanvasSchema: readonly DomainFieldSpec[] = [{ name: 'points', kind: 'array', required: true }];

export const MAX_POINTS = 20;

export function validateGeometryCanvas(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', ['points', 'segments', 'circles', 'polygons', 'angles']);
  const { points, circles } = input;
  const ids: string[] = [];
  if (expectList(issues, points, 'points', { min: 0, max: MAX_POINTS })) {
    points.forEach((point, index) => {
      const path = `points[${index}]`;
      if (!expectRecord(issues, point, path)) return;
      expectKnownKeys(issues, point, path, ['id', 'x', 'y', 'label']);
      if (expectText(issues, point.id, `${path}.id`)) {
        if (ids.includes(point.id)) issues.push({ path: `${path}.id`, message: `Đã có điểm "${point.id}".` });
        ids.push(point.id);
      }
      expectNumber(issues, point.x, `${path}.x`);
      expectNumber(issues, point.y, `${path}.y`);
      if (point.label !== undefined) expectText(issues, point.label, `${path}.label`);
    });
    if (points.length === 0 && !(Array.isArray(circles) && circles.length > 0)) {
      issues.push({ path: 'points', message: 'Cần ít nhất một điểm hoặc một đường tròn.' });
    }
  }

  const expectRefs = (refs: readonly unknown[], paths: readonly string[]) => {
    refs.forEach((ref, i) => {
      if (!expectText(issues, ref, paths[i])) return;
      if (!ids.includes(ref)) issues.push({ path: paths[i], message: `Không có điểm "${ref}".` });
      else if (refs.indexOf(ref) !== i) issues.push({ path: paths[i], message: `Điểm "${ref}" bị lặp.` });
    });
  };
  const eachRecord = (name: string, keys: readonly string[], check: (item: Readonly<Record<string, unknown>>, path: string) => void) => {
    const list = input[name];
    if (list === undefined || !expectList(issues, list, name, { min: 0, max: 40 })) return;
    list.forEach((item, index) => {
      const path = `${name}[${index}]`;
      if (!expectRecord(issues, item, path)) return;
      expectKnownKeys(issues, item, path, keys);
      check(item, path);
    });
  };
  eachRecord('segments', ['from', 'to', 'dashed', 'label'], ({ from, to, dashed, label }, path) => {
    expectRefs([from, to], [`${path}.from`, `${path}.to`]);
    if (dashed !== undefined && typeof dashed !== 'boolean') issues.push({ path: `${path}.dashed`, message: 'Chỉ nhận true hoặc false.' });
    if (label !== undefined) expectText(issues, label, `${path}.label`);
  });
  eachRecord('circles', ['cx', 'cy', 'r'], ({ cx, cy, r }, path) => {
    expectNumber(issues, cx, `${path}.cx`);
    expectNumber(issues, cy, `${path}.cy`);
    if (expectNumber(issues, r, `${path}.r`) && r <= 0) issues.push({ path: `${path}.r`, message: `Bán kính phải dương, đang là ${r}.` });
  });
  eachRecord('polygons', ['points'], ({ points: corners }, path) => {
    if (expectList(issues, corners, `${path}.points`, { min: 3 })) expectRefs(corners, corners.map((_, i) => `${path}.points[${i}]`));
  });
  eachRecord('angles', ['from', 'at', 'to', 'label'], ({ from, at, to, label }, path) => {
    expectRefs([from, at, to], [`${path}.from`, `${path}.at`, `${path}.to`]);
    if (label !== undefined) expectText(issues, label, `${path}.label`);
  });
  return issues;
}

const checkDistinct: ScienceRule<GeometryCanvasData>['check'] = ({ points }) =>
  points.flatMap((point, index) => {
    const twin = points.slice(0, index).find(({ x, y }) => x === point.x && y === point.y);
    return twin ? [{ path: `points[${index}]`, message: `Điểm "${point.id}" trùng vị trí với "${twin.id}".` }] : [];
  });

const valueAfterEquals = (label: string | undefined) => (label === undefined ? undefined : parseMathValue(label.slice(label.lastIndexOf('=') + 1)));

/** Đơn vị độ dài và số mét của nó. `m`, `đơn vị` viết tách khỏi số để không lẫn với tham số `2m`. */
const UNITS: Readonly<Record<string, number>> = { mm: 0.001, cm: 0.01, dm: 0.1, m: 1, km: 1000 };
const UNIT = /(?:\s*(mm|cm|dm|km)|(?:\s+|(?<=\})\s*)(m)|\s*(đơn vị(?: độ dài)?|đvđd|đvdd))\s*$/u;

/** `AB = 5\\,\\text{cm}` → 5 kèm đơn vị cm. `undefined` khi nhãn không phải một độ dài bằng số. */
function readLength(label: string | undefined): { readonly value: number; readonly unit?: string } | undefined {
  if (label === undefined) return undefined;
  const bare = label
    .normalize('NFC')
    .replace(/\\[,;: !]|~/g, ' ')
    .replace(/\\(?:text|mathrm)\s*\{\s*([^{}]*?)\s*\}/g, ' $1');
  const unit = UNIT.exec(bare);
  const value = valueAfterEquals(unit ? bare.slice(0, unit.index) : bare);
  return value === undefined ? undefined : { value, unit: unit?.[1] ?? unit?.[2] };
}

/** Độ dài ghi trên các đoạn phải cùng tỉ lệ với hình, sau khi đổi về cùng đơn vị. */
const checkLengths: ScienceRule<GeometryCanvasData>['check'] = ({ points, segments = [] }) => {
  const byId = pointsById(points);
  const read = segments.flatMap(({ from, to, label }, index) => {
    const found = readLength(label);
    if (!found) return [];
    const [a, b] = [byId.get(from)!, byId.get(to)!];
    return [{ index, label: label!, length: Math.hypot(b.x - a.x, b.y - a.y), ...found }];
  });
  // Số không ghi đơn vị được hiểu theo đơn vị ghi đầu tiên trên hình.
  const common = read.find(({ unit }) => unit)?.unit;
  const scales = read.map((item) => ({ ...item, value: common ? (item.value * UNITS[item.unit ?? common]) / UNITS[common] : item.value }));
  const [first] = scales;
  return scales.flatMap(({ index, label, length, value }) => {
    const expected = (first.value / first.length) * length;
    return Math.abs(value - expected) <= expected * 0.01
      ? []
      : [
          {
            path: `segments[${index}].label`,
            message: `Đoạn này ghi ${toPlainMath(label)}, nhưng theo tỉ lệ của hình phải là ${formatNumberVi(expected, 3)}${common ? ` ${common}` : ''}.`,
          },
        ];
  });
};

/** Số đo ghi ở góc phải bằng góc tính từ tọa độ. */
const checkAngles: ScienceRule<GeometryCanvasData>['check'] = ({ points, angles = [] }) => {
  const byId = pointsById(points);
  return angles.flatMap((angle, index): readonly ContractIssue[] => {
    const degrees = angleDegrees(angle, byId);
    if (degrees < 1) return [{ path: `angles[${index}]`, message: 'Hai cạnh của góc trùng nhau nên không đánh dấu được.' }];
    const text = angle.label && toPlainMath(angle.label);
    if (!text || !/(?:°|\^∘|\^\{?\\circ\}?)\s*$/.test(text)) return [];
    const value = valueAfterEquals(text.replace(/(?:°|\^∘|\^\{?\\circ\}?)\s*$/, ''));
    return value === undefined || Math.abs(value - degrees) <= 0.6
      ? []
      : [{ path: `angles[${index}].label`, message: `Góc ghi ${text}, nhưng tính từ tọa độ là ${formatNumberVi(degrees, 1)}°.` }];
  });
};

/** Hình không bị kéo giãn: mỗi đoạn giữ đúng phương của nó. */
const checkShape: ScienceRule<GeometryCanvasData>['checkDrawing'] = ({ segments }, { points, segments: wanted = [] }) => {
  const byId = pointsById(points);
  const drawn = segments.filter(({ part }) => part === 'segment');
  if (drawn.length !== wanted.length) return [{ path: 'segment', message: `Cần ${wanted.length} đoạn, hình có ${drawn.length}.` }];
  return drawn.flatMap(({ x1, y1, x2, y2 }, index) => {
    const [a, b] = [byId.get(wanted[index].from)!, byId.get(wanted[index].to)!];
    const turn = Math.atan2(y1 - y2, x2 - x1) - Math.atan2(b.y - a.y, b.x - a.x);
    return Math.cos(turn) > 0.99999 ? [] : [{ path: `segment[${index}]`, message: 'Đoạn thẳng bị lệch phương so với tọa độ.' }];
  });
};

export const geometryCanvasRules: readonly ScienceRule<GeometryCanvasData>[] = [
  { id: 'distinct-points', statementVi: 'Hai điểm khác tên nằm ở hai vị trí khác nhau.', check: checkDistinct },
  { id: 'lengths', statementVi: 'Độ dài ghi trên các đoạn cùng một tỉ lệ với hình.', check: checkLengths },
  { id: 'angles', statementVi: 'Số đo góc ghi trên hình bằng góc tính từ tọa độ.', check: checkAngles },
  { id: 'isotropic', statementVi: 'Hai trục cùng một tỉ lệ, hình không bị kéo giãn.', checkDrawing: checkShape },
];
