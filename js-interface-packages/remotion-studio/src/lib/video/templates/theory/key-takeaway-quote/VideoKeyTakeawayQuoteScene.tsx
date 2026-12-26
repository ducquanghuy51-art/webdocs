import React from 'react';
import type {TemplateProps} from '@webdocs/domain-visuals/contracts';
import {defineVideoTemplate, TemplateText, type TemplateBodyProps} from '../../shared';
import {enter, hairline, NumberDot} from '../parts';
import {keyTakeawayQuoteProfile} from './profile';

export type VideoKeyTakeawayQuoteSceneProps = TemplateProps<'video', 'key-takeaway-quote'>;

const QUOTE_START = 12;
const SOURCE_START = 48;
const CONTEXT_START = 72;
const TAKEAWAY_START = 100;

const Body: React.FC<TemplateBodyProps<'key-takeaway-quote'>> = ({data, scene, stagger}) => {
  const {theme, stage, type, space, progress} = scene;
  const takeaways = data.takeaways ?? [];
  const length = Array.from(data.quote).length;
  // Câu càng ngắn chữ càng lớn để trích dẫn luôn làm chủ khung.
  const quoteSize = Math.round(type.title * (length < 60 ? 1.9 : length < 120 ? 1.5 : 1.15));
  return (
    <div style={{display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(48)}}>
      <figure style={{margin: 0, display: 'grid', gap: space(32)}}>
        <blockquote
          data-prose="true"
          style={{
            margin: 0,
            borderLeft: `${theme.stroke.emphasis * 3}px solid ${theme.colors.accent}`,
            paddingLeft: space(32),
            fontFamily: theme.fonts.display,
            fontWeight: theme.fonts.displayWeight,
            fontSize: quoteSize,
            lineHeight: 1.3,
            textWrap: 'balance',
            ...enter(scene, QUOTE_START, 30),
          }}
        >
          <TemplateText>{data.quote}</TemplateText>
        </blockquote>
        {data.author || data.source ? (
          <figcaption style={{fontSize: type.subtitle, color: theme.colors.textSecondary, ...enter(scene, SOURCE_START)}}>
            {data.author ? (
              <strong style={{color: theme.colors.textPrimary, fontSize: Math.round(type.subtitle * 1.15), fontWeight: 600, display: 'block'}}>
                {data.author}
              </strong>
            ) : null}
            {data.source}
          </figcaption>
        ) : null}
        {data.context ? (
          <p style={{margin: 0, fontSize: type.subtitle, textWrap: 'pretty', maxWidth: `${theme.measureCh}ch`, ...enter(scene, CONTEXT_START)}}>
            <TemplateText>{data.context}</TemplateText>
          </p>
        ) : null}
      </figure>
      {takeaways.length > 0 ? (
        <ol
          style={{
            margin: 0,
            padding: `${space(24)}px 0 0`,
            listStyle: 'none',
            borderTop: hairline(scene),
            fontSize: type.subtitle,
            display: 'grid',
            gridTemplateColumns: stage.isLandscape ? `repeat(${takeaways.length}, minmax(0, 1fr))` : 'minmax(0, 1fr)',
            gap: space(32),
            opacity: progress(TAKEAWAY_START - 12, 12),
          }}
        >
          {takeaways.map((text, index) => (
            <li
              key={text}
              style={{display: 'flex', gap: space(16), alignItems: 'flex-start', ...enter(scene, TAKEAWAY_START + index * stagger)}}
            >
              <NumberDot scene={scene} value={index + 1} size={type.body} />
              <span style={{textWrap: 'pretty'}}>
                <TemplateText>{text}</TemplateText>
              </span>
            </li>
          ))}
        </ol>
      ) : null}
    </div>
  );
};

/** Một câu trích lớn, người nói, bối cảnh rồi những điều rút ra. */
export const VideoKeyTakeawayQuoteScene: React.FC<VideoKeyTakeawayQuoteSceneProps> = defineVideoTemplate({
  profile: keyTakeawayQuoteProfile,
  Body,
  stagger: 20,
  enterFrames: (data, stagger) =>
    data.takeaways?.length
      ? TAKEAWAY_START + data.takeaways.length * stagger + 8
      : data.context
        ? CONTEXT_START + 24
        : SOURCE_START + 24,
});
