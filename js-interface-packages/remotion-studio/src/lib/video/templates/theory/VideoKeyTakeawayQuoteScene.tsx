import React from 'react';
import {useSafeFrame, useVideoTheme} from '@lib/core';
import {useStageContext} from '../../stage/shell/VideoStageLayout';
import {VideoSceneScaffold} from '../shared/VideoSceneScaffold';
import {
  resolveStaggeredReveal,
  resolveTemplateTypeScale,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';
import {TheoryRichText} from './TheoryRichText';

export interface VideoKeyTakeawayQuoteSceneProps extends VideoSceneTemplateBaseProps {
  quote?: string;
  author?: string;
  source?: string;
  contextTag?: string;
  takeaways?: ReadonlyArray<string>;
}

export const VideoKeyTakeawayQuoteScene: React.FC<VideoKeyTakeawayQuoteSceneProps> = ({
  quote = 'Kiểm thử phần mềm có thể chỉ ra sự hiện diện của lỗi, nhưng không bao giờ đủ sức chứng minh sự vắng mặt hoàn toàn của chúng.',
  author = 'Edsger W. Dijkstra',
  source = 'Notes on Structured Programming (1970)',
  contextTag,
  takeaways = [],
  delayFrames = 0,
  staggerFrames = 3,
  children,
  ...rest
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const stage = useStageContext();
  const typeScale = resolveTemplateTypeScale(theme, stage);
  const metaReveal = resolveStaggeredReveal(frame, 1, staggerFrames, delayFrames + 6);

  return (
    <VideoSceneScaffold
      purpose="key-takeaway-quote"
      groupTag="THEORY · 03"
      defaultEyebrow={contextTag ?? 'Luận điểm Trọng tâm'}
      defaultTitle="Thông điệp Cốt lõi"
      delayFrames={delayFrames}
      staggerFrames={staggerFrames}
      archetype="editorial-hero"
      chromeVariant="minimal"
      density="spacious"
      opticalCenterLift
      {...rest}
    >
      <blockquote
        style={{
          margin: 0,
          paddingLeft: 24,
          borderLeft: `5px solid ${theme.colors.accent}`,
          fontWeight: 700,
          lineHeight: 1.38,
        }}
      >
        <TheoryRichText content={`“${quote}”`} fontSize={typeScale.cardHeading} />
      </blockquote>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          fontSize: theme.typography.bodySize,
          color: theme.colors.textMuted,
          opacity: metaReveal.opacity,
          transform: `translateY(${metaReveal.translateY}px)`,
        }}
      >
        <strong style={{color: theme.colors.accent}}>{author}</strong>
        {source ? <span>· {source}</span> : null}
      </div>
      {takeaways.length > 0 ? (
        <div style={{display: 'flex', flexDirection: 'column', gap: 8, marginTop: 6}}>
          {takeaways.map((t, idx) => (
            <div
              key={idx}
              style={{
                padding: '8px 14px',
                borderRadius: theme.layout.radiusSm,
                backgroundColor: theme.colors.surfaceElevated,
                border: `1px solid ${theme.colors.border}`,
              }}
            >
              <TheoryRichText content={t} fontSize={theme.typography.bodySize} color={theme.colors.textSecondary} />
            </div>
          ))}
        </div>
      ) : null}
      {children}
    </VideoSceneScaffold>
  );
};
