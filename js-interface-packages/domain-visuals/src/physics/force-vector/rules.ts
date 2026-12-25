import type { ContractIssue } from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { DrawnSegment } from '../../contracts/science.js';
import { formatNumberVi } from '../shared/quantity-text.js';
import { angleBetween, isForce, resultantOf, roleOf, valueOf, vectorsOf } from './model.js';
import type { ForceVectorData, ForceVectorItem } from './types.js';

type Check = NonNullable<ScienceRule<ForceVectorData>['check']>;

const ANGLE_TOLERANCE = 0.5;
const eachVector = (
  data: ForceVectorData,
  check: (vector: ForceVectorItem, path: string) => string | undefined,
  field: keyof ForceVectorItem = 'angleDeg',
): readonly ContractIssue[] =>
  (data.vectors ?? []).flatMap((vector, index) => {
    const path = `vectors[${index}].${field}`;
    const message = check(vector, path);
    return message ? [{ path, message }] : [];
  });

const degrees = (value: number) => `${formatNumberVi(value, 1)}°`;

const checkWeight: Check = (data) =>
  eachVector(data, (vector) =>
    roleOf(vector) === 'weight' && angleBetween(vector.angleDeg, 270) > ANGLE_TOLERANCE
      ? `Trọng lực luôn thẳng đứng hướng xuống: góc phải là 270°, đang là ${degrees(vector.angleDeg)}.`
      : undefined,
  );

const checkContact: Check = (data) => {
  const incline = data.inclineAngleDeg;
  if (incline === undefined) return [];
  return eachVector(data, (vector) => {
    const role = roleOf(vector);
    const off = (target: number) => angleBetween(vector.angleDeg, target) > ANGLE_TOLERANCE;
    if (role === 'normal' && off(90 + incline)) {
      return `Phản lực vuông góc với mặt nghiêng: góc phải là 90° + ${degrees(incline)} = ${degrees(90 + incline)}, đang là ${degrees(vector.angleDeg)}.`;
    }
    if (role === 'friction' && off(incline) && off(180 + incline)) {
      return `Lực ma sát nằm dọc mặt nghiêng: góc phải là ${degrees(incline)} (lên dốc) hoặc ${degrees(180 + incline)} (xuống dốc), đang là ${degrees(vector.angleDeg)}.`;
    }
    return undefined;
  });
};

const toNumber = (text: string | undefined) => {
  const match = /^\s*(\d+)(?:[.,](\d+))?\s*$/.exec(text ?? '');
  return match ? { value: Number(`${match[1]}.${match[2] ?? 0}`), rounding: 0.5 * 10 ** -(match[2]?.length ?? 0) } : undefined;
};

/** Các vectơ cùng đơn vị phải dùng chung một thang: số ghi ra gấp đôi thì mũi tên dài gấp đôi. */
const checkValues: Check = (data) => {
  const vectors = data.vectors ?? [];
  return eachVector(
    data,
    (vector) => {
      const own = toNumber(valueOf(vector));
      const peers = vectors.filter(({ unit }) => unit === vector.unit);
      const reference = peers.reduce((best, item) =>
        (toNumber(valueOf(item))?.value ?? 0) > (toNumber(valueOf(best))?.value ?? 0) ? item : best,
      );
      const top = toNumber(valueOf(reference));
      if (!own || !top || top.value === 0 || reference === vector) return undefined;
      const expected = (own.value * reference.magnitude) / top.value;
      const slack = ((own.rounding / Math.max(own.value, own.rounding)) + top.rounding / top.value + 0.02) * expected;
      return Math.abs(vector.magnitude - expected) > slack
        ? `Mũi tên không cùng thang với số ghi: ${valueOf(vector)!.replace('.', ',')} so với ${valueOf(reference)!.replace('.', ',')} thì độ lớn phải là ${formatNumberVi(expected, 3)}, đang là ${formatNumberVi(vector.magnitude, 3)}.`
        : undefined;
    },
    'magnitude',
  );
};

/** Vật không rời cũng không lún vào mặt nghiêng: tổng các thành phần vuông góc với mặt bằng 0. */
const checkPerpendicular: Check = (data) => {
  const incline = data.inclineAngleDeg;
  const roles = (data.vectors ?? []).map(roleOf);
  if (incline === undefined || !roles.includes('weight') || !roles.includes('normal')) return [];
  // Góc hoặc thang đã sai thì chỉ báo lỗi đó.
  if (checkWeight(data).length + checkContact(data).length + checkValues(data).length > 0) return [];
  const forces = vectorsOf(data).filter(isForce);
  const across = forces.reduce((sum, { magnitude, angleDeg }) => sum + magnitude * Math.sin(((angleDeg - incline) * Math.PI) / 180), 0);
  return Math.abs(across) <= 0.02 * Math.max(...forces.map(({ magnitude }) => magnitude))
    ? []
    : [
        {
          path: 'vectors',
          message: `Theo phương vuông góc với mặt nghiêng các lực phải cân bằng (vật không rời, không lún vào mặt), đang dư ${formatNumberVi(Math.abs(across), 2)} ${across > 0 ? 'hướng ra khỏi mặt' : 'hướng vào mặt'}.`,
        },
      ];
};

