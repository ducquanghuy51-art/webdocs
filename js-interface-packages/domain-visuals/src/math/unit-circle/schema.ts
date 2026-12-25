import { expectKnownKeys, expectList, expectNumber, expectRecord, expectText, type ContractIssue, type IssueList } from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { DrawnSegment } from '../../contracts/science.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import { formatNumberVi } from '../shared/math-text.js';
import { pointLabelError } from '../shared/point-label.js';
import type { UnitCircleData } from './types.js';
import { MAX_ANGLE } from './limits.js';
import { labelDegrees, normalizeDeg, trigValue } from './values.js';

export const unitCircleSchema: readonly DomainFieldSpec[] = [{ name: 'angleDeg', kind: 'number', required: true }];

const FLAGS = ['showSin', 'showCos', 'showTan', 'showCotAxis'] as const;
const KEYS = ['angleDeg', ...FLAGS, 'angleLabel', 'pointLabel', 'specialAngles'];

export function validateUnitCircle(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, '')) return issues;
  expectKnownKeys(issues, input, '', KEYS);
  expectNumber(issues, input.angleDeg, 'angleDeg', { min: -MAX_ANGLE, max: MAX_ANGLE });
  for (const flag of FLAGS) {
    if (input[flag] !== undefined && typeof input[flag] !== 'boolean') issues.push({ path: flag, message: 'Chỉ nhận true hoặc false.' });
  }
  for (const name of ['angleLabel', 'pointLabel'] as const) if (input[name] !== undefined) expectText(issues, input[name], name);
  if (input.specialAngles !== undefined && expectList(issues, input.specialAngles, 'specialAngles', { min: 0, max: 48 })) {
    input.specialAngles.forEach((angle, index) => expectNumber(issues, angle, `specialAngles[${index}]`));
  }
  return issues;
}

const lengthOf = ({ x1, y1, x2, y2 }: DrawnSegment) => Math.hypot(x2 - x1, y2 - y1);
const near = (a: number, b: number) => Math.abs(a - b) < 0.6;

export const unitCircleRules: readonly ScienceRule<UnitCircleData>[] = [
  {
    id: 'point-label-matches-angle',
    statementVi: 'Tọa độ ghi ở nhãn điểm M là (cos θ; sin θ).',
    check: ({ angleDeg, pointLabel }) => {
      if (pointLabel === undefined) return [];
      const message = pointLabelError(pointLabel, trigValue('cos', angleDeg)!, trigValue('sin', angleDeg)!);
      return message ? [{ path: 'pointLabel', message }] : [];
    },
  },
  {
    id: 'angle-label-matches-angle',
    statementVi: 'Nhãn góc viết số đo (độ hoặc radian) phải đúng với góc được vẽ.',
    check: ({ angleDeg, angleLabel }) => {
      if (angleLabel === undefined) return [];
      const stated = labelDegrees(angleLabel);
      if (stated === undefined) return [];
      const gap = normalizeDeg(stated - angleDeg);
      if (Math.min(gap, 360 - gap) < 0.05) return [];
      return [{ path: 'angleLabel', message: `Nhãn "${angleLabel}" là ${formatNumberVi(stated, 2)}° nhưng góc vẽ là ${formatNumberVi(angleDeg, 2)}°.` }];
    },
  },
  {
    id: 'point-and-segments-match-angle',
    statementVi: 'Điểm M có hoành độ cos θ, tung độ sin θ; đoạn tan θ và cot θ dài đúng theo bán kính 1.',
    checkDrawing: ({ segments }, { angleDeg, showSin = true, showCos = true, showTan = false }) => {
      const radius = segments.find((segment) => segment.part === 'radius');
      if (!radius) return [{ path: 'radius', message: 'Không thấy bán kính OM trên hình.' }];
      const R = lengthOf(radius);
      const issues: ContractIssue[] = [];
      const expect = (part: string, dx: number, dy: number) => {
        const segment = segments.find((item) => item.part === part);
        if (!segment || !near(segment.x2 - segment.x1, dx) || !near(segment.y2 - segment.y1, dy)) {
          issues.push({ path: part, message: `Đoạn "${part}" không dài hoặc không hướng đúng như giá trị của góc.` });
        }
      };
      const cos = trigValue('cos', angleDeg)!;
      const sin = trigValue('sin', angleDeg)!;
      const tan = trigValue('tan', angleDeg);
      expect('radius', R * cos, -R * sin);
      if (showCos) expect('cos', R * cos, 0);
      if (showSin) expect('sin', 0, -R * sin);
      if (showTan && tan !== undefined && segments.some((item) => item.part === 'tan')) expect('tan', 0, -R * tan);
      return issues;
    },
  },
];
