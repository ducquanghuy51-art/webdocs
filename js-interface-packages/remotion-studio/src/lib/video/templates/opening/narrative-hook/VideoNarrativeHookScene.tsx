import React from 'react';
import type {TemplateProps} from '@webdocs/domain-visuals/contracts';
import {
  defineVideoTemplate,
  HEADER_FRAMES,
  risingStyle,
  TemplateText,
  type TemplateBodyProps,
} from '../../shared';
import {narrativeHookProfile} from './profile';

export type VideoNarrativeHookSceneProps = TemplateProps<'video', 'narrative-hook'>;

const QUESTION_START = HEADER_FRAMES;
/** Người xem cần thời gian tự đoán trước khi thấy con số. */
const STAT_START = QUESTION_START + 90;
const planEnd = (data: VideoNarrativeHookSceneProps) => (data.statistic ? STAT_START + 30 : QUESTION_START + 30);

const Body: React.FC<TemplateBodyProps<'narrative-hook'>> = ({data, scene}) => {
  const {theme, stage, type, space, progress} = scene;
  const {accent, textSecondary} = theme.colors;
  const {statistic} = data;
  const isStacked = stage.width / stage.height < 1.4;
  // Câu hỏi là nhân vật chính: câu càng ngắn chữ càng lớn.
  const length = data.question.length;
  const questionSize = Math.round(
    type.display * (statistic ? (length > 90 ? 0.68 : 0.82) : length > 90 ? 0.95 : 1.2),
  );

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: isStacked || !statistic ? 'minmax(0, 1fr)' : 'minmax(0, 1.35fr) minmax(0, 1fr)',
        gap: space(isStacked ? 48 : 64),
        alignItems: 'center',
        minHeight: Math.round(stage.height * (isStacked ? 0.55 : 0.56)),
      }}
    >
      <p
        data-prose="true"
        style={{
          margin: 0,
          fontFamily: theme.fonts.display,
          fontWeight: theme.fonts.displayWeight,
          fontSize: questionSize,
          lineHeight: 1.25,
          textWrap: 'balance',
          ...risingStyle(progress(QUESTION_START, 30), space(24)),
        }}
      >
        <TemplateText>{data.question}</TemplateText>
      </p>
      {statistic ? (
        <div
          style={{
            paddingLeft: isStacked ? 0 : space(48),
            paddingTop: isStacked ? space(32) : 0,
            [isStacked ? 'borderTop' : 'borderLeft']: `${Math.max(3, theme.stroke.emphasis)}px solid ${accent}`,
            ...risingStyle(progress(STAT_START, 30), space(24)),
          }}
        >
          {statistic.label ? (
            <div style={{fontSize: type.subtitle, lineHeight: 1.3, textWrap: 'balance'}}>
              <TemplateText>{statistic.label}</TemplateText>
            </div>
          ) : null}
          <div
            style={{
              fontFamily: theme.fonts.display,
              fontWeight: theme.fonts.displayWeight,
              fontSize: Math.round(type.display * (statistic.value.length > 6 ? 1.5 : 2.2)),
              lineHeight: 1.35,
              color: accent,
              whiteSpace: 'nowrap',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            <TemplateText>{statistic.value}</TemplateText>
            {statistic.unit ? <span style={{fontSize: type.title}}> {statistic.unit}</span> : null}
          </div>
          {statistic.detail ? (
            <div style={{fontSize: type.subtitle, color: textSecondary, lineHeight: 1.4, textWrap: 'pretty'}}>
              <TemplateText>{statistic.detail}</TemplateText>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
};

/** Đặt câu hỏi trước, để người xem đoán, rồi mới đưa con số bất ngờ. */
export const VideoNarrativeHookScene: React.FC<VideoNarrativeHookSceneProps> = defineVideoTemplate({
  profile: narrativeHookProfile,
  Body,
  enterFrames: planEnd,
});
