'use client';

import type { CorePrimitiveProps } from '@webdocs/domain-visuals/contracts';
import { DiagramFigure, DiagramPart, ItemText, cellStyle, isLit } from './DiagramFigure';

export type SlideMatrixQuadrant2x2Props = CorePrimitiveProps<'slide', 'MatrixQuadrant2x2'>;

const clamp = (value: number) => Math.max(5, Math.min(95, value));

/**
 * Ma trận 2×2. `points` đặt theo tọa độ 0–100 (trái sang phải, dưới lên trên) và hiện lần lượt;
 * không có điểm thì các bước đi qua bốn ô.
 */
export function SlideMatrixQuadrant2x2({ quadrants, points = [], xAxisLabel, yAxisLabel, ...frame }: SlideMatrixQuadrant2x2Props) {
  return (
    <DiagramFigure {...frame} name="slide-matrix-quadrant-2x2" total={points.length || quadrants.length}>
      {(stage) => {
        const { colors, textSizes, spacing } = stage.theme;
        const axis = { color: colors.textSecondary, fontSize: textSizes.figureLabel, fontWeight: 600 } as const;
        return (
          <div className="flex items-stretch" style={{ gap: spacing[8] }}>
            {yAxisLabel && (
              <div className="text-center" style={{ ...axis, writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
                {yAxisLabel} →
              </div>
            )}
            <div className="flex-1 min-w-0 flex flex-col" style={{ gap: spacing[8] }}>
              <div className="relative">
                <div className="grid grid-cols-2" style={{ gap: spacing[8] }}>
                  {quadrants.map((quadrant, index) => {
                    const state = points.length ? 'shown' : stage.stateOf(index);
                    return (
                      <DiagramPart
                        key={quadrant.id ?? index}
                        stage={stage}
                        state={state}
                        index={index}
                        className={`flex flex-col min-h-[130px] ${index > 1 ? 'justify-end' : ''} ${index % 2 ? 'items-end text-right' : ''}`}
                        style={{ ...cellStyle(stage, isLit(state, quadrant.emphasis)), padding: spacing[12] }}
                      >
                        <ItemText stage={stage} badge={quadrant.badge} title={quadrant.title} detail={quadrant.detail} />
                      </DiagramPart>
                    );
                  })}
                </div>
                {points.map((point, index) => {
                  const state = stage.stateOf(index);
                  const lit = isLit(state, point.emphasis);
                  const left = point.x > 66;
                  return (
                    <div
                      key={point.id ?? index}
                      data-quadrant-item={point.id ?? index}
                      className="absolute w-0 h-0"
                      style={{ left: `${clamp(point.x)}%`, top: `${100 - clamp(point.y)}%` }}
                    >
                      <DiagramPart stage={stage} state={state} index={index} className="relative">
                        <span
                          aria-hidden="true"
                          className="absolute block w-3 h-3 rounded-full -left-1.5 -top-1.5"
                          style={{ backgroundColor: lit ? colors.accent : colors.series[(index + 1) % colors.series.length], border: `2px solid ${colors.surface}` }}
                        />
                        <span
                          className={`absolute -translate-y-1/2 whitespace-nowrap rounded px-1 ${left ? 'right-2.5' : 'left-2.5'}`}
                          style={{ backgroundColor: colors.surface, fontSize: textSizes.figureLabel, fontWeight: lit ? 700 : 600 }}
                        >
                          {point.title}
                        </span>
                      </DiagramPart>
                    </div>
                  );
                })}
              </div>
              {xAxisLabel && <div className="text-center" style={axis}>{xAxisLabel} →</div>}
            </div>
          </div>
        );
      }}
    </DiagramFigure>
  );
}
