import type { ContractIssue } from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import { formatNumberVi, parseQuantity, plainText } from '../shared/quantity-text.js';
import {
  HALF_WIDTH,
  KIND_NAMES,
  KIND_UNITS,
  MAX_SCALE,
  MAX_SIDE_CHARS,
  UNSTEADY_TEXT,
  alternatingLimit,
  isInstantaneous,
  isOpen,
  isSource,
  measureOf,
  seriesCurrent,
  sidesOf,
  statedCurrent,
  unsteadyCause,
} from './model.js';
import type { ElectricCircuitData } from './types.js';

type Rule = ScienceRule<ElectricCircuitData>;

const WIDEST_SYMBOL = 2 * Math.max(...Object.values(HALF_WIDTH)) * MAX_SCALE;

const checkComplete: Rule['check'] = ({ elements }) => {
  const issues: ContractIssue[] = [];
  if (!elements.some(isSource)) issues.push({ path: 'elements', message: 'Mạch chưa có nguồn điện nên không có dòng điện.' });
  if (elements.every((element) => isSource(element) || element.kind === 'switch')) {
    issues.push({ path: 'elements', message: 'Mạch chỉ có nguồn và dây dẫn là đoản mạch; cần ít nhất một điện trở, tụ điện hoặc cuộn cảm.' });
  }
  return issues;
};

const checkUnits: Rule['check'] = ({ elements }) =>
  elements.flatMap((element, index): ContractIssue[] => {
    const measure = measureOf(element);
    if (!measure) return [];
    const path = `elements[${index}].value`;
    const unit = KIND_UNITS[element.kind];
    if (measure.unit !== unit) {
      const expected = unit ? `phải ghi theo đơn vị ${unit}` : 'không có giá trị số';
      return [{ path, message: `"${element.value}" không hợp với ${KIND_NAMES[element.kind]}: ${expected}.` }];
    }
    return measure.value > 0 ? [] : [{ path, message: 'Giá trị phải dương.' }];
  });

/** Định luật Ohm cho toàn mạch, nguồn mắc nối tiếp cùng chiều. */
const checkCurrent: Rule['check'] = (data) => {
  const stated = statedCurrent(data);
  const wrong = (message: string): readonly ContractIssue[] => [{ path: 'currentLabel', message }];
  const cause = unsteadyCause(data);
  if (cause && data.currentLabel !== undefined && !isInstantaneous(data) && !(cause === 'capacitor' && stated?.value === 0)) {
    return wrong(`${UNSTEADY_TEXT[cause]} Bỏ currentLabel, hoặc ghi "i" cho dòng tức thời.`);
  }
  if (!stated) return [];
  if (isOpen(data)) return stated.value === 0 ? [] : wrong('Khóa đang mở nên mạch không có dòng điện.');
  const slack = (value: number) => Math.max(stated.rounding * 1.001, value * 0.005);
  const written = () => plainText(parseQuantity(data.currentLabel!));
  const limit = alternatingLimit(data);
  if (limit) {
    const over = stated.value - limit.value > slack(limit.value);
    return over || (limit.exact && limit.value - stated.value > slack(limit.value))
      ? wrong(`Mạch xoay chiều có ${limit.exact ? 'I = U : R' : 'I không vượt U : R'} = ${formatNumberVi(limit.value, 3)} A, đang ghi "${written()}".`)
      : [];
  }
  const current = seriesCurrent(data);
  if (cause || !current || Math.abs(stated.value - current.value) <= slack(current.value)) return [];
  const [value, voltage, resistance] = [current.value, current.voltage, current.resistance].map((item) => formatNumberVi(item, 3));
  return wrong(`Theo định luật Ohm, I = ${voltage} V : ${resistance} Ω = ${value} A, đang ghi "${written()}".`);
};

const checkRoom: Rule['check'] = ({ elements }) =>
  Object.values(sidesOf(elements)).some(
    (side) =>
      side.reduce((sum, { label, value = '' }) => sum + 1 + Math.max(...[label, value].map((text) => plainText(parseQuantity(text)).length)), 0) >
      MAX_SIDE_CHARS,
  )
    ? [{ path: 'elements', message: `Nhãn trên một cạnh quá dài: tổng số chữ không quá ${MAX_SIDE_CHARS}. Dùng ký hiệu ngắn như R₁, C.` }]
    : [];

