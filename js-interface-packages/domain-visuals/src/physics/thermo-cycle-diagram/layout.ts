import type { Point2D } from '../../geometry-utils.js';
import { placeLabels, type Box, type PlacedLabel, type Segment } from '../../label-layout.js';
import { niceTicks } from '../../svg-frame.js';
import type { ResolvedTheme } from '../../theme.js';
import { breakAround } from '../shared/broken-line.js';
import { measureLabel } from '../shared/quantity-label.js';
import { formatNumberVi } from '../shared/quantity-text.js';
import { cycleWork, legsOf, pressureAt } from './model.js';
import type { ThermoCycleDiagramData } from './types.js';

const CURVE_STEPS = 40;
const EXPONENTS = '⁰¹²³⁴⁵⁶⁷⁸⁹';

export interface CycleTick {
  readonly at: number;
  readonly text: string;
}

export interface CycleLayout {
  readonly plot: { readonly left: number; readonly right: number; readonly top: number; readonly bottom: number };
  /** Lưới mờ, đứt ở chỗ đi qua nhãn. */
  readonly grid: readonly Segment[];
  readonly volumeTicks: readonly CycleTick[];
  readonly pressureTicks: readonly CycleTick[];
  readonly volumeTitle: string;
  readonly pressureTitle: string;
  readonly headerY: number;
  readonly tickY: number;
  /** Đường vẽ của từng quá trình, đi từ trạng thái này sang trạng thái kế tiếp. */
  readonly legs: readonly (readonly Point2D[])[];
  readonly arrows: readonly Segment[];
  readonly states: readonly (Point2D & { readonly label: PlacedLabel })[];
  readonly work: { readonly text: string; readonly at: Point2D; readonly leader?: Segment };
}

/** Trục bắt đầu từ 0 trừ khi mọi giá trị dồn về phía xa gốc. */
function domainOf(values: readonly number[]) {
  const [min, max] = [Math.min(...values), Math.max(...values)];
  const span = max - min;
  return { min: min < max * 0.55 ? 0 : min - span * 0.3, max: max + span * 0.12 };
}

/** Lũy thừa 10 đưa ra tên trục khi số quá lớn hoặc quá nhỏ, ví dụ 200000 Pa ghi thành 2 với trục 10⁵ Pa. */
function powerOf(max: number): number {
  return max >= 1e4 || max < 0.1 ? Math.floor(Math.log10(max) + 1e-9) : 0;
}

function axisTitle(symbol: string, unit: string | undefined, power: number): string {
  const digits = [...String(Math.abs(power))].map((digit) => EXPONENTS[Number(digit)]).join('');
  const factor = power === 0 ? '' : `10${power < 0 ? '⁻' : ''}${digits}`;
  const inside = [factor, unit].filter(Boolean).join(' ');
  return inside ? `${symbol} (${inside})` : symbol;
}

function centroidOf(points: readonly Point2D[]): Point2D {
  let [area, x, y] = [0, 0, 0];
  points.forEach((a, index) => {
    const b = points[(index + 1) % points.length];
    const cross = a.x * b.y - b.x * a.y;
    area += cross;
    x += (a.x + b.x) * cross;
    y += (a.y + b.y) * cross;
  });
  return { x: x / (3 * area), y: y / (3 * area) };
}

function isInside({ x, y }: Point2D, points: readonly Point2D[]): boolean {
  return points.reduce((inside, a, index) => {
    const b = points[(index + 1) % points.length];
    return a.y > y !== b.y > y && x < a.x + ((b.x - a.x) * (y - a.y)) / (b.y - a.y) ? !inside : inside;
  }, false);
}

