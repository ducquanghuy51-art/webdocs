import type { ContractIssue } from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { DrawnFigure } from '../../contracts/science.js';
import { wavesOf } from './model.js';
import type { WaveInterferenceData } from './types.js';

type Rule = ScienceRule<WaveInterferenceData>;

/** Li độ (px) của từng điểm đã vẽ so với trục của dải, và vị trí x theo đơn vị bước sóng. */
function samplesOf({ segments }: DrawnFigure, data: WaveInterferenceData, part: string, band: number) {
  const axis = segments.filter((segment) => segment.part === 'zero-axis')[band];
  const drawn = segments.filter((segment) => segment.part === part);
  if (!axis || drawn.length === 0) return [];
  const { span } = wavesOf(data);
  return [drawn[0], ...drawn].map((segment, index) => {
    const [px, py] = index === 0 ? [segment.x1, segment.y1] : [segment.x2, segment.y2];
    return { x: ((px - axis.x1) / (axis.x2 - axis.x1)) * span, offset: axis.y1 - py };
  });
}

/** Sai số do tọa độ của hình được làm tròn. */
const TOLERANCE = 0.6;

const checkSuperposition: Rule['checkDrawing'] = (figure, data) => {
  const [first, second, sum] = [
    samplesOf(figure, data, 'wave-1', 0),
    samplesOf(figure, data, 'wave-2', 1),
    samplesOf(figure, data, 'wave-sum', 2),
  ];
  if (first.length === 0) return [];
  const off = sum.some((point, i) => Math.abs(point.offset - first[i].offset - second[i].offset) > TOLERANCE);
  return off || sum.length !== first.length
    ? [{ path: 'wave-sum', message: 'Sóng tổng hợp vẽ không bằng tổng hai sóng thành phần.' }]
    : [];
};

/** Cả ba dải dùng một thang li độ, và hai sóng đúng biên độ, bước sóng, pha đã khai. */
const checkWaves: Rule['checkDrawing'] = (figure, data) => {
  const { y1, y2 } = wavesOf(data);
  const waves = [
    { part: 'wave-1', points: samplesOf(figure, data, 'wave-1', 0), y: y1 },
    { part: 'wave-2', points: samplesOf(figure, data, 'wave-2', 1), y: y2 },
  ];
  const pairs = waves.flatMap(({ points, y }) => points.map((point) => [point.offset, y(point.x)] as const));
  const scale = pairs.reduce((sum, [drawn, value]) => sum + drawn * value, 0) / pairs.reduce((sum, [, value]) => sum + value * value, 0);
  if (!Number.isFinite(scale)) return [];
  return waves.flatMap(({ part, points, y }): ContractIssue[] =>
    points.some((point) => Math.abs(point.offset - scale * y(point.x)) > TOLERANCE)
      ? [{ path: part, message: 'Sóng vẽ sai biên độ, bước sóng hoặc pha.' }]
      : [],
  );
};

export const waveInterferenceRules: readonly Rule[] = [
  { id: 'superposition', statementVi: 'Tại mọi điểm, li độ tổng hợp bằng tổng hai li độ thành phần.', checkDrawing: checkSuperposition },
  { id: 'waves', statementVi: 'Mỗi sóng đúng biên độ, bước sóng, độ lệch pha; cả ba dải cùng một thang.', checkDrawing: checkWaves },
];
