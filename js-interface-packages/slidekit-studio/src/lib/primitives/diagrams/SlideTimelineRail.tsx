'use client';

import type { CorePrimitiveProps } from '@webdocs/domain-visuals/contracts';
import { DiagramFigure, DiagramPart, ItemText, cellStyle, isLit, type DiagramStage } from './DiagramFigure';

export type SlideTimelineRailProps = CorePrimitiveProps<'slide', 'TimelineRail'>;

function Dot({ stage, lit }: { readonly stage: DiagramStage; readonly lit: boolean }) {
  const { colors } = stage.theme;
  return (
    <span
      aria-hidden="true"
      className="relative block w-3.5 h-3.5 rounded-full shrink-0"
      style={{ backgroundColor: lit ? colors.accent : colors.surface, border: `2px solid ${colors.accent}` }}
    />
  );
}

/** Dòng thời gian: mỗi mốc một cột trên trục ngang, hoặc một hàng trên trục dọc. */
export function SlideTimelineRail({ items, orientation = 'horizontal', ...frame }: SlideTimelineRailProps) {
  const vertical = orientation === 'vertical';
  return (
    <DiagramFigure {...frame} name="slide-timeline-rail" total={items.length}>
      {(stage) => {
        const { colors, fonts, textSizes, spacing } = stage.theme;
        return (
          <ol
            data-orientation={orientation}
            className={vertical ? 'relative flex flex-col' : 'relative grid'}
            style={{
              margin: 0,
              padding: 0,
              listStyle: 'none',
              gap: spacing[8],
              gridTemplateColumns: vertical ? undefined : `repeat(${Math.max(1, items.length)}, minmax(0, 1fr))`,
            }}
          >
            <span
              aria-hidden="true"
              className="absolute"
              style={{
                backgroundColor: colors.border,
                ...(vertical ? { left: 6, top: 8, bottom: 8, width: 2 } : { left: 0, right: 0, top: textSizes.label * 1.35 + spacing[8] + 6, height: 2 }),
              }}
            />
            {items.map((item, index) => {
              const state = stage.stateOf(index);
              const lit = isLit(state, item.emphasis);
              const time = (
                <span className="tabular-nums" style={{ color: colors.accent, fontFamily: fonts.mono, fontWeight: 700 }}>
                  {item.time}
                </span>
              );
              return (
                <li key={item.id ?? index} className="min-w-0">
                  <DiagramPart
                    stage={stage}
                    state={state}
                    index={index}
                    className={vertical ? 'flex items-start' : 'flex flex-col h-full'}
                    style={{ gap: spacing[8] }}
                  >
                    {vertical ? <Dot stage={stage} lit={lit} /> : time}
                    {vertical ? <span className="shrink-0 min-w-[64px]">{time}</span> : <Dot stage={stage} lit={lit} />}
                    <div className="min-w-0 flex-1" style={{ ...cellStyle(stage, lit), padding: spacing[8] }}>
                      <ItemText stage={stage} badge={item.badge} title={item.title} detail={item.detail} />
                    </div>
                  </DiagramPart>
                </li>
              );
            })}
          </ol>
        );
      }}
    </DiagramFigure>
  );
}
