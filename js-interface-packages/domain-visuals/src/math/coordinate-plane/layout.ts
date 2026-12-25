import type { PlotPoint } from '../../contracts/science.js';
import { placeLabels, type Box, type PlacedLabel, type Segment } from '../../label-layout.js';
import { niceTicks } from '../../svg-frame.js';
import type { ResolvedTheme } from '../../theme.js';
import { fitLabels } from '../shared/fit-labels.js';
import { formatNumberVi, measureMath } from '../shared/math-text.js';
import { branchesOf, holesOf, isInside, pointsOf } from './model.js';
import type { CoordinatePlaneData } from './types.js';

export const DOT = 4.5;

/** Nơi thử đặt tên đường, tính theo phần đã đi từ đầu đường; ưu tiên gần cuối. */
const LABEL_ANCHORS = [1, 0.95, 0.9, 0.85, 0.8, 0.75, 0.68, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0];

interface LayoutInput {
  readonly data: CoordinatePlaneData;
  readonly theme: ResolvedTheme;
  readonly width: number;
  readonly height: number;
  readonly hasTitle: boolean;
  readonly latex: boolean;
}

const touches = (a: Box, b: Box) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;

const crosses = ([from, to]: Segment, box: Box) =>
  Array.from({ length: 9 }, (_, i) => i / 8).some((part) => {
    const [x, y] = [from.x + (to.x - from.x) * part, from.y + (to.y - from.y) * part];
    return x > box.x && x < box.x + box.width && y > box.y && y < box.y + box.height;
  });

