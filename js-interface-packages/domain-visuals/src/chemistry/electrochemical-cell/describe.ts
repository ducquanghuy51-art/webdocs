import { formatNumber } from '../shared/number.js';
import { cellPotential } from './model.js';
import type { ElectrochemicalCellData } from './types.js';

export function describeElectrochemicalCell(data: ElectrochemicalCellData): string {
  const potential = cellPotential(data);
  return [
    `Pin điện hóa: cực âm (anot) ${data.anodeLabel}, cực dương (catot) ${data.cathodeLabel}, nối nhau bằng cầu muối.`,
    'Ở mạch ngoài, electron đi từ cực âm sang cực dương.',
    ...(potential === undefined ? [] : [`Suất điện động ${formatNumber(potential, 2, true)} V.`]),
  ].join(' ');
}
