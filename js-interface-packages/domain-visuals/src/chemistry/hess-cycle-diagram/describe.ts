import { enthalpyDigits, hessEquation, stepText } from './model.js';
import type { HessCycleDiagramData } from './types.js';

export function describeHessCycleDiagram(data: HessCycleDiagramData): string {
  const { states, steps, enthalpyUnit = 'kJ' } = data;
  const digits = enthalpyDigits(steps);
  const equation = hessEquation(data);
  return [
    `Chu trình Hess gồm ${states.length} trạng thái và ${steps.length} bước.`,
    ...steps.map((step) => `Từ ${states[step.from]} đến ${states[step.to]}: ${stepText(step, digits, enthalpyUnit).join(' ')}.`),
    ...(equation ? [`Theo định luật Hess, ${equation.join(' ')}.`] : []),
  ].join(' ');
}
