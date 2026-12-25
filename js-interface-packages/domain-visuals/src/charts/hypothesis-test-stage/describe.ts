import { formatVi } from '../shared/vi-number.js';
import { comparisonText, conclusionText, runTest } from './model.js';
import type { HypothesisTestStageData } from './types.js';

export function describeHypothesisTestStage(data: HypothesisTestStageData): string {
  const { h0, h1, statisticValue, degreesOfFreedom, tails = 'two-tailed' } = data;
  const test = runTest(data);
  const hypotheses = [h0 && `H₀: ${h0}`, h1 && `H₁: ${h1}`].filter(Boolean).join('; ');
  const curve = degreesOfFreedom === undefined ? 'chuẩn tắc' : `Student ${formatVi(degreesOfFreedom)} bậc tự do`;
  const critical = Math.abs(test.criticals[0].value);
  const region = {
    'two-tailed': `ngoài khoảng từ ${formatVi(-critical, 2)} đến ${formatVi(critical, 2)}`,
    'right-tailed': `bên phải ${formatVi(critical, 2)}`,
    'left-tailed': `bên trái ${formatVi(-critical, 2)}`,
  }[tails];
  return `Kiểm định giả thuyết theo phân phối ${curve}.${hypotheses ? ` ${hypotheses}.` : ''} Miền bác bỏ nằm ${region}. Thống kê ${test.symbol} = ${formatVi(statisticValue)}, ${comparisonText(test)}. ${conclusionText(test)}.`;
}
