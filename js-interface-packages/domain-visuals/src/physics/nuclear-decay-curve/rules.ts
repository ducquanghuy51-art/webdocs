import type { ContractIssue } from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import { MIN_CURVE_POINTS } from '../../contracts/science.js';
import { remainingRatio } from './model.js';
import type { NuclearDecayCurveData } from './types.js';

type Rule = ScienceRule<NuclearDecayCurveData>;

/** Đổi điểm đã vẽ ra (số chu kì, phần còn lại) theo trục, mức N₀ và đường gióng chu kì đầu tiên. */
const checkCurve: Rule['checkDrawing'] = ({ segments }) => {
  const of = (part: string) => segments.filter((segment) => segment.part === part);
  const [axis] = of('time-axis');
  const [top] = of('n0-mark');
  const guides = of('half-life-guide');
  const curve = of('curve');
  if (!axis || !top || guides.length === 0) return [{ path: 'half-life-guide', message: 'Hình thiếu trục hoặc đường gióng chu kì bán rã.' }];
  if (curve.length === 0) return [];
  const left = axis.x1;
  const step = guides[0].x1 - left;
  const full = axis.y1 - top.y1;
  const off = (x: number, y: number) => Math.abs(axis.y1 - y - full * remainingRatio((x - left) / step)) > 0.6;
  const issues: ContractIssue[] = [];
  if (curve.length + 1 < MIN_CURVE_POINTS) issues.push({ path: 'curve', message: `Đường cong cần ít nhất ${MIN_CURVE_POINTS} điểm.` });
  if (curve.some(({ x2, y2 }) => off(x2, y2)) || off(curve[0].x1, curve[0].y1)) {
    issues.push({ path: 'curve', message: 'Đường cong không đúng N = N₀·2^(−t/T).' });
  }
  if (guides.some(({ x1, y1 }, i) => off(x1, y1) || Math.abs(x1 - left - step * (i + 1)) > 0.6)) {
    issues.push({ path: 'half-life-guide', message: 'Đường gióng không đánh dấu đúng N₀/2ᵏ tại kT.' });
  }
  return issues;
};

export const nuclearDecayCurveRules: readonly Rule[] = [
  {
    id: 'decay-law',
    statementVi: 'Số hạt nhân còn lại N = N₀·2^(−t/T): sau mỗi chu kì bán rã T còn một nửa.',
    checkDrawing: checkCurve,
  },
];
