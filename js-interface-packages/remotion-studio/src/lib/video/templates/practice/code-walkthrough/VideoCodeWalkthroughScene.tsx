import React from 'react';
import type {TemplateProps} from '@webdocs/domain-visuals/contracts';
import {VideoCodeBlock} from '../../../../primitives/code/VideoCodeBlock';
import {
  defineVideoTemplate,
  HEADER_FRAMES,
  limitItems,
  risingStyle,
  TemplateText,
  type TemplateBodyProps,
} from '../../shared';
import {enlarge} from '../enlarge';
import {Remaining} from '../Remaining';
import {codeWalkthroughProfile} from './profile';

export type VideoCodeWalkthroughSceneProps = TemplateProps<'video', 'code-walkthrough'>;

const FIRST_NOTE = HEADER_FRAMES + 24;

function planBeats(data: VideoCodeWalkthroughSceneProps, stagger: number) {
  const notes = limitItems(data.codeNotes ?? [], data.maxItems);
  return {notes, end: FIRST_NOTE + Math.max(0, notes.shown.length - 1) * stagger + 18};
}

const Body: React.FC<TemplateBodyProps<'code-walkthrough'>> = ({data, scene: base, stagger}) => {
  const {notes} = planBeats(data, stagger);
  const lineCount = data.code.split('\n').length;
  const scene = enlarge(base, lineCount <= 4 ? 1.4 : base.stage.isLandscape && lineCount <= 11 ? 1.12 : 1);
  const {theme, stage, type, space, progress} = scene;
  const {accent, textSecondary, border} = theme.colors;
  const isWide = stage.width / stage.height >= 1.4;
  const active = notes.shown.reduce(
    (found, _, i) => (progress(FIRST_NOTE + i * stagger, 8) > 0 ? i : found),
    -1,
  );
  const longest = Math.max(...data.code.split('\n').map((line) => line.length));
  // Dòng mã dài cần cả bề ngang: ghi chú xuống dưới.
  const sideBySide = isWide && longest <= 48;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: sideBySide ? 'minmax(0, 1.6fr) minmax(0, 1fr)' : 'minmax(0, 1fr)',
        gap: space(32),
        alignItems: 'center',
      }}
    >
      <div style={risingStyle(progress(HEADER_FRAMES, 18), space(16))}>
        <VideoCodeBlock
          code={data.code}
          language={data.language}
          highlightLines={notes.shown[active]?.lines}
          textSize={isWide ? 'body' : 'caption'}
          animate={false}
        />
      </div>
      <ul
        style={{
          margin: 0,
          padding: 0,
          listStyle: 'none',
          display: 'grid',
          gridTemplateColumns: isWide && !sideBySide ? `repeat(${Math.max(1, notes.shown.length)}, minmax(0, 1fr))` : 'minmax(0, 1fr)',
          gap: space(24),
        }}
      >
        {notes.shown.map((note, index) => {
          const isActive = index === active;
          return (
            <li
              key={index}
              style={{
                borderLeft: `${theme.stroke.emphasis}px solid ${isActive ? accent : border}`,
                paddingLeft: space(24),
                textWrap: 'pretty',
                ...risingStyle(progress(FIRST_NOTE + index * stagger, 18), space(16)),
              }}
            >
              <div style={{fontSize: type.label, fontWeight: 600, color: isActive ? accent : textSecondary}}>
                Dòng {note.lines}
              </div>
              {note.title ? (
                <div style={{fontSize: type.subtitle, fontWeight: 600, lineHeight: theme.lineHeights.heading}}>
                  <TemplateText>{note.title}</TemplateText>
                </div>
              ) : null}
              {note.detail ? (
                <div style={{color: textSecondary}}>
                  <TemplateText>{note.detail}</TemplateText>
                </div>
              ) : null}
            </li>
          );
        })}
        <Remaining scene={scene} count={notes.hidden} />
      </ul>
    </div>
  );
};

/** Đọc mã theo từng ghi chú: dòng đang giảng được tô, lời giải thích hiện bên cạnh. */
export const VideoCodeWalkthroughScene: React.FC<VideoCodeWalkthroughSceneProps> = defineVideoTemplate({
  profile: codeWalkthroughProfile,
  Body,
  stagger: 48,
  enterFrames: (data, stagger) => planBeats(data, stagger).end,
});
