import type { DomainFieldSpec } from '../../schemas/index.js';
import {
  expectKnownKeys,
  expectList,
  expectNumber,
  expectOneOf,
  expectRecord,
  expectText,
  type ContractIssue,
  type IssueList,
} from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { DrawnBox } from '../../contracts/science.js';
import { markScripts } from '../shared/chem-notation.js';
import { ELEMENT_SYMBOLS } from '../shared/elements.js';
import type { MoleculeAtomNode, MoleculeDiagramData } from './types.js';

export const moleculeDiagramSchema: readonly DomainFieldSpec[] = [
  { name: 'atoms', kind: 'array', required: true },
  { name: 'bonds', kind: 'array', required: true },
];

export const moleculeLimits = { atoms: 24, bondLabel: 12 } as const;

export function validateMoleculeDiagram(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, '')) return issues;
  expectKnownKeys(issues, input, '', ['atoms', 'bonds']);
  if (expectList(issues, input.atoms, 'atoms', { min: 1, max: moleculeLimits.atoms })) {
    input.atoms.forEach((atom, index) => {
      const path = `atoms[${index}]`;
      if (!expectRecord(issues, atom, path)) return;
      expectKnownKeys(issues, atom, path, ['id', 'element', 'x', 'y', 'charge', 'polarity', 'emphasis']);
      expectText(issues, atom.id, `${path}.id`);
      expectText(issues, atom.element, `${path}.element`);
      expectNumber(issues, atom.x, `${path}.x`);
      expectNumber(issues, atom.y, `${path}.y`);
      if (atom.charge !== undefined && !(typeof atom.charge === 'string' && /^\d?[+\-−]$/.test(atom.charge))) {
        issues.push({ path: `${path}.charge`, message: 'Viết điện tích như "+", "−", "2+".' });
      }
      if (atom.polarity !== undefined) expectOneOf(issues, atom.polarity, `${path}.polarity`, ['delta+', 'delta-']);
      if (atom.emphasis !== undefined && typeof atom.emphasis !== 'boolean') issues.push({ path: `${path}.emphasis`, message: 'Chỉ nhận true hoặc false.' });
    });
  }
  if (expectList(issues, input.bonds, 'bonds', { min: 0 })) {
    input.bonds.forEach((bond, index) => {
      const path = `bonds[${index}]`;
      if (!expectRecord(issues, bond, path)) return;
      expectKnownKeys(issues, bond, path, ['id', 'from', 'to', 'order', 'label', 'dashed', 'stereo']);
      if (bond.id !== undefined) expectText(issues, bond.id, `${path}.id`);
      expectText(issues, bond.from, `${path}.from`);
      expectText(issues, bond.to, `${path}.to`);
      if (bond.order !== undefined) expectNumber(issues, bond.order, `${path}.order`, { min: 1, max: 3, integer: true });
      if (bond.dashed !== undefined && typeof bond.dashed !== 'boolean') issues.push({ path: `${path}.dashed`, message: 'Chỉ nhận true hoặc false.' });
      if (bond.stereo !== undefined) expectOneOf(issues, bond.stereo, `${path}.stereo`, ['wedge', 'hash']);
      if (bond.label !== undefined && expectText(issues, bond.label, `${path}.label`) && bond.label.length > moleculeLimits.bondLabel) {
        issues.push({ path: `${path}.label`, message: `Nhãn dài ${bond.label.length} ký tự, tối đa ${moleculeLimits.bondLabel}.` });
      }
    });
  }
  return issues;
}

/** Nhóm thế và phối tử viết tắt, không phải nguyên tố. */
const ABBREVIATIONS = ['R', "R'", 'R′', 'X', 'M', 'L', 'Me', 'Et', 'Bu', 'Ph', 'en', 'ox', 'py'];
const NONMETALS = 'H B C N O F Si P S Cl As Se Br Te I'.split(' ');
/** Số liên kết nhiều nhất khi không mang điện; chỉ kiểm nguyên tố không thể mở rộng lớp vỏ. */
const MAX_BONDS: Readonly<Record<string, number>> = { H: 1, B: 3, C: 4, N: 3, O: 2, F: 1 };

