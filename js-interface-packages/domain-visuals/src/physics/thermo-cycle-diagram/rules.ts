import type { ContractIssue } from '../../contracts/checks.js';
import { MIN_CURVE_POINTS } from '../../contracts/science.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import { formatNumberVi } from '../shared/quantity-text.js';
import { PROCESS_NAMES, cycleWork, legsOf, misnamedCycle, mismatchOf, otherGammaLegs, pressureAt } from './model.js';
import type { ThermoCycleDiagramData } from './types.js';

type Rule = ScienceRule<ThermoCycleDiagramData>;

const checkProcesses: Rule['check'] = (data) => {
  const issues = legsOf(data).flatMap((leg, index) => {
    const message = mismatchOf(leg);
    return message ? [{ path: `states[${index}].nextProcess`, message }] : [];
  });
  if (issues.length > 0) return issues;
  return otherGammaLegs(data).map(({ index, gamma }) => ({
    path: `states[${index}].nextProcess`,
    message: `Cùng một khối khí chỉ có một γ: quá trình đoạn nhiệt trước cho γ = ${formatNumberVi(gamma, 2)}, trạng thái cuối của quá trình này không khớp γ đó.`,
  }));
};

const checkName: Rule['check'] = (data) => {
  const message = misnamedCycle(data);
  return message ? [{ path: 'cycleLabel', message }] : [];
};

const extent = (values: readonly number[]) => ({ min: Math.min(...values), max: Math.max(...values) });

const checkArea: Rule['check'] = (data) => {
  if (legsOf(data).some(mismatchOf)) return [];
  const [v, p] = [extent(data.states.map(({ volume }) => volume)), extent(data.states.map(({ pressure }) => pressure))];
  const frame = (v.max - v.min) * (p.max - p.min);
  return frame > 0 && Math.abs(cycleWork(data)) > 0.01 * frame
    ? []
    : [{ path: 'states', message: 'Các trạng thái không bao quanh một diện tích nào nên chưa thành chu trình: công bằng 0.' }];
};

/** Quy các điểm đã vẽ về (V, P) rồi so với phương trình của từng quá trình. */
const checkCurves: Rule['checkDrawing'] = ({ segments }, data) => {
  const drawn = segments.filter(({ part }) => part === 'process');
  if (drawn.length === 0) return [{ path: 'process', message: 'Hình chưa vẽ quá trình nào.' }];
  // Mọi quá trình đều đơn điệu, nên biên của nét vẽ trùng với biên của các trạng thái.
  const [v, p] = [extent(data.states.map(({ volume }) => volume)), extent(data.states.map(({ pressure }) => pressure))];
  const [x, y] = [extent(drawn.flatMap(({ x1, x2 }) => [x1, x2])), extent(drawn.flatMap(({ y1, y2 }) => [y1, y2]))];
  const toX = (volume: number) => x.min + ((volume - v.min) / (v.max - v.min)) * (x.max - x.min);
  const toY = (pressure: number) => y.max - ((pressure - p.min) / (p.max - p.min)) * (y.max - y.min);
  const issues: ContractIssue[] = [];
  let cursor = 0;
  legsOf(data).forEach((leg, index) => {
    const path = `process[${index}]`;
    const [endX, endY] = [toX(leg.to.volume), toY(leg.to.pressure)];
    let points = 1;
    let worst = 0;
    while (cursor < drawn.length) {
      const { x2, y2 } = drawn[cursor];
      cursor += 1;
      points += 1;
      const arrived = Math.hypot(x2 - endX, y2 - endY) < 0.5;
      if (arrived) break;
      const volume = v.min + ((x2 - x.min) / (x.max - x.min)) * (v.max - v.min);
      worst = Math.max(worst, leg.kind === 'isochoric' ? Math.abs(x2 - endX) : Math.abs(toY(pressureAt(leg, volume)) - y2));
    }
    if (leg.exponent !== undefined && points < MIN_CURVE_POINTS) {
      issues.push({ path, message: `Quá trình ${PROCESS_NAMES[leg.kind]} là đường cong, cần ít nhất ${MIN_CURVE_POINTS} điểm, đang có ${points}.` });
    }
    if (worst > 1) issues.push({ path, message: `Đường vẽ lệch phương trình ${PROCESS_NAMES[leg.kind]} ${worst.toFixed(1).replace('.', ',')}px.` });
  });
  if (cursor < drawn.length) issues.push({ path: 'process', message: 'Chu trình không khép kín đúng thứ tự trạng thái.' });
  return issues;
};

/** Cùng chiều kim đồng hồ trên đồ thị P–V thì khí sinh công; ngược chiều thì khí nhận công. */
const checkWork: Rule['checkDrawing'] = ({ segments, boxes }, data) => {
  const drawn = segments.filter(({ part }) => part === 'process');
  // Trục y của SVG hướng xuống nên tổng này dương khi đi cùng chiều kim đồng hồ.
  const turn = drawn.reduce((sum, { x1, y1, x2, y2 }) => sum + (x1 * y2 - x2 * y1), 0);
  const work = cycleWork(data);
  if (Math.sign(turn) !== Math.sign(work)) return [{ path: 'process', message: 'Chiều chu trình trên hình không khớp thứ tự trạng thái.' }];
  const issues: ContractIssue[] = [];
  const label = boxes.find(({ part }) => part === 'work')?.text;
  if (label !== undefined && label.includes('>') !== work > 0) {
    issues.push({ path: 'work', message: `Khí ${work > 0 ? 'sinh' : 'nhận'} công nên phải ghi W ${work > 0 ? '>' : '<'} 0.` });
  }
  const legs = legsOf(data);
  const arrows = segments.filter(({ part }) => part === 'direction');
  if (arrows.length > legs.length) issues.push({ path: 'direction', message: 'Mỗi quá trình chỉ có một mũi tên chiều.' });
  for (const arrow of arrows) {
    const [mx, my] = [(arrow.x1 + arrow.x2) / 2, (arrow.y1 + arrow.y2) / 2];
    const nearest = drawn.reduce((best, segment) => {
      const distance = ({ x1, y1, x2, y2 }: typeof segment) => {
        const [dx, dy] = [x2 - x1, y2 - y1];
        const t = Math.min(1, Math.max(0, ((mx - x1) * dx + (my - y1) * dy) / (dx * dx + dy * dy || 1)));
        return Math.hypot(x1 + dx * t - mx, y1 + dy * t - my);
      };
      return distance(segment) < distance(best) ? segment : best;
    });
    const along = (arrow.x2 - arrow.x1) * (nearest.x2 - nearest.x1) + (arrow.y2 - arrow.y1) * (nearest.y2 - nearest.y1);
    if (along <= 0) issues.push({ path: 'direction', message: 'Mũi tên ngược chiều chu trình.' });
  }
  return issues;
};

export const thermoCycleDiagramRules: readonly Rule[] = [
  {
    id: 'process-law',
    statementVi: 'Đẳng áp giữ P, đẳng tích giữ V, đẳng nhiệt giữ PV, đoạn nhiệt giữ PV^γ; đường cong vẽ đúng phương trình.',
    check: checkProcesses,
    checkDrawing: checkCurves,
  },
  { id: 'named-cycle', statementVi: 'Tên chu trình (Carnot, Otto, Diesel…) đúng với các quá trình tạo nên nó.', check: checkName },
  {
    id: 'cycle-work',
    statementVi: 'Chu trình bao quanh một diện tích bằng độ lớn của công; cùng chiều kim đồng hồ thì khí sinh công (W > 0).',
    check: checkArea,
    checkDrawing: checkWork,
  },
];
