import { fitBoundsToViewport, trimEndpoint, type Point2D } from '../../geometry-utils.js';
import { placeLabels, type Box, type Segment } from '../../label-layout.js';
import type { ResolvedTheme } from '../../theme.js';
import { fitLabels, type FrameSize } from '../shared/fit-labels.js';
import { measureMath } from '../shared/math-text.js';
import { angleDegrees, isRightAngle, pointsById } from './model.js';
import type { GeometryCanvasData } from './types.js';

export const DOT = 4.5;
const CIRCLE_SIDES = 48;

interface LayoutInput extends FrameSize {
  readonly data: GeometryCanvasData;
  readonly theme: ResolvedTheme;
  readonly hasTitle: boolean;
  readonly latex: boolean;
}

/** Hướng theo độ, chiều kim đồng hồ từ bên phải, như `placeLabels` dùng. */
const headingOf = (dx: number, dy: number) => (Math.atan2(dy, dx) * 180) / Math.PI;

function layoutAt({ data, hasTitle, latex, width, height }: LayoutInput, labelSize: number) {
  const { points, segments = [], circles = [], angles = [] } = data;
  const corners = circles.flatMap(({ cx, cy, r }) => [{ x: cx - r, y: cy - r }, { x: cx + r, y: cy + r }]);
  const top = hasTitle ? 48 : 20;
  const fit = fitBoundsToViewport([...points, ...corners], { x: 24, y: top, width: width - 48, height: height - top - 20 }, 0.14);
  const byId = pointsById(points);
  const at = (id: string) => fit.toSvg(byId.get(id)!);
  const spots = points.map((point) => fit.toSvg(point));
  const center = {
    x: spots.reduce((sum, spot) => sum + spot.x, 0) / Math.max(1, spots.length),
    y: spots.reduce((sum, spot) => sum + spot.y, 0) / Math.max(1, spots.length),
  };
  const rings = circles.map(({ cx, cy, r }) => ({ ...fit.toSvg({ x: cx, y: cy }), r: r * fit.scale }));
  const sides = segments.map(({ from, to }) => trimEndpoint(at(from), at(to), DOT, DOT));

  const marks = angles.map((angle) => {
    const vertex = at(angle.at);
    const arms = [at(angle.from), at(angle.to)].map(({ x, y }) => {
      const length = Math.hypot(x - vertex.x, y - vertex.y);
      return { x: (x - vertex.x) / length, y: (y - vertex.y) / length, length };
    });
    const [u, v] = arms;
    const right = isRightAngle(angleDegrees(angle, byId));
    const size = Math.min(right ? 13 : 24, Math.min(u.length, v.length) * 0.4);
    const on = (arm: Point2D) => ({ x: vertex.x + arm.x * size, y: vertex.y + arm.y * size });
    const [start, end] = [on(u), on(v)];
    // Hai cạnh thẳng hàng thì phân giác là đường vuông góc.
    const straight = Math.hypot(u.x + v.x, u.y + v.y) < 1e-3;
    const bisector = straight ? { x: u.y, y: -u.x } : { x: u.x + v.x, y: u.y + v.y };
    const bisectorLength = Math.hypot(bisector.x, bisector.y);
    const middle = { x: vertex.x + (bisector.x / bisectorLength) * size, y: vertex.y + (bisector.y / bisectorLength) * size };
    const corner = { x: vertex.x + (u.x + v.x) * size, y: vertex.y + (u.y + v.y) * size };
    const sweep = u.x * v.y - u.y * v.x > 0 ? 1 : 0;
    const xy = ({ x, y }: Point2D) => `${x.toFixed(2)} ${y.toFixed(2)}`;
    const outline: readonly Segment[] = right ? [[start, corner], [corner, end]] : [[start, middle], [middle, end]];
    return {
      path: right ? `M ${xy(start)} L ${xy(corner)} L ${xy(end)}` : `M ${xy(start)} A ${size.toFixed(2)} ${size.toFixed(2)} 0 0 ${sweep} ${xy(end)}`,
      tip: right ? corner : middle,
      heading: headingOf(bisector.x, bisector.y),
      outline,
    };
  });

  const obstacles: readonly Segment[] = [
    ...sides.map(({ start, end }): Segment => [start, end]),
    ...marks.flatMap(({ outline }) => outline),
    ...rings.flatMap(({ x, y, r }) => {
      const on = (i: number) => ({ x: x + r * Math.cos((i * 2 * Math.PI) / CIRCLE_SIDES), y: y + r * Math.sin((i * 2 * Math.PI) / CIRCLE_SIDES) });
      return Array.from({ length: CIRCLE_SIDES }, (_, i): Segment => [on(i), on(i + 1)]);
    }),
  ];
  const taken: Box[] = spots.map(({ x, y }) => ({ x: x - DOT, y: y - DOT, width: DOT * 2, height: DOT * 2 }));
  const bounds: Box = { x: 6, y: hasTitle ? 36 : 6, width: width - 12, height: height - (hasTitle ? 42 : 12) };
  let clear = true;
  const place = (text: string, spot: Point2D, gap: number, preferredDeg: number) => {
    const box = measureMath(text, labelSize, latex);
    const [placed] = placeLabels([{ at: spot, width: box.width + 2, height: box.height, gap, preferredDeg }], bounds, { boxes: taken, segments: obstacles });
    clear &&= placed.clear;
    taken.push(placed.box);
    return { text, x: placed.x, y: placed.y };
  };
  const outward = ({ x, y }: Point2D) => (Math.hypot(x - center.x, y - center.y) > 1 ? headingOf(x - center.x, y - center.y) : 270);

  const pointLabels = points.map(({ id, label }, index) => place(label ?? id, spots[index], DOT + 4, outward(spots[index])));
  const segmentLabels = segments.flatMap(({ from, to, label }) => {
    if (!label) return [];
    const [a, b] = [at(from), at(to)];
    // Giữa đoạn đã có điểm khác thì nhãn dịch dọc đoạn, để không bị đọc nhầm thành tên điểm.
    const spotAt = (part: number) => ({ x: a.x + (b.x - a.x) * part, y: a.y + (b.y - a.y) * part });
    const nearest = (spot: Point2D) => Math.min(...spots.map((other) => Math.hypot(other.x - spot.x, other.y - spot.y)));
    const candidates = [0.5, 0.38, 0.62, 0.28, 0.72].map(spotAt);
    const middle = candidates.find((spot) => nearest(spot) > labelSize * 1.6) ?? candidates[0];
    const normal = { x: a.y - b.y, y: b.x - a.x };
    const side = normal.x * (middle.x - center.x) + normal.y * (middle.y - center.y) >= 0 ? 1 : -1;
    return [place(label, middle, 5, headingOf(normal.x * side, normal.y * side))];
  });
  const angleLabels = angles.flatMap(({ label }, index) => (label ? [place(label, marks[index].tip, 3, marks[index].heading)] : []));

  return { width, height, labelSize, at, spots, rings, sides, marks, pointLabels, segmentLabels, angleLabels, clear };
}

export const layoutGeometryCanvas = (input: LayoutInput) =>
  fitLabels(input.theme, input, (size, labelSize) => layoutAt({ ...input, ...size }, labelSize));
