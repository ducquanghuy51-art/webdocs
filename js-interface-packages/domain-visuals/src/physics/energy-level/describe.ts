import { formatNumberVi, parseQuantity, plainText } from '../shared/quantity-text.js';
import { energyText, isEmission, photonEnergy } from './model.js';
import type { EnergyLevelData } from './types.js';

export function describeEnergyLevel(data: EnergyLevelData): string {
  const name = (index: number) => plainText(parseQuantity(data.levels[index].label));
  const list = data.levels
    .map(({ energyEv }, index) => ({ energyEv, index }))
    .sort((a, b) => a.energyEv - b.energyEv)
    .map(({ energyEv, index }) => `${name(index)} ở ${energyText(energyEv)}`);
  const moves = (data.transitions ?? []).map(
    (transition) =>
      `${isEmission(data, transition) ? 'phát xạ' : 'hấp thụ'} từ ${name(transition.fromIndex)} đến ${name(transition.toIndex)}, photon ${formatNumberVi(photonEnergy(data, transition), 3)} eV`,
  );
  return `Giản đồ ${data.levels.length} mức năng lượng, từ thấp lên cao: ${list.join('; ')}.${
    moves.length > 0 ? ` Chuyển dời: ${moves.join('; ')}.` : ''
  }`;
}
