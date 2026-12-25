import { formatNumberVi, parseQuantity, plainText } from '../shared/quantity-text.js';
import { KIND_NAMES, UNSTEADY_TEXT, isOpen, seriesCurrent, statedCurrent, unsteadyCause } from './model.js';
import type { ElectricCircuitData } from './types.js';

const say = (text: string) => plainText(parseQuantity(text));

export function describeElectricCircuit(data: ElectricCircuitData): string {
  const parts = data.elements.map(({ kind, label, value, state }) => {
    const name = `${KIND_NAMES[kind]} ${say(label)}`;
    if (kind === 'switch') return `${name} đang ${state === 'open' ? 'mở' : 'đóng'}`;
    return value ? `${name} ${say(value)}` : name;
  });
  const list = `Mạch điện nối tiếp gồm ${parts.join(', ')}.`;
  if (isOpen(data)) return `${list} Mạch hở nên không có dòng điện.`;
  const cause = unsteadyCause(data);
  if (cause) return `${list} ${UNSTEADY_TEXT[cause]}`;
  const current = seriesCurrent(data);
  if (statedCurrent(data)) return `${list} Dòng điện ${say(data.currentLabel!)}.`;
  return current ? `${list} Dòng điện trong mạch bằng ${formatNumberVi(current.value, 3)} A.` : list;
}
