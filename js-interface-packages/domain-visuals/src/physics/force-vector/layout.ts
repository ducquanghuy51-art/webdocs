import type { Point2D } from '../../geometry-utils.js';
import { placeLabels, type Box, type LabelRequest, type PlacedLabel, type Segment } from '../../label-layout.js';
import type { ResolvedTheme } from '../../theme.js';
import { measureLabel } from '../shared/quantity-label.js';
import { formatNumberVi } from '../shared/quantity-text.js';
import { isForce, resultantOf, showsResultant, vectorLabel, vectorsOf } from './model.js';
import type { ForceVectorData, ForceVectorItem } from './types.js';

const MARGIN = 12;
const LABEL_GAP = 7;
/** Phần khung dành cho mũi tên dài nhất; quá mức này hình thành chỉ còn một mũi tên. */
const MAX_LENGTH_RATIO = 0.52;

interface Ray {
  readonly from: Point2D;
  readonly to: Point2D;
}

export interface VectorArrow extends Ray {
  readonly vector: ForceVectorItem;
  /** Vị trí trong danh sách, để chọn màu. */
  readonly index: number;
  readonly text: string;
  readonly label: PlacedLabel;
}

export interface ForceLayout {
  readonly origin: Point2D;
  readonly arrows: readonly VectorArrow[];
  readonly resultant?: Ray & { readonly label: PlacedLabel };
  /** Hai cạnh còn lại của hình bình hành khi tổng hợp đúng hai lực. */
  readonly guides: readonly Segment[];
  readonly block: { readonly halfWidth: number; readonly halfHeight: number; readonly turnDeg: number };
  readonly bodyLabel: Point2D;
  /** Hai đường gióng mờ qua vật tự do, chừa khoảng hở quanh nhãn. */
  readonly axes: readonly Segment[];
  readonly wedge?: {
    readonly foot: Point2D;
    readonly top: Point2D;
    readonly corner: Point2D;
    readonly arcRadius: number;
    readonly angleText: string;
    readonly angleLabel: Point2D;
  };
  /** Chiều dài đầu mũi tên, đủ ngắn để mũi tên bé nhất vẫn còn thân. */
  readonly head: number;
}

const toRad = (deg: number) => (deg * Math.PI) / 180;
/** Hướng trên SVG, trục y hướng xuống. */
const direction = (deg: number): Point2D => ({ x: Math.cos(toRad(deg)), y: -Math.sin(toRad(deg)) });
const along = (from: Point2D, unit: Point2D, length: number): Point2D => ({
  x: from.x + unit.x * length,
  y: from.y + unit.y * length,
});
const boxAround = ({ x, y }: Point2D, width: number, height: number): Box => ({
  x: x - width / 2,
  y: y - height / 2,
  width,
  height,
});

const CENTER: Point2D = { x: 0, y: 0 };

function intersects(a: Ray, b: Ray): boolean {
  const side = ({ from, to }: Ray, { x, y }: Point2D) => (to.x - from.x) * (y - from.y) - (to.y - from.y) * (x - from.x);
  return side(a, b.from) * side(a, b.to) < 0 && side(b, a.from) * side(b, a.to) < 0;
}

const crosses = (box: Box, segments: readonly Segment[]) =>
  segments.some(([from, to]) =>
    Array.from({ length: 61 }, (_, i) => i / 60).some((ratio) => {
      const x = from.x + (to.x - from.x) * ratio;
      const y = from.y + (to.y - from.y) * ratio;
      return x > box.x - 2 && x < box.x + box.width + 2 && y > box.y - 1 && y < box.y + box.height + 1;
    }),
  );

/** Đoạn thẳng song song với trục `axis`, đứt ở những chỗ đi qua nhãn. */
function breakAround(axis: 'x' | 'y', at: number, start: number, end: number, boxes: readonly Box[]): Segment[] {
  const spans = boxes
    .map(({ x, y, width, height }) => (axis === 'x' ? [y, height, x, width] : [x, width, y, height]))
    .filter(([across, thickness]) => at > across - 2 && at < across + thickness + 2)
    .map(([, , from, length]) => [from - 6, from + length + 6] as const)
    .sort(([a], [b]) => a - b);
  const pieces: Segment[] = [];
  let cursor = start;
  for (const [from, to] of [...spans, [end, end] as const]) {
    if (from > cursor + 4) {
      const stop = Math.min(from, end);
      pieces.push(axis === 'x' ? [{ x: cursor, y: at }, { x: stop, y: at }] : [{ x: at, y: cursor }, { x: at, y: stop }]);
    }
    cursor = Math.max(cursor, to);
  }
  return pieces;
}