/** Định luật II Newton: gia tốc cùng hướng với hợp lực. */
const checkAcceleration: Check = (data) => {
  const resultant = resultantOf(data);
  return eachVector(data, (vector) => {
    if (roleOf(vector) !== 'acceleration') return undefined;
    if (resultant.balanced) return 'Các lực cân bằng nhau nên vật không có gia tốc; kiểm lại độ lớn hoặc góc của các lực.';
    return angleBetween(vector.angleDeg, resultant.angleDeg) > 5
      ? `Gia tốc phải cùng hướng với hợp lực (${degrees((resultant.angleDeg + 360) % 360)}), đang là ${degrees(vector.angleDeg)}.`
      : undefined;
  });
};

const lengthOf = ({ x1, y1, x2, y2 }: DrawnSegment) => Math.hypot(x2 - x1, y2 - y1);
/** Trục y của SVG hướng xuống. */
const headingOf = ({ x1, y1, x2, y2 }: DrawnSegment) => (Math.atan2(y1 - y2, x2 - x1) * 180) / Math.PI;

const checkArrows: ScienceRule<ForceVectorData>['checkDrawing'] = ({ segments }, data) => {
  const vectors = vectorsOf(data);
  const groups = [
    { part: 'force', items: vectors.filter(isForce) },
    { part: 'motion', items: vectors.filter((vector) => !isForce(vector)) },
  ];
  return groups.flatMap(({ part, items }) => {
    const drawn = segments.filter((segment) => segment.part === part);
    if (drawn.length !== items.length) {
      return [{ path: part, message: `Cần ${items.length} mũi tên, hình có ${drawn.length}.` }];
    }
    const top = items.reduce((best, item, index) => (item.magnitude > items[best].magnitude ? index : best), 0);
    return items.flatMap((item, index): ContractIssue[] => {
      const path = `${part}[${index}]`;
      const turn = angleBetween(headingOf(drawn[index]), item.angleDeg);
      const issues: ContractIssue[] = [];
      if (turn > 1) issues.push({ path, message: `Mũi tên lệch ${degrees(turn)} so với góc ghi.` });
      if (item.unit !== items[top].unit) return issues;
      // Đầu mũi tên nhô ra khỏi nét vài px, bằng nhau ở mọi mũi tên.
      const expected = (lengthOf(drawn[top]) * item.magnitude) / items[top].magnitude;
      if (Math.abs(lengthOf(drawn[index]) - expected) > 4) {
        issues.push({ path, message: `Mũi tên dài ${formatNumberVi(lengthOf(drawn[index]), 1)}px, đúng tỉ lệ phải là ${formatNumberVi(expected, 1)}px.` });
      }
      return issues;
    });
  });
};

const checkIncline: ScienceRule<ForceVectorData>['checkDrawing'] = ({ segments }, { inclineAngleDeg }) => {
  if (inclineAngleDeg === undefined) return [];
  const slope = segments.find(({ part }) => part === 'incline');
  if (!slope) return [{ path: 'incline', message: 'Hình chưa vẽ mặt nghiêng.' }];
  return angleBetween(headingOf(slope), inclineAngleDeg) > 0.5
    ? [{ path: 'incline', message: `Mặt nghiêng vẽ ${degrees(headingOf(slope))}, góc ghi là ${degrees(inclineAngleDeg)}.` }]
    : [];
};

export const forceVectorRules: readonly ScienceRule<ForceVectorData>[] = [
  { id: 'weight-down', statementVi: 'Trọng lực thẳng đứng, hướng xuống.', check: checkWeight },
  {
    id: 'contact-forces',
    statementVi: 'Trên mặt nghiêng, phản lực vuông góc với mặt, lực ma sát dọc theo mặt.',
    check: checkContact,
    checkDrawing: checkIncline,
  },
  { id: 'incline-equilibrium', statementVi: 'Trên mặt nghiêng, tổng các lực vuông góc với mặt bằng 0.', check: checkPerpendicular },
  { id: 'value-scale', statementVi: 'Số ghi cạnh mũi tên cùng thang với độ lớn của vectơ.', check: checkValues },
  { id: 'newton-second', statementVi: 'Gia tốc cùng hướng với hợp lực.', check: checkAcceleration },
  { id: 'arrow-scale', statementVi: 'Mũi tên vẽ đúng góc ghi và dài tỉ lệ với độ lớn.', checkDrawing: checkArrows },
];
