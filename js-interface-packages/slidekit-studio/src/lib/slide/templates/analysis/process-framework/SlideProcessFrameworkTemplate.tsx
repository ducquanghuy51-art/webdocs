'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { SlideProcessChevronFlow } from '../../../../primitives/diagrams/SlideProcessChevronFlow';
import { SlideCallout } from '../../../../primitives/overlays/SlideCallout';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { contentParts } from '../../opening/content';
import { isSparse, SparseStage } from '../../shared/SparseStage';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { processFrameworkProfile } from './profile';

export type SlideProcessFrameworkTemplateProps = TemplateProps<'slide', 'process-framework'>;

/** Chuỗi giai đoạn (hiện theo bước) trên, nguyên tắc và giới hạn đứng cạnh nhau bên dưới. */
function ProcessFrameworkBody({ stages, principle, limitation, headings }: SlideProcessFrameworkTemplateProps) {
  const theme = useSlideTheme();
  const { spacing, textSizes } = theme;
  const steps = stages.map((stage) => {
    const parts = contentParts(stage);
    return { ...(typeof stage === 'string' ? {} : stage), title: parts.title, detail: parts.detail };
  });
  const notes = (
    [
      [principle, headings?.principle ?? 'Nguyên tắc'],
      [limitation, headings?.limitation ?? 'Giới hạn'],
    ] as const
  ).flatMap(([note, heading]) => {
    if (!note) return [];
    const { title, detail } = contentParts(note);
    return [{ heading: detail ? title : heading, text: detail ?? title }];
  });

  if (notes.length === 0 && isSparse(steps.length, steps.flatMap((step) => [step.title, step.detail]))) {
    return (
      <SparseStage
        label="Các giai đoạn"
        connector="→"
        items={steps.map((step, index) => ({ mark: String(index + 1).padStart(2, '0'), title: step.title, detail: step.detail }))}
      />
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[32] }}>
      <div style={{ zoom: steps.length > 4 ? 1.2 : 1.35 }}>
        <SlideProcessChevronFlow steps={steps} stepSync style={{ backgroundColor: 'transparent', border: 'none', padding: 0 }} />
      </div>
      {notes.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${notes.length}, minmax(0, 1fr))`, gap: spacing[24] }}>
          {notes.map((note) => (
            <SlideCallout key={note.heading} title={note.heading}>
              <SlideRichMathText content={note.text} lineHeight={1.4} style={{ fontSize: textSizes.label + 2 }} />
            </SlideCallout>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export const SlideProcessFrameworkTemplate = defineSlideTemplate(processFrameworkProfile, ProcessFrameworkBody);
