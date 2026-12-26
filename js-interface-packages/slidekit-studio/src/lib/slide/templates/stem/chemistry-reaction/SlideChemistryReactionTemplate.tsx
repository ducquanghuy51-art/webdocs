'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { SlideEnergyProfile } from '../../../../domains/chemistry';
import { SplitSlideLayout } from '../../../../layouts/split';
import { SlideCallout } from '../../../../primitives/overlays/SlideCallout';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { FitMath } from '../../shared/FitMath';
import { TemplateStep } from '../../shared/TemplateStep';
import { StemFigure } from '../parts';
import { chemistryReactionProfile } from './profile';

export type SlideChemistryReactionTemplateProps = TemplateProps<'slide', 'chemistry-reaction'>;

/** Phương trình → giản đồ năng lượng (điểm nhấn) → cơ chế và điều kiện. */
function ChemistryReactionBody({ formulaLatex, energyProfile, conditions = [], mechanismSteps = [], headings }: SlideChemistryReactionTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  // Các bước là chữ thân, giữ sàn 18px của slide.
  const small = { fontSize: textSizes.label + 2 };
  const hasNotes = conditions.length > 0 || mechanismSteps.length > 0;

  const figure = (
    <StemFigure max={hasNotes ? 620 : 760}>
      {(width) => <SlideEnergyProfile {...energyProfile} width={width} height={Math.min(320, Math.round(width * 0.58))} />}
    </StemFigure>
  );

  const notes = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[12] }}>
      {mechanismSteps.length > 0 ? (
        <TemplateStep order={1}>
          <h2 style={{ margin: `0 0 ${spacing[4]}px`, fontSize: textSizes.label, color: colors.textSecondary }}>
            {headings?.mechanismSteps ?? 'Cơ chế'}
          </h2>
          <ol style={{ margin: 0, padding: 0, listStyle: 'none' }}>
            {mechanismSteps.map((step, index) => {
              const entry = typeof step === 'string' ? { detail: step } : step;
              return (
                <li key={index} style={{ display: 'flex', gap: spacing[8], padding: `${spacing[4]}px 0`, ...small }}>
                  <span style={{ fontFamily: theme.fonts.mono, color: colors.textSecondary }}>{index + 1}.</span>
                  <SlideRichMathText content={[entry.title, entry.detail].filter(Boolean).join(': ')} lineHeight={1.4} style={small} />
                </li>
              );
            })}
          </ol>
        </TemplateStep>
      ) : null}
      {conditions.length > 0 ? (
        <SlideCallout title={headings?.conditions ?? 'Điều kiện'}>
          {conditions.map((condition) => (
            <SlideRichMathText key={condition} content={condition} lineHeight={1.4} style={small} />
          ))}
        </SlideCallout>
      ) : null}
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[16] }}>
      {/* Bỏ lề của KaTeX: lề đó đẩy slide quá cao, cả phần thân bị thu và chữ giản đồ xuống dưới sàn. */}
      <div className="[&_.katex-display]:my-2!">
        <FitMath latex={formulaLatex} fontSize={textSizes.title} />
      </div>
      {hasNotes ? (
        <SplitSlideLayout ratio={[3, 2]} align="center" primary={figure} secondary={notes} style={{ height: 'auto' }} />
      ) : (
        figure
      )}
    </div>
  );
}

export const SlideChemistryReactionTemplate = defineSlideTemplate(chemistryReactionProfile, ChemistryReactionBody);
