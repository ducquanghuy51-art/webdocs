import type { ContractIssue } from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import { formatNumberVi } from '../shared/quantity-text.js';
import {
  ANGLE_TOLERANCE,
  isSeriesCircuit,
  keyOf,
  normalizeAngle,
  partsOf,
  phaseTargetOf,
  resultantOf,
  statedAngle,
} from './model.js';
import type { PhasorDiagramData } from './types.js';

type Rule = ScienceRule<PhasorDiagramData>;

/** Đoạn mạch nối tiếp: U_R cùng pha với I, U_L sớm pha 90°, U_C trễ pha 90°. */
const CIRCUIT_ANGLES: Readonly<Record<string, number>> = { UR: 0, UL: 90, UC: -90 };

const checkCircuit: Rule['check'] = (data) =>
  isSeriesCircuit(data)
    ? data.phasors.flatMap(({ label, magnitude, angleDeg }, index) => {
        const expected = CIRCUIT_ANGLES[keyOf(label)];
        return expected === undefined || magnitude === 0 || Math.abs(normalizeAngle(angleDeg - expected)) <= ANGLE_TOLERANCE
          ? []
          : [{ path: `phasors[${index}].angleDeg`, message: `Trong mạch nối tiếp, góc của ${keyOf(label)} so với dòng điện là ${formatNumberVi(expected)}°.` }];
      })
    : [];

const checkSum: Rule['check'] = (data) => {
  const sum = resultantOf(data);
  if (!sum || checkCircuit(data).length > 0) return [];
  const total = sum.terms.map(partsOf).reduce((a, b) => ({ x: a.x + b.x, y: a.y + b.y }), { x: 0, y: 0 });
  const declared = partsOf(data.phasors[sum.index]);
  const scale = Math.max(...data.phasors.map(({ magnitude }) => magnitude));
  if (Math.hypot(total.x - declared.x, total.y - declared.y) <= 0.01 * scale) return [];
  const length = formatNumberVi(Math.hypot(total.x, total.y), 2);
  const angle = formatNumberVi((Math.atan2(total.y, total.x) * 180) / Math.PI, 2);
  return [{ path: `phasors[${sum.index}]`, message: `Vectơ tổng phải có độ lớn ${length} và góc ${angle}°.` }];
};

const checkPhase: Rule['check'] = (data) => {
  if (!data.phaseAngleLabel || checkCircuit(data).length > 0 || checkSum(data).length > 0) return [];
  const target = phaseTargetOf(data);
  if (!target) return [{ path: 'phaseAngleLabel', message: 'Không xác định được cung pha đo tới vectơ nào; đánh dấu resultant cho vectơ đó.' }];
  const stated = statedAngle(data.phaseAngleLabel);
  return !stated || Math.abs(normalizeAngle(target.angleDeg) - stated.value) <= stated.rounding + 0.1
    ? []
    : [{ path: 'phaseAngleLabel', message: `Góc giữa trục chuẩn và vectơ là ${formatNumberVi(normalizeAngle(target.angleDeg), 2)}°.` }];
};

const angleOf = ({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) => (Math.atan2(y1 - y2, x2 - x1) * 180) / Math.PI;

/** Mỗi vectơ vẽ đúng góc, độ dài tỉ lệ với độ lớn (đầu mũi tên làm nét ngắn đi một đoạn như nhau). */
const checkVectors: Rule['checkDrawing'] = ({ segments }, data) => {
  const drawn = segments.filter(({ part }) => part === 'phasor');
  const scaleBase = Math.max(...data.phasors.map(({ magnitude }) => magnitude));
  const pairs: { magnitude: number; length: number }[] = [];
  const issues: ContractIssue[] = [];
  const unused = [...drawn];
  data.phasors.forEach((phasor, index) => {
    if (phasor.magnitude < 0.08 * scaleBase) return;
    const length = (s: (typeof drawn)[number]) => Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
    const same = unused.filter((s) => Math.abs(normalizeAngle(angleOf(s) - phasor.angleDeg)) <= ANGLE_TOLERANCE);
    if (same.length === 0) {
      issues.push({ path: `phasors[${index}]`, message: 'Vectơ vẽ sai góc.' });
      return;
    }
    // Hai vectơ cùng hướng: ghép theo thứ tự độ lớn.
    const rank = data.phasors.filter((other, i) => i < index && Math.abs(normalizeAngle(other.angleDeg - phasor.angleDeg)) <= ANGLE_TOLERANCE).length;
    const sorted = [...same].sort((a, b) => length(b) - length(a));
    const pick = sorted[Math.min(sorted.length - 1, data.phasors.length > 0 ? rank : 0)];
    unused.splice(unused.indexOf(pick), 1);
    pairs.push({ magnitude: phasor.magnitude, length: length(pick) });
  });
  if (pairs.length > 1) {
    const mean = (values: number[]) => values.reduce((a, b) => a + b, 0) / values.length;
    const [m, l] = [mean(pairs.map((p) => p.magnitude)), mean(pairs.map((p) => p.length))];
    const spread = pairs.reduce((sum, p) => sum + (p.magnitude - m) ** 2, 0);
    const slope = spread > 0 ? pairs.reduce((sum, p) => sum + (p.magnitude - m) * (p.length - l), 0) / spread : 0;
    if (pairs.some((p) => Math.abs(p.length - l - slope * (p.magnitude - m)) > 0.6)) {
      issues.push({ path: 'phasors', message: 'Độ dài vectơ không tỉ lệ với độ lớn.' });
    }
  }
  return issues;
};

const checkArc: Rule['checkDrawing'] = ({ segments }, data) => {
  const arc = segments.filter(({ part }) => part === 'phase-arc');
  const target = phaseTargetOf(data);
  const origin = segments.find(({ part }) => part === 'phasor');
  if (arc.length === 0 || !target || !origin) return [];
  const end = arc[arc.length - 1];
  const angle = angleOf({ x1: origin.x1, y1: origin.y1, x2: end.x2, y2: end.y2 });
  return Math.abs(normalizeAngle(angle - target.angleDeg)) <= ANGLE_TOLERANCE
    ? []
    : [{ path: 'phase-arc', message: 'Cung pha không dừng ở vectơ cần đo.' }];
};

export const phasorDiagramRules: readonly Rule[] = [
  { id: 'circuit', statementVi: 'Mạch RLC nối tiếp: U_R cùng pha, U_L sớm pha 90°, U_C trễ pha 90° so với I.', check: checkCircuit },
  { id: 'vector-sum', statementVi: 'Vectơ tổng bằng tổng vectơ của các thành phần.', check: checkSum },
  { id: 'phase-angle', statementVi: 'Góc pha ghi ra đúng bằng góc giữa trục chuẩn và vectơ tổng; cung vẽ đúng góc đó.', check: checkPhase, checkDrawing: checkArc },
  { id: 'vectors', statementVi: 'Mỗi vectơ vẽ đúng góc và dài tỉ lệ với độ lớn, cùng một thang.', checkDrawing: checkVectors },
];
