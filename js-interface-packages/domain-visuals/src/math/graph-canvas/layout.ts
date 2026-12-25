import { fitBoundsToViewport, type Point2D } from '../../geometry-utils.js';
import { placeLabels, type Box, type PlacedLabel, type Segment } from '../../label-layout.js';
import type { ResolvedTheme } from '../../theme.js';
import { fitLabels, type FrameSize } from '../shared/fit-labels.js';
import { formatNumberVi, measureMath } from '../shared/math-text.js';
import type { GraphCanvasData, GraphEdgeItem } from './types.js';

const SMALLEST_RADIUS = 18;
const CURVE_STEPS = 16;

export const weightText = (weight: string | number) => (typeof weight === 'number' ? formatNumberVi(weight) : weight);

interface LayoutInput extends FrameSize {
  readonly data: GraphCanvasData;
  readonly theme: ResolvedTheme;
  readonly hasTitle: boolean;
  readonly latex: boolean;
}

const mix = (a: Point2D, b: Point2D, part: number) => ({ x: a.x + (b.x - a.x) * part, y: a.y + (b.y - a.y) * part });
const distance = (a: Point2D, b: Point2D) => Math.hypot(a.x - b.x, a.y - b.y);

const turn = (a: Point2D, b: Point2D, c: Point2D) => Math.sign((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x));
const intersects = (a: Point2D, b: Point2D, c: Point2D, d: Point2D) => turn(a, b, c) !== turn(a, b, d) && turn(c, d, a) !== turn(c, d, b);

/** Cung bậc hai từ tâm đỉnh này tới tâm đỉnh kia, đã cắt bớt phần nằm trong hai đỉnh. */
function arcBetween(from: Point2D, to: Point2D, bend: number, radius: number) {
  const middle = mix(from, to, 0.5);
  const control = { x: middle.x - (to.y - from.y) * bend, y: middle.y + (to.x - from.x) * bend };
  const at = (part: number) => mix(mix(from, control, part), mix(control, to, part), part);
  const cut = (center: Point2D, inside: number, outside: number) => {
    let [near, far] = [inside, outside];
    for (let i = 0; i < 24; i += 1) {
      const half = (near + far) / 2;
      if (distance(at(half), center) < radius) near = half;
      else far = half;
    }
    return far;
  };
  const [start, end] = [cut(from, 0, 0.5), cut(to, 1, 0.5)];
  return {
    start: at(start),
    end: at(end),
    control: mix(mix(from, control, start), mix(control, to, start), end),
    along: (part: number) => at(start + (end - start) * part),
  };
}

