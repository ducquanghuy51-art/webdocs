import React from 'react';
import type {QuestionItem, TemplateProps} from '@webdocs/domain-visuals/contracts';
import {
  defineVideoTemplate,
  HEADER_FRAMES,
  limitItems,
  risingStyle,
  TemplateText,
  type TemplateBodyProps,
} from '../../shared';
import {enlarge} from '../enlarge';
import {NumberDot} from '../NumberDot';
import {Remaining} from '../Remaining';
import {closingQaProfile} from './profile';

export type VideoClosingQaSceneProps = TemplateProps<'video', 'closing-qa'>;

function planBeats(data: VideoClosingQaSceneProps, stagger: number) {
  const questions = limitItems(data.questions ?? [], data.maxItems);
  const firstQuestion = HEADER_FRAMES + (data.lead ? 30 : 6);
  const instructorStart = firstQuestion + questions.shown.length * stagger;
  return {questions, firstQuestion, instructorStart, end: instructorStart + (data.instructor ? 18 : 0)};
}

const Body: React.FC<TemplateBodyProps<'closing-qa'>> = ({data, scene: base, stagger}) => {
  const {questions, firstQuestion, instructorStart} = planBeats(data, stagger);
  const scene = enlarge(base, questions.shown.length === 1 ? 1.7 : 1.18);
  const {theme, stage, type, space, progress} = scene;
  const {textSecondary, border} = theme.colors;
  const sideBySide = stage.width / stage.height >= 1.4 && Boolean(data.lead);
  const dot = Math.round(type.subtitle * 1.35);

  return (
    <div style={{display: 'grid', gap: space(32)}}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: sideBySide ? 'minmax(0, 0.8fr) minmax(0, 1.2fr)' : 'minmax(0, 1fr)',
          gap: space(sideBySide ? 64 : 32),
          alignItems: 'center',
        }}
      >
        {data.lead ? (
          <p
            data-prose="true"
            style={{
              margin: 0,
              fontFamily: theme.fonts.display,
              fontSize: Math.round(type.title * 0.85),
              lineHeight: theme.lineHeights.heading,
              textWrap: 'balance',
              ...risingStyle(progress(HEADER_FRAMES - 4, 20), space(16)),
            }}
          >
            <TemplateText>{data.lead}</TemplateText>
          </p>
        ) : null}
        <ol style={{margin: 0, padding: 0, listStyle: 'none', display: 'grid'}}>
          {questions.shown.map((entry, index) => {
            const item: QuestionItem = typeof entry === 'string' ? {question: entry} : entry;
            return (
              <li
                key={index}
                style={{
                  display: 'flex',
                  gap: space(24),
                  padding: `${space(24)}px 0`,
                  borderTop: `${Math.max(1, theme.stroke.axis)}px solid ${border}`,
                  textWrap: 'pretty',
                  ...risingStyle(progress(firstQuestion + index * stagger, 18), space(16)),
                }}
              >
                <NumberDot scene={scene} size={dot} active>
                  {item.badge ?? index + 1}
                </NumberDot>
                <div style={{minWidth: 0, fontSize: type.subtitle, lineHeight: theme.lineHeights.heading}}>
                  <TemplateText>{item.question}</TemplateText>
                  {item.hint ? (
                    <div style={{fontSize: type.body, color: textSecondary}}>
                      Gợi ý: <TemplateText>{item.hint}</TemplateText>
                    </div>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <Remaining scene={scene} count={questions.hidden} />
      {data.instructor ? (
        <div style={{fontWeight: 600, color: textSecondary, ...risingStyle(progress(instructorStart, 18), space(12))}}>
          {data.instructor}
        </div>
      ) : null}
    </div>
  );
};

/** Lời dẫn ngắn rồi các câu hỏi thảo luận hiện lần lượt. */
export const VideoClosingQaScene: React.FC<VideoClosingQaSceneProps> = defineVideoTemplate({
  profile: closingQaProfile,
  Body,
  stagger: 36,
  enterFrames: (data, stagger) => planBeats(data, stagger).end,
});
