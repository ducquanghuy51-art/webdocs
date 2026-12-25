import type { Point2D } from '../../geometry-utils.js';
import { placeLabels, type Box, type Segment } from '../../label-layout.js';
import type { ResolvedTheme } from '../../theme.js';
import { measureLabel } from '../shared/quantity-label.js';
import { normalizeAngle, phaseTargetOf, resultantOf } from './model.js';
import type { PhasorDiagramData } from './types.js';

const ARC_STEPS = 32;

const crosses = ({ x, y, width, height }: Box, [from, to]: Segment) =>
  Array.from({ length: 81 }, (_, i) => i / 80).some((ratio) => {
    const px = from.x + (to.x - from.x) * ratio;
    const py = from.y + (to.y - from.y) * ratio;
    return px > x - 2 && px < x + width + 2 && py > y - 2 && py < y + height + 2;
  });

export function layoutPhasorDiagram(data: PhasorDiagramData, theme: ResolvedTheme, width: number, height: number, hasTitle: boolean) {
  const { phasors, referenceLabel = 'I', phaseAngleLabel } = data;
  const fontSize = theme.textSizes.figureLabel;
  const row = fontSize * 1.5;
  const sizes = phasors.map(({ label }) => measureLabel(theme, label));
  const reference = measureLabel(theme, referenceLabel);
  const top = (hasTitle ? 42 : 6) + row;
  const bottom = height - row - 6;
  const margin = Math.max(reference.width, ...sizes.map((size) => size.width)) + 26;
  const radius = Math.max(20, Math.min((bottom - top) / 2, width / 2 - margin));
  const center = { x: width / 2, y: (top + bottom) / 2 };

  const tipOf = (magnitude: number, deg: number): Point2D => {
    const length = (magnitude / Math.max(...phasors.map((phasor) => phasor.magnitude))) * radius;
    const rad = (deg * Math.PI) / 180;
    return { x: center.x + Math.cos(rad) * length, y: center.y - Math.sin(rad) * length };
  };
  const tips = phasors.map(({ magnitude, angleDeg }) => tipOf(magnitude, angleDeg));

  const axisStart = center.x - radius - 10;
  const axisEnd = center.x + radius + 14;
  const referenceSpot = { x: axisEnd + 8, y: center.y };
  const referenceBox: Box = { x: referenceSpot.x, y: center.y - reference.height / 2, width: reference.width, height: reference.height };

  const target = phaseAngleLabel ? phaseTargetOf(data) : undefined;
  const sweep = target ? normalizeAngle(target.angleDeg) : 0;
  const arcRadius = Math.max(18, Math.min(radius * 0.34, 56));
  const arcPoint = (deg: number, r = arcRadius): Point2D => ({
    x: center.x + Math.cos((deg * Math.PI) / 180) * r,
    y: center.y - Math.sin((deg * Math.PI) / 180) * r,
  });
  const arc = Math.abs(sweep) > 1 ? Array.from({ length: ARC_STEPS + 1 }, (_, i) => arcPoint((sweep * i) / ARC_STEPS)) : [];

  const sum = resultantOf(data);
  const projections: Segment[] = sum
    ? ([
        [tips[sum.index], { x: tips[sum.index].x, y: center.y }],
        [tips[sum.index], { x: center.x, y: tips[sum.index].y }],
      ] as Segment[]).filter(([a, b]) => Math.hypot(a.x - b.x, a.y - b.y) > 4)
    : [];

  const segments: Segment[] = [
    ...tips.map((tip): Segment => [center, tip]),
    [{ x: axisStart, y: center.y }, { x: axisEnd, y: center.y }],
    [{ x: center.x, y: center.y - radius - 6 }, { x: center.x, y: center.y + radius + 6 }],
    ...projections,
    ...arc.slice(1).map((point, i): Segment => [arc[i], point]),
  ];
  const bounds = { x: 4, y: hasTitle ? 42 : 4, width: width - 8, height: height - (hasTitle ? 46 : 8) };
  const obstacles = { segments, boxes: [referenceBox] };
  let phaseSpot: (Point2D & { readonly box: Box }) | undefined;
  if (arc.length > 0) {
    const size = measureLabel(theme, phaseAngleLabel!);
    const boxAt = ({ x, y }: Point2D): Box => ({ x: x - size.width / 2, y: y - size.height / 2, ...size });
    // Nhãn φ đứng trong chính góc nó đo, càng gần cung càng tốt.
    for (let r = arcRadius + 8; r <= radius + 40 && !phaseSpot; r += 3) {
      for (const share of [0.5, 0.4, 0.6, 0.3, 0.7]) {
        const spot = arcPoint(sweep * share, r + size.height / 2);
        const box = boxAt(spot);
        if (segments.some((segment) => crosses(box, segment))) continue;
        phaseSpot = { ...spot, box };
        break;
      }
    }
    phaseSpot ??= placeLabels([{ at: arcPoint(sweep / 2), ...size, gap: 5, preferredDeg: -sweep / 2 }], bounds, obstacles)[0];
  }
  const labels = placeLabels(
    phasors.map(({ angleDeg }, i) => ({ at: tips[i], ...sizes[i], gap: 6, preferredDeg: -angleDeg })),
    bounds,
    { segments, boxes: [referenceBox, ...(phaseSpot ? [phaseSpot.box] : [])] },
  );

  return {
    center,
    radius,
    tips,
    axisStart,
    axisEnd,
    referenceSpot,
    arc,
    phaseSpot,
    labels,
    projections,
    resultantIndex: sum?.index,
  };
}
