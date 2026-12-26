import React from 'react';
import type {TemplateProps} from '@webdocs/domain-visuals/contracts';
import {
  defineVideoTemplate,
  HEADER_FRAMES,
  limitItems,
  risingStyle,
  TemplateText,
  type TemplateBodyProps,
} from '../../shared';
import {hairline, readEntry, Remaining} from '../openingParts';
import {agendaRoadmapProfile} from './profile';

export type VideoAgendaRoadmapSceneProps = TemplateProps<'video', 'agenda-roadmap'>;

const LIST_START = HEADER_FRAMES + 8;
const ITEM_FRAMES = 18;

const planEnd = (data: VideoAgendaRoadmapSceneProps, stagger: number) =>
  LIST_START + (limitItems(data.agenda, data.maxItems).shown.length - 1) * stagger + ITEM_FRAMES + 8;

const Body: React.FC<TemplateBodyProps<'agenda-roadmap'>> = ({data, scene, stagger}) => {
  const {theme, stage, type, space, progress} = scene;
  const {accent, textSecondary, background} = theme.colors;
  const {shown, hidden} = limitItems(data.agenda, data.maxItems);
  const isStacked = stage.width / stage.height < 1.4;
  // Khung vuông thiếu chiều cao: thời lượng đứng cạnh tiêu đề để đỡ một dòng.
  const isTall = stage.height / stage.width > 1.15;
  const dot = Math.round(type.title * 1.35);
  const line = Math.max(2, theme.stroke.emphasis);
  const titleSize = Math.round(type.title * (shown.length <= 3 ? 1 : isStacked && !isTall ? 0.68 : 0.8));

  return (
    <ol
      style={{
        margin: 0,
        padding: 0,
        listStyle: 'none',
        display: 'grid',
        gridAutoRows: '1fr',
        minHeight: Math.round(stage.height * (isStacked ? 0.62 : 0.64)),
      }}
    >
      {shown.map((entry, index) => {
        const item = readEntry(entry);
        const start = LIST_START + index * stagger;
        const isLast = index === shown.length - 1;
        const duration = item.durationLabel ? (
          <span style={{fontSize: type.subtitle, color: textSecondary, whiteSpace: 'nowrap'}}>{item.durationLabel}</span>
        ) : null;
        return (
          <li
            key={index}
            style={{
              display: 'grid',
              gridTemplateColumns: `${dot}px minmax(0, 1fr)`,
              columnGap: space(32),
              ...risingStyle(progress(start, ITEM_FRAMES), space(16)),
            }}
          >
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
              <div style={{flex: 1, width: line, background: index ? accent : 'transparent'}} />
              <div
                style={{
                  flexShrink: 0,
                  width: dot,
                  height: dot,
                  boxSizing: 'border-box',
                  borderRadius: '50%',
                  border: `${line}px solid ${accent}`,
                  background: item.emphasis ? accent : background,
                  color: item.emphasis ? background : accent,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: theme.fonts.display,
                  fontSize: type.subtitle,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {item.badge ?? index + 1}
              </div>
              <div style={{flex: 1, width: line, background: isLast ? 'transparent' : accent}} />
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: isTall ? 'column' : 'row',
                justifyContent: isTall ? 'center' : 'space-between',
                alignItems: isTall ? 'flex-start' : 'center',
                columnGap: space(32),
                padding: `${space(isStacked && !isTall ? 8 : 12)}px 0`,
                borderBottom: isLast ? undefined : hairline(scene),
              }}
            >
              <div style={{textWrap: 'pretty'}}>
                <div style={{fontSize: titleSize, fontWeight: 600, lineHeight: 1.3}}>
                  <TemplateText>{item.title}</TemplateText>
                </div>
                {item.detail ? (
                  <div style={{fontSize: Math.round(titleSize * 0.7), color: textSecondary, lineHeight: 1.35}}>
                    <TemplateText>{item.detail}</TemplateText>
                  </div>
                ) : null}
              </div>
              {duration}
            </div>
          </li>
        );
      })}
      {hidden > 0 ? (
        <li>
          <Remaining scene={scene} count={hidden} />
        </li>
      ) : null}
    </ol>
  );
};

/** Đường lộ trình: mỗi phần của bài hiện lần lượt kèm thời lượng. */
export const VideoAgendaRoadmapScene: React.FC<VideoAgendaRoadmapSceneProps> = defineVideoTemplate({
  profile: agendaRoadmapProfile,
  Body,
  stagger: 30,
  enterFrames: planEnd,
});
