/** Ý nghĩa vật lý của từng vectơ, dùng chung cho phép kiểm, mô tả và hình vẽ. */
import { formatNumberVi, isProse, parseQuantity, plainText } from '../shared/quantity-text.js';
import type { ForceVectorData, ForceVectorItem } from './types.js';

export const INCLINE_RANGE = { min: 5, max: 75 } as const;
/** Mỗi vectơ một màu trong bảng sáu màu chuỗi. */
export const MAX_VECTORS = 6;

export type VectorRole = 'weight' | 'normal' | 'friction' | 'force' | 'acceleration' | 'velocity';

const radians = (deg: number) => (deg * Math.PI) / 180;

/** `F₁`, `N`, `F_{\text{ms}}` là ký hiệu; "Phản lực" là tên. */
function isSymbol(text: string): boolean {
  const [first, ...rest] = parseQuantity(text);
  return Boolean(first && (first.italic || first.vector) && rest.every(({ script }) => script)) && !isProse(rest);
}

export function symbolOf({ symbolLatex, label }: ForceVectorItem): string | undefined {
  return symbolLatex ?? (isSymbol(label) ? label : undefined);
}

export function roleOf(vector: ForceVectorItem): VectorRole {
  const unit = plainText(parseQuantity(vector.unit ?? '')).replace(/\s/g, '');
  if (/^m\/s\^?2$/.test(unit)) return 'acceleration';
  if (unit === 'm/s') return 'velocity';
  const name = vector.label.normalize('NFC').toLowerCase();
  if (/trọng lực|trọng lượng/.test(name)) return 'weight';
  if (/phản lực/.test(name)) return 'normal';
  if (/ma sát/.test(name)) return 'friction';
  // Ký hiệu chỉ nói lên loại lực khi người soạn không ghi tên lực khác.
  if (!isSymbol(vector.label)) return 'force';
  const symbol = plainText(parseQuantity(symbolOf(vector) ?? ''));
  if (symbol === 'P') return 'weight';
  if (symbol === 'N') return 'normal';
  return /^F(ms|mst|msn)$/i.test(symbol) ? 'friction' : 'force';
}

export const isForce = (vector: ForceVectorItem) => !['acceleration', 'velocity'].includes(roleOf(vector));

/** Vật nằm yên trên mặt nghiêng: N = P cos α, ma sát nghỉ F = P sin α, hướng lên dốc. */
export function standardInclineForces(angleDeg: number): readonly ForceVectorItem[] {
  return [
    { label: 'Phản lực', symbolLatex: 'N', angleDeg: 90 + angleDeg, magnitude: Math.cos(radians(angleDeg)), tone: 'info' },
    { label: 'Trọng lực', symbolLatex: 'P', angleDeg: 270, magnitude: 1, tone: 'danger' },
    { label: 'Lực ma sát', symbolLatex: 'F_{\\text{ms}}', angleDeg, magnitude: Math.sin(radians(angleDeg)), tone: 'warning' },
  ];
}

/**
 * Vật trượt xuống mặt nghiêng: N = P cos α, F = μN, a = g(sin α − μ cos α).
 * Khi tan α ≤ μ vật nằm yên: ma sát nghỉ F = P sin α, không có gia tốc.
 */
export function slidingInclineData(angleDeg: number, massKg = 5, mu = 0.2, g = 9.8): ForceVectorData {
  const weight = massKg * g;
  const normal = weight * Math.cos(radians(angleDeg));
  const along = weight * Math.sin(radians(angleDeg));
  const slides = along > mu * normal;
  const friction = slides ? mu * normal : along;
  const item = (label: string, symbolLatex: string, turn: number, magnitude: number, unit: string, tone: ForceVectorItem['tone']) => ({
    label,
    symbolLatex,
    angleDeg: turn,
    magnitude: Number(magnitude.toFixed(2)),
    valueLabel: magnitude.toFixed(1).replace('.', ','),
    unit,
    tone,
  });
  return {
    bodyLabel: `m = ${massKg.toFixed(1).replace('.', ',')} kg`,
    inclineAngleDeg: angleDeg,
    vectors: [
      item('Phản lực', 'N', 90 + angleDeg, normal, 'N', 'info'),
      item('Trọng lực', 'P', 270, weight, 'N', 'danger'),
      item(slides ? 'Lực ma sát trượt' : 'Lực ma sát nghỉ', 'F_{\\text{ms}}', angleDeg, friction, 'N', 'warning'),
      ...(slides ? [item('Gia tốc', 'a', 180 + angleDeg, (along - friction) / massKg, 'm/s²', 'success')] : []),
    ],
  };
}

