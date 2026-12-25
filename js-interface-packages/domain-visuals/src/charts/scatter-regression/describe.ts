import { axisNamesText } from '../shared/profile-parts.js';
import { formatVi } from '../shared/vi-number.js';
import { equationText, fitLine, rSquaredText, wantsLine } from './model.js';
import type { ScatterRegressionData } from './types.js';

export function describeScatterRegression(data: ScatterRegressionData): string {
  const { points, rSquared, xLabel, yLabel } = data;
  const range = (values: readonly number[]) => `từ ${formatVi(Math.min(...values))} đến ${formatVi(Math.max(...values))}`;
  const cloud = `Biểu đồ phân tán có ${points.length} điểm, x ${range(points.map((point) => point.x))}, y ${range(points.map((point) => point.y))}.${axisNamesText(xLabel, yLabel)}`;
  const fit = fitLine(points);
  if (!fit || !wantsLine(data)) return cloud;
  const trend = fit.slope > 0 ? 'y tăng khi x tăng' : fit.slope < 0 ? 'y giảm khi x tăng' : 'y không đổi theo x';
  const quality = (rSquared === undefined && data.showR2 !== true) || fit.rSquared === undefined ? '' : `, R² ${rSquaredText(fit.rSquared)}`;
  return `${cloud} Đường hồi quy ŷ = ${equationText(fit)}${quality}: ${trend}.`;
}
