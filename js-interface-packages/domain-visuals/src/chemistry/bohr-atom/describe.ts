import { SHELL_NAMES, chargeText } from '../shared/elements.js';
import { electronConfigText } from '../shared/chem-notation.js';
import type { BohrAtomData } from './types.js';

export function describeBohrAtom({ symbol, atomicNumber, shells, charge = 0, condensedNotation }: BohrAtomData): string {
  const total = shells.reduce((sum, count) => sum + count, 0);
  const list = shells.map((count, index) => `${SHELL_NAMES[index]} có ${count}`).join(', ');
  return [
    `Mô hình Bohr của ${charge ? 'ion' : 'nguyên tử'} ${symbol}${chargeText(charge)}, Z = ${atomicNumber}.`,
    `${total} electron xếp trên ${shells.length} lớp: ${list}; lớp ngoài cùng có ${shells.at(-1)} electron.`,
    ...(condensedNotation ? [`Cấu hình electron: ${electronConfigText(condensedNotation)}.`] : []),
  ].join(' ');
}
