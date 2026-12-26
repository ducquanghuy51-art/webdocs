import React from 'react';
import type {TemplateProps} from '@webdocs/domain-visuals/contracts';
import {
  defineVideoTemplate,
  HEADER_FRAMES,
  risingStyle,
  TemplateText,
  type TemplateBodyProps,
} from '../../shared';
import {sectionDividerProfile} from './profile';

export type VideoSectionDividerSceneProps = TemplateProps<'video', 'section-divider'>;

const NUMBER_START = HEADER_FRAMES;
const RULE_START = NUMBER_START + 18;
const LEAD_START = RULE_START + 24;
const planEnd = (data: VideoSectionDividerSceneProps) => (data.lead ? LEAD_START + 24 : RULE_START + 30);

const Body: React.FC<TemplateBodyProps<'section-divider'>> = ({data, scene}) => {
  const {theme, stage, type, space, progress} = scene;
  const {accent} = theme.colors;
  const isStacked = stage.width / stage.height < 1.4 || !data.lead;
  const rule = Math.max(4, theme.stroke.emphasis * 2);
  const drawn = progress(RULE_START, 24);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: isStacked ? 'column' : 'row',
        alignItems: isStacked ? 'flex-start' : 'center',
        justifyContent: 'center',
        gap: space(48),
        minHeight: Math.round(stage.height * 0.5),
      }}
    >
      <div
        style={{
          flexShrink: 0,
          fontFamily: theme.fonts.display,
          fontWeight: theme.fonts.displayWeight,
          fontSize: Math.round(type.display * 3.6),
          lineHeight: 1.3,
          color: accent,
          fontVariantNumeric: 'tabular-nums',
          ...risingStyle(progress(NUMBER_START, 24), space(32)),
        }}
      >
        {data.sectionNumber}
      </div>
      <div
        aria-hidden="true"
        style={
          isStacked
            ? {width: `${drawn * 100}%`, height: rule, background: accent}
            : {width: rule, height: Math.round(stage.height * 0.42 * drawn), background: accent}
        }
      />
      {data.lead ? (
        <p
          data-prose="true"
          style={{
            margin: 0,
            minWidth: 0,
            flex: isStacked ? undefined : 1,
            fontSize: Math.round(type.title * 0.85),
            lineHeight: 1.4,
            textWrap: 'pretty',
            ...risingStyle(progress(LEAD_START, 24), space(16)),
          }}
        >
          <TemplateText>{data.lead}</TemplateText>
        </p>
      ) : null}
    </div>
  );
};

/** Số chương thật lớn, vạch nhấn chạy ra, rồi một câu dẫn sang phần mới. */
export const VideoSectionDividerScene: React.FC<VideoSectionDividerSceneProps> = defineVideoTemplate({
  profile: sectionDividerProfile,
  Body,
  enterFrames: planEnd,
});
