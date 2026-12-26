import React from 'react';
import type {ContentItem, TemplateProps} from '@webdocs/domain-visuals/contracts';
import {
  defineVideoTemplate,
  HEADER_FRAMES,
  limitItems,
  TemplateText,
  risingStyle,
  type TemplateBodyProps,
} from '../../shared';
import {enlarge} from '../enlarge';
import {asItem} from '../asItem';
import {Remaining} from '../Remaining';
import {Verdict} from '../Verdict';
import {summaryChecklistProfile} from './profile';

export type VideoSummaryChecklistSceneProps = TemplateProps<'video', 'summary-checklist'>;

const FIRST_ITEM = HEADER_FRAMES + 6;

function planBeats(data: VideoSummaryChecklistSceneProps, stagger: number) {
  const items = limitItems(data.checklist ?? [], data.maxItems);
  const nextStart = FIRST_ITEM + items.shown.length * stagger + 8;
  return {items, nextStart, end: nextStart + (data.nextAction ? 18 : 0)};
}

const Body: React.FC<TemplateBodyProps<'summary-checklist'>> = ({data, scene: base, stagger}) => {
  const {items, nextStart} = planBeats(data, stagger);
  const scene = enlarge(base, items.shown.length <= 2 ? 1.6 : items.shown.length <= 4 ? 1.3 : 1.15);
  const {theme, stage, type, space, progress} = scene;
  const {accent, textSecondary, border} = theme.colors;
  const twoColumns = stage.width / stage.height >= 1.4 && items.shown.length >= 4;
  const mark = Math.round(type.subtitle * 1.1);

  return (
    <div style={{display: 'grid', gap: space(32)}}>
      <ul
        style={{
          margin: 0,
          padding: 0,
          listStyle: 'none',
          display: 'grid',
          gridTemplateColumns: twoColumns ? 'repeat(2, minmax(0, 1fr))' : 'minmax(0, 1fr)',
          columnGap: space(48),
        }}
      >
        {items.shown.map((entry, index) => {
          const item = asItem<ContentItem>(entry);
          const start = FIRST_ITEM + index * stagger;
          return (
            <li
              key={index}
              style={{
                display: 'flex',
                gap: space(24),
                padding: `${space(24)}px 0`,
                borderTop: `${Math.max(1, theme.stroke.axis)}px solid ${border}`,
                textWrap: 'pretty',
                ...risingStyle(progress(start, 16), space(16)),
              }}
            >
              <svg width={mark} height={mark} viewBox="0 0 24 24" aria-hidden="true" style={{flexShrink: 0}}>
                <path
                  d="M4 13 L10 18.5 L20 6"
                  fill="none"
                  stroke={accent}
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1 - progress(start + 8, 16)}
                />
              </svg>
              <div style={{minWidth: 0, fontSize: type.subtitle, lineHeight: theme.lineHeights.heading}}>
                {item.title ? (
                  <div style={{fontWeight: 600}}>
                    <TemplateText>{item.title}</TemplateText>
                  </div>
                ) : null}
                {item.detail ? (
                  <div style={item.title ? {fontSize: type.body, color: textSecondary} : undefined}>
                    <TemplateText>{item.detail}</TemplateText>
                  </div>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
      <Remaining scene={scene} count={items.hidden} />
      {data.nextAction ? (
        <Verdict scene={scene} label="Tiếp theo" text={data.nextAction} start={nextStart} />
      ) : null}
    </div>
  );
};

/** Các ý cần nhớ được đánh dấu lần lượt, rồi nêu việc làm tiếp. */
export const VideoSummaryChecklistScene: React.FC<VideoSummaryChecklistSceneProps> = defineVideoTemplate({
  profile: summaryChecklistProfile,
  Body,
  stagger: 30,
  enterFrames: (data, stagger) => planBeats(data, stagger).end,
});
