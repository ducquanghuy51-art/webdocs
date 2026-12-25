'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { SplitSlideLayout } from '../../../../layouts/split';
import { SlideCallout } from '../../../../primitives/overlays/SlideCallout';
import { SlideMathBlock } from '../../../../primitives/typography/SlideMathBlock';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { FitMath } from '../../shared/FitMath';
import { TemplateStep } from '../../shared/TemplateStep';
import { conceptDefinitionProfile } from './profile';

export type SlideConceptDefinitionTemplateProps = TemplateProps<'slide', 'concept-definition'>;

/** Phát biểu → công thức và ký hiệu → điều kiện. Một điểm nhấn: khối có vạch màu nhấn. */
function ConceptDefinitionBody({
  statement,
  formulaLatex,
  equationNumber,
  notations = [],
  conditions = [],
  headings,
}: SlideConceptDefinitionTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const hasFormulaStep = Boolean(formulaLatex) || notations.length > 0;
  /** Nhiều điều kiện hoặc phát biểu dài thì thu khoảng cách. */
  const dense = conditions.length > 1 || statement.length > 200;
  const gap = spacing[dense ? 12 : 24];

  const hero = {
    backgroundColor: colors.surface,
    borderTop: `${theme.stroke.emphasis}px solid ${colors.accent}`,
    borderRadius: theme.radius.md,
    padding: `${spacing[dense ? 8 : 24]}px ${spacing[32]}px`,
  };
  /** Không có công thức thì phát biểu là điểm nhấn: chữ lớn, càng ngắn càng lớn. */
  const heroStatement = statement.length < 90 ? textSizes.title : textSizes.subtitle;
  /** Có cả hai thì ký hiệu và điều kiện đứng cạnh nhau, để công thức giữ được chiều cao. */
  const sideBySide = notations.length > 0 && conditions.length > 0;

  const symbols =
    notations.length > 0 ? (
      <dl
        style={{
          display: 'grid',
          gridTemplateColumns: sideBySide ? 'max-content minmax(0, 1fr)' : `repeat(${notations.length}, minmax(0, 1fr))`,
          alignItems: 'baseline',
          gap: sideBySide ? `${spacing[4]}px ${spacing[16]}px` : spacing[32],
          margin: 0,
          textAlign: sideBySide ? 'left' : 'center',
        }}
      >
        {notations.map((item) => (
          <div key={item.symbolLatex} style={sideBySide ? { display: 'contents' } : { minWidth: 0 }}>
            <dt style={{ fontSize: textSizes.body }}>
              <SlideMathBlock latex={item.symbolLatex} displayMode={false} />
            </dt>
            <dd style={{ margin: sideBySide ? 0 : `${spacing[4]}px 0 0`, minWidth: 0 }}>
              <SlideRichMathText
                content={item.meaning}
                                lineHeight={1.4}
                align={sideBySide ? 'left' : 'center'}
                style={{ color: colors.textSecondary, fontSize: textSizes.caption }}
              />
            </dd>
          </div>
        ))}
      </dl>
    ) : null;

  const limits =
    conditions.length > 0 ? (
      <TemplateStep order={hasFormulaStep ? 2 : 1}>
        <SlideCallout title={headings?.conditions ?? 'Điều kiện'} style={dense ? { paddingBlock: spacing[8] } : undefined}>
          {conditions.map((condition) => (
            <SlideRichMathText key={condition} content={condition} style={{ fontSize: textSizes.caption }} lineHeight={1.4} />
          ))}
        </SlideCallout>
      </TemplateStep>
    ) : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap }}>
      <div style={formulaLatex ? undefined : { ...hero, padding: `${spacing[48]}px ${spacing[48]}px` }}>
        <SlideRichMathText
          content={statement}
          style={{ fontSize: formulaLatex ? textSizes.body : heroStatement }}
          lineHeight={dense ? 1.35 : theme.lineHeights.body}
        />
      </div>

      {hasFormulaStep ? (
        <TemplateStep order={1}>
          <div style={{ display: 'flex', flexDirection: 'column', gap }}>
            {formulaLatex ? (
              <div style={hero}>
                <FitMath
                  latex={formulaLatex}
                  fontSize={Math.round(textSizes.title * (dense ? 0.75 : 0.9))}
                  equationNumber={equationNumber}
                />
              </div>
            ) : null}
            {sideBySide ? null : symbols}
          </div>
        </TemplateStep>
      ) : null}

      {sideBySide ? (
        <SplitSlideLayout
          primary={<TemplateStep order={1}>{symbols}</TemplateStep>}
          secondary={limits}
          gap={32}
          align="start"
          style={{ height: 'auto' }}
        />
      ) : (
        limits
      )}
    </div>
  );
}

export const SlideConceptDefinitionTemplate = defineSlideTemplate(conceptDefinitionProfile, ConceptDefinitionBody);
