'use client';

import type { CorePrimitiveProps } from '@webdocs/domain-visuals/contracts';
import { DiagramFigure } from './DiagramFigure';
import { computeVennLayout } from './utils';

export type SlideVennOverlapDiagramProps = CorePrimitiveProps<'slide', 'VennOverlapDiagram'>;

const WIDTH = 720;
const HEIGHT = 300;

/** Biểu đồ Venn hai hoặc ba tập. Mỗi bước làm nổi một tập; bước cuối là phần giao. */
export function SlideVennOverlapDiagram({ sets, intersectionLabel, intersectionDetail, ...frame }: SlideVennOverlapDiagramProps) {
  const layout = computeVennLayout(sets.length === 3 ? 3 : 2, WIDTH, HEIGHT);
  const center = intersectionLabel || intersectionDetail ? 1 : 0;
  return (
    <DiagramFigure {...frame} name="slide-venn-overlap-diagram" total={sets.length + center}>
      {(stage) => {
        const { colors, textSizes, mode } = stage.theme;
        const label = textSizes.label;
        const small = textSizes.figureLabel;
        const halo = { stroke: colors.surface, strokeWidth: 4, paintOrder: 'stroke' } as const;
        const centerState = stage.stateOf(sets.length);
        const boxWidth = Math.max(intersectionLabel?.length ?? 0, intersectionDetail?.length ?? 0) * small * 0.62 + 16;
        const boxHeight = intersectionLabel && intersectionDetail ? label + small + 16 : label + 14;
        const boxTop = layout.center.y - boxHeight / 2;
        return (
          <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="w-full h-auto block overflow-visible" role="img" aria-label={frame.title ?? 'Biểu đồ Venn'}>
            {sets.map((set, index) => {
              const circle = layout.circles[index];
              const color = colors.series[index % colors.series.length];
              const state = stage.stateOf(index);
              const top = circle.labelY - (set.items?.length ? 8 : 0);
              return (
                <g key={set.id ?? index} data-state={state} opacity={state === 'upcoming' ? 0.3 : 1}>
                  <circle
                    cx={circle.cx}
                    cy={circle.cy}
                    r={circle.r}
                    fill={color}
                    fillOpacity={mode === 'dark' ? 0.22 : 0.14}
                    stroke={color}
                    strokeWidth={state === 'current' || set.emphasis ? 3 : 1.5}
                  />
                  <text x={circle.labelX} y={top} textAnchor={circle.labelAnchor} fill={colors.textPrimary} {...halo} fontSize={label} fontWeight={700}>
                    {set.badge ? `${set.badge} · ${set.title}` : set.title}
                  </text>
                  {[...(set.detail ? [set.detail] : []), ...(set.items ?? [])].map((line, row) => (
                    <text key={row} x={circle.labelX} y={top + (row + 1) * (small + 5)} textAnchor={circle.labelAnchor} fill={colors.textSecondary} {...halo} fontSize={small}>
                      {line}
                    </text>
                  ))}
                </g>
              );
            })}
            {center > 0 && (
              <g data-state={centerState} opacity={centerState === 'upcoming' ? 0.3 : 1}>
                <rect x={layout.center.x - boxWidth / 2} y={boxTop} width={boxWidth} height={boxHeight} rx={6} fill={colors.surface} stroke={colors.accent} strokeWidth={centerState === 'current' ? 2 : 1.2} />
                {intersectionLabel && (
                  <text x={layout.center.x} y={boxTop + label + 3} textAnchor="middle" fill={colors.textPrimary} fontSize={label} fontWeight={700}>
                    {intersectionLabel}
                  </text>
                )}
                {intersectionDetail && (
                  <text x={layout.center.x} y={boxTop + boxHeight - 6} textAnchor="middle" fill={colors.accent} fontSize={small}>
                    {intersectionDetail}
                  </text>
                )}
              </g>
            )}
          </svg>
        );
      }}
    </DiagramFigure>
  );
}