const plainFormula = (element: string) => markScripts(element).replace(/[_{}]/g, '');
const elementsOf = (element: string) => plainFormula(element).match(/[A-Z][a-z]?/g) ?? [];

function isFormula(element: string): boolean {
  const formula = plainFormula(element);
  if (ABBREVIATIONS.includes(formula)) return true;
  return /^(?:[A-Z][a-z]?|\d|[()[\]])+$/.test(formula) && elementsOf(element).every((symbol) => ELEMENT_SYMBOLS.includes(symbol));
}

/** `CH₃` → C đã có 3 liên kết với H; `HO` → O đã có 1. Nhóm phức tạp hơn thì không kiểm hóa trị. */
function centerAtom(element: string): { symbol: string; hydrogens: number } | undefined {
  const formula = plainFormula(element);
  if (ELEMENT_SYMBOLS.includes(formula)) return { symbol: formula, hydrogens: 0 };
  const match = formula.match(/^([A-Z][a-z]?)H(\d?)$/) ?? formula.match(/^H(\d?)([A-Z][a-z]?)$/);
  if (!match) return undefined;
  const [symbol, count] = /^\d?$/.test(match[1]) ? [match[2], match[1]] : [match[1], match[2]];
  return { symbol, hydrogens: count ? Number(count) : 1 };
}

const chargeValue = ({ charge }: MoleculeAtomNode) => (charge ? Number(charge.slice(0, -1) || 1) * (charge.endsWith('+') ? 1 : -1) : 0);

function bondCapacity(symbol: string, charge: number): number {
  if (symbol === 'C') return MAX_BONDS.C - Math.abs(charge);
  return MAX_BONDS[symbol] + (symbol === 'B' || symbol === 'H' ? -charge : charge);
}

/** Độ âm điện theo thang Pauling. */
const ELECTRONEGATIVITY: Readonly<Record<string, number>> = {
  H: 2.2, Li: 0.98, Be: 1.57, B: 2.04, C: 2.55, N: 3.04, O: 3.44, F: 3.98, Na: 0.93, Mg: 1.31, Al: 1.61, Si: 1.9, P: 2.19, S: 2.58, Cl: 3.16,
  K: 0.82, Ca: 1.0, Fe: 1.83, Cu: 1.9, Zn: 1.65, Br: 2.96, I: 2.66,
};

/** Liên kết cộng hóa trị của một đỉnh: nét đứt là liên kết yếu nên không kể. */
const covalentBonds = (atom: MoleculeAtomNode, bonds: MoleculeDiagramData['bonds']) =>
  bonds
    .filter((bond) => !bond.dashed && (bond.from === atom.id || bond.to === atom.id))
    .map((bond) => ({ partner: bond.from === atom.id ? bond.to : bond.from, order: bond.order ?? 1 }));

const centerOf = (box: DrawnBox) => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 });

