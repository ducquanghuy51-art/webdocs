import type { DomainFieldSpec } from '../../schemas/index.js';
import {
  expectKnownKeys,
  expectList,
  expectNumber,
  expectRecord,
  expectText,
  type ContractIssue,
  type IssueList,
} from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { DrawnBox } from '../../contracts/science.js';
import { electronConfigText } from '../shared/chem-notation.js';
import {
  ELEMENT_SYMBOLS,
  MAX_ATOMIC_NUMBER,
  NOBLE_GASES,
  SHELL_NAMES,
  SUBSHELL_ORDER,
  chargeText,
  configNotation,
  groundConfig,
  shellCounts,
  type NobleGas,
} from '../shared/elements.js';
import type { BohrAtomData } from './types.js';

export const bohrAtomFieldSpecs: readonly DomainFieldSpec[] = [
  { name: 'symbol', kind: 'string', required: true },
  { name: 'atomicNumber', kind: 'number', required: true },
  { name: 'shells', kind: 'array', required: true },
  { name: 'charge', kind: 'number', required: false },
  { name: 'condensedNotation', kind: 'string', required: false },
];

export function validateBohrAtom(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, '')) return issues;
  expectKnownKeys(issues, input, '', ['symbol', 'atomicNumber', 'shells', 'charge', 'condensedNotation']);
  expectText(issues, input.symbol, 'symbol');
  const hasNumber = expectNumber(issues, input.atomicNumber, 'atomicNumber', { min: 1, max: MAX_ATOMIC_NUMBER, integer: true });
  if (expectList(issues, input.shells, 'shells', { min: 1, max: SHELL_NAMES.length })) {
    input.shells.forEach((count, index) => expectNumber(issues, count, `shells[${index}]`, { min: 1, max: 32, integer: true }));
  }
  if (input.charge !== undefined) {
    // Ion phải còn ít nhất một electron và không vượt quá cấu hình của nguyên tố cuối bảng.
    const z = hasNumber ? (input.atomicNumber as number) : MAX_ATOMIC_NUMBER;
    expectNumber(issues, input.charge, 'charge', { min: Math.max(-4, z - MAX_ATOMIC_NUMBER), max: Math.min(8, z - 1), integer: true });
  }
  if (input.condensedNotation !== undefined) expectText(issues, input.condensedNotation, 'condensedNotation');
  return issues;
}

/** `[Ne] 3s2` → số electron từng phân lớp; `undefined` khi không đọc được. */
function readNotation(notation: string): Map<string, number> | undefined {
  const text = electronConfigText(notation).replace(/\s+/g, '');
  const match = text.match(/^(?:\[([A-Z][a-z])\])?((?:\d[spdf]\d{1,2}(?=\d[spdf]|$))*)$/);
  if (!match || !text) return undefined;
  const [, core, outer] = match;
  if (core && !(core in NOBLE_GASES)) return undefined;
  const config = new Map(core ? groundConfig(NOBLE_GASES[core as NobleGas]) : []);
  for (const [, subshell, count] of outer.matchAll(/(\d[spdf])(\d{1,2})(?=\d[spdf]|$)/g)) {
    if (config.has(subshell) || !SUBSHELL_ORDER.includes(subshell)) return undefined;
    config.set(subshell, Number(count));
  }
  return config;
}

const speciesName = ({ symbol, charge = 0 }: BohrAtomData) => (charge ? `ion ${symbol}${chargeText(charge)}` : symbol);
const boxCenter = (box: DrawnBox) => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 });

export const bohrAtomRules: readonly ScienceRule<BohrAtomData>[] = [
  {
    id: 'symbol-matches-atomic-number',
    statementVi: 'Ký hiệu nguyên tố phải ứng với số hiệu nguyên tử Z.',
    check: ({ symbol, atomicNumber }) => {
      const expected = ELEMENT_SYMBOLS[atomicNumber - 1];
      return symbol === expected ? [] : [{ path: 'symbol', message: `Nguyên tố có Z = ${atomicNumber} là ${expected}, đang ghi "${symbol}".` }];
    },
  },
  {
    id: 'shells-match-ground-state',
    statementVi: 'Số electron trên từng lớp phải đúng với cấu hình cơ bản tính từ Z và điện tích, kể cả các ngoại lệ như Cr, Cu.',
    check: (data) => {
      const expected = shellCounts(groundConfig(data.atomicNumber, data.charge));
      const issues: ContractIssue[] = [];
      if (data.shells.length !== expected.length) {
        issues.push({ path: 'shells', message: `${speciesName(data)} có ${expected.length} lớp electron (${expected.join(', ')}), đang có ${data.shells.length}.` });
      }
      data.shells.forEach((count, index) => {
        if (expected[index] !== undefined && count !== expected[index]) {
          issues.push({ path: `shells[${index}]`, message: `Lớp ${SHELL_NAMES[index]} của ${speciesName(data)} có ${expected[index]} electron, đang ghi ${count}.` });
        }
      });
      return issues;
    },
  },
  {
    id: 'notation-matches-ground-state',
    statementVi: 'Cấu hình electron viết dưới hình phải là cấu hình của chính nguyên tử hoặc ion đó.',
    check: (data) => {
      if (data.condensedNotation === undefined) return [];
      const expected = configNotation(groundConfig(data.atomicNumber, data.charge));
      const written = readNotation(data.condensedNotation);
      if (written && configNotation(written) === expected) return [];
      return [{ path: 'condensedNotation', message: `Cấu hình đúng của ${speciesName(data)} là ${expected}, đang ghi "${data.condensedNotation}".` }];
    },
  },
  {
    id: 'electrons-on-concentric-shells',
    statementVi: 'Trên hình, mọi electron nằm đúng trên vòng của lớp mình, các vòng đồng tâm với hạt nhân.',
    checkDrawing: ({ boxes }, { shells }) => {
      const nucleus = boxes.find((box) => box.part === 'nucleus');
      if (!nucleus) return [{ path: 'nucleus', message: 'Không thấy hạt nhân trên hình.' }];
      const center = boxCenter(nucleus);
      const radii = boxes.filter((box) => box.part === 'shell').map((box) => box.width / 2).sort((a, b) => a - b);
      const found = radii.map(() => 0);
      for (const box of boxes.filter(({ part }) => part === 'electron')) {
        const { x, y } = boxCenter(box);
        const distance = Math.hypot(x - center.x, y - center.y);
        const ring = radii.findIndex((radius) => Math.abs(radius - distance) < 1);
        if (ring >= 0) found[ring] += 1;
      }
      return shells.flatMap((count, index) =>
        found[index] === count ? [] : [{ path: `shells[${index}]`, message: `Trên hình, lớp ${SHELL_NAMES[index]} có ${found[index] ?? 0} electron thay vì ${count}.` }],
      );
    },
  },
];
