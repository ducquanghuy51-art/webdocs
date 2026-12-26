'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { completeSlidingIncline } from '@webdocs/domain-visuals/physics';
import { useSlideTheme } from '../../../../core/tokens';
import { SlideForceVector } from '../../../../domains/physics';
import { SplitSlideLayout } from '../../../../layouts/split';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { TemplateStep } from '../../shared/TemplateStep';
import { StemFacts, StemFigure } from '../parts';
import { physicsForceDiagramProfile } from './profile';

type ContractProps = TemplateProps<'slide', 'physics-force-diagram'>;

/** `quantities` bỏ được khi sơ đồ chỉ có góc nghiêng: danh sách tính cùng hình. */
export type SlidePhysicsForceDiagramTemplateProps = Omit<ContractProps, 'quantities'> & Partial<Pick<ContractProps, 'quantities'>>;

/** Sơ đồ lực (điểm nhấn) → đại lượng → các bước giải. */
function PhysicsForceDiagramBody({ quantities, forceDiagram, figureCaption, steps = [] }: ContractProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const dense = quantities.length + steps.length > 5;
  // Các bước là chữ thân, giữ sàn 18px của slide.
  const small = { fontSize: textSizes.label + 2 };

  return (
    <SplitSlideLayout
      ratio={[6, 5]}
      align="center"
      style={{ height: 'auto' }}
      primary={
        <figure style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: spacing[8] }}>
          <StemFigure max={580}>
            {(width) => <SlideForceVector {...forceDiagram} width={width} height={Math.round(width * 0.68)} />}
          </StemFigure>
          {figureCaption ? (
            <figcaption>
              <SlideRichMathText content={figureCaption} align="center" lineHeight={1.4} style={{ ...small, color: colors.textSecondary }} />
            </figcaption>
          ) : null}
        </figure>
      }
      secondary={
        <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[dense ? 12 : 24] }}>
          <StemFacts
            dense={dense}
            items={quantities.map((item) =>
              typeof item === 'string'
                ? item
                : {
                    label: `$${item.symbolLatex}$ · ${item.meaning}`,
                    value: item.value ?? '?',
                    unit: item.unit,
                    detail: item.detail,
                  },
            )}
          />
          {steps.length > 0 ? (
            <TemplateStep order={1}>
              <ol style={{ margin: 0, padding: `${spacing[8]}px ${spacing[16]}px`, listStylePosition: 'inside', backgroundColor: colors.surface, borderRadius: theme.radius.md }}>
                {steps.map((step, index) => {
                  const entry = typeof step === 'string' ? { detail: step } : step;
                  return (
                    <li key={index} style={{ ...small, padding: `${spacing[4]}px 0` }}>
                      {[entry.title, entry.detail, entry.latex ? `$${entry.latex}$` : undefined]
                        .filter(Boolean)
                        .map((part) => (
                          <SlideRichMathText key={part} content={part!} lineHeight={1.4} style={{ ...small, display: 'inline', marginRight: spacing[8] }} />
                        ))}
                    </li>
                  );
                })}
              </ol>
            </TemplateStep>
          ) : null}
        </div>
      }
    />
  );
}

const Template = defineSlideTemplate(physicsForceDiagramProfile, PhysicsForceDiagramBody);

export function SlidePhysicsForceDiagramTemplate(props: SlidePhysicsForceDiagramTemplateProps) {
  const computed = completeSlidingIncline(props.forceDiagram);
  return (
    <Template
      {...props}
      forceDiagram={computed?.forceDiagram ?? props.forceDiagram}
      // Thiếu cả hai thì phép kiểm hợp đồng của khung báo lỗi.
      quantities={(props.quantities ?? computed?.quantities)!}
    />
  );
}
