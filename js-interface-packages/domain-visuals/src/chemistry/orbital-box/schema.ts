import type { DomainFieldSpec } from '../../schemas/index.js';
import {
  expectKnownKeys,
  expectList,
  expectNumber,
  expectOneOf,
  expectRecord,
  type ContractIssue,
  type IssueList,
} from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import {
  ELEMENT_SYMBOLS,
  MAX_ATOMIC_NUMBER,
  NOBLE_GASES,
  SUBSHELL_ORDER,
  chargeText,
  configNotation,
  groundConfig,
  orbitalCount,
  sumElectrons,
  type ElectronConfig,
  type NobleGas,
} from '../shared/elements.js';
import type { OrbitalBoxData, OrbitalBoxItem } from './types.js';

export const orbitalBoxFieldSpecs: readonly DomainFieldSpec[] = [
  { name: 'orbitals', kind: 'array', required: true },
  { name: 'core', kind: 'string', required: false },
  { name: 'atomicNumber', kind: 'number', required: false },
  { name: 'charge', kind: 'number', required: false },
];

export function validateOrbitalBox(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, '')) return issues;
  expectKnownKeys(issues, input, '', ['orbitals', 'core', 'atomicNumber', 'charge']);
  if (expectList(issues, input.orbitals, 'orbitals', { min: 1, max: SUBSHELL_ORDER.length })) {
    input.orbitals.forEach((item, index) => {
      const path = `orbitals[${index}]`;
      if (!expectRecord(issues, item, path)) return;
      expectKnownKeys(issues, item, path, ['subshell', 'boxes']);
      if (!expectOneOf(issues, item.subshell, `${path}.subshell`, SUBSHELL_ORDER)) return;
      const count = orbitalCount(item.subshell);
      if (expectList(issues, item.boxes, `${path}.boxes`, { min: count, max: count })) {
        item.boxes.forEach((box, at) => expectOneOf(issues, box, `${path}.boxes[${at}]`, ['up', 'down', 'both', 'empty']));
      }
    });
  }
  if (input.core !== undefined) expectOneOf(issues, input.core, 'core', Object.keys(NOBLE_GASES));
  if (input.atomicNumber !== undefined) {
    expectNumber(issues, input.atomicNumber, 'atomicNumber', { min: 1, max: MAX_ATOMIC_NUMBER, integer: true });
  }
  if (input.charge !== undefined) {
    if (input.atomicNumber === undefined) issues.push({ path: 'atomicNumber', message: 'Cần Z khi vẽ ion.' });
    const z = typeof input.atomicNumber === 'number' ? input.atomicNumber : MAX_ATOMIC_NUMBER;
    expectNumber(issues, input.charge, 'charge', { min: Math.max(-4, z - MAX_ATOMIC_NUMBER), max: Math.min(8, z - 1), integer: true });
  }
  return issues;
}

export const countElectrons = ({ boxes }: OrbitalBoxItem): number =>
  boxes.reduce((sum, box) => sum + (box === 'both' ? 2 : box === 'empty' ? 0 : 1), 0);

export const countUnpaired = ({ boxes }: OrbitalBoxItem): number =>
  boxes.filter((box) => box === 'up' || box === 'down').length;

const coreConfig = (core: NobleGas | undefined): ElectronConfig => new Map(core ? groundConfig(NOBLE_GASES[core]) : []);
const byShell = (a: string, b: string) => Number(a[0]) - Number(b[0]) || orbitalCount(a) - orbitalCount(b);
const byFilling = (a: string, b: string) => SUBSHELL_ORDER.indexOf(a) - SUBSHELL_ORDER.indexOf(b);

function checkAgainst(data: OrbitalBoxData, atomicNumber: number, charge: number): ContractIssue[] {
  const expected = groundConfig(atomicNumber, charge);
  const core = coreConfig(data.core);
  const name = `${ELEMENT_SYMBOLS[atomicNumber - 1]}${chargeText(charge)}`;
  const issues = data.orbitals.flatMap((orbital, index) => {
    const { subshell } = orbital;
    const drawn = countElectrons(orbital);
    const right = expected.get(subshell) ?? 0;
    return drawn === right
      ? []
      : [{ path: `orbitals[${index}].boxes`, message: `Phân lớp ${subshell} của ${name} có ${right} electron, đang vẽ ${drawn}. Cấu hình đúng: ${configNotation(expected)}.` }];
  });
  const missing = [...expected.keys()].filter((subshell) => !core.has(subshell) && !data.orbitals.some((item) => item.subshell === subshell));
  if (missing.length > 0) {
    issues.push({ path: 'orbitals', message: `${name} còn thiếu phân lớp ${missing.join(', ')}. Cấu hình đúng: ${configNotation(expected)}.` });
  }
  return issues;
}

