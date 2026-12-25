import type { DomainFieldSpec } from '../../schemas/index.js';
import { expectKnownKeys, expectNumber, expectRecord, expectText, type ContractIssue, type IssueList } from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { EnergyProfileData } from './types.js';

export const energyProfileFieldSpecs: readonly DomainFieldSpec[] = [
  { name: 'reactantsEnergy', kind: 'number', required: true },
  { name: 'activationEnergy', kind: 'number', required: true },
  { name: 'productsEnergy', kind: 'number', required: true },
  { name: 'catalyzedActivationEnergy', kind: 'number', required: false },
  { name: 'unit', kind: 'string', required: false },
  { name: 'reactantsLabel', kind: 'string', required: false },
  { name: 'productsLabel', kind: 'string', required: false },
  { name: 'transitionLabel', kind: 'string', required: false },
  { name: 'activationLabel', kind: 'string', required: false },
  { name: 'deltaHLabel', kind: 'string', required: false },
];

/** Dài hơn mức này thì nhãn không còn chỗ trong hình, kể cả khi xuống hai dòng. */
export const LABEL_LIMITS = {
  unit: 12,
  reactantsLabel: 36,
  productsLabel: 36,
  transitionLabel: 30,
  activationLabel: 24,
  deltaHLabel: 32,
} as const;

export function validateEnergyProfile(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, '')) return issues;
  const numbers = ['reactantsEnergy', 'activationEnergy', 'productsEnergy', 'catalyzedActivationEnergy'];
  expectKnownKeys(issues, input, '', [...numbers, ...Object.keys(LABEL_LIMITS)]);
  for (const name of numbers) {
    if (name !== 'catalyzedActivationEnergy' || input[name] !== undefined) expectNumber(issues, input[name], name);
  }
  for (const [name, limit] of Object.entries(LABEL_LIMITS)) {
    const value = input[name];
    if (value === undefined || !expectText(issues, value, name)) continue;
    const shown = value.replace(/\\[a-zA-Z]+/g, '').replace(/[{}_^\\]/g, '');
    if (shown.length > limit) issues.push({ path: name, message: `Nhãn dài ${shown.length} ký tự, tối đa ${limit}.` });
  }
  return issues;
}

/** Số đứng sau dấu bằng trong nhãn: `ΔH = −53,5 kJ/mol` → −53.5. */
function statedValue(label: string): number | undefined {
  const match = label
    .replace(/\\approx/g, '≈')
    .replace(/\{,\}/g, ',')
    .replace(/\\[,;:! ]/g, ' ')
    .match(/[=≈]\s*([+\-−–]?)\s*(\d+(?:[.,]\d+)?)/);
  if (!match) return undefined;
  const value = Number(match[2].replace(',', '.'));
  return /[-−–]/.test(match[1]) ? -value : value;
}

const differs = (stated: number, actual: number) => Math.abs(stated - actual) > Math.max(Math.abs(actual) * 0.01, 1e-9);
const round = (value: number) => Number(value.toFixed(6));

export const energyProfileRules: readonly ScienceRule<EnergyProfileData>[] = [
  {
    id: 'peak-above-both-ends',
    statementVi: 'Đỉnh ở mức chất đầu cộng Ea và phải cao hơn cả chất đầu lẫn sản phẩm; với phản ứng thu nhiệt, Ea lớn hơn ΔH.',
    check: ({ reactantsEnergy, activationEnergy, productsEnergy }) => {
      const lowest = Math.max(0, productsEnergy - reactantsEnergy);
      return activationEnergy > lowest
        ? []
        : [{ path: 'activationEnergy', message: `Cần lớn hơn ${round(lowest)} để đỉnh cao hơn cả chất đầu và sản phẩm, đang là ${activationEnergy}. Ea tính từ mức chất đầu.` }];
    },
  },
  {
    id: 'catalyst-lowers-barrier',
    statementVi: 'Xúc tác làm giảm Ea nhưng đỉnh mới vẫn cao hơn sản phẩm; ΔH không đổi.',
    check: ({ reactantsEnergy, activationEnergy, productsEnergy, catalyzedActivationEnergy: catalyzed }) => {
      if (catalyzed === undefined) return [];
      const lowest = Math.max(0, productsEnergy - reactantsEnergy);
      return catalyzed > lowest && catalyzed < activationEnergy
        ? []
        : [{ path: 'catalyzedActivationEnergy', message: `Cần lớn hơn ${round(lowest)} và nhỏ hơn ${activationEnergy}, đang là ${catalyzed}. Ea tính từ mức chất đầu.` }];
    },
  },
  {
    id: 'labels-match-data',
    statementVi: 'Con số và dấu trong nhãn Ea, ΔH phải bằng giá trị tính từ các mức năng lượng.',
    check: ({ reactantsEnergy, activationEnergy, productsEnergy, activationLabel, deltaHLabel }) => {
      const issues: ContractIssue[] = [];
      const deltaH = round(productsEnergy - reactantsEnergy);
      const statedEa = activationLabel === undefined ? undefined : statedValue(activationLabel);
      if (statedEa !== undefined && differs(statedEa, activationEnergy)) {
        issues.push({ path: 'activationLabel', message: `Nhãn ghi ${statedEa} nhưng activationEnergy là ${activationEnergy}. Ea tính từ mức chất đầu, không phải mức của đỉnh.` });
      }
      if (deltaHLabel === undefined) return issues;
      const statedDeltaH = statedValue(deltaHLabel);
      if (statedDeltaH !== undefined && differs(statedDeltaH, deltaH)) {
        issues.push({ path: 'deltaHLabel', message: `Nhãn ghi ${statedDeltaH} nhưng productsEnergy − reactantsEnergy = ${deltaH}.` });
      }
      const sign = deltaHLabel.match(/(<|>|\\lt|\\gt)\s*0/)?.[1];
      if (sign && (sign === '<' || sign === '\\lt' ? deltaH >= 0 : deltaH <= 0)) {
        issues.push({ path: 'deltaHLabel', message: `Nhãn ghi ΔH ${sign === '<' || sign === '\\lt' ? '<' : '>'} 0 nhưng productsEnergy − reactantsEnergy = ${deltaH}.` });
      }
      return issues;
    },
  },
  {
    id: 'levels-to-scale',
    statementVi: 'Trên hình, độ cao các mức tỉ lệ đúng với năng lượng: đỉnh cách mức chất đầu đúng bằng Ea, sản phẩm cách đúng bằng ΔH.',
    checkDrawing: ({ segments }, data) => {
      const levelOf = (part: string) => segments.find((segment) => segment.part === part)?.y1;
      const reactants = levelOf('reactants-level');
      const peak = levelOf('peak-level');
      if (reactants === undefined || peak === undefined) return [{ path: 'peak-level', message: 'Không thấy đường gióng mức chất đầu hoặc mức đỉnh.' }];
      const scale = (reactants - peak) / data.activationEnergy;
      const expected = [
        ['products-level', data.productsEnergy - data.reactantsEnergy],
        ...(data.catalyzedActivationEnergy === undefined ? [] : [['catalyzed-peak-level', data.catalyzedActivationEnergy] as const]),
      ] as const;
      return expected.flatMap(([part, above]) => {
        const y = levelOf(part);
        const drawn = y === undefined ? NaN : (reactants - y) / scale;
        return Math.abs(drawn - above) * scale <= 1 ? [] : [{ path: part, message: `Vẽ ở mức ${round(drawn)} so với chất đầu, đúng ra là ${round(above)}.` }];
      });
    },
  },
];