const distanceTo = ({ x, y }: Point2D, [from, to]: Segment) => {
  const [dx, dy] = [to.x - from.x, to.y - from.y];
  const ratio = Math.min(1, Math.max(0, ((x - from.x) * dx + (y - from.y) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(from.x + dx * ratio - x, from.y + dy * ratio - y);
};

function widestSpot(outline: readonly Point2D[], edges: readonly Segment[], states: readonly Point2D[], away: number): Point2D | undefined {
  const [xs, ys] = [outline.map(({ x }) => x), outline.map(({ y }) => y)];
  let best: Point2D | undefined;
  let widest = 0;
  for (let x = Math.min(...xs); x <= Math.max(...xs); x += 4) {
    for (let y = Math.min(...ys); y <= Math.max(...ys); y += 4) {
      const spot = { x, y };
      if (!isInside(spot, outline) || states.some((state) => Math.hypot(state.x - x, state.y - y) < away)) continue;
      const clearance = Math.min(...edges.map((edge) => distanceTo(spot, edge)));
      if (clearance > widest) [widest, best] = [clearance, spot];
    }
  }
  return best;
}

const touches = ({ x, y, width, height }: Box, [from, to]: Segment) =>
  Array.from({ length: 41 }, (_, i) => i / 40).some((ratio) => {
    const [px, py] = [from.x + (to.x - from.x) * ratio, from.y + (to.y - from.y) * ratio];
    return px > x && px < x + width && py > y && py < y + height;
  });

export function layoutThermoCycle(
  data: ThermoCycleDiagramData,
  theme: ResolvedTheme,
  width: number,
  height: number,
  hasTitle: boolean,
): CycleLayout {
  const { states, pressureUnit, volumeUnit } = data;
  const fontSize = theme.textSizes.figureLabel;
  const row = fontSize * 1.35;
  const widthOf = (text: string) => measureLabel(theme, text).width;

  const volumes = domainOf(states.map(({ volume }) => volume));
  const pressures = domainOf(states.map(({ pressure }) => pressure));
  const [vPower, pPower] = [powerOf(volumes.max), powerOf(pressures.max)];
  const volumeTitle = axisTitle('V', volumeUnit, vPower);
  const pressureTitle = axisTitle('P', pressureUnit, pPower);
  const ticksOf = ({ min, max }: typeof volumes, power: number, target: number) =>
    niceTicks(min, max, target).map((value) => ({ value, text: formatNumberVi(value / 10 ** power) }));

  const headerY = (hasTitle ? 38 : 6) + row / 2;
  const top = headerY + row / 2 + 12;
  const bottom = height - row - 8;
  const toY = (pressure: number) => bottom - ((pressure - pressures.min) / (pressures.max - pressures.min)) * (bottom - top);
  const pTicks = ticksOf(pressures, pPower, Math.max(2, Math.floor((bottom - top) / (row * 1.5))));

  const left = 14 + Math.max(...pTicks.map(({ text }) => widthOf(text)));
  const right = width - widthOf(volumeTitle) - 28;
  const toX = (volume: number) => left + ((volume - volumes.min) / (volumes.max - volumes.min)) * (right - left);
  let vTicks = ticksOf(volumes, vPower, 6);
  for (let target = 5; target > 1; target -= 1) {
    const step = vTicks.length > 1 ? toX(vTicks[1].value) - toX(vTicks[0].value) : Infinity;
    if (step >= Math.max(...vTicks.map(({ text }) => widthOf(text))) + 14) break;
    vTicks = ticksOf(volumes, vPower, target);
  }

  const at = (volume: number, pressure: number): Point2D => ({ x: toX(volume), y: toY(pressure) });
  const legs = legsOf(data).map((leg) => {
    const { from, to } = leg;
    if (leg.exponent === undefined) return [at(from.volume, from.pressure), at(to.volume, to.pressure)];
    return Array.from({ length: CURVE_STEPS + 1 }, (_, i) => {
      if (i === CURVE_STEPS) return at(to.volume, to.pressure);
      const volume = from.volume + ((to.volume - from.volume) * i) / CURVE_STEPS;
      return at(volume, pressureAt(leg, volume));
    });
  });
  const outline = legs.flatMap((points) => points.slice(0, -1));
  const edges: Segment[] = legs.flatMap((points) => points.slice(1).map((point, index): Segment => [points[index], point]));

  // Mũi tên chiều nằm ở giữa mỗi quá trình, theo độ dài nét vẽ.
  const head = arrowHead(theme);
  const arrows = legs.flatMap((points): Segment[] => {
    const lengths = points.slice(1).map((point, index) => Math.hypot(point.x - points[index].x, point.y - points[index].y));
    const total = lengths.reduce((sum, item) => sum + item, 0);
    if (total < head * 2.6) return [];
    let travelled = 0;
    const target = total / 2 + head / 2;
    const index = lengths.findIndex((length) => (travelled += length) >= target);
    const [from, to] = [points[index], points[index + 1]];
    const ratio = 1 - (travelled - target) / lengths[index];
    const tip = { x: from.x + (to.x - from.x) * ratio, y: from.y + (to.y - from.y) * ratio };
    const unit = { x: (to.x - from.x) / lengths[index], y: (to.y - from.y) / lengths[index] };
    return [[{ x: tip.x - unit.x * head, y: tip.y - unit.y * head }, tip]];
  });

  const centroid = centroidOf(outline);
  const gridLines: Segment[] = [
    ...vTicks.map(({ value }): Segment => [{ x: toX(value), y: top }, { x: toX(value), y: bottom }]),
    ...pTicks.map(({ value }): Segment => [{ x: left, y: toY(value) }, { x: right, y: toY(value) }]),
  ];

  // W nằm trong lòng chu trình ở chỗ gần trọng tâm nhất mà không chạm nét nào.
  const text = `W ${cycleWork(data) > 0 ? '>' : '<'} 0`;
  const size = measureLabel(theme, text);
  const boxAt = ({ x, y }: Point2D, pad: number): Box => ({
    x: x - size.width / 2 - pad,
    y: y - size.height / 2 - pad,
    width: size.width + 2 * pad,
    height: size.height + 2 * pad,
  });
  const candidates: { at: Point2D; cost: number }[] = [];
  for (let dx = -12; dx <= 12; dx += 1) {
    for (let dy = -12; dy <= 12; dy += 1) {
      const spot = { x: centroid.x + dx * 6, y: centroid.y + dy * 6 };
      if (!isInside(spot, outline) || edges.some((edge) => touches(boxAt(spot, head * 0.45), edge))) continue;
      const crossing = gridLines.filter((line) => touches(boxAt(spot, 0), line)).length;
      candidates.push({ at: spot, cost: Math.hypot(dx, dy) + crossing * 6 });
    }
  }
  const inside = candidates.sort((a, b) => a.cost - b.cost)[0]?.at;

  // Không đủ chỗ thì W đứng ngoài, đoạn gióng chỉ vào chỗ rộng nhất của diện tích và tránh các trạng thái.
  const target = inside ?? widestSpot(outline, edges, states.map(({ volume, pressure }) => at(volume, pressure)), fontSize * 1.2) ?? centroid;

  const obstacles = {
    segments: [
      ...edges,
      [{ x: left, y: top - 10 }, { x: left, y: bottom }] as const,
      [{ x: left, y: bottom }, { x: right, y: bottom }] as const,
    ],
    boxes: [
      ...arrows.map(([from, to]): Box => ({
        x: (from.x + to.x) / 2 - head * 0.6,
        y: (from.y + to.y) / 2 - head * 0.6,
        width: head * 1.2,
        height: head * 1.2,
      })),
      ...(inside ? [boxAt(inside, 0)] : []),
    ],
  };
  const middle = {
    x: outline.reduce((sum, { x }) => sum + x, 0) / outline.length,
    y: outline.reduce((sum, { y }) => sum + y, 0) / outline.length,
  };
  const spots = states.map(({ volume, pressure }) => at(volume, pressure));
  const bounds = { x: left + 3, y: top - 10, width: right - left + 16, height: bottom - top + 7 };
  const placed = placeLabels(
    spots.map((spot, index) => ({
      at: spot,
      ...measureLabel(theme, states[index].label),
      gap: 8,
      preferredDeg: (Math.atan2(spot.y - middle.y, spot.x - middle.x) * 180) / Math.PI,
    })),
    bounds,
    obstacles,
  );
  const stateBoxes = placed.map(({ box }) => box);
  const outsideSpots = [315, 0, 270, 45, 135, 225].map((preferredDeg) => {
    const request = { at: target, ...size, gap: fontSize * 1.6, preferredDeg };
    const [label] = placeLabels([request], bounds, { ...obstacles, boxes: [...obstacles.boxes, ...stateBoxes] });
    return { label, leader: [leaderStart(label.box, target), target] as const };
  });
  const outside =
    outsideSpots.find(
      ({ label, leader }) =>
        label.clear && !stateBoxes.some((box) => touches(box, leader)) && spots.every((spot) => distanceTo(spot, leader) > 9),
    ) ?? outsideSpots[0];
  const labelBoxes = [...stateBoxes, inside ? boxAt(inside, 0) : outside.label.box];

  return {
    plot: { left, right, top, bottom },
    grid: [
      ...vTicks.flatMap(({ value }) => breakAround('y', toX(value), top, bottom, labelBoxes)),
      ...pTicks.flatMap(({ value }) => breakAround('x', toY(value), left, right, labelBoxes)),
    ],
    volumeTicks: vTicks.map(({ value, text: label }) => ({ at: toX(value), text: label })),
    pressureTicks: pTicks.map(({ value, text: label }) => ({ at: toY(value), text: label })),
    volumeTitle,
    pressureTitle,
    headerY,
    tickY: bottom + 6 + row / 2,
    legs,
    arrows,
    states: spots.map((spot, index) => ({ ...spot, label: placed[index] })),
    work: {
      text,
      at: inside ?? outside.label,
      leader: inside ? undefined : outside.leader,
    },
  };
}

export const arrowHead = (theme: ResolvedTheme) => theme.textSizes.figureLabel * 0.8;

/** Điểm sát mép hộp nhãn, về phía `target`. */
function leaderStart({ x, y, width, height }: Box, target: Point2D): Point2D {
  return { x: Math.min(x + width + 2, Math.max(x - 2, target.x)), y: Math.min(y + height + 2, Math.max(y - 2, target.y)) };
}
