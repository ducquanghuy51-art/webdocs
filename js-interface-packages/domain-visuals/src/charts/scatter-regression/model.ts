import { formatVi } from '../shared/vi-number.js';
import type { ScatterPoint, ScatterRegressionData } from './types.js';

export interface Regression {
  readonly slope: number;
  readonly intercept: number;
  /** Không xác định khi mọi tung độ bằng nhau. */
  readonly rSquared?: number;
}

/** Đường bình phương tối thiểu; `undefined` khi không có hai hoành độ khác nhau. */
export function fitLine(points: readonly ScatterPoint[]): Regression | undefined {
  const mean = (pick: (point: ScatterPoint) => number) => points.reduce((sum, point) => sum + pick(point), 0) / points.length;
  const [meanX, meanY] = [mean((point) => point.x), mean((point) => point.y)];
  const sum = (pick: (dx: number, dy: number) => number) =>
    points.reduce((total, { x, y }) => total + pick(x - meanX, y - meanY), 0);
  const sxx = sum((dx) => dx * dx);
  if (!(sxx > 0)) return undefined;
  const sxy = sum((dx, dy) => dx * dy);
  const syy = sum((_, dy) => dy * dy);
  const slope = sxy / sxx;
  return { slope, intercept: meanY - slope * meanX, ...(syy > 0 ? { rSquared: Math.min(1, (sxy * sxy) / (sxx * syy)) } : {}) };
}

/** Số chữ số thập phân sao cho hệ số nhỏ vẫn còn ít nhất hai chữ số có nghĩa. */
const digitsFor = (value: number) =>
  value === 0 ? 2 : Math.min(8, Math.max(2, 1 - Math.floor(Math.log10(Math.abs(value)))));

/** "1,85x + 0,27"; hệ số lấy theo đường tính lại từ các điểm. */
export function equationText({ slope, intercept }: Regression): string {
  const constant = formatVi(Math.abs(intercept), digitsFor(intercept));
  const tail = /[1-9]/.test(constant) ? ` ${intercept < 0 ? '−' : '+'} ${constant}` : '';
  return `${formatVi(slope, digitsFor(slope))}x${tail}`;
}

/** Không làm tròn R² thành 1 khi các điểm không thẳng hàng. */
export function rSquaredText(rSquared: number): string {
  const text = formatVi(rSquared, 3);
  return text === '1,000' && rSquared < 1 - 1e-9 ? '> 0,999' : `= ${text}`;
}

/** Có đường hồi quy khi ghi hệ số, hoặc khi yêu cầu một thứ chỉ có nghĩa cùng đường đó; hệ số luôn tính từ các điểm. */
export const wantsLine = ({ slope, showEquation, showR2, showResiduals }: ScatterRegressionData) =>
  slope !== undefined || showEquation === true || showR2 === true || showResiduals === true;
