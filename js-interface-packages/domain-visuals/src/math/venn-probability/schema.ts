import { expectKnownKeys, expectList, expectRecord, expectText, type ContractIssue, type IssueList } from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import { formatNumberVi } from '../shared/math-text.js';
import type { VennProbabilityData } from './types.js';
import { vennNumbers } from './values.js';

export const vennProbabilitySchema: readonly DomainFieldSpec[] = [{ name: 'sets', kind: 'array', required: true }];

export function validateVennProbability(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, '')) return issues;
  expectKnownKeys(issues, input, '', ['sets', 'intersectionLabel', 'universeLabel', 'emphasizeIntersection']);
  if (expectList(issues, input.sets, 'sets', { min: 2, max: 3 })) {
    input.sets.forEach((set, i) => {
      const path = `sets[${i}]`;
      if (!expectRecord(issues, set, path)) return;
      expectKnownKeys(issues, set, path, ['label', 'value']);
      expectText(issues, set.label, `${path}.label`);
      if (set.value !== undefined) expectText(issues, set.value, `${path}.value`);
    });
  }
  for (const name of ['intersectionLabel', 'universeLabel'] as const) if (input[name] !== undefined) expectText(issues, input[name], name);
  if (input.emphasizeIntersection !== undefined && typeof input.emphasizeIntersection !== 'boolean') {
    issues.push({ path: 'emphasizeIntersection', message: 'Chỉ nhận true hoặc false.' });
  }
  return issues;
}

const n = (value: number) => formatNumberVi(value, 4);
const TOLERANCE = 1e-9;

export const vennProbabilityRules: readonly ScienceRule<VennProbabilityData>[] = [
  {
    id: 'values-in-range',
    statementVi: 'Xác suất nằm trong đoạn [0; 1]; số phần tử không âm.',
    check: (data) => {
      const { sets, intersection, probabilities } = vennNumbers(data);
      const all = [...sets.map((value, i) => [value, `sets[${i}].value`] as const), [intersection, 'intersectionLabel'] as const];
      return all.flatMap(([value, path]) =>
        value === undefined || (value >= -TOLERANCE && (!probabilities || value <= 1 + TOLERANCE))
          ? []
          : [{ path, message: probabilities ? `Xác suất ${n(value)} nằm ngoài đoạn [0; 1].` : `Số phần tử không thể âm: ${n(value)}.` }],
      );
    },
  },
  {
    id: 'intersection-not-larger-than-set',
    statementVi: 'Phần giao không lớn hơn bất kỳ biến cố nào chứa nó.',
    check: (data) => {
      const { sets, intersection } = vennNumbers(data);
      if (intersection === undefined) return [];
      const smallest = Math.min(...sets.filter((value): value is number => value !== undefined));
      return intersection <= smallest + TOLERANCE
        ? []
        : [{ path: 'intersectionLabel', message: `Phần giao ${n(intersection)} lớn hơn biến cố nhỏ nhất ${n(smallest)}.` }];
    },
  },
  {
    id: 'no-negative-region',
    statementVi: 'Không miền nào âm: P(A∪B) = P(A) + P(B) − P(A∩B) không vượt quá 1.',
    check: (data) => {
      const { sets, intersection, probabilities } = vennNumbers(data);
      if (!probabilities || intersection === undefined || sets.some((value) => value === undefined)) return [];
      const total = sets.reduce<number>((sum, value) => sum + value!, 0);
      // Ba biến cố: kết cục thuộc cả ba được đếm ba lần, kết cục khác nhiều nhất hai lần.
      const room = sets.length === 2 ? 1 : 2;
      return total - intersection <= room + TOLERANCE
        ? []
        : [
            {
              path: 'intersectionLabel',
              message:
                sets.length === 2
                  ? `P(A∪B) = ${n(total - intersection)} lớn hơn 1, nên phần ngoài hai biến cố bị âm.`
                  : `Ba xác suất cộng lại ${n(total)} không thể có phần giao chỉ ${n(intersection)}: sẽ có miền âm.`,
            },
          ];
    },
  },
  {
    id: 'union-consistent',
    statementVi: 'P(A∪B) ghi trên hình không nhỏ hơn biến cố lớn nhất, không lớn hơn tổng hai biến cố (và 1).',
    check: (data) => {
      const { sets, union, universe, probabilities } = vennNumbers(data);
      const [a, b] = sets;
      if (union === undefined || data.sets.length !== 2 || a === undefined || b === undefined) return [];
      const [low, high] = [Math.max(a, b), Math.min(a + b, probabilities ? 1 : (universe ?? Infinity))];
      return union >= low - TOLERANCE && union <= high + TOLERANCE
        ? []
        : [{ path: 'intersectionLabel', message: `Phần hợp ${n(union)} phải nằm trong đoạn [${n(low)}; ${n(high)}].` }];
    },
  },
  {
    id: 'no-conditional-in-intersection',
    statementVi: 'Chỗ ghi phần giao không ghi xác suất có điều kiện.',
    check: ({ intersectionLabel }) =>
      intersectionLabel !== undefined && /P\s*\([^()]*(?:\||\\mid)/.test(intersectionLabel)
        ? [{ path: 'intersectionLabel', message: 'P(A|B) không phải phần nào của biểu đồ Venn; hãy ghi P(A∩B).' }]
        : [],
  },
  {
    id: 'counts-fit-universe',
    statementVi: 'Số phần tử của các biến cố và của phần hợp không vượt không gian mẫu.',
    check: (data) => {
      const { sets, intersection, universe, probabilities } = vennNumbers(data);
      if (probabilities || universe === undefined) return [];
      const [a, b] = sets;
      const union = data.sets.length === 2 && a !== undefined && b !== undefined && intersection !== undefined ? a + b - intersection : 0;
      const most = Math.max(union, ...sets.filter((value): value is number => value !== undefined));
      return most <= universe + TOLERANCE
        ? []
        : [{ path: 'universeLabel', message: `Các biến cố cần ít nhất ${n(most)} phần tử, không gian mẫu chỉ có ${n(universe)}.` }];
    },
  },
];
