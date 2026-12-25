import {
  computeIntegral,
  computeValueTable,
  createFunction,
} from 'fastcalc';
import { createRaw, statMean } from 'faststats';
import { computeFastCalcPlot } from '../../../src/lib/compute/engines/math';

export const GAUSS_EXPRESSION = '3.2 * exp(-0.5 * x^2)';
export const GAUSS_INTEGRAL_RANGE: [number, number] = [-1, 1];

export interface IntegralGaussRuntimeOutput {
  expression: string;
  bounds: { xMin: number; xMax: number; yMin: number; yMax: number };
  integralRange: [number, number];
  integralValue: number;
  meanHeight: number;
  samplePointsCount: number;
  domainSummary: string;
  svgLength: number;
  sampleRows: Array<{ x: number; y: number }>;
}

export function computeIntegralGaussDeckData(): IntegralGaussRuntimeOutput {
  const fn = createFunction(GAUSS_EXPRESSION);
  const integralValue = computeIntegral(fn, { range: GAUSS_INTEGRAL_RANGE }).value;

  const table = computeValueTable(fn, { range: [-1, 1], steps: 9 });
  const sampleRows = table.rows
    .filter((row) => typeof row.y === 'number' && Number.isFinite(row.y))
    .map((row) => ({
      x: Number(row.x.toFixed(3)),
      y: Number((row.y as number).toFixed(4)),
    }));

  const dataset = createRaw(sampleRows.map((row) => row.y));
  const meanHeight = statMean(dataset);

  const bounds = { xMin: -3, xMax: 3, yMin: -0.5, yMax: 3.6 };
  const plot = computeFastCalcPlot({
    expression: GAUSS_EXPRESSION,
    bounds,
    integralRange: GAUSS_INTEGRAL_RANGE,
    style: 'academic-editorial',
  });

  return {
    expression: GAUSS_EXPRESSION,
    bounds,
    integralRange: GAUSS_INTEGRAL_RANGE,
    integralValue: Number(integralValue.toFixed(3)),
    meanHeight: Number(meanHeight.toFixed(3)),
    samplePointsCount: sampleRows.length,
    domainSummary: plot.domainSummary,
    svgLength: plot.svg.length,
    sampleRows,
  };
}
