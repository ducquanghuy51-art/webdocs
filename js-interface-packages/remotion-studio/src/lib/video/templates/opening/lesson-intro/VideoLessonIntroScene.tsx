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
import {lessonIntroProfile} from './profile';

export type VideoLessonIntroSceneProps = TemplateProps<'video', 'lesson-intro'>;

const LIST_START = HEADER_FRAMES + 20;
const ITEM_FRAMES = 18;
const TAIL_FRAMES = 18;

const planEnd = (data: VideoLessonIntroSceneProps, stagger: number) =>
  LIST_START + limitItems(data.objectives, data.maxItems).shown.length * stagger + TAIL_FRAMES;

const Body: React.FC<TemplateBodyProps<'lesson-intro'>> = ({data, scene, stagger}) => {
  const {theme, stage, type, space, progress} = scene;
  const {accent, textSecondary} = theme.colors;
  const {shown, hidden} = limitItems(data.objectives, data.maxItems);
  const isStacked = stage.width / stage.height < 1.4;
  const isSquare = isStacked && stage.height / stage.width <= 1.15;
  const metaStart = LIST_START + shown.length * stagger;
  const meta = [
    {label: 'Giảng viên', value: data.instructor},
    {label: 'Thời lượng', value: data.durationLabel},
  ].filter((item) => item.value);
  // Càng ít mục tiêu thì chữ càng lớn để khung không trống.
  const itemSize = Math.round(type.title * (shown.length <= 2 ? 1 : shown.length === 3 ? 0.82 : isSquare ? 0.62 : 0.72));
  const hasAside = Boolean(data.lessonNumber || data.courseLabel || meta.length);

  const aside = hasAside ? (
    <div
      style={{
        display: 'flex',
        flexDirection: isStacked ? 'row' : 'column',
        flexWrap: 'wrap',
        alignItems: isStacked ? 'flex-end' : 'flex-start',
        justifyContent: isStacked ? 'space-between' : 'center',
        gap: space(24),
        ...risingStyle(progress(HEADER_FRAMES, 18), space(16)),
      }}
    >
      {data.lessonNumber ? (
        <div>
          <div style={{fontSize: type.label, color: textSecondary, fontWeight: 600}}>Bài</div>
          <div
            style={{
              fontFamily: theme.fonts.display,
              fontWeight: theme.fonts.displayWeight,
              fontSize: Math.round(type.display * (isSquare ? 1.2 : isStacked ? 1.8 : 2.8)),
              lineHeight: 1.4,
              color: accent,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {data.lessonNumber}
          </div>
        </div>
      ) : null}
      <div style={{display: 'grid', gap: space(8), ...risingStyle(progress(metaStart, 16), space(12))}}>
        {data.courseLabel ? (
          <div style={{fontSize: type.subtitle, fontWeight: 600, lineHeight: 1.3}}>{data.courseLabel}</div>
        ) : null}
        {meta.map((item) => (
          <div key={item.label} style={{color: textSecondary}}>
            {item.label}: <span style={{color: theme.colors.textPrimary}}>{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  ) : null;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: isStacked || !hasAside ? 'minmax(0, 1fr)' : 'minmax(0, 1fr) minmax(0, 2.2fr)',
        columnGap: space(64),
        rowGap: space(isSquare ? 16 : 32),
        minHeight: Math.round(stage.height * (isStacked ? 0.6 : 0.58)),
        alignContent: 'stretch',
        gridTemplateRows: isStacked && hasAside ? 'auto 1fr' : '1fr',
      }}
    >
      {aside}
      <ol
        style={{
          margin: 0,
          padding: 0,
          listStyle: 'none',
          display: 'grid',
          gridAutoRows: '1fr',
          borderTop: `${Math.max(2, theme.stroke.emphasis)}px solid ${accent}`,
        }}
      >
        {shown.map((entry, index) => {
          const item = readEntry(entry);
          return (
            <li
              key={index}
              style={{
                display: 'grid',
                gridTemplateColumns: 'max-content minmax(0, 1fr)',
                alignItems: 'center',
                columnGap: space(24),
                padding: `${space(isSquare ? 8 : 16)}px 0`,
                borderBottom: hairline(scene),
                ...risingStyle(progress(LIST_START + index * stagger, ITEM_FRAMES), space(16)),
              }}
            >
              <span
                style={{
                  fontFamily: theme.fonts.display,
                  fontSize: Math.round(itemSize * 1.4),
                  color: accent,
                  fontVariantNumeric: 'tabular-nums',
                  lineHeight: 1,
                }}
              >
                {index + 1}
              </span>
              <span style={{fontSize: itemSize, lineHeight: 1.35, textWrap: 'pretty'}}>
                <TemplateText>{item.title}</TemplateText>
                {item.detail ? (
                  <span style={{display: 'block', fontSize: type.body, color: textSecondary}}>
                    <TemplateText>{item.detail}</TemplateText>
                  </span>
                ) : null}
              </span>
            </li>
          );
        })}
        {hidden > 0 ? (
          <li>
            <Remaining scene={scene} count={hidden} />
          </li>
        ) : null}
      </ol>
    </div>
  );
};

/** Số bài và thông tin lớp học, rồi từng mục tiêu lần lượt. */
export const VideoLessonIntroScene: React.FC<VideoLessonIntroSceneProps> = defineVideoTemplate({
  profile: lessonIntroProfile,
  Body,
  stagger: 30,
  enterFrames: planEnd,
});