export const moleculeDiagramRules: readonly ScienceRule<MoleculeDiagramData>[] = [
  {
    id: 'known-elements',
    statementVi: 'Mỗi đỉnh là ký hiệu nguyên tố có thật, nhóm nguyên tử hoặc chữ viết tắt quen dùng (R, Me, Ph…).',
    check: ({ atoms }) =>
      atoms.flatMap(({ element }, index) => (isFormula(element) ? [] : [{ path: `atoms[${index}].element`, message: `"${element}" không phải ký hiệu nguyên tố hay công thức nhóm nguyên tử.` }])),
  },
  {
    id: 'bonds-connect-atoms',
    statementVi: 'Mỗi liên kết nối hai nguyên tử khác nhau có trong hình, mỗi cặp chỉ khai một lần; các nguyên tử không trùng chỗ.',
    check: ({ atoms, bonds }) => {
      const ids = atoms.map(({ id }) => id);
      const pair = ({ from, to }: { from: string; to: string }) => [from, to].sort().join('|');
      const pairs = bonds.map(pair);
      return [
        ...atoms.flatMap((atom, index) => [
          ...(ids.indexOf(atom.id) === index ? [] : [{ path: `atoms[${index}].id`, message: `Mã "${atom.id}" bị trùng.` }]),
          ...(atoms.findIndex(({ x, y }) => x === atom.x && y === atom.y) === index ? [] : [{ path: `atoms[${index}]`, message: 'Nằm trùng vị trí với một nguyên tử khác.' }]),
        ]),
        ...bonds.flatMap((bond, index) => [
          ...(['from', 'to'] as const).flatMap((end) => (ids.includes(bond[end]) ? [] : [{ path: `bonds[${index}].${end}`, message: `Không có nguyên tử "${bond[end]}".` }])),
          ...(bond.from === bond.to ? [{ path: `bonds[${index}]`, message: 'Liên kết phải nối hai nguyên tử khác nhau.' }] : []),
          ...(pairs.indexOf(pairs[index]) === index ? [] : [{ path: `bonds[${index}]`, message: 'Cặp nguyên tử này đã có liên kết; dùng order cho liên kết đôi, ba.' }]),
          ...(bond.stereo && (bond.dashed || (bond.order ?? 1) > 1) ? [{ path: `bonds[${index}].stereo`, message: 'Nét nêm chỉ dùng cho liên kết đơn, không kèm nét đứt.' }] : []),
        ]),
      ];
    },
  },
  {
    id: 'valence-not-exceeded',
    statementVi: 'H, B, C, N, O, F không được có quá số liên kết cho phép, sau khi tính điện tích hình thức.',
    check: ({ atoms, bonds }) =>
      atoms.flatMap((atom, index) => {
        const center = centerAtom(atom.element);
        if (!center || !(center.symbol in MAX_BONDS)) return [];
        // Liên kết yếu và liên kết phối trí với kim loại không chiếm hóa trị.
        const covalent = bonds.filter((bond) => {
          if (bond.dashed || (bond.from !== atom.id && bond.to !== atom.id)) return false;
          const partner = atoms.find(({ id }) => id === (bond.from === atom.id ? bond.to : bond.from));
          return partner !== undefined && elementsOf(partner.element).every((symbol) => NONMETALS.includes(symbol));
        });
        const used = center.hydrogens + covalent.reduce((sum, { order = 1 }) => sum + order, 0);
        const allowed = bondCapacity(center.symbol, chargeValue(atom));
        return used <= allowed
          ? []
          : [{ path: `atoms[${index}]`, message: `${atom.element}${atom.charge ?? ''} ("${atom.id}") có ${used} liên kết, nhiều nhất là ${allowed}. Kiểm lại bậc liên kết hoặc ghi điện tích hình thức.` }];
      }),
  },
  {
    id: 'polarity-in-pairs',
    statementVi: 'Điện tích riêng phần δ+ và δ− luôn đi cùng nhau.',
    check: ({ atoms }) => {
      const signs = new Set(atoms.map(({ polarity }) => polarity).filter(Boolean));
      if (signs.size !== 1) return [];
      return [{ path: `atoms[${atoms.findIndex(({ polarity }) => polarity)}].polarity`, message: `Có ${signs.has('delta+') ? 'δ+' : 'δ−'} mà không có nguyên tử mang điện trái dấu.` }];
    },
  },
  {
    id: 'polarity-follows-electronegativity',
    statementVi: 'Nguyên tử mang δ− phải âm điện hơn nguyên tử liên kết với nó, nguyên tử mang δ+ thì ngược lại.',
    check: ({ atoms, bonds }) =>
      atoms.flatMap((atom, index) => {
        const center = centerAtom(atom.element);
        const own = center && ELECTRONEGATIVITY[center.symbol];
        if (!atom.polarity || !own) return [];
        const partners = covalentBonds(atom, bonds).map(({ partner }) => {
          const other = centerAtom(atoms.find(({ id }) => id === partner)?.element ?? '');
          return other && ELECTRONEGATIVITY[other.symbol];
        });
        if (center.hydrogens > 0) partners.push(ELECTRONEGATIVITY.H);
        // Còn hàng xóm chưa rõ (R, Me…) thì không kết luận.
        if (partners.length === 0 || partners.some((value) => value === undefined)) return [];
        const sign = atom.polarity === 'delta+' ? 1 : -1;
        if (partners.some((value) => sign * (value! - own) > 0)) return [];
        return [{ path: `atoms[${index}].polarity`, message: `${atom.element} ("${atom.id}") không thể mang ${sign > 0 ? 'δ+' : 'δ−'}: không liên kết với nguyên tử nào ${sign > 0 ? 'âm điện hơn' : 'kém âm điện hơn'}.` }];
      }),
  },
  {
    id: 'sp-centres-are-linear',
    statementVi: 'C (và N⁺) có hai liên kết đôi, hoặc một liên kết ba và một liên kết đơn, thì ba nguyên tử thẳng hàng.',
    check: ({ atoms, bonds }) =>
      atoms.flatMap((atom, index) => {
        const center = centerAtom(atom.element);
        if (!center || center.hydrogens > 0 || !(center.symbol === 'C' ? !atom.charge : center.symbol === 'N' && chargeValue(atom) === 1)) return [];
        const joined = covalentBonds(atom, bonds);
        if (joined.length !== 2 || joined[0].order + joined[1].order !== 4) return [];
        const [a, b] = joined.map(({ partner }) => atoms.find(({ id }) => id === partner));
        if (!a || !b) return [];
        const turn = Math.atan2(a.y - atom.y, a.x - atom.x) - Math.atan2(b.y - atom.y, b.x - atom.x);
        const angle = (Math.acos(Math.max(-1, Math.min(1, Math.cos(turn)))) * 180) / Math.PI;
        return angle >= 175 ? [] : [{ path: `atoms[${index}]`, message: `Góc liên kết tại "${atom.id}" là ${Math.round(angle)}°, đúng ra là 180° (lai hóa sp).` }];
      }),
  },
  {
    id: 'atoms-do-not-overlap',
    statementVi: 'Trên hình, các nguyên tử không chồng lên nhau.',
    checkDrawing: ({ boxes }, { atoms }) => {
      const drawn = boxes.filter(({ part }) => part === 'atom');
      return drawn.flatMap((box, index) => {
        const near = drawn.findIndex((other, at) => at < index && Math.hypot(centerOf(box).x - centerOf(other).x, centerOf(box).y - centerOf(other).y) < (box.width + other.width) / 2);
        return near < 0 ? [] : [{ path: `atoms[${index}]`, message: `"${atoms[index].id}" chồng lên "${atoms[near].id}"; tăng width, height hoặc giãn tọa độ.` }];
      });
    },
  },
  {
    id: 'angles-kept',
    statementVi: 'Góc giữa các liên kết trên hình đúng bằng góc trong tọa độ đã nhập.',
    checkDrawing: ({ boxes }, { atoms }) => {
      const drawn = boxes.filter(({ part }) => part === 'atom').map(centerOf);
      if (drawn.length !== atoms.length) return [{ path: 'atoms', message: `Hình có ${drawn.length} nguyên tử thay vì ${atoms.length}.` }];
      if (atoms.length < 2) return [];
      // Phép biến đổi giữ góc khi mọi đoạn nối dài ra cùng một tỉ lệ và giữ nguyên hướng.
      const [a, b] = atoms;
      const factor = Math.hypot(drawn[1].x - drawn[0].x, drawn[1].y - drawn[0].y) / Math.hypot(b.x - a.x, b.y - a.y);
      return atoms.flatMap((atom, index) => {
        const off = Math.hypot(drawn[index].x - drawn[0].x - (atom.x - a.x) * factor, drawn[index].y - drawn[0].y - (atom.y - a.y) * factor);
        return off <= 1 ? [] : [{ path: `atoms[${index}]`, message: `"${atom.id}" lệch ${off.toFixed(1)}px so với tọa độ đã nhập nên góc liên kết sai.` }];
      });
    },
  },
];