function layoutAt({ data, hasTitle, latex, width, height }: LayoutInput, labelSize: number) {
  const { nodes, edges } = data;
  const nameWidth = Math.max(...nodes.map(({ id, label }) => measureMath(label ?? id, labelSize, latex).width));
  const radius = Math.max(SMALLEST_RADIUS, labelSize * 0.95, nameWidth / 2 + 5);
  const top = hasTitle ? 44 : 8;
  const inset = radius * 0.6;
  const fit = fitBoundsToViewport(
    nodes,
    { x: inset, y: top + inset, width: width - inset * 2, height: height - top - 8 - inset * 2 },
    0.12,
    false,
  );
  const spots = nodes.map((node) => fit.toSvg(node));
  const at = (id: string) => spots[nodes.findIndex((node) => node.id === id)];
  let clear = spots.every((spot, i) => spots.slice(i + 1).every((other) => distance(spot, other) > radius * 2 + 16));

  const isPaired = ({ from, to }: GraphEdgeItem) => edges.some((other) => other.from === to && other.to === from);
  /** Số cạnh không chung đỉnh (xét theo dây cung thẳng) mà đường này cắt qua. */
  const crossingsOf = (edge: GraphEdgeItem, samples: readonly Point2D[]) =>
    edges.filter((other) => {
      if ([other.from, other.to].some((id) => id === edge.from || id === edge.to)) return false;
      const [a, b] = [at(other.from), at(other.to)];
      return samples.slice(1).some((spot, i) => intersects(samples[i], spot, a, b));
    }).length;
  const arcs = edges.map((edge) => {
    const [from, to] = [at(edge.from), at(edge.to)];
    const others = spots.filter((spot) => spot !== from && spot !== to);
    // Hai cung ngược chiều cong về hai phía; cạnh vướng đỉnh khác thì vòng qua đỉnh đó.
    const bends = isPaired(edge) ? [0.22, 0.36, 0.5, 0.7] : [0, 0.25, -0.25, 0.3, -0.3, 0.5, -0.5, 0.75, -0.75];
    const tries = bends.map((bend) => {
      const arc = arcBetween(from, to, bend, radius);
      const samples = Array.from({ length: CURVE_STEPS + 1 }, (_, i) => arc.along(i / CURVE_STEPS));
      const passes = samples.every((spot) => others.every((other) => distance(spot, other) > radius + 6));
      const inside = samples.every(({ x, y }) => x > 4 && y > top - 4 && x < width - 4 && y < height - 4);
      return { ...arc, bend, samples, passes, inside, crossings: crossingsOf(edge, samples), normal: (Math.atan2(to.x - from.x, -(to.y - from.y)) * 180) / Math.PI };
    });
    // Cạnh phải vòng thì vòng về phía ít cắt cạnh khác, để trọng số không lọt vào giữa các cung khác.
    const open = tries.filter(({ passes }) => passes);
    const framed = open.filter(({ inside }) => inside);
    const chosen = [...(framed.length ? framed : open)].sort((a, b) => a.crossings - b.crossings)[0];
    clear &&= chosen !== undefined;
    return chosen ?? tries[0];
  });

  const segments: readonly Segment[] = arcs.flatMap(({ samples }) => samples.slice(1).map((spot, i): Segment => [samples[i], spot]));
  const taken: Box[] = spots.map(({ x, y }) => ({ x: x - radius - 1, y: y - radius - 1, width: radius * 2 + 2, height: radius * 2 + 2 }));
  const bounds: Box = { x: 4, y: hasTitle ? 44 : 4, width: width - 8, height: height - (hasTitle ? 48 : 8) };
  const weights = edges.map(({ weight }, index): PlacedLabel | undefined => {
    if (weight === undefined) return undefined;
    const { along, normal, bend } = arcs[index];
    const box = measureMath(weightText(weight), labelSize, latex);
    const tries = [0.5, 0.42, 0.58, 0.34, 0.66, 0.25, 0.75].map(
      (part) =>
        placeLabels(
          [{ at: along(part), width: box.width + 4, height: box.height + 2, gap: 4, preferredDeg: bend < 0 || (bend === 0 && normal > 0) ? normal + 180 : normal }],
          bounds,
          { boxes: taken, segments },
        )[0],
    );
    // Ưu tiên chỗ đứng riêng cạnh này; kẹp giữa hai cạnh thì khó biết số thuộc về cạnh nào.
    const reach = Math.max(box.width, box.height) / 2 + labelSize * 0.5;
    const alone = (item: PlacedLabel) =>
      item.clear && arcs.every(({ samples }, other) => other === index || samples.every((spot) => distance(spot, item) > reach));
    const placed = tries.find(alone) ?? tries.find((item) => item.clear) ?? tries[0];
    clear &&= placed.clear;
    taken.push(placed.box);
    return placed;
  });

  // Cạnh vòng rộng không được ra ngoài khung.
  clear &&= arcs.every(({ samples }) => samples.every(({ x, y }) => x > 4 && y > top - 4 && x < width - 4 && y < height - 4));
  return { width, height, labelSize, radius, spots, arcs, weights, clear };
}

export const layoutGraphCanvas = (input: LayoutInput) =>
  fitLabels(input.theme, input, (size, labelSize) => layoutAt({ ...input, ...size }, labelSize));
