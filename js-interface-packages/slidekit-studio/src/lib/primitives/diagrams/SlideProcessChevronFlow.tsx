'use client';

import { ChevronDown, ChevronRight } from 'lucide-react';
import type { CorePrimitiveProps } from '@webdocs/domain-visuals/contracts';
import { DiagramFigure, DiagramPart, ItemText, cellStyle, isLit } from './DiagramFigure';

export type SlideProcessChevronFlowProps = CorePrimitiveProps<'slide', 'ProcessChevronFlow'>;

/** Quy trình nối tiếp: các bước nối nhau bằng mũi tên; bước không có mã thì đánh số. */
export function SlideProcessChevronFlow({ steps, orientation = 'horizontal', ...frame }: SlideProcessChevronFlowProps) {
  const vertical = orientation === 'vertical';
  const Arrow = vertical ? ChevronDown : ChevronRight;
  return (
    <DiagramFigure {...frame} name="slide-process-chevron-flow" total={steps.length}>
      {(stage) => {
        const { colors, spacing } = stage.theme;
        return (
          <div data-orientation={orientation} className={`flex ${vertical ? 'flex-col' : 'flex-row items-stretch'}`} style={{ gap: spacing[4] }}>
            {steps.map((step, index) => {
              const state = stage.stateOf(index);
              return (
                <div key={step.id ?? index} className={`flex items-center ${vertical ? 'flex-col' : 'flex-1 min-w-0'}`} style={{ gap: spacing[4] }}>
                  <DiagramPart
                    stage={stage}
                    state={state}
                    index={index}
                    className={`flex-1 min-w-0 ${vertical ? 'w-full' : 'self-stretch'}`}
                    style={{ ...cellStyle(stage, isLit(state, step.emphasis)), padding: spacing[12] }}
                  >
                    <ItemText stage={stage} badge={step.badge ?? String(index + 1).padStart(2, '0')} title={step.title} detail={step.detail} />
                  </DiagramPart>
                  {index < steps.length - 1 && <Arrow aria-hidden="true" size={20} className="shrink-0" style={{ color: colors.borderStrong }} />}
                </div>
              );
            })}
          </div>
        );
      }}
    </DiagramFigure>
  );
}
