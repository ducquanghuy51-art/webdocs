import React, {createContext, useContext} from 'react';
import type {TemplateProps} from '@webdocs/domain-visuals/contracts';
import {
  defineVideoTemplate,
  limitItems,
  risingStyle,
  TemplateText,
  type TemplateBodyProps,
} from '../../shared';
import {BODY_START, endOfBeats, isNarrow, ITEM_FRAMES, isSquarish, toItem} from '../analysisKit';
import {visualSpotlightProfile} from './profile';

export type VideoVisualSpotlightSceneProps = TemplateProps<'video', 'visual-spotlight'>;

/** Hình do người viết đặt vào (`children`) nằm cạnh chú thích, không nằm dưới phần thân. */
const FigureContext = createContext<React.ReactNode>(null);

const Body: React.FC<TemplateBodyProps<'visual-spotlight'>> = ({data, scene, stagger}) => {
  const {theme, type, space, progress} = scene;
  const {accent, textPrimary, textSecondary, border} = theme.colors;
  const figure = useContext(FigureContext);
  const narrow = isNarrow(scene);
  const {shown, hidden} = limitItems(data.annotations, data.maxItems);
  const squarish = isSquarish(scene);
  const stacked = (narrow && !squarish) || !figure;
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: stacked ? 'minmax(0, 1fr)' : squarish ? 'minmax(0, 1fr) minmax(0, 1.1fr)' : 'minmax(0, 1.45fr) minmax(0, 1fr)',
        gap: space(squarish ? 24 : 48),
        alignItems: 'center',
      }}
    >
      {figure ? (
        <figure style={{margin: 0, ...risingStyle(progress(BODY_START - 8, 24), space(16))}}>
          {figure}
          {data.figureCaption ? (
            <figcaption style={{fontSize: type.body, color: textSecondary, marginTop: space(16), textAlign: 'center', textWrap: 'balance'}}>
              <TemplateText>{data.figureCaption}</TemplateText>
            </figcaption>
          ) : null}
        </figure>
      ) : null}
      <div style={{display: 'flex', flexDirection: 'column'}}>
        {shown.map((item, index) => {
          const note = toItem(item);
          return (
            <div
              key={index}
              style={{
                display: 'grid',
                gridTemplateColumns: 'max-content minmax(0, 1fr)',
                columnGap: space(24),
                padding: `${space(squarish ? 12 : 24)}px 0`,
                borderTop: index === 0 ? undefined : `${Math.max(1, theme.stroke.axis)}px solid ${border}`,
                alignItems: 'baseline',
                ...risingStyle(progress(BODY_START + (index + 1) * stagger, ITEM_FRAMES), space(16)),
              }}
            >
              <span style={{fontSize: type.subtitle, fontWeight: 600, color: accent, fontVariantNumeric: 'tabular-nums'}}>
                {item.badge}
              </span>
              <span>
                <span style={{display: 'block', fontSize: Math.round(type.subtitle * (squarish ? 0.95 : 1.2)), fontWeight: 600, lineHeight: theme.lineHeights.heading, color: note.emphasis ? accent : textPrimary}}>
                  <TemplateText>{note.title ?? note.detail ?? ''}</TemplateText>
                </span>
                {note.title && note.detail ? (
                  <span style={{display: 'block', fontSize: Math.round(type.body * (squarish ? 1 : 1.2)), color: textSecondary, marginTop: space(8), textWrap: 'pretty'}}>
                    <TemplateText>{note.detail}</TemplateText>
                  </span>
                ) : null}
              </span>
            </div>
          );
        })}
        {hidden > 0 ? <div style={{fontSize: type.label, color: textSecondary}}>+{hidden}</div> : null}
        {!figure && data.figureCaption ? (
          <div style={{color: textSecondary}}>
            <TemplateText>{data.figureCaption}</TemplateText>
          </div>
        ) : null}
      </div>
    </div>
  );
};

const Template = defineVideoTemplate({
  profile: visualSpotlightProfile,
  Body,
  stagger: 30,
  enterFrames: (data, stagger) => endOfBeats(limitItems(data.annotations, data.maxItems).shown.length + 1, stagger),
});

/** Một hình lớn (`children`) và các chú thích lần lượt chỉ vào từng điểm của hình. */
export const VideoVisualSpotlightScene: React.FC<VideoVisualSpotlightSceneProps> = ({children, ...props}) => (
  <FigureContext.Provider value={children}>
    <Template {...props} />
  </FigureContext.Provider>
);
VideoVisualSpotlightScene.displayName = 'VideoVisualSpotlightScene';
