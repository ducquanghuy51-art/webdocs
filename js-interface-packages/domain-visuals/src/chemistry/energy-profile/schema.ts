import type { DomainFieldSpec } from '../../schemas/index.js';
import { expectKnownKeys, expectNumber, expectRecord, expectText, type ContractIssue, type IssueList } from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import { comparableComposition, imbalance } from '../shared/composition.js';
import type { EnergyProfileData } from './types.js';

export const energyProfileSchema: readonly DomainFieldSpec[] = [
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
export const labelLimits = {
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
  expectKnownKeys(issues, input, '', [...numbers, ...Object.keys(labelLimits)]);
  for (const name of numbers) {
    if (name !== 'catalyzedActivationEnergy' || input[name] !== undefined) expectNumber(issues, input[name], name);
  }
  for (const [name, limit] of Object.entries(labelLimits)) {
    const value = input[name];
    if (value === undefined || !expectText(issues, value, name)) continue;
    const shown = value.replace(/\\[a-zA-Z]+/g, '').replace(/[{}_^\\]/g, '');
    if (shown.length > limit) issues.push({ path: name, message: `Nhãn dài ${shown.length} ký tự, tối đa ${limit}.` });
  }
  return issues;
}

/** Số người soạn ghi trong nhãn: sau dấu `=`, `≈`, `:`, hoặc đứng ngay trước đơn vị năng lượng. */
function statedValue(label: string): number | undefined {
  const plain = label
    .replace(/\\approx/g, '≈')
    .replace(/\{,\}/g, ',')
    .replace(/\\(?:text|mathrm)\{([^{}]*)\}/g, '$1')
    .replace(/\\[,;:! ]/g, ' ');
  const number = String.raw`([+\-−–]?)\s*(\d+(?:[.,]\d+)?)`;
  const match = plain.match(new RegExp(String.raw`[=≈:]\s*${number}`)) ?? plain.match(new RegExp(String.raw`${number}\s*(?:kcal|kJ|MJ|eV|J)(?![A-Za-z])`));
  if (!match) return undefined;
  const value = Number(match[2].replace(',', '.'));
  return /[-−–]/.test(match[1]) ? -value : value;
}

/** Đơn vị năng lượng viết trong chuỗi, không kể phần "/mol". */
const energyUnit = (text: string | undefined): string | undefined => text?.match(/(?:^|[^A-Za-z])(kcal|kJ|MJ|eV|J)(?![A-Za-z])/)?.[1];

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
    id: 'species-conserved',
    statementVi: 'Chất đầu, trạng thái chuyển tiếp và sản phẩm có cùng số nguyên tử mỗi nguyên tố và cùng điện tích.',
    check: ({ reactantsLabel, transitionLabel, productsLabel }) => {
      // Nhãn đỉnh chỉ là công thức khi viết trong ngoặc vuông, ví dụ "[HO···CH₃···Br]⁻‡".
      const written = { reactantsLabel, transitionLabel: transitionLabel?.startsWith('[') ? transitionLabel : undefined, productsLabel };
      const known = Object.entries(written).flatMap(([path, label]) => {
        const composition = comparableComposition(label);
        return composition ? [{ path, composition }] : [];
      });
      return known.slice(1).flatMap(({ path, composition }) => {
        const off = imbalance(known[0].composition, composition);
        return off ? [{ path, message: `Không bảo toàn so với ${known[0].path}: ${off}.` }] : [];
      });
    },
  },
  {
    id: 'labels-match-data',
    statementVi: 'Con số, dấu, đơn vị và chữ "tỏa nhiệt", "thu nhiệt" trong nhãn Ea, ΔH phải khớp các mức năng lượng.',
    check: ({ reactantsEnergy, activationEnergy, productsEnergy, activationLabel, deltaHLabel, unit }) => {
      const issues: ContractIssue[] = [];
      const deltaH = round(productsEnergy - reactantsEnergy);
      const statedEa = activationLabel === undefined ? undefined : statedValue(activationLabel);
      if (statedEa !== undefined && differs(statedEa, activationEnergy)) {
        issues.push({ path: 'activationLabel', message: `Nhãn ghi ${statedEa} nhưng activationEnergy là ${activationEnergy}. Ea tính từ mức chất đầu, không phải mức của đỉnh.` });
      }
      const expectedUnit = energyUnit(unit);
      for (const [path, label] of Object.entries({ activationLabel, deltaHLabel })) {
        const written = energyUnit(label);
        if (expectedUnit && written && written !== expectedUnit) issues.push({ path, message: `Nhãn ghi đơn vị ${written} nhưng hình dùng ${unit}.` });
      }
      if (deltaHLabel === undefined) return issues;
      const words = deltaHLabel.normalize('NFC');
      const claimed = /thu nhiệt/i.test(words) ? 'thu nhiệt' : /(?:tỏa|toả) nhiệt/i.test(words) ? 'tỏa nhiệt' : undefined;
      if (claimed && (claimed === 'thu nhiệt' ? deltaH <= 0 : deltaH >= 0)) {
        issues.push({ path: 'deltaHLabel', message: `Nhãn ghi "${claimed}" nhưng productsEnergy − reactantsEnergy = ${deltaH}.` });
      }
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
