import { fmtNum } from '../../svg-frame.js';
import type { EnergyProfileData } from './types.js';

const signed = (value: number) => (value > 0 ? '+' : value < 0 ? '−' : '') + fmtNum(Math.abs(value));

/** Nhãn mặc định khi người soạn không tự viết. */
export function energyLabels({ reactantsEnergy, activationEnergy, productsEnergy, catalyzedActivationEnergy, unit, activationLabel, deltaHLabel }: EnergyProfileData) {
  const suffix = unit ? ` ${unit}` : '';
  return {
    activation: activationLabel ?? `Ea = ${fmtNum(activationEnergy)}${suffix}`,
    deltaH: deltaHLabel ?? `ΔH = ${signed(productsEnergy - reactantsEnergy)}${suffix}`,
    catalyzed: catalyzedActivationEnergy === undefined ? undefined : `Ea = ${fmtNum(catalyzedActivationEnergy)}${suffix}`,
  };
}

export function describeEnergyProfile(data: EnergyProfileData): string {
  const { reactantsEnergy, activationEnergy, productsEnergy, catalyzedActivationEnergy, unit } = data;
  const deltaH = productsEnergy - reactantsEnergy;
  const suffix = unit ? ` ${unit}` : '';
  const kind = deltaH < 0 ? 'tỏa nhiệt' : deltaH > 0 ? 'thu nhiệt' : 'không kèm biến đổi nhiệt';
  return [
    `Giản đồ năng lượng của phản ứng ${kind}, ΔH = ${signed(deltaH)}${suffix}.`,
    `Năng lượng hoạt hóa tính từ mức chất đầu là ${fmtNum(activationEnergy)}${suffix}.`,
    ...(catalyzedActivationEnergy === undefined ? [] : [`Khi có xúc tác, năng lượng hoạt hóa giảm còn ${fmtNum(catalyzedActivationEnergy)}${suffix}, ΔH không đổi.`]),
  ].join(' ');
}
