import { createElement, type ReactNode } from 'react';
import { FunctionAnalysisEditorial } from '../../../src/lib';
import {
  GAUSS_EXPRESSION,
  GAUSS_INTEGRAL_RANGE,
  computeIntegralGaussDeckData,
} from './tich-phan-gauss.compute';

export function createIntegralGaussSlides(): ReactNode[] {
  const data = computeIntegralGaussDeckData();

  return [
    createElement(FunctionAnalysisEditorial, {
      key: 'int-gauss-01',
      eyebrow: 'Toán · Giải tích Tích phân (fastcalc + faststats)',
      sectionCode: 'CALC · GAUSSIAN',
      title: 'Tích phân Xác định trên Đường cong Chuẩn Gauss',
      subtitle: `Diện tích ≈ ${data.integralValue.toFixed(3)} trên [-1, 1], chiều cao trung bình ≈ ${data.meanHeight.toFixed(3)}`,
      fastCalcExpression: GAUSS_EXPRESSION,
      plot: {
        preset: 'gaussian-bell',
        xMin: -3,
        xMax: 3,
        yMin: -0.5,
        yMax: 3.6,
        xLabel: 'x',
        yLabel: 'f(x)',
        integralRange: GAUSS_INTEGRAL_RANGE,
        points: [
          {
            id: 'gauss-peak',
            x: 0,
            y: 3.2,
            label: 'Đỉnh (0, 3.2)',
            kind: 'extremum',
          },
        ],
      },
      equationNumber: `I = ${data.integralValue.toFixed(3)} · μ = ${data.meanHeight.toFixed(3)}`,
      formulaParts: [
        { latex: '\\int_{-1}^{1} 3.2 e^{-0.5 x^2}\\,dx \\approx ' },
        { latex: data.integralValue.toFixed(3), termId: 'integral-area' },
      ],
      formulaTerms: [
        {
          id: 'integral-area',
          symbolLatex: 'I',
          title: 'Diện tích tô màu',
          detail: `fastcalc.computeIntegral trên [-1, 1] cho kết quả ${data.integralValue.toFixed(3)}`,
          seriesIndex: 1,
        },
        {
          id: 'mean-height',
          symbolLatex: '\\mu',
          title: 'Chiều cao trung bình',
          detail: `faststats.statMean trên ${data.samplePointsCount} điểm lấy mẫu: ${data.meanHeight.toFixed(3)}`,
          seriesIndex: 2,
        },
      ],
      source: 'Tính toán thời gian thực bởi fastcalc & faststats',
      sectionTag: 'Giải tích · Tích phân (1 Slide)',
    }),
  ];
}
