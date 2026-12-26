import React from 'react';
import type {TemplateProps} from '@webdocs/domain-visuals/contracts';
import {
  defineVideoTemplate,
  limitItems,
  risingStyle,
  TemplateText,
  type TemplateBodyProps,
} from '../../shared';
import {BODY_START, endOfBeats, isNarrow, ITEM_FRAMES, toItem} from '../analysisKit';
import {splitComparisonProfile} from './profile';

export type VideoSplitComparisonSceneProps = TemplateProps<'video', 'split-comparison'>;

const Body: React.FC<TemplateBodyProps<'split-comparison'>> = ({data, scene, stagger}) => {
  const {theme, type, space, progress} = scene;
  const {accent, textSecondary, border} = theme.colors;
  const narrow = isNarrow(scene);
  const {shown, hidden} = limitItems(data.rows, data.maxItems);
  const sides = [toItem(data.left), toItem(data.right)];
  const columns = narrow ? 'minmax(0, 1fr) minmax(0, 1fr)' : 'minmax(0, 0.7fr) minmax(0, 1fr) minmax(0, 1fr)';
  const rowStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: columns,
    columnGap: space(48),
    rowGap: space(8),
  };
  const rule = Math.max(1, theme.stroke.axis);
  return (
    <div style={{display: 'flex', flexDirection: 'column'}}>
      <div style={{...rowStyle, alignItems: 'stretch', paddingBottom: space(24)}}>
        {narrow ? null : <div />}
        {sides.map((side, index) => (
          <div
            key={index}
            style={{
              borderTop: `${Math.max(4, theme.stroke.emphasis * 2)}px solid ${side.emphasis ? accent : border}`,
              paddingTop: space(16),
              ...risingStyle(progress(BODY_START + index * 8, ITEM_FRAMES), space(16)),
            }}
          >
            <div
              style={{
                fontFamily: theme.fonts.display,
                fontWeight: theme.fonts.displayWeight,
                fontSize: Math.round(type.subtitle * 1.35),
                lineHeight: theme.lineHeights.heading,
                color: side.emphasis ? accent : theme.colors.textPrimary,
                textWrap: 'balance',
              }}
            >
              <TemplateText>{side.title ?? side.detail ?? ''}</TemplateText>
            </div>
            {side.title && side.detail ? (
              <div style={{fontSize: Math.round(type.body * 1.15), color: textSecondary, marginTop: space(8), textWrap: 'pretty'}}>
                <TemplateText>{side.detail}</TemplateText>
              </div>
            ) : null}
          </div>
        ))}
      </div>
      {shown.map((row, index) => (
        <div
          key={row.criterion}
          style={{
            ...rowStyle,
            alignItems: 'baseline',
            padding: `${space(narrow ? 24 : 32)}px 0`,
            borderTop: `${rule}px solid ${border}`,
            fontSize: Math.round(type.body * 1.3),
            ...risingStyle(progress(BODY_START + (index + 1) * stagger, ITEM_FRAMES), space(12)),
          }}
        >
          <div style={{fontWeight: 600, color: accent, gridColumn: narrow ? '1 / -1' : undefined, fontSize: narrow ? type.label : undefined}}>
            <TemplateText>{row.criterion}</TemplateText>
          </div>
          <div style={{textWrap: 'pretty'}}>
            <TemplateText>{row.left}</TemplateText>
          </div>
          <div style={{textWrap: 'pretty'}}>
            <TemplateText>{row.right}</TemplateText>
          </div>
        </div>
      ))}
      {hidden > 0 ? <div style={{fontSize: type.label, color: textSecondary}}>+{hidden}</div> : null}
    </div>
  );
};

/** Đặt hai phương án cạnh nhau rồi so từng tiêu chí trên cùng một hàng. */
export const VideoSplitComparisonScene: React.FC<VideoSplitComparisonSceneProps> = defineVideoTemplate({
  profile: splitComparisonProfile,
  Body,
  stagger: 30,
  enterFrames: (data, stagger) => endOfBeats(limitItems(data.rows, data.maxItems).shown.length + 1, stagger),
});
