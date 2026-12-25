import type { DomainFieldSpec } from '../../schemas/index.js';
import { expectKnownKeys, expectNumber, expectRecord, expectText, type ContractIssue, type IssueList } from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { DrawnBox } from '../../contracts/science.js';
import { formatNumber } from '../shared/number.js';
import { knownSubstance, samePressure, sameTemperature, writtenCondition } from './constants.js';
import { PHASE_NAMES, expandsOnFreezing, phaseAt, phaseBoundaries, phaseDescribed, phaseNamed, plainFormula } from './model.js';
import type { PhaseDiagramPTData } from './types.js';

export const phaseDiagramPTSchema: readonly DomainFieldSpec[] = [
  { name: 'triplePoint', kind: 'object', required: true },
  { name: 'criticalPoint', kind: 'object', required: true },
  { name: 'meltingTopT', kind: 'number', required: false },
  { name: 'substance', kind: 'string', required: false },
  { name: 'state', kind: 'object', required: false },
];

function validatePoint(issues: IssueList, point: unknown, path: string, margin: number): void {
  if (!expectRecord(issues, point, path)) return;
  expectKnownKeys(issues, point, path, ['t', 'p', 'label']);
  expectNumber(issues, point.t, `${path}.t`, { min: margin, max: 1 - margin });
  expectNumber(issues, point.p, `${path}.p`, { min: margin, max: 1 - margin });
  if (point.label !== undefined) expectText(issues, point.label, `${path}.label`);
}

export function validatePhaseDiagramPT(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, '')) return issues;
  expectKnownKeys(issues, input, '', ['triplePoint', 'criticalPoint', 'meltingTopT', 'substance', 'state']);
  // Hai điểm đặc biệt cách mép ít nhất 5% thì mới còn chỗ cho ba vùng.
  validatePoint(issues, input.triplePoint, 'triplePoint', 0.05);
  validatePoint(issues, input.criticalPoint, 'criticalPoint', 0.05);
  if (input.state !== undefined) validatePoint(issues, input.state, 'state', 0);
  if (input.meltingTopT !== undefined) expectNumber(issues, input.meltingTopT, 'meltingTopT', { min: 0, max: 1 });
  if (input.substance !== undefined) expectText(issues, input.substance, 'substance');
  return issues;
}

const center = (box: DrawnBox) => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 });

