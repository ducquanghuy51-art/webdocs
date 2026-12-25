import { formatNumberVi, parseQuantity, plainText } from '../shared/quantity-text.js';
import { PROCESS_NAMES, cycleWork, legsOf } from './model.js';
import type { ThermoCycleDiagramData } from './types.js';

export function describeThermoCycle(data: ThermoCycleDiagramData): string {
  const { states, cycleLabel, pressureUnit, volumeUnit } = data;
  const name = (text: string) => plainText(parseQuantity(text));
  const withUnit = (value: number, unit?: string) => `${formatNumberVi(value)}${unit ? ` ${unit}` : ''}`;
  const points = states.map(
    ({ label, volume, pressure }) => `${name(label)} có V = ${withUnit(volume, volumeUnit)}, P = ${withUnit(pressure, pressureUnit)}`,
  );
  const legs = legsOf(data).map(({ from, to, kind }) => `${name(from.label)} sang ${name(to.label)} ${PROCESS_NAMES[kind]}`);
  const work =
    cycleWork(data) > 0
      ? 'Chu trình đi cùng chiều kim đồng hồ nên khí sinh công.'
      : 'Chu trình đi ngược chiều kim đồng hồ nên khí nhận công.';
  return `Đồ thị P–V của ${cycleLabel ? `chu trình ${cycleLabel.replace(/^chu trình\s+/i, '')}` : 'một chu trình khí'}. Trạng thái ${points.join('; ')}. Quá trình: ${legs.join('; ')}. ${work}`;
}
