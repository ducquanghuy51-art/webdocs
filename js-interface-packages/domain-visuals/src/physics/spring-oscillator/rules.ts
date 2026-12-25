import type { ContractIssue } from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import { formatNumberVi } from '../shared/quantity-text.js';
import { PERIOD_TOLERANCE, displacementAt, periodFromLabels } from './model.js';
import type { SpringOscillatorData } from './types.js';

type Rule = ScienceRule<SpringOscillatorData>;

const checkPeriod: Rule['check'] = (data) => {
  const expected = periodFromLabels(data);
  return expected === undefined || Math.abs(expected - data.period) <= PERIOD_TOLERANCE * expected
    ? []
    : [{ path: 'period', message: `Với khối lượng và độ cứng đã ghi, T = 2π√(m/k) = ${formatNumberVi(expected, 3)} s.` }];
};

/** Đo li độ trên lò xo và trên đồ thị theo vạch ±A của từng bên rồi so với phương trình. */
const checkMotion: Rule['checkDrawing'] = ({ segments, boxes }, data) => {
  const of = (part: string) => segments.filter((segment) => segment.part === part);
  const [equilibrium] = of('equilibrium');
  const [, plus] = of('amplitude-mark');
  const [position] = of('position');
  const [now] = of('now');
  const [upper] = of('level');
  const [axis] = of('time-axis');
  const [first] = of('time-mark');
  if (!equilibrium || !plus || !position || !now || !upper || !axis || !first) return [{ path: 'position', message: 'Hình thiếu vật hoặc đồ thị.' }];
  const issues: ContractIssue[] = [];
  const onSpring = (position.x1 - equilibrium.x1) / (plus.x1 - equilibrium.x1);
  const onGraph = (axis.y1 - now.y2) / (axis.y1 - upper.y1);
  if (Math.abs(onSpring - onGraph) > 0.02) issues.push({ path: 'position', message: 'Vị trí vật trên lò xo không khớp điểm đang đánh dấu trên đồ thị.' });
  if (data.time !== undefined && Math.abs(onSpring - displacementAt(data, data.time) / data.amplitude) > 0.02) {
    issues.push({ path: 'position', message: 'Vị trí vật không đúng li độ tại thời điểm đã cho.' });
  }
  const perPeriod = first.x1 - axis.x1;
  const off = of('curve').some(({ x2, y2 }) => {
    const value = Math.cos((2 * Math.PI * (x2 - axis.x1)) / perPeriod);
    return Math.abs(axis.y1 - y2 - value * (axis.y1 - upper.y1)) > 0.6;
  });
  if (off) issues.push({ path: 'curve', message: 'Đường cong không đúng x = A cos(2πt/T).' });
  const slid = data.time !== undefined && data.time > 2 * data.period;
  if (slid && !boxes.some((box) => box.part === 'time-label' && Math.abs(box.x - axis.x1) < 8)) {
    issues.push({ path: 'time-mark', message: 'Trục thời gian không bắt đầu từ 0 nên phải ghi mốc ở gốc.' });
  }
  return issues;
};

export const springOscillatorRules: readonly Rule[] = [
  { id: 'period', statementVi: 'Chu kì của con lắc lò xo là T = 2π√(m/k).', check: checkPeriod },
  {
    id: 'motion',
    statementVi: 'Li độ x = A cos(2πt/T); vị trí vật, điểm đang đánh dấu và đường cong x(t) khớp nhau.',
    checkDrawing: checkMotion,
  },
];
