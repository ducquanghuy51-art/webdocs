import { formatVi } from '../shared/vi-number.js';
import { equationText, fitLine, rSquaredText } from './model.js';
import type { ScatterRegressionData } from './types.js';

export function describeScatterRegression({ points, slope, rSquared }: ScatterRegressionData): string {
  const range = (values: readonly number[]) => `từ ${formatVi(Math.min(...values))} đến ${formatVi(Math.max(...values))}`;
  const cloud = `Biểu đồ phân tán có ${points.length} điểm, x ${range(points.map((point) => point.x))}, y ${range(points.map((point) => point.y))}.`;
  const fit = fitLine(points);
  if (!fit || slope === undefined) return cloud;
  const trend = fit.slope > 0 ? 'y tăng khi x tăng' : fit.slope < 0 ? 'y giảm khi x tăng' : 'y không đổi theo x';
  const quality = rSquared === undefined || fit.rSquared === undefined ? '' : `, R² ${rSquaredText(fit.rSquared)}`;
  return `${cloud} Đường hồi quy ŷ = ${equationText(fit)}${quality}: ${trend}.`;
}
