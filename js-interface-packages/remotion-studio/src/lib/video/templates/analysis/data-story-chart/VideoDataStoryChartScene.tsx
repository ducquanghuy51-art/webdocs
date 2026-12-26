import React from 'react';
import type {TemplateProps} from '@webdocs/domain-visuals/contracts';
import {
  defineVideoTemplate,
  limitItems,
  risingStyle,
  TemplateText,
  type TemplateBodyProps,
} from '../../shared';
import {BODY_START, endOfBeats, isNarrow, ITEM_FRAMES, isSquarish} from '../analysisKit';
import {ChartBars} from './ChartBars';
import {dataStoryChartProfile} from './profile';

export type VideoDataStoryChartSceneProps = TemplateProps<'video', 'data-story-chart'>;

const GROW_FRAMES = 40;

const Body: React.FC<TemplateBodyProps<'data-story-chart'>> = ({data, scene, stagger}) => {
  const {theme, stage, type, space, progress} = scene;
  const {accent, textPrimary, textSecondary, border} = theme.colors;
  const narrow = isNarrow(scene);
  const {shown, hidden} = data.metrics ? limitItems(data.metrics, data.maxItems) : {shown: [], hidden: 0};
  const hasAside = shown.length > 0;
  const squarish = isSquarish(scene);
  const marked = shown.some((metric) => metric.emphasis);
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: narrow || !hasAside ? 'minmax(0, 1fr)' : 'minmax(0, 2.1fr) minmax(0, 1fr)',
        gap: space(squarish ? 24 : 64),
        alignItems: 'center',
      }}
    >
      <div style={risingStyle(progress(BODY_START - 8, 16), space(16))}>
        <ChartBars
          data={data.chart}
          theme={theme}
          fontSize={Math.round(type.body * 1.1)}
          height={Math.round(stage.height * (squarish ? 0.28 : narrow ? 0.36 : 0.52))}
          progress={progress(BODY_START, GROW_FRAMES)}
        />
      </div>
      {hasAside ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: narrow ? `repeat(${squarish ? shown.length : Math.min(2, shown.length)}, minmax(0, 1fr))` : 'minmax(0, 1fr)',
            gap: space(32),
          }}
        >
          {shown.map((metric, index) => (
            <div
              key={index}
              style={{
                borderTop: `${Math.max(1, theme.stroke.axis)}px solid ${border}`,
                paddingTop: space(16),
                ...risingStyle(progress(BODY_START + GROW_FRAMES + index * stagger, ITEM_FRAMES), space(16)),
              }}
            >
              <div
                style={{
                  fontFamily: theme.fonts.display,
                  fontWeight: theme.fonts.displayWeight,
                  fontSize: Math.round(type.display * (squarish || shown.length > 2 ? 0.75 : 1)),
                  lineHeight: 1.15,
                  color: metric.emphasis || !marked ? accent : textPrimary,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {metric.value}
                {metric.unit ? <span style={{fontSize: type.subtitle}}> {metric.unit}</span> : null}
              </div>
              <div style={{fontSize: squarish ? type.body : type.subtitle, fontWeight: 600, textWrap: 'balance'}}>
                <TemplateText>{metric.label ?? ''}</TemplateText>
              </div>
              {metric.detail ? (
                <div style={{fontSize: squarish ? type.label : type.body, color: textSecondary, textWrap: 'pretty'}}>
                  <TemplateText>{metric.detail}</TemplateText>
                </div>
              ) : null}
            </div>
          ))}
          {hidden > 0 ? <div style={{fontSize: type.label, color: textSecondary}}>+{hidden}</div> : null}
        </div>
      ) : null}
    </div>
  );
};

/** Cột mọc lên trước để người học tự đọc, sau đó mới nêu con số cần nhớ. */
export const VideoDataStoryChartScene: React.FC<VideoDataStoryChartSceneProps> = defineVideoTemplate({
  profile: dataStoryChartProfile,
  Body,
  stagger: 30,
  enterFrames: (data, stagger) => {
    const count = data.metrics ? limitItems(data.metrics, data.maxItems).shown.length : 0;
    return count > 0 ? GROW_FRAMES + endOfBeats(count, stagger) : BODY_START + GROW_FRAMES;
  },
});