/** Khối lượng ghi trong nhãn vật ("m = 5,0 kg"). Không ghi nhãn thì lấy 5 kg. */
function massOf(bodyLabel?: string): number | undefined {
  if (bodyLabel === undefined) return 5;
  const mass = /m\s*=\s*(\d+(?:[.,]\d+)?)\s*kg/.exec(bodyLabel)?.[1];
  return mass ? Number(mass.replace(',', '.')) : undefined;
}

/**
 * Sơ đồ chỉ có góc nghiêng (người soạn không truyền vectơ): tính lực, gia tốc và dòng liệt kê
 * cho vật trượt có ma sát, μ = 0,20, g = 9,8 m/s². Trả `undefined` khi không tính được.
 */
export function completeSlidingIncline(
  diagram: ForceVectorData | undefined,
): { readonly forceDiagram: ForceVectorData; readonly quantities: readonly string[] } | undefined {
  const angle = diagram?.inclineAngleDeg;
  const mass = massOf(diagram?.bodyLabel);
  if (diagram?.vectors || mass === undefined || angle === undefined) return undefined;
  if (!(angle >= INCLINE_RANGE.min && angle <= INCLINE_RANGE.max)) return undefined;
  const mu = 0.2;
  const computed = slidingInclineData(angle, mass, mu);
  const vectors = computed.vectors ?? [];
  const names: Partial<Record<VectorRole, string>> = {
    normal: 'Phản lực N',
    weight: 'Trọng lực P',
    friction: 'Ma sát $F_{\\text{ms}}$',
    acceleration: 'Gia tốc a',
  };
  const lines = vectors.map((vector) => `${names[roleOf(vector)]} = ${vector.valueLabel} ${vector.unit}`);
  const resting = vectors.every((vector) => roleOf(vector) !== 'acceleration');
  return {
    forceDiagram: { ...computed, ...diagram, vectors },
    quantities: [
      `α = ${formatNumberVi(angle)}°`,
      `μ = ${mu.toFixed(2).replace('.', ',')}`,
      ...lines,
      ...(resting ? ['Gia tốc a = 0 m/s²'] : []),
    ],
  };
}

export function vectorsOf({ vectors, inclineAngleDeg }: ForceVectorData): readonly ForceVectorItem[] {
  return vectors ?? (inclineAngleDeg === undefined ? [] : standardInclineForces(inclineAngleDeg));
}

export interface Resultant {
  readonly x: number;
  readonly y: number;
  readonly magnitude: number;
  readonly angleDeg: number;
  /** Các lực triệt tiêu nhau (sai lệch dưới 2% lực lớn nhất, do số liệu đã làm tròn). */
  readonly balanced: boolean;
}

export function resultantOf(data: ForceVectorData): Resultant {
  const forces = vectorsOf(data).filter(isForce);
  const x = forces.reduce((sum, { magnitude, angleDeg }) => sum + magnitude * Math.cos(radians(angleDeg)), 0);
  const y = forces.reduce((sum, { magnitude, angleDeg }) => sum + magnitude * Math.sin(radians(angleDeg)), 0);
  const magnitude = Math.hypot(x, y);
  return {
    x,
    y,
    magnitude,
    angleDeg: (Math.atan2(y, x) * 180) / Math.PI,
    balanced: magnitude <= 0.02 * Math.max(0, ...forces.map((force) => force.magnitude)),
  };
}

export const showsResultant = (data: ForceVectorData) =>
  (data.showResultant ?? data.inclineAngleDeg === undefined) &&
  vectorsOf(data).filter(isForce).length > 1 &&
  !resultantOf(data).balanced;

/** Góc lệch giữa hai hướng, từ 0 đến 180 độ. */
export function angleBetween(a: number, b: number): number {
  const turn = Math.abs((((a - b) % 360) + 360) % 360);
  return Math.min(turn, 360 - turn);
}

/** Chữ số in cạnh ký hiệu, chưa kèm đơn vị. */
export function valueOf({ valueLabel, unit, magnitude }: ForceVectorItem): string | undefined {
  return valueLabel ?? (unit ? formatNumberVi(magnitude) : undefined);
}

/** Có giá trị thì `N` là độ lớn; không có thì ký hiệu mang mũi tên vectơ. */
export function vectorLabel(vector: ForceVectorItem): string {
  const symbol = symbolOf(vector);
  const value = valueOf(vector);
  const quantity = value ? `${value}${vector.unit ? ` ${vector.unit}` : ''}` : undefined;
  if (!symbol) return quantity ? `${vector.label}: ${quantity}` : vector.label;
  if (quantity) return `${symbol.replace(/\\vec\s*\{([^{}]*)\}/g, '$1')} = ${quantity}`;
  return symbol.includes('\\vec') ? symbol : symbol.replace(/^(\\[A-Za-z]+|\p{L})/u, '\\vec{$1}');
}