/** Đi hết các đoạn dây rồi về chỗ cũ; mỗi khoảng hở phải là chỗ của đúng một phần tử. */
const checkClosedLoop: Rule['checkDrawing'] = ({ segments }, { elements }) => {
  const wires = segments.filter(({ part }) => part === 'wire');
  const gaps = wires
    .map((wire, index) => {
      const next = wires[(index + 1) % wires.length];
      return Math.hypot(next.x1 - wire.x2, next.y1 - wire.y2);
    })
    .filter((gap) => gap > 0.5);
  // Ký hiệu dài nhất là cuộn cảm; khoảng hở rộng hơn là dây bị đứt.
  return gaps.length === elements.length && gaps.every((gap) => gap <= WIDEST_SYMBOL + 0.5)
    ? []
    : [{ path: 'wire', message: `Mạch phải khép kín qua ${elements.length} phần tử, dây đang hở ${gaps.length} chỗ.` }];
};

/** Ở mạch ngoài dòng điện ra khỏi cực dương; trong nguồn đi từ cực âm sang cực dương. */
const checkPolarity: Rule['checkDrawing'] = ({ segments }, data) => {
  const current = segments.find(({ part }) => part === 'current');
  const plus = segments.filter(({ part }) => part === 'plate-plus');
  const minus = segments.filter(({ part }) => part === 'plate-minus');
  const sources = data.elements.filter(({ kind }) => kind === 'source').length;
  if (plus.length !== sources || minus.length !== sources) {
    return [{ path: 'plate-plus', message: `Cần ${sources} cặp cực nguồn, hình có ${plus.length} cực dương và ${minus.length} cực âm.` }];
  }
  if (isOpen(data)) return current ? [{ path: 'current', message: 'Khóa mở mà hình vẫn vẽ dòng điện.' }] : [];
  if (unsteadyCause(data) && !isInstantaneous(data)) {
    return current ? [{ path: 'current', message: 'Mạch không có dòng ổn định mà hình vẫn vẽ dòng điện.' }] : [];
  }
  if (!current) return [{ path: 'current', message: 'Thiếu mũi tên chiều dòng điện.' }];
  // Mũi tên ở cạnh trái đi lên nghĩa là dòng chạy cùng chiều kim đồng hồ: sang phải ở cạnh trên, sang trái ở cạnh dưới.
  const clockwise = current.y2 < current.y1 ? 1 : -1;
  return plus.flatMap((plate, index) => {
    const onTop = (plate.y1 + plate.y2) / 2 < (current.y1 + current.y2) / 2;
    const flow = clockwise * (onTop ? 1 : -1);
    return (plate.x1 - minus[index].x1) * flow > 0
      ? []
      : [{ path: `plate-plus[${index}]`, message: 'Chiều dòng điện đi vào cực dương của nguồn; phải đi ra từ cực dương.' }];
  });
};

export const electricCircuitRules: readonly Rule[] = [
  {
    id: 'complete-circuit',
    statementVi: 'Mạch kín gồm ít nhất một nguồn và một phần tử tiêu thụ hoặc tích trữ năng lượng.',
    check: checkComplete,
    checkDrawing: checkClosedLoop,
  },
  { id: 'unit-of-kind', statementVi: 'Nguồn tính bằng V, điện trở bằng Ω, tụ điện bằng F, cuộn cảm bằng H.', check: checkUnits },
  { id: 'ohm-kirchhoff', statementVi: 'Mạch nối tiếp một chiều: I = ΣE : ΣR, qua tụ thì I = 0; xoay chiều: I không vượt U : R.', check: checkCurrent },
  { id: 'current-direction', statementVi: 'Dòng điện ở mạch ngoài đi từ cực dương sang cực âm của nguồn.', checkDrawing: checkPolarity },
  { id: 'label-room', statementVi: 'Nhãn các phần tử trên một cạnh không chạm nhau.', check: checkRoom },
];
