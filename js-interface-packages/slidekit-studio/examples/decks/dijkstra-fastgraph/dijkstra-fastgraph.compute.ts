import { computeFastGraphTrace } from '../../../src/lib/compute/engines/math';

export interface DijkstraRuntimeOutput {
  source: string;
  target: string;
  distance: number;
  path: string[];
  framesCount: number;
  svgLength: number;
  frames: Array<{
    stepLabel: string;
    codeLines: string;
    explanation: string;
  }>;
}

export function computeDijkstraDeckData(): DijkstraRuntimeOutput {
  const result = computeFastGraphTrace({
    source: 'A',
    target: 'E',
    style: 'academic-editorial',
  });

  return {
    source: 'A',
    target: 'E',
    distance: result.distance,
    path: result.path,
    framesCount: result.frames.length,
    svgLength: result.svg.length,
    frames: result.frames.map((frame) => ({
      stepLabel: frame.stepLabel,
      codeLines: frame.codeLines,
      explanation: frame.explanation,
    })),
  };
}
