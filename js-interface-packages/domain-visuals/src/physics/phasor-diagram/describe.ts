import { formatNumberVi, parseQuantity, plainText } from '../shared/quantity-text.js';
import { normalizeAngle, phaseTargetOf } from './model.js';
import type { PhasorDiagramData } from './types.js';

export function describePhasorDiagram(data: PhasorDiagramData): string {
  const name = (text: string) => plainText(parseQuantity(text));
  const vectors = data.phasors.map(
    ({ label, magnitude, angleDeg }) => `${name(label)} độ lớn ${formatNumberVi(magnitude, 2)}, góc ${formatNumberVi(normalizeAngle(angleDeg), 2)}°`,
  );
  const target = data.phaseAngleLabel ? phaseTargetOf(data) : undefined;
  const phase = target ? ` Góc pha giữa trục chuẩn và ${name(target.label)} là ${formatNumberVi(normalizeAngle(target.angleDeg), 2)}°.` : '';
  return `Giản đồ vectơ quay với trục chuẩn ${name(data.referenceLabel ?? 'I')}: ${vectors.join('; ')}.${phase}`;
}
