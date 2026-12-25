/** Phép cộng vectơ quay và quan hệ pha của R, L, C, dùng chung cho phép kiểm, mô tả và hình vẽ. */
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

export type Element = 'R' | 'L' | 'C';

export interface CircuitQuantity {
  readonly kind: 'voltage' | 'current';
  /** Phần tử R, L, C mà đại lượng thuộc về; không có là đại lượng của cả đoạn mạch. */
  readonly element?: Element;
}

/** Đọc từ tên: `I`, `u`, `U_R`, `i_L`, `U_{0C}`; tên khác thì trả về `undefined`. */
export function quantityOf(label: string): CircuitQuantity | undefined {
  const match = /^([UuVvIi])(?:[0O])?([RLC])?$/.exec(keyOf(label));
  if (!match) return undefined;
  return { kind: /i/i.test(match[1]) ? 'current' : 'voltage', element: match[2] as Element | undefined };
}

/** Đại lượng trên trục chuẩn; mặc định là dòng điện. */
export const referenceOf = ({ referenceLabel = 'I' }: PhasorDiagramData) => quantityOf(referenceLabel);

/** Vectơ tổng và các vectơ thành phần của nó, nếu hình có. */
export function resultantOf(data: PhasorDiagramData): { readonly index: number; readonly terms: readonly PhasorVectorSpec[] } | undefined {
  const quantities = data.phasors.map(({ label }) => quantityOf(label));
  const combined = (label: string) => /^[UV]LC$|^ILC$/i.test(keyOf(label));
  let index = data.phasors.findIndex((phasor) => phasor.resultant);
  const flagged = index >= 0;
  // "U" cạnh U_R, U_L, U_C (hoặc "I" cạnh I_R, I_L, I_C) là vectơ tổng.
  if (!flagged) {
    index = quantities.findIndex(
      (total) =>
        total !== undefined &&
        total.element === undefined &&
        new Set(quantities.flatMap((item) => (item?.kind === total.kind && item.element ? [item.element] : []))).size > 1,
    );
  }
  if (index < 0) return undefined;
  // U_LC đã là tổng của U_L và U_C nên không cộng thêm lần nữa.
  const hasBoth = ['L', 'C'].every((element) => quantities.some((item) => item?.element === element));
  const terms = data.phasors.filter(
    (phasor, i) =>
      i !== index &&
      !(hasBoth && combined(phasor.label)) &&
      (flagged || !quantities[i] || quantities[i]!.kind === quantities[index]!.kind),
  );
  return { index, terms };
}

/** Góc pha mà nhãn ghi, nếu nhãn có số đo độ. */
export const statedAngle = (label: string) => readMeasure(label, ['°']);

const onAxis = (phasor: PhasorVectorSpec) => Math.abs(normalizeAngle(phasor.angleDeg)) % 180 < ANGLE_TOLERANCE;

/** Cung φ đo từ trục chuẩn tới vectơ nào; `undefined` khi không xác định được. */
export function phaseTargetOf(data: PhasorDiagramData): PhasorVectorSpec | undefined {
  const sum = resultantOf(data);
  if (sum) return data.phasors[sum.index];
  // Góc pha đo giữa dòng điện và điện áp của cả đoạn mạch.
  const wanted = referenceOf(data)?.kind === 'voltage' ? 'current' : 'voltage';
  const named = data.phasors.find(({ label }) => {
    const quantity = quantityOf(label);
    return quantity?.kind === wanted && !quantity.element;
  });
  if (named) return named;
  const stated = data.phaseAngleLabel ? statedAngle(data.phaseAngleLabel) : undefined;
  const offAxis = data.phasors.filter((phasor) => !onAxis(phasor));
  if (stated) {
    return offAxis.find(({ angleDeg }) => Math.abs(normalizeAngle(angleDeg) - stated.value) <= stated.rounding + 0.1) ?? (offAxis.length === 1 ? offAxis[0] : undefined);
  }
  return offAxis.length === 1 ? offAxis[0] : undefined;
}
