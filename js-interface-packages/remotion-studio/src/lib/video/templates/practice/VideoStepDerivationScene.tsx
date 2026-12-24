import React from 'react';
import { useSafeFrame, useVideoTheme } from '@lib/core';
import { VideoSceneScaffold } from '../shared/VideoSceneScaffold';
import { TheoryRichText } from '../theory/TheoryRichText';
import {
  resolveStaggeredReveal,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';

export interface VideoStepDerivationSceneProps extends VideoSceneTemplateBaseProps {
  steps?: ReadonlyArray<string>;
  conclusion?: string;
}

export const VideoStepDerivationScene: React.FC<VideoStepDerivationSceneProps> = ({
  steps = [
    'Đặt Δu = g(x + h) − g(x) ⇒ g(x + h) = u + Δu (khi h → 0 thì Δu → 0)',
    'Tách thương sai phân: [f(u + Δu) − f(u)] / Δu · [g(x + h) − g(x)] / h',
    "Chuyển qua giới hạn: f'(g(x)) · g'(x)",
  ],
  conclusion = "(f ∘ g)'(x) = f'(g(x)) · g'(x)",
  delayFrames = 0,
  staggerFrames = 3,
  children,
  ...rest
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const conclusionReveal = resolveStaggeredReveal(frame, steps.length, staggerFrames, delayFrames + 6);
  return (
    <VideoSceneScaffold
      purpose="step-derivation"
      groupTag="PRACTICE · 01"
      defaultEyebrow="Biến đổi Toán học"
      defaultTitle="Đạo hàm Hàm hợp qua Giới hạn Sai phân"
      delayFrames={delayFrames}
      staggerFrames={staggerFrames}
      archetype="timeline-rail"
      chromeVariant="standard"
      density="standard"
      {...rest}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {steps.map((step, idx) => {
          const reveal = resolveStaggeredReveal(frame, idx, staggerFrames, delayFrames + 4);
          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '12px 16px',
                borderRadius: theme.layout.radiusSm,
                backgroundColor: theme.colors.surfaceElevated,
                border: `1px solid ${theme.colors.border}`,
                fontSize: theme.typography.bodySize,
                color: theme.colors.textPrimary,
                opacity: reveal.opacity,
                transform: `translateY(${reveal.translateY}px)`,
              }}
            >
              <span style={{ fontFamily: theme.typography.monoFamily, fontVariantNumeric: 'tabular-nums', fontWeight: 800, color: theme.colors.accent }}>
                {idx + 1}.
              </span>
              <TheoryRichText content={step} fontSize={theme.typography.bodySize} color={theme.colors.textPrimary} />
            </div>
          );
        })}
      </div>
      <div
        style={{
          padding: '12px 18px',
          borderRadius: theme.layout.radiusMd,
          backgroundColor: theme.colors.accentSoft,
          borderLeft: `4px solid ${theme.colors.accent}`,
          fontFamily: 'monospace',
          fontWeight: 800,
          fontSize: theme.typography.bodySize,
          color: theme.colors.textPrimary,
          opacity: conclusionReveal.opacity,
          transform: `translateY(${conclusionReveal.translateY}px)`,
        }}
      >
        <TheoryRichText content={`Kết luận ∎ ${conclusion}`} fontSize={theme.typography.bodySize} color={theme.colors.textPrimary} />
      </div>
      {children}
    </VideoSceneScaffold>
  );
};