function layoutAt({ data, theme, width, height, hasTitle, latex }: LayoutInput, labelSize: number) {
  const { xMin, xMax, yMin, yMax, curves, points = [] } = data;
  const tickSize = theme.textSizes.figureLabel;
  const nameSize = theme.textSizes.label;
  const measureTick = (value: number) => measureMath(formatNumberVi(value), tickSize, latex);

  const top = (hasTitle ? 40 : 10) + nameSize * 1.3 + 8;
  const bottom = height - tickSize * 1.9 - 10;
  const yTicks = niceTicks(yMin, yMax, Math.min(8, Math.max(2, Math.floor((bottom - top) / (tickSize * 2.4)))));
  const left = Math.max(40, Math.max(...yTicks.map((value) => measureTick(value).width)) + 18);
  const right = width - nameSize - 20;
  const xTicks =
    [9, 7, 5, 3, 2]
      .map((target) => niceTicks(xMin, xMax, target))
      .find((ticks) => {
        const widest = Math.max(...ticks.map((value) => measureTick(value).width)) + tickSize;
        return ticks.length < 2 || ((ticks[1] - ticks[0]) / (xMax - xMin)) * (right - left) >= widest;
      }) ?? niceTicks(xMin, xMax, 1);
  const project = ({ x, y }: PlotPoint) => ({
    x: left + ((x - xMin) / (xMax - xMin)) * (right - left),
    y: top + ((yMax - y) / (yMax - yMin)) * (bottom - top),
  });
  const hasOrigin = xMin <= 0 && xMax >= 0 && yMin <= 0 && yMax >= 0;
  const axisY = yMin <= 0 && yMax >= 0 ? project({ x: xMin, y: 0 }).y : bottom;
  const axisX = xMin <= 0 && xMax >= 0 ? project({ x: 0, y: yMin }).x : left;

  const lines = curves.map((curve) => {
    const all = pointsOf(curve, data);
    return {
      visible: all.filter((point) => isInside(point, data)).map(project),
      // Đoạn dài chừng tám điểm ảnh là đủ để tránh chữ; giữ mẫu dày thì video tính lại chậm ở mỗi khung hình.
      segments: branchesOf(all, data).flatMap((branch) => {
        const step = curve.expression === undefined ? 1 : 4;
        const kept = branch.filter((_, i) => i % step === 0 || i === branch.length - 1).map(project);
        return kept.slice(1).map((to, i): Segment => [kept[i], to]);
      }),
    };
  });
  const drawn = lines.flatMap((line) => line.segments);

  // Chữ O ở góc phần tư thứ ba; đồ thị đi qua đó thì sang góc còn trống.
  const originAt = (dx: number, dy: number): Box => ({
    x: axisX + (dx < 0 ? -tickSize - 4 : 4),
    y: axisY + (dy > 0 ? 3 : -tickSize * 1.2 - 3),
    width: tickSize,
    height: tickSize * 1.2,
  });
  const corners = [originAt(-1, 1), originAt(1, 1), originAt(-1, -1), originAt(1, -1)];
  const originBox = hasOrigin ? (corners.find((box) => !drawn.some((segment) => crosses(segment, box))) ?? corners[0]) : undefined;

  const xTickY = bottom + 9 + tickSize * 0.6;
  const yTickX = left - 8;
  // Khi trục nằm sát mép khung, chữ O đã đứng ở chỗ của số 0.
  const free = (value: number, center: { readonly x: number; readonly y: number }) => {
    const box = measureTick(value);
    return value !== 0 || !originBox || !touches({ x: center.x - box.width / 2, y: center.y - box.height / 2, ...box }, originBox);
  };

  const plot: Box = { x: left, y: top, width: right - left, height: bottom - top };
  const inner: Box = { x: left + 4, y: top + 4, width: plot.width - 8, height: plot.height - 8 };
  const segments: readonly Segment[] = [
    [{ x: left, y: axisY }, { x: right, y: axisY }],
    [{ x: axisX, y: bottom }, { x: axisX, y: top }],
    ...drawn,
  ];
  const taken: Box[] = [
    ...(originBox ? [originBox] : []),
    ...[...points, ...curves.flatMap((curve) => holesOf(curve, data))].map(project).map(({ x, y }) => ({ x: x - DOT - 2, y: y - DOT - 2, width: DOT * 2 + 4, height: DOT * 2 + 4 })),
  ];
  let clear = true;
  const place = (text: string, anchors: readonly PlotPoint[], gap: number): PlacedLabel => {
    const box = measureMath(text, labelSize, latex);
    const placeAt = (at: PlotPoint) =>
      placeLabels([{ at, width: box.width + 4, height: box.height + 2, gap, preferredDeg: at.x > (left + right) / 2 ? 225 : 315 }], inner, {
        boxes: taken,
        segments,
      })[0];
    let placed = placeAt(anchors[0]);
    for (const at of anchors.slice(1)) {
      if (placed.clear) break;
      const other = placeAt(at);
      if (other.clear) placed = other;
    }
    clear &&= placed.clear;
    taken.push(placed.box);
    return placed;
  };
  const pointLabels = points.map((point) => (point.label ? place(point.label, [project(point)], DOT + 3) : undefined));
  const curveLabels = curves.map(({ label }, index) => {
    const { visible } = lines[index];
    return label ? place(label, LABEL_ANCHORS.map((part) => visible[Math.round((visible.length - 1) * part)]), 7) : undefined;
  });

  return {
    width,
    height,
    plot,
    project,
    axisX,
    axisY,
    nameSize,
    tickSize,
    labelSize,
    xTicks: xTicks.map((value) => ({ value, x: project({ x: value, y: 0 }).x, labelled: free(value, { x: project({ x: value, y: 0 }).x, y: xTickY }) })),
    yTicks: yTicks.map((value) => ({
      value,
      y: project({ x: 0, y: value }).y,
      labelled: free(value, { x: yTickX - measureTick(value).width / 2, y: project({ x: 0, y: value }).y }),
    })),
    xTickY,
    yTickX,
    origin: originBox && { x: originBox.x + originBox.width / 2, y: originBox.y + originBox.height / 2 },
    // Trục Ox sát mép dưới thì chữ x nhích lên, tránh số cuối cùng.
    xNameY: axisY - (bottom - axisY < nameSize ? nameSize * 0.8 : 0),
    // Trục Oy sát mép trái thì chữ y sang phải trục, tránh số trên cùng.
    yNameX: axisX + (axisX - left < nameSize * 1.4 ? 1 : -1) * nameSize * 0.8,
    pointLabels,
    curveLabels,
    clear,
  };
}

export const layoutCoordinatePlane = (input: LayoutInput) =>
  fitLabels(input.theme, input, (size, labelSize) => layoutAt({ ...input, ...size }, labelSize));
