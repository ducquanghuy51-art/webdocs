import { formatNumberVi } from '../shared/math-text.js';
import type { UnitCircleData } from './types.js';
import { trigReadout } from './values.js';

export function describeUnitCircle({ angleDeg, showSin = true, showCos = true, showTan = false, showCotAxis = false }: UnitCircleData): string {
  const names = [showCos && 'cos', showSin && 'sin', showTan && 'tan', showCotAxis && 'cot'].filter(Boolean) as ('cos' | 'sin' | 'tan' | 'cot')[];
  const values = names.map((name) => trigReadout(name, angleDeg)).join('; ');
  return `Đường tròn đơn vị, góc θ = ${formatNumberVi(angleDeg, 2)}°.${values ? ` ${values}.` : ''}`;
}
