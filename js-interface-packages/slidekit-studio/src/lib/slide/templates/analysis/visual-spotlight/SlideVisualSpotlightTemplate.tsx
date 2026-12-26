'use client';

import { useMemo } from 'react';
import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { FastComputeErrorBox } from '@webdocs/scene-renderer';
import {
  FastSceneView,
  computeFastCalcIntegralVisual,
  computeFastGeo3dCube,
  computeFastGeoFigure,
} from '../../../../compute';
import { useSlideTheme } from '../../../../core/tokens';
import { FocusSlideLayout } from '../../../../layouts/focus';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { SpotlightDiagramSvg } from './diagrams';
import { visualSpotlightProfile } from './profile';

export type SlideVisualSpotlightTemplateProps = TemplateProps<'slide', 'visual-spotlight'>;

const FIGURE = { width: 640, height: 400 } as const;

/** Hình lớn là tâm điểm; chú thích đánh mã đứng ở lề phải. */
function VisualSpotlightBody({
  annotations,
  visual,
  figureCaption,
  figureNumber,
  diagramPreset = 'vector-projection',
  fastGeoPreset,
  fastCalcPreset,
}: SlideVisualSpotlightTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const dense = annotations.length > 3;

  const computed = useMemo(() => {
    try {
      const size = { ...FIGURE, theme: theme.id };
      if (fastCalcPreset) return computeFastCalcIntegralVisual({ preset: fastCalcPreset, ...size });
      if (fastGeoPreset === 'cube-3d') return computeFastGeo3dCube(size);
      if (fastGeoPreset) return computeFastGeoFigure({ preset: fastGeoPreset, ...size });
      return null;
    } catch (error) {
      return { error };
    }
  }, [fastCalcPreset, fastGeoPreset, theme.id]);

  let figure = visual;
  if (!figure && computed) {
    figure =
      'error' in computed ? (
        <FastComputeErrorBox error={computed.error} />
      ) : (
        <FastSceneView
          scene={fastGeoPreset === 'cube-3d' ? undefined : computed.scene}
          svg={fastGeoPreset === 'cube-3d' ? computed.svg : undefined}
          theme={theme.id}
          ariaLabel={figureCaption ?? figureNumber ?? 'Hình minh họa'}
        />
      );
  }
  figure ??= (
    <SpotlightDiagramSvg
      preset={diagramPreset}
      palette={{
        grid: colors.grid,
        axis: colors.axis,
        ink: colors.textPrimary,
        muted: colors.textSecondary,
        primary: colors.accent,
        secondary: colors.secondary,
        surface: colors.surface,
      }}
    />
  );

  return (
    <FocusSlideLayout
      ratio={[2, 1]}
      focus={
        <figure style={{ margin: 0 }}>
          <div
            style={{
              height: 390,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: colors.surface,
              border: `${theme.stroke.grid}px solid ${colors.border}`,
              borderRadius: theme.radius.md,
              padding: spacing[12],
              overflow: 'hidden',
            }}
          >
            {figure}
          </div>
          {figureCaption || figureNumber ? (
            <figcaption
              style={{ display: 'flex', gap: spacing[12], marginTop: spacing[8], fontSize: textSizes.caption, color: colors.textSecondary }}
            >
              {figureNumber ? <strong style={{ flexShrink: 0, color: colors.textPrimary }}>{figureNumber}</strong> : null}
              {figureCaption ? <SlideRichMathText content={figureCaption} lineHeight={1.4} /> : null}
            </figcaption>
          ) : null}
        </figure>
      }
      aside={
        <ul style={{ display: 'flex', flexDirection: 'column', gap: spacing[dense ? 16 : 32], margin: 0, padding: 0, listStyle: 'none' }}>
          {annotations.map((item, index) => (
            <li
              key={item.id ?? index}
              style={{ borderLeft: `${theme.stroke.emphasis}px solid ${item.emphasis ? colors.accent : colors.border}`, paddingLeft: spacing[16] }}
            >
              <div style={{ fontSize: textSizes.body, fontWeight: 600, lineHeight: 1.3 }}>
                <span style={{ color: colors.accent, marginRight: spacing[8], fontFamily: theme.fonts.mono }}>{item.badge}</span>
                {item.title}
              </div>
              {item.detail ? (
                <SlideRichMathText
                  content={item.detail}
                  lineHeight={1.4}
                  style={{ fontSize: dense ? textSizes.label + 1 : textSizes.label + 3, color: colors.textSecondary }}
                />
              ) : null}
            </li>
          ))}
        </ul>
      }
    />
  );
}

export const SlideVisualSpotlightTemplate = defineSlideTemplate(visualSpotlightProfile, VisualSpotlightBody);
