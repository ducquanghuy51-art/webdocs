import type { Point2D } from '../../geometry-utils.js';
import { placeLabels, type LabelRequest, type PlacedLabel, type Segment } from '../../label-layout.js';
import type { ResolvedTheme } from '../../theme.js';
import { measureLabel } from '../shared/quantity-label.js';
import { imageOf } from './model.js';
import type { RayOpticsBenchData } from './types.js';

export interface BenchLabel extends PlacedLabel {
  readonly text: string;
  readonly role: 'object' | 'image' | 'point' | 'ray-parallel' | 'ray-central';
}

export interface BenchLayout {
  readonly axisY: number;
  readonly lens: { readonly x: number; readonly top: number; readonly bottom: number };
  /** Tiêu điểm vật F rồi tiêu điểm ảnh F′. */
  readonly foci: readonly [Point2D, Point2D];
  readonly object: Segment;
  readonly image?: Segment;
  readonly parallelRay: readonly [Segment, Segment];
  readonly centralRay: Segment;
  /** Đường kéo dài ngược của tia ló, nét đứt. */
  readonly extensions: readonly { readonly ray: 'ray-parallel' | 'ray-central'; readonly line: Segment }[];
  readonly labels: readonly BenchLabel[];
  readonly note?: string;
  readonly noteY: number;
  readonly readoutY: number;
}