export const phaseDiagramPTRules: readonly ScienceRule<PhaseDiagramPTData>[] = [
  {
    id: 'critical-above-triple',
    statementVi: 'Điểm tới hạn có cả nhiệt độ và áp suất cao hơn điểm ba.',
    check: ({ triplePoint, criticalPoint }) =>
      (['t', 'p'] as const).flatMap((axis) =>
        criticalPoint[axis] > triplePoint[axis] + 0.05
          ? []
          : [{ path: `criticalPoint.${axis}`, message: `Phải lớn hơn ${formatNumber(triplePoint[axis] + 0.05)}, tức là cao hơn hẳn điểm ba.` }],
      ),
  },
  {
    id: 'melting-slope-of-substance',
    statementVi: 'Đường nóng chảy của nước dốc âm vì nước đá nhẹ hơn nước lỏng; của CO₂ và hầu hết các chất thì dốc dương.',
    check: ({ triplePoint, criticalPoint, meltingTopT, substance }) => {
      if (meltingTopT === undefined) return [];
      if (meltingTopT >= criticalPoint.t) return [{ path: 'meltingTopT', message: `Phải nhỏ hơn nhiệt độ tới hạn ${formatNumber(criticalPoint.t)}, nếu không vùng lỏng bị mất.` }];
      if (expandsOnFreezing(substance) && meltingTopT >= triplePoint.t) {
        return [{ path: 'meltingTopT', message: `Đường nóng chảy của ${substance} dốc âm: cần giá trị nhỏ hơn ${formatNumber(triplePoint.t)}.` }];
      }
      if (substance && plainFormula(substance).toUpperCase() === 'CO2' && meltingTopT <= triplePoint.t) {
        return [{ path: 'meltingTopT', message: `Đường nóng chảy của CO₂ dốc dương: cần giá trị lớn hơn ${formatNumber(triplePoint.t)}.` }];
      }
      return [];
    },
  },
  {
    id: 'special-point-values',
    statementVi: 'Số ghi ở điểm ba và điểm tới hạn đúng với chất; điểm ba thấp hơn điểm tới hạn cả về nhiệt độ lẫn áp suất.',
    check: ({ substance, triplePoint, criticalPoint }) => {
      const known = knownSubstance(substance);
      const written = { triplePoint: writtenCondition(triplePoint.label), criticalPoint: writtenCondition(criticalPoint.label) };
      const issues: ContractIssue[] = [];
      for (const point of ['triplePoint', 'criticalPoint'] as const) {
        const { t, p } = written[point];
        const real = known?.[point];
        if (real && ((t !== undefined && !sameTemperature(t, real.t)) || (p !== undefined && !samePressure(p, real.p)))) {
          const celsius = formatNumber(real.t - 273.15);
          const bar = formatNumber(real.p / 1e5, 4);
          issues.push({ path: `${point}.label`, message: `Số ghi không đúng với ${substance}: điểm này ở khoảng ${celsius} °C và ${bar} bar.` });
        }
      }
      const { triplePoint: low, criticalPoint: high } = written;
      const reversed = (['t', 'p'] as const).some((axis) => low[axis] !== undefined && high[axis] !== undefined && high[axis]! <= low[axis]!);
      if (!known && reversed) issues.push({ path: 'criticalPoint.label', message: 'Điểm tới hạn phải có nhiệt độ và áp suất cao hơn điểm ba.' });
      return issues;
    },
  },
  {
    id: 'state-in-named-phase',
    statementVi: 'Điểm trạng thái mang tên một pha thì phải nằm trong vùng của pha đó.',
    check: (data) => {
      const named = phaseDescribed(data.state?.label);
      if (!data.state || !named) return [];
      const actual = phaseAt(phaseBoundaries(data), { x: data.state.t, y: data.state.p });
      return actual === named
        ? []
        : [{ path: 'state', message: `Điểm này nằm trong vùng "${PHASE_NAMES[actual]}" nhưng lại mang tên "${data.state.label}".` }];
    },
  },
  {
    id: 'vapor-curve-ends-at-critical-point',
    statementVi: 'Đường hóa hơi đi từ điểm ba và dừng ở điểm tới hạn; nhãn của mỗi vùng nằm trong đúng vùng đó.',
    checkDrawing: ({ boxes, segments }, data) => {
      const [area, triple, critical, curve] = ['plot-area', 'triple-point', 'critical-point', 'vaporization'].map((name) => boxes.find(({ part }) => part === name));
      if (!area || !triple || !critical || !curve) return [{ path: 'vaporization', message: 'Không thấy đủ đường hóa hơi và hai điểm đặc biệt.' }];
      const issues: ContractIssue[] = [];
      const [from, to] = [center(triple), center(critical)];
      if (Math.hypot(curve.x - from.x, curve.y + curve.height - from.y) > 2) issues.push({ path: 'triplePoint', message: 'Trên hình, đường hóa hơi không bắt đầu từ điểm ba.' });
      if (Math.hypot(curve.x + curve.width - to.x, curve.y - to.y) > 2) issues.push({ path: 'criticalPoint', message: 'Trên hình, đường hóa hơi không dừng ở điểm tới hạn.' });
      const melting = segments.find(({ part }) => part === 'melting');
      if (melting && expandsOnFreezing(data.substance) && (melting.x2 - melting.x1) * (melting.y2 - melting.y1) <= 0) {
        issues.push({ path: 'meltingTopT', message: 'Trên hình, đường nóng chảy của nước không dốc âm.' });
      }
      const boundaries = phaseBoundaries(data);
      for (const box of boxes) {
        const named = box.part === 'region-label' ? phaseNamed(box.text) : undefined;
        if (!named) continue;
        const { x, y } = center(box);
        const actual = phaseAt(boundaries, { x: (x - area.x) / area.width, y: (area.y + area.height - y) / area.height });
        if (actual !== named) issues.push({ path: box.part, message: `Nhãn "${box.text}" đang nằm trong vùng "${PHASE_NAMES[actual]}".` });
      }
      return issues;
    },
  },
];
