import type { DiscretePMFChartData, PmfPoint } from './types.js';

export const hasNumericValues = (points: readonly PmfPoint[]) => points.every((point) => typeof point.k === 'number');

export const probabilitySum = (points: readonly PmfPoint[]) => points.reduce((sum, point) => sum + point.probability, 0);

/** Kỳ vọng và phương sai tính từ bảng phân phối; chỉ gọi khi mọi k là số. */
export function moments({ points }: DiscretePMFChartData): { readonly mean: number; readonly variance: number } {
  const mean = points.reduce((sum, point) => sum + Number(point.k) * point.probability, 0);
  const variance = points.reduce((sum, point) => sum + (Number(point.k) - mean) ** 2 * point.probability, 0);
  return { mean, variance };
}