export const orbitalBoxRules: readonly ScienceRule<OrbitalBoxData>[] = [
  {
    id: 'subshell-order',
    statementVi: 'Mỗi phân lớp xuất hiện một lần, xếp theo thứ tự năng lượng hoặc theo lớp, và không trùng với phần lõi.',
    check: ({ orbitals, core }) => {
      const names = orbitals.map(({ subshell }) => subshell);
      const inside = coreConfig(core);
      const issues = names.flatMap((name, index) => {
        if (names.indexOf(name) !== index) return [{ path: `orbitals[${index}].subshell`, message: `Phân lớp ${name} bị lặp.` }];
        if (inside.has(name)) return [{ path: `orbitals[${index}].subshell`, message: `Phân lớp ${name} đã nằm trong lõi [${core}].` }];
        return [];
      });
      const sorted = [byShell, byFilling].some((order) => names.every((name, index) => index === 0 || order(names[index - 1], name) <= 0));
      return sorted ? issues : [...issues, { path: 'orbitals', message: `Thứ tự ${names.join(', ')} không theo năng lượng (…4s 3d) cũng không theo lớp (…3d 4s).` }];
    },
  },
  {
    id: 'hund-and-pauli',
    statementVi: 'Trong một phân lớp, electron vào từng ô trống trước rồi mới ghép đôi (Hund); các electron độc thân cùng chiều; hai electron chung ô ngược chiều (Pauli).',
    check: ({ orbitals }) =>
      orbitals.flatMap(({ subshell, boxes }, index) => {
        const path = `orbitals[${index}].boxes`;
        const issues: ContractIssue[] = [];
        if (boxes.includes('both') && boxes.includes('empty')) {
          issues.push({ path, message: `Phân lớp ${subshell} còn ô trống mà đã có ô ghép đôi, trái quy tắc Hund.` });
        }
        if (boxes.includes('up') && boxes.includes('down')) {
          issues.push({ path, message: `Các electron độc thân ở ${subshell} phải cùng chiều mũi tên (quy tắc Hund).` });
        }
        return issues;
      }),
  },
  {
    id: 'aufbau',
    statementVi: 'Số electron của từng phân lớp phải đúng cấu hình cơ bản, kể cả ngoại lệ như Cr (3d⁵4s¹) và Cu (3d¹⁰4s¹).',
    check: (data) => {
      const { orbitals, core, atomicNumber, charge = 0 } = data;
      if (atomicNumber !== undefined) return checkAgainst(data, atomicNumber, charge);
      const total = sumElectrons(coreConfig(core)) + orbitals.reduce((sum, item) => sum + countElectrons(item), 0);
      if (total === 0) return [{ path: 'orbitals', message: 'Chưa có electron nào.' }];
      if (core || orbitals.some(({ subshell }) => subshell === '1s')) {
        return total > MAX_ATOMIC_NUMBER ? [{ path: 'orbitals', message: `Đang vẽ ${total} electron, nhiều hơn mọi nguyên tử đã biết.` }] : checkAgainst(data, total, 0);
      }
      // Chỉ trích vài phân lớp ngoài: phải có ít nhất một nguyên tử có đúng các phân lớp đó.
      const exists = ELEMENT_SYMBOLS.some((_, index) => {
        const config = groundConfig(index + 1);
        return orbitals.every((item) => (config.get(item.subshell) ?? 0) === countElectrons(item));
      });
      const drawn = orbitals.map((item) => `${item.subshell}${countElectrons(item)}`).join(' ');
      return exists ? [] : [{ path: 'orbitals', message: `Không nguyên tử nào ở trạng thái cơ bản có ${drawn}. Nếu là ion, ghi thêm atomicNumber và charge.` }];
    },
  },
];
