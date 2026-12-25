import { formatVi } from '../shared/vi-number.js';
import { headerText } from './model.js';
import type { ConfidenceIntervalPlotData } from './types.js';

export function describeConfidenceIntervalPlot(data: ConfidenceIntervalPlotData): string {
  const { intervals, referenceValue } = data;
  const items = intervals.map(({ label, estimate, lower, upper }) => {
    const relation =
      referenceValue === undefined
        ? ''
        : lower <= referenceValue && referenceValue <= upper
          ? ', chứa giá trị H₀'
          : ', không chứa giá trị H₀';
    return `${label}: ước lượng ${formatVi(estimate)}, khoảng từ ${formatVi(lower)} đến ${formatVi(upper)}${relation}`;
  });
  const reference = referenceValue === undefined ? '' : ` Giá trị theo H₀ là ${formatVi(referenceValue)}.`;
  const header = data.confidenceLabel ?? headerText(data).replace('KTC', 'Khoảng tin cậy');
  return `${header} của ${intervals.length} mục.${reference} ${items.join('. ')}.`;
}
