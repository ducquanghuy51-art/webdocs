/** Giá trị lượng giác của góc: dạng đúng khi là góc đặc biệt, số thập phân khi không. */
import { formatNumberVi, parseMathValue, toPlainMath } from '../shared/math-text.js';

export type TrigName = 'cos' | 'sin' | 'tan' | 'cot';

export function normalizeDeg(angleDeg: number): number {
  const turn = angleDeg % 360;
  return turn < 0 ? turn + 360 : turn;
}

/** `undefined` khi giá trị không xác định (tan 90°, cot 0°). Giá trị 0 là đúng 0, không phải 6e-17. */
export function trigValue(name: TrigName, angleDeg: number): number | undefined {
  const deg = normalizeDeg(angleDeg);
  const rad = (deg * Math.PI) / 180;
  const zeroCos = Math.abs(deg - 90) < 1e-9 || Math.abs(deg - 270) < 1e-9;
  const zeroSin = deg < 1e-9 || Math.abs(deg - 180) < 1e-9 || Math.abs(deg - 360) < 1e-9;
  if (name === 'cos') return zeroCos ? 0 : Math.cos(rad);
  if (name === 'sin') return zeroSin ? 0 : Math.sin(rad);
  if (name === 'tan') return zeroCos ? undefined : zeroSin ? 0 : Math.tan(rad);
  return zeroSin ? undefined : zeroCos ? 0 : 1 / Math.tan(rad);
}

const EXACT: readonly (readonly [number, string])[] = [
  [0.5, '1/2'],
  [Math.SQRT2 / 2, '√2/2'],
  [Math.sqrt(3) / 2, '√3/2'],
  [Math.sqrt(3) / 3, '√3/3'],
  [1, '1'],
  [Math.sqrt(3), '√3'],
  [0, '0'],
];

/** Viết giá trị theo kiểu sách giáo khoa: `−1/2`, `√3/2 ≈ 0,866`, `không xác định`. */
export function trigText(name: TrigName, angleDeg: number): string {
  const value = trigValue(name, angleDeg);
  if (value === undefined) return 'không xác định';
  const exact = EXACT.find(([magnitude]) => Math.abs(Math.abs(value) - magnitude) < 1e-9)?.[1];
  if (exact === undefined) return `≈ ${formatNumberVi(value, 3)}`;
  const signed = value < -1e-9 ? `−${exact}` : exact;
  return `= ${signed}${exact.includes('√') ? ` ≈ ${formatNumberVi(value, 3)}` : ''}`;
}

export function trigReadout(name: TrigName, angleDeg: number): string {
  const text = trigText(name, angleDeg);
  return text === 'không xác định' ? `${name} θ không xác định` : `${name} θ ${text}`;
}

/**
 * Số đo (độ) mà nhãn góc nêu ra: `60°` là độ, `π/3` là radian.
 * Nhãn chỉ là tên (`α`, `θ`) thì trả về `undefined`.
 */
export function labelDegrees(label: string): number | undefined {
  const text = toPlainMath(label).replace(/−/g, '-').replace(/\s+/g, '');
  const value = text.includes('=') ? text.slice(text.lastIndexOf('=') + 1) : text;
  if (value.endsWith('°')) return parseMathValue(value.slice(0, -1));
  if (!value.includes('π')) return undefined;
  const radians = parseMathValue(value);
  return radians === undefined ? undefined : (radians * 180) / Math.PI;
}