/** Hướng nằm giữa khoảng trống rộng nhất quanh vật (độ, theo chiều toán học). */
function widestGap(angles: readonly number[]): number {
  if (angles.length === 0) return 225;
  const sorted = angles.map((deg) => ((deg % 360) + 360) % 360).sort((a, b) => a - b);
  let best = { size: -1, middle: 225 };
  sorted.forEach((from, index) => {
    const to = index + 1 < sorted.length ? sorted[index + 1] : sorted[0] + 360;
    if (to - from > best.size + 1e-6) best = { size: to - from, middle: (from + to) / 2 };
  });
  return best.middle;
}

export function layoutForceVector(
  data: ForceVectorData,
  theme: ResolvedTheme,
  width: number,
  height: number,
  hasTitle: boolean,
): ForceLayout {
  const { inclineAngleDeg: incline, bodyLabel = 'm' } = data;
  const fontSize = theme.textSizes.figureLabel;
  const vectors = vectorsOf(data);
  const forces = vectors.filter(isForce);
  const resultant = showsResultant(data) ? resultantOf(data) : undefined;
  // Tên ngắn nằm trong một góc của khối; tên dài đưa ra ngoài và khối thu nhỏ lại.
  const bodySize = measureLabel(theme, bodyLabel);
  const fitsInside = bodySize.width < fontSize * 1.75;
  const halfWidth = fontSize * (fitsInside ? 1.85 : 1.35);
  const halfHeight = fontSize * (fitsInside ? 1.4 : 1.05);
  const turnDeg = incline ?? 0;
  const slope = direction(turnDeg);
  const up = direction(90 + turnDeg);

  const topForce = Math.max(resultant?.magnitude ?? 0, ...forces.map(({ magnitude }) => magnitude), 1e-9);
  const topOf = (unit?: string) =>
    Math.max(...vectors.filter((vector) => !isForce(vector) && vector.unit === unit).map(({ magnitude }) => magnitude));

  /** Lòng dốc phải chứa đủ nhãn của lực hướng xuống. */
  const weightLabel = Math.max(
    0,
    ...vectors.filter(({ angleDeg }) => direction(angleDeg).y > 0.99).map((vector) => measureLabel(theme, vectorLabel(vector)).width),
  );

  /** Vẽ quanh gốc (0, 0) với mũi tên lực dài nhất bằng `size`. */
  const build = (size: number) => {
    const twins = new Map<number, number>();
    const rays = vectors.map((vector): Ray => {
      const unit = direction(vector.angleDeg);
      if (!isForce(vector)) {
        // Gia tốc và vận tốc không phải lực: đặt tách khỏi vật, ở phía trên.
        const upper = direction(vector.angleDeg + 90).y <= 1e-9 ? 90 : -90;
        const [above, below] = [upper, -upper].map((turn): Ray => {
          const start = along(along(CENTER, direction(vector.angleDeg + turn), halfHeight + fontSize * 0.9), unit, halfWidth * 0.55);
          return { from: start, to: along(start, unit, (vector.magnitude / topOf(vector.unit)) * size * 0.55) };
        });
        const blocked = forces.some((force) =>
          intersects(above, { from: CENTER, to: along(CENTER, direction(force.angleDeg), (force.magnitude / topForce) * size) }),
        );
        return blocked && incline === undefined ? below : above;
      }
      // Các lực cùng hướng nằm song song cạnh nhau, không che nhau.
      const heading = Math.round((((vector.angleDeg % 360) + 360) % 360) / 2) % 180;
      const twin = twins.get(heading) ?? 0;
      twins.set(heading, twin + 1);
      const start = along(CENTER, direction(vector.angleDeg + 90), Math.ceil(twin / 2) * (twin % 2 ? 9 : -9));
      return { from: start, to: along(start, unit, (vector.magnitude / topForce) * size) };
    });
    const sum: Ray | undefined = resultant && {
      from: CENTER,
      to: along(CENTER, direction(resultant.angleDeg), (resultant.magnitude / topForce) * size),
    };
    let wedge: { foot: Point2D; top: Point2D; corner: Point2D } | undefined;
    if (incline !== undefined) {
      const contact = along(CENTER, up, -halfHeight);
      const lowest = Math.max(...rays.map(({ to }) => to.y));
      // Mặt đất nằm dưới ngọn trọng lực khi góc nghiêng đủ lớn để hình không bị kéo quá rộng.
      const belowTip = LABEL_GAP + fontSize * (incline > 40 ? 2.9 : 1.75);
      const toGround = (lowest + belowTip - contact.y) / -slope.y;
      const downhill = Math.max(halfWidth * 2.2, Math.min(toGround, size * 2.1));
      const foot = along(contact, slope, -downhill);
      const top = along(contact, slope, Math.max(halfWidth * 1.7, size * 0.95, (LABEL_GAP * 2 + weightLabel) / slope.x));
      wedge = { foot, top, corner: { x: top.x, y: foot.y } };
    }
    return { rays, sum, wedge };
  };

  const labels = vectors.map((vector) => ({ text: vectorLabel(vector), ...measureLabel(theme, vectorLabel(vector)) }));
  const resultantSize = measureLabel(theme, RESULTANT_LABEL);
  const request = (at: Point2D, from: Point2D, size: { width: number; height: number }): LabelRequest => ({
    at,
    width: size.width,
    height: size.height,
    gap: LABEL_GAP,
    preferredDeg: (Math.atan2(at.y - from.y, at.x - from.x) * 180) / Math.PI,
  });

  const boundsOf = (size: number): Box => {
    const { rays, sum, wedge } = build(size);
    const tips = [
      ...rays.map((ray, index) => request(ray.to, ray.from, labels[index])),
      ...(sum ? [request(sum.to, sum.from, resultantSize)] : []),
    ];
    const corner = Math.hypot(halfWidth, halfHeight);
    const xs: number[] = [-corner, corner];
    const ys: number[] = [-corner, corner];
    for (const { at, width: w, height: h, gap = 0, preferredDeg = 0 } of tips) {
      const x = at.x + Math.cos(toRad(preferredDeg)) * (gap + w / 2);
      const y = at.y + Math.sin(toRad(preferredDeg)) * (gap + h / 2);
      xs.push(at.x, x - w / 2, x + w / 2);
      ys.push(at.y, y - h / 2, y + h / 2);
    }
    if (wedge) {
      xs.push(wedge.foot.x, wedge.top.x);
      ys.push(wedge.foot.y, wedge.top.y);
    }
    const x = Math.min(...xs);
    const y = Math.min(...ys);
    return { x, y, width: Math.max(...xs) - x, height: Math.max(...ys) - y };
  };

  const top = hasTitle ? 42 : MARGIN;
  const frame: Box = { x: MARGIN, y: top, width: width - 2 * MARGIN, height: height - top - MARGIN };
  let low = 20;
  let high = Math.max(low, Math.min(frame.width, frame.height) * (incline === undefined ? MAX_LENGTH_RATIO : 1));
  const fits = (size: number) => {
    const box = boundsOf(size);
    return box.width <= frame.width && box.height <= frame.height;
  };
  if (fits(high)) low = high;
  for (let i = 0; i < 24 && high - low > 0.1; i += 1) {
    const middle = (low + high) / 2;
    if (fits(middle)) low = middle;
    else high = middle;
  }

  const box = boundsOf(low);
  const origin = {
    x: frame.x + (frame.width - box.width) / 2 - box.x,
    y: frame.y + (frame.height - box.height) / 2 - box.y,
  };
  const place = ({ x, y }: Point2D): Point2D => ({ x: x + origin.x, y: y + origin.y });
  const placeRay = ({ from, to }: Ray): Ray => ({ from: place(from), to: place(to) });
  const drawn = build(low);
  const rays = drawn.rays.map(placeRay);
  const sum = drawn.sum && placeRay(drawn.sum);
  const wedge = drawn.wedge && {
    foot: place(drawn.wedge.foot),
    top: place(drawn.wedge.top),
    corner: place(drawn.wedge.corner),
  };
  const guides: readonly Segment[] =
    sum && forces.length === 2 ? rays.filter((_, index) => isForce(vectors[index])).map(({ to }) => [to, sum.to] as const) : [];

  const segments: Segment[] = [
    ...[...rays, ...(sum ? [sum] : [])].map(({ from, to }) => [from, to] as const),
    ...guides,
    ...(wedge ? ([[wedge.foot, wedge.top], [wedge.foot, wedge.corner], [wedge.corner, wedge.top]] as const) : []),
  ];

  // Góc nghiêng: đặt trong lòng góc khi đủ chỗ, không thì đặt dưới cạnh đáy.
  const angleText = incline === undefined ? '' : `\\alpha = ${formatNumberVi(incline, 1)}°`;
  const angleSize = measureLabel(theme, angleText);
  const arcRadius = fontSize * 2.4;
  let angleLabel: Point2D = origin;
  if (wedge && incline !== undefined) {
    const x = wedge.foot.x + arcRadius + 6 + angleSize.width / 2;
    const inside = { x, y: wedge.foot.y - angleSize.height * 0.62 };
    const room = Math.tan(toRad(incline)) * (arcRadius + 6) > angleSize.height * 1.25;
    angleLabel =
      room && !crosses(boxAround(inside, angleSize.width, angleSize.height), segments)
        ? inside
        : { x, y: Math.min(wedge.foot.y + angleSize.height * 0.7, height - angleSize.height / 2 - 2) };
  }

  const corners = [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ].map(([side, rise]) =>
    along(along(origin, slope, (side * halfWidth) / 2), up, (rise * halfHeight) / 2),
  );
  const free = corners.find(
    (corner) =>
      fitsInside && !crosses(boxAround(corner, bodySize.width, fontSize * 0.7), segments),
  );
  const blockBox = boxAround(origin, 2 * (halfWidth * slope.x - halfHeight * slope.y), 2 * (halfHeight * slope.x - halfWidth * slope.y));
  const bounds = { x: 4, y: hasTitle ? 36 : 4, width: width - 8, height: height - (hasTitle ? 40 : 8) };
  const fixedBoxes = [blockBox, ...(wedge ? [boxAround(angleLabel, angleSize.width, angleSize.height)] : [])];
  const placed = placeLabels(
    [
      ...rays.map((ray, index) => request(ray.to, ray.from, labels[index])),
      ...(sum ? [request(sum.to, sum.from, resultantSize)] : []),
    ],
    bounds,
    { boxes: fixedBoxes, segments },
  );
  const [bodySpot] = placeLabels(
    [
      {
        at: origin,
        ...bodySize,
        gap: halfHeight + 6,
        preferredDeg: -widestGap([
          ...vectors.map(({ angleDeg }) => angleDeg),
          ...(resultant ? [resultant.angleDeg] : []),
          // Lòng dốc không phải chỗ trống.
          ...(incline === undefined ? [] : Array.from({ length: 7 }, (_, i) => 180 + incline + i * 30)),
        ]),
      },
    ],
    bounds,
    {
      boxes: [...fixedBoxes, ...placed.map((item) => item.box)],
      segments: [
        ...segments,
        // Tên vật đặt trong lòng dốc sẽ bị hiểu là tên của dốc.
        ...(wedge
          ? Array.from({ length: 9 }, (_, i): Segment => {
              const ratio = (i + 1) / 10;
              const x = wedge.foot.x + (wedge.top.x - wedge.foot.x) * ratio;
              return [{ x, y: wedge.foot.y + (wedge.top.y - wedge.foot.y) * ratio }, { x: wedge.corner.x, y: wedge.foot.y + (wedge.top.y - wedge.foot.y) * ratio }];
            })
          : []),
      ],
    },
  );

  const labelBoxes = [...placed, ...(free ? [] : [bodySpot])].map((item) => item.box);
  const axes = wedge
    ? []
    : [
        ...breakAround('x', origin.y, 24, width - 24, labelBoxes),
        ...breakAround('y', origin.x, hasTitle ? 44 : 20, height - 20, labelBoxes),
      ];

  const shortest = Math.min(...rays.map(({ from, to }) => Math.hypot(to.x - from.x, to.y - from.y)));
  return {
    origin,
    arrows: rays.map((ray, index) => ({ ...ray, vector: vectors[index], index, text: labels[index].text, label: placed[index] })),
    resultant: sum && { ...sum, label: placed[rays.length] },
    guides,
    axes,
    block: { halfWidth, halfHeight, turnDeg },
    bodyLabel: free ?? bodySpot,
    wedge: wedge && { ...wedge, arcRadius, angleText, angleLabel },
    head: Math.max(6, Math.min(fontSize * 1.15, shortest * 0.6)),
  };
}

export const RESULTANT_LABEL = '\\vec{R}';
