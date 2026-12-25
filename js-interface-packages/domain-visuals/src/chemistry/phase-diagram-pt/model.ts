import type { Point2D } from '../../geometry-utils.js';
import type { PhaseDiagramPTData } from './types.js';

export type Phase = 'solid' | 'liquid' | 'gas' | 'supercritical';

export const PHASE_NAMES: Readonly<Record<Phase, string>> = {
  solid: 'Rắn',
  liquid: 'Lỏng',
  gas: 'Khí',
  supercritical: 'Siêu tới hạn',
};

const PHASE_WORDS: Readonly<Record<string, Phase>> = {
  rắn: 'solid',
  lỏng: 'liquid',
  khí: 'gas',
  hơi: 'gas',
  'siêu tới hạn': 'supercritical',
};
/** Pha mà một nhãn gọi tên; `undefined` khi nhãn là tên khác, ví dụ "A". */
export const phaseNamed = (label: string | undefined): Phase | undefined => PHASE_WORDS[label?.normalize('NFC').trim().toLowerCase() ?? ''];

/** Tên gọi thường ngày của một chất ở một thể. */
const STATE_PHRASES: readonly (readonly [RegExp, Phase])[] = [
  [/nước đá|đá khô|băng tuyết|^băng$/, 'solid'],
  [/nước lỏng/, 'liquid'],
  [/hơi nước/, 'gas'],
];
/** Pha mà tên điểm trạng thái nói tới, kể cả "Nước đá", "CO₂ thể khí". */
export function phaseDescribed(label: string | undefined): Phase | undefined {
  const text = label?.normalize('NFC').trim().toLowerCase() ?? '';
  const inside = text.match(/(?:thể|pha|trạng thái) (rắn|lỏng|khí|hơi)/)?.[1];
  return phaseNamed(label) ?? (inside ? PHASE_WORDS[inside] : STATE_PHRASES.find(([pattern]) => pattern.test(text))?.[1]);
}

/** Chất rắn nhẹ hơn chất lỏng nên tăng áp suất thì nóng chảy ở nhiệt độ thấp hơn. */
const EXPANDS_ON_FREEZING = ['H2O', 'D2O', 'nước', 'Ga', 'Bi', 'Sb', 'Si', 'Ge'];
const SUBSCRIPTS = '₀₁₂₃₄₅₆₇₈₉';
export const plainFormula = (substance: string): string =>
  substance
    .normalize('NFC')
    .replace(/[₀-₉]/g, (digit) => String(SUBSCRIPTS.indexOf(digit)))
    .replace(/\\(?:mathrm|text)|[{}_\s]/g, '');
export const expandsOnFreezing = (substance: string | undefined): boolean =>
  substance !== undefined && EXPANDS_ON_FREEZING.some((name) => name.toLowerCase() === plainFormula(substance).toLowerCase());

const DEFAULT_TILT = 0.04;

/** Cung Bézier bậc hai: hai đầu và điểm điều khiển. */
export type Arc = readonly [Point2D, Point2D, Point2D];

export interface PhaseBoundaries {
  readonly sublimation: Arc;
  readonly vaporization: Arc;
  readonly meltingTop: Point2D;
}

/** Ba đường cân bằng gặp nhau ở điểm ba. Trục x là nhiệt độ, trục y là áp suất, theo thang 0..1. */
export function phaseBoundaries({ triplePoint, criticalPoint, meltingTopT, substance }: PhaseDiagramPTData): PhaseBoundaries {
  const triple = { x: triplePoint.t, y: triplePoint.p };
  const critical = { x: criticalPoint.t, y: criticalPoint.p };
  const sublimationSlope = (triple.y * 0.88) / (triple.x * 0.45);
  const half = (critical.x - triple.x) / 2;
  // Nhiệt thăng hoa lớn hơn nhiệt hóa hơi nên tại điểm ba, đường thăng hoa phải dốc hơn đường hóa hơi.
  const rise = Math.min((critical.y - triple.y) * 0.2, half * sublimationSlope * 0.7);
  return {
    sublimation: [{ x: 0, y: 0 }, { x: triple.x * 0.55, y: triple.y * 0.12 }, triple],
    vaporization: [triple, { x: triple.x + half, y: triple.y + rise }, critical],
    meltingTop: { x: meltingTopT ?? triple.x + (expandsOnFreezing(substance) ? -DEFAULT_TILT : DEFAULT_TILT), y: 1 },
  };
}

export const arcPoint = ([from, control, to]: Arc, s: number): Point2D => ({
  x: (1 - s) ** 2 * from.x + 2 * s * (1 - s) * control.x + s * s * to.x,
  y: (1 - s) ** 2 * from.y + 2 * s * (1 - s) * control.y + s * s * to.y,
});

/** Áp suất cân bằng ở nhiệt độ `t` trên một cung có nhiệt độ tăng dần. */
function pressureAt(arc: Arc, t: number): number {
  let [low, high] = [0, 1];
  for (let step = 0; step < 40; step += 1) {
    const middle = (low + high) / 2;
    if (arcPoint(arc, middle).x < t) low = middle;
    else high = middle;
  }
  return arcPoint(arc, (low + high) / 2).y;
}

/** Pha bền ở nhiệt độ `x`, áp suất `y`, đọc từ chính ba đường sẽ vẽ. */
export function phaseAt({ sublimation, vaporization, meltingTop }: PhaseBoundaries, { x, y }: Point2D): Phase {
  const [triple, , critical] = vaporization;
  if (y < triple.y) return x < triple.x && y > pressureAt(sublimation, x) ? 'solid' : 'gas';
  const melting = triple.x + ((meltingTop.x - triple.x) * (y - triple.y)) / (1 - triple.y);
  if (x < melting) return 'solid';
  if (x >= critical.x) return y >= critical.y ? 'supercritical' : 'gas';
  return x <= triple.x || y > pressureAt(vaporization, x) ? 'liquid' : 'gas';
}