export function layoutRayOpticsBench(
  data: RayOpticsBenchData,
  theme: ResolvedTheme,
  width: number,
  height: number,
  hasTitle: boolean,
): BenchLayout {
  const { focalLength: f, objectDistance: d, objectHeight: h } = data;
  const image = imageOf(data);
  const shown = image.distance !== undefined && !image.far;
  const imageX = shown ? image.distance! : undefined;
  const imageH = shown ? image.magnification! * h : undefined;
  const reach = Math.max(d, Math.abs(f));
  const row = theme.textSizes.figureLabel * 1.3;

  // Khung theo đơn vị độ dài của bài: gốc ở quang tâm, trục x hướng theo chiều truyền sáng.
  const xMin = -Math.max(reach * 1.06, imageX !== undefined && imageX < 0 ? -imageX * 1.04 : 0, image.far && image.virtual ? reach * 1.8 : 0);
  const xMax = imageX !== undefined && imageX > 0 ? Math.max(imageX * 1.14, Math.abs(f) * 1.2) : Math.max(Math.abs(f) * 1.35, reach * 0.75);
  // Tia ló cần chỗ để đi tiếp: quá B′ khi ảnh thật, xòe ra khỏi trục khi thấu kính phân kỳ.
  const heights = [f < 0 ? h * 1.4 : h, image.virtual ? (imageH ?? 0) : (imageH ?? 0) * 1.14];
  // Vật ở (gần) tiêu điểm: tia ló đi chéo xuống, cần thêm chỗ ở phía bên kia trục chính.
  const other = shown ? 0 : -h * 0.8;
  const highest = Math.max(...heights, other, 0);
  const lowest = Math.min(...heights, other, 0);
  const up = Math.max(highest, -lowest * 0.42);
  const down = Math.max(-lowest, highest * 0.42);

  const note = image.distance === undefined ? 'Ảnh ở vô cực' : image.far ? 'Ảnh ở ngoài khung hình' : undefined;
  const readoutY = height - 6 - row / 2;
  const noteY = readoutY - row;
  const pad = 26;
  const top = (hasTitle ? 38 : 6) + row;
  const bottom = (note ? noteY : readoutY) - row / 2 - (lowest < 0 && shown ? row : 14);
  const scaleX = (width - 2 * pad) / (xMax - xMin);
  const scaleY = (bottom - top) / (up + down);
  const at = (x: number, y: number): Point2D => ({ x: pad + (x - xMin) * scaleX, y: top + (up - y) * scaleY });

  /** Kéo tia từ `from` theo độ dốc tới mép khung. */
  const extend = (from: Point2D, slope: number, x: number): Segment => {
    const limit = slope > 0 ? up * 1.04 : -down * 1.04;
    const full = (limit - from.y) / slope;
    const run = Math.min(x - from.x, full > 0 ? full : Infinity);
    return [at(from.x, from.y), at(from.x + run, from.y + slope * run)];
  };
  const parallelOut = extend({ x: 0, y: h }, -h / f, xMax);
  const centralOut = extend({ x: 0, y: 0 }, -h / d, xMax);
  const tip = at(-d, h);
  const lensTip = at(0, h);
  const centralRay: Segment = [tip, centralOut[1]];

  const extensions: BenchLayout['extensions'][number][] = [];
  if (f < 0) {
    extensions.push({ ray: 'ray-parallel', line: [lensTip, at(f, 0)] });
  } else if (image.virtual) {
    const back = shown ? imageX! : xMin;
    const farSide = Math.abs(h) * 4;
    const clip = (x0: number, y0: number, slope: number): Segment => {
      const y = y0 + slope * (back - x0);
      const ratio = Math.min(1, (Math.min(farSide, sideLimit()) - Math.abs(y0)) / Math.max(1e-9, Math.abs(y) - Math.abs(y0)));
      return [at(x0, y0), at(x0 + (back - x0) * ratio, y0 + (y - y0) * ratio)];
    };
    const sideLimit = () => (h > 0 ? up : down) * 1.04;
    extensions.push({ ray: 'ray-parallel', line: clip(0, h, -h / f) }, { ray: 'ray-central', line: clip(-d, h, -h / d) });
  }

  const axisY = at(0, 0).y;
  const lens = { x: at(0, 0).x, top: at(0, up).y - 6, bottom: at(0, -down).y + 6 };
  const foci = [at(-f, 0), at(f, 0)] as const;
  const object: Segment = [at(-d, 0), tip];
  const picture: Segment | undefined = shown ? [at(imageX!, 0), at(imageX!, imageH!)] : undefined;

  const segments: Segment[] = [
    [{ x: 0, y: axisY }, { x: width, y: axisY }],
    // Thân thấu kính dày chừng 7 px mỗi bên.
    ...[-7, 0, 7].map((dx): Segment => [{ x: lens.x + dx, y: lens.top }, { x: lens.x + dx, y: lens.bottom }]),
    [tip, lensTip],
    parallelOut,
    centralRay,
    object,
    ...(picture ? [picture] : []),
    ...extensions.map(({ line }) => line),
  ];
  const middle = ([from, to]: Segment, ratio = 0.5): Point2D => ({ x: from.x + (to.x - from.x) * ratio, y: from.y + (to.y - from.y) * ratio });
  const foot = (height_: number) => (height_ > 0 ? 90 : 270);
  const head = (height_: number) => (height_ > 0 ? 270 : 90);
  const requests: readonly (Omit<LabelRequest, 'width' | 'height'> & Pick<BenchLabel, 'text' | 'role'>)[] = [
    { text: 'B', role: 'object', at: tip, preferredDeg: head(h) },
    { text: 'A', role: 'object', at: object[0], preferredDeg: foot(h) },
    ...(picture
      ? [
          { text: 'B′', role: 'image' as const, at: picture[1], preferredDeg: head(imageH!) },
          { text: 'A′', role: 'image' as const, at: picture[0], preferredDeg: foot(imageH!) },
        ]
      : []),
    { text: 'F', role: 'point', at: foci[0], preferredDeg: foot(h), gap: 7 },
    { text: 'F′', role: 'point', at: foci[1], preferredDeg: foot(h), gap: 7 },
    { text: 'O', role: 'point', at: { x: lens.x, y: axisY }, preferredDeg: h > 0 ? 135 : 225, gap: 9 },
    { text: '(1)', role: 'ray-parallel', at: middle([tip, lensTip], 0.72), preferredDeg: head(h), gap: 4 },
    { text: '(2)', role: 'ray-central', at: middle([tip, { x: lens.x, y: axisY }], 0.45), preferredDeg: h > 0 ? 135 : 225, gap: 4 },
  ];
  const bounds = { x: 4, y: hasTitle ? 34 : 3, width: width - 8, height: (note ? noteY : readoutY) - row / 2 - (hasTitle ? 34 : 3) };
  const placed = placeLabels(
    requests.map(({ text, role: _role, ...request }) => ({ ...request, ...measureLabel(theme, text) })),
    bounds,
    { segments },
  );

  return {
    axisY,
    lens,
    foci,
    object,
    image: picture,
    parallelRay: [[tip, lensTip], parallelOut],
    centralRay,
    extensions,
    labels: placed.map((label, index) => ({ ...label, text: requests[index].text, role: requests[index].role })),
    note,
    noteY,
    readoutY,
  };
}
