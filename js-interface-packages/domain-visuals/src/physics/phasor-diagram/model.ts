/** Phép cộng vectơ quay và quy ước RLC nối tiếp, dùng chung cho phép kiểm, mô tả và hình vẽ. */
import { parseQuantity, plainText, readMeasure } from '../shared/quantity-text.js';
import type { PhasorDiagramData, PhasorVectorSpec } from './types.js';

export const MAX_PHASORS = 6;
export const MAX_PHASOR_LABEL = 16;
/** Sai số góc còn coi là đúng (độ). */
export const ANGLE_TOLERANCE = 0.5;

/** `U_R`, `UR`, `\vec{U}_R` là cùng một đại lượng. */
export const keyOf = (label: string) => plainText(parseQuantity(label)).replace(/\s/g, '');

/** Góc đưa về khoảng (−180°, 180°]. */
export const normalizeAngle = (deg: number) => {
  const turned = ((deg % 360) + 360) % 360;
  return turned > 180 ? turned - 360 : turned;
};

export const partsOf = ({ magnitude, angleDeg }: PhasorVectorSpec) => ({
  x: magnitude * Math.cos((angleDeg * Math.PI) / 180),
  y: magnitude * Math.sin((angleDeg * Math.PI) / 180),
});

/** Đoạn mạch RLC nối tiếp lấy dòng điện làm trục chuẩn. */
export function isSeriesCircuit({ referenceLabel = 'I', phasors }: PhasorDiagramData): boolean {
  return keyOf(referenceLabel) === 'I' && phasors.some(({ label }) => ['UR', 'UL', 'UC'].includes(keyOf(label)));
}

/** Vectơ tổng và các vectơ thành phần của nó, nếu hình có. */
export function resultantOf(data: PhasorDiagramData): { readonly index: number; readonly terms: readonly PhasorVectorSpec[] } | undefined {
  const names = data.phasors.map(({ label }) => keyOf(label));
  const flagged = data.phasors.findIndex((phasor) => phasor.resultant);
  const index = flagged >= 0 ? flagged : isSeriesCircuit(data) && names.includes('UR') && (names.includes('UL') || names.includes('UC')) ? names.indexOf('U') : -1;
  if (index < 0) return undefined;
  // U_LC đã là tổng của U_L và U_C nên không cộng thêm lần nữa.
  const combined = names.includes('UL') && names.includes('UC');
  return { index, terms: data.phasors.filter((_, i) => i !== index && !(combined && names[i] === 'ULC')) };
}

/** Góc pha mà nhãn ghi, nếu nhãn có số đo độ. */
export const statedAngle = (label: string) => readMeasure(label, ['°']);

const onAxis = (phasor: PhasorVectorSpec) => Math.abs(normalizeAngle(phasor.angleDeg)) % 180 < ANGLE_TOLERANCE;

/** Cung φ đo từ trục chuẩn tới vectơ nào; `undefined` khi không xác định được. */
export function phaseTargetOf(data: PhasorDiagramData): PhasorVectorSpec | undefined {
  const sum = resultantOf(data);
  if (sum) return data.phasors[sum.index];
  const named = data.phasors.find(({ label }) => keyOf(label) === 'U');
  if (named) return named;
  const stated = data.phaseAngleLabel ? statedAngle(data.phaseAngleLabel) : undefined;
  const offAxis = data.phasors.filter((phasor) => !onAxis(phasor));
  if (stated) {
    return offAxis.find(({ angleDeg }) => Math.abs(normalizeAngle(angleDeg) - stated.value) <= stated.rounding + 0.1) ?? (offAxis.length === 1 ? offAxis[0] : undefined);
  }
  return offAxis.length === 1 ? offAxis[0] : undefined;
}
