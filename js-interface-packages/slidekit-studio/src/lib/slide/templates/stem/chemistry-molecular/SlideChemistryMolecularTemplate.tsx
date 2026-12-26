'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { SlideBohrAtom, SlideMoleculeDiagram } from '../../../../domains/chemistry';
import { SplitSlideLayout } from '../../../../layouts/split';
import { SlideCallout } from '../../../../primitives/overlays/SlideCallout';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { FitMath } from '../../shared/FitMath';
import { TemplateStep } from '../../shared/TemplateStep';
import { StemFacts, StemFigure } from '../parts';
import { chemistryMolecularProfile } from './profile';

export type SlideChemistryMolecularTemplateProps = TemplateProps<'slide', 'chemistry-molecular'>;

/** Công thức và hình phân tử (điểm nhấn) → thông số → nhận xét. */
function ChemistryMolecularBody({
  formulaLatex,
  atoms,
  bonds = [],
  bohrAtom,
  moleculeName,
  geometry,
  properties = [],
  insight,
  headings,
}: SlideChemistryMolecularTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const dense = properties.length > 3;
  const flat = atoms?.every((atom) => atom.y === atoms[0].y);
  const hasNotes = Boolean(moleculeName || geometry || insight || properties.length);

  const figure = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[12] }}>
      {/* Bỏ lề trên dưới của công thức riêng dòng: để nó lại thì cả slide bị thu, chỉ số trong hình xuống dưới sàn. */}
      <div className="[&_.katex-display]:!my-0">
        <FitMath latex={formulaLatex} fontSize={textSizes.title} />
      </div>
      {atoms ? (
        <StemFigure max={620}>
          {(width) => <SlideMoleculeDiagram atoms={atoms} bonds={bonds} width={width} height={flat ? 260 : 340} />}
        </StemFigure>
      ) : null}
      {bohrAtom ? (
        <StemFigure max={420}>{(width) => <SlideBohrAtom {...bohrAtom} width={width} height={Math.min(340, width)} />}</StemFigure>
      ) : null}
    </div>
  );

  if (!hasNotes) return figure;

  return (
    <SplitSlideLayout
      ratio={[6, 5]}
      align="center"
      style={{ height: 'auto' }}
      primary={figure}
      secondary={
        <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[dense ? 8 : 16] }}>
          {moleculeName || geometry ? (
            <div>
              {moleculeName ? (
                <h2 style={{ margin: 0, fontSize: textSizes.subtitle, fontFamily: theme.fonts.display, fontWeight: theme.fonts.displayWeight }}>
                  {moleculeName}
                </h2>
              ) : null}
              {geometry ? (
                <SlideRichMathText content={geometry} lineHeight={1.4} style={{ color: colors.textSecondary, fontSize: textSizes.caption }} />
              ) : null}
            </div>
          ) : null}
          {properties.length > 0 ? (
            <StemFacts
              dense={dense}
              items={properties.map((item) => ({
                label: item.label,
                value: item.tolerance ? `${item.value} (${item.tolerance})` : item.value,
                unit: item.unit,
                detail: item.detail,
              }))}
            />
          ) : null}
          {insight ? (
            <TemplateStep order={1}>
              <SlideCallout title={headings?.insight ?? 'Nhận xét'} tone="info">
                <SlideRichMathText content={insight} lineHeight={1.4} style={{ fontSize: textSizes.caption }} />
              </SlideCallout>
            </TemplateStep>
          ) : null}
        </div>
      }
    />
  );
}

export const SlideChemistryMolecularTemplate = defineSlideTemplate(chemistryMolecularProfile, ChemistryMolecularBody);
