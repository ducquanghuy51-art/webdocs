import React from 'react';
import type {TemplateProps} from '@webdocs/domain-visuals/contracts';
import {
  defineVideoTemplate,
  limitItems,
  risingStyle,
  TemplateText,
  type TemplateBodyProps,
} from '../../shared';
import {BODY_START, endOfBeats, isNarrow, ITEM_FRAMES, isSquarish, toItem} from '../analysisKit';
import {pillarGridProfile} from './profile';

export type VideoPillarGridSceneProps = TemplateProps<'video', 'pillar-grid'>;

const Body: React.FC<TemplateBodyProps<'pillar-grid'>> = ({data, scene, stagger}) => {
  const {theme, stage, type, space, progress} = scene;
  const {accent, textPrimary, textSecondary, border} = theme.colors;
  const narrow = isNarrow(scene);
  const {shown, hidden} = limitItems(data.pillars, data.maxItems);
  const squarish = isSquarish(scene);
  const columns = !narrow ? shown.length : squarish && shown.length > 2 ? 2 : 1;
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: space(16)}}>
      <ol
        style={{
          listStyle: 'none',
          margin: 0,
          padding: 0,
          display: 'grid',
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          gap: narrow ? space(24) : space(48),
        }}
      >
        {shown.map((entry, index) => {
          const pillar = toItem(entry) as ReturnType<typeof toItem> & {metric?: string};
          const color = pillar.emphasis ? accent : textPrimary;
          return (
            <li
              key={index}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: space(16),
                minHeight: narrow ? undefined : Math.round(stage.height * 0.54),
                borderTop: `${Math.max(4, theme.stroke.emphasis * 2)}px solid ${pillar.emphasis ? accent : border}`,
                paddingTop: space(24),
                ...risingStyle(progress(BODY_START + index * stagger, ITEM_FRAMES), space(24)),
              }}
            >
              <div
                style={{
                  fontFamily: theme.fonts.display,
                  fontSize: narrow ? type.title : Math.round(type.display * 1.2),
                  lineHeight: 1,
                  color: accent,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {pillar.badge ?? String(index + 1).padStart(2, '0')}
              </div>
              <div
                style={{
                  fontFamily: theme.fonts.display,
                  fontWeight: theme.fonts.displayWeight,
                  fontSize: Math.round(type.subtitle * (squarish ? 1 : 1.3)),
                  lineHeight: theme.lineHeights.heading,
                  color,
                  textWrap: 'balance',
                }}
              >
                <TemplateText>{pillar.title ?? pillar.detail ?? ''}</TemplateText>
              </div>
              {pillar.title && pillar.detail ? (
                <div style={{fontSize: Math.round(type.body * (squarish ? 1 : 1.25)), color: textSecondary, textWrap: 'pretty'}}>
                  <TemplateText>{pillar.detail}</TemplateText>
                </div>
              ) : null}
              {pillar.metric ? (
                <div style={{marginTop: narrow ? 0 : 'auto', fontSize: type.subtitle, fontWeight: 600, color}}>
                  <TemplateText>{pillar.metric}</TemplateText>
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>
      {hidden > 0 ? <div style={{fontSize: type.label, color: textSecondary}}>+{hidden}</div> : null}
    </div>
  );
};

/** Các trụ cột ngang hàng, mỗi trụ cột vào sau trụ cột trước. */
export const VideoPillarGridScene: React.FC<VideoPillarGridSceneProps> = defineVideoTemplate({
  profile: pillarGridProfile,
  Body,
  stagger: 36,
  enterFrames: (data, stagger) => endOfBeats(limitItems(data.pillars, data.maxItems).shown.length, stagger),
});
