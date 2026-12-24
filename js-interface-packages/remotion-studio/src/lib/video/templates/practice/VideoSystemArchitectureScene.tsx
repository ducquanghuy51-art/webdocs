import React from 'react';
import { useSafeFrame, useVideoTheme } from '@lib/core';
import { VideoSceneScaffold } from '../shared/VideoSceneScaffold';
import {
  resolveStaggeredReveal,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';

export interface VideoSystemArchitectureSceneProps extends VideoSceneTemplateBaseProps {
  layers?: ReadonlyArray<string>;
  slaNotes?: ReadonlyArray<string>;
}

export const VideoSystemArchitectureScene: React.FC<VideoSystemArchitectureSceneProps> = ({
  layers = ['Front-End: Lexer & Parser (AST)', 'Analysis: Static Type Checker & SSA IR', 'Optimizer: LLVM Loop & DCE Passes (−34%)', 'Back-End: Register Allocator (98.4% hit)'],
  slaNotes = ['O(n) LL(k)', '−34% instr', '98.4% hit'],
  maxItems,
  delayFrames = 0,
  staggerFrames = 3,
  children,
  ...rest
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const visibleLayers = maxItems !== undefined ? layers.slice(0, Math.max(1, maxItems)) : layers;
  const overflowCount = Math.max(0, layers.length - visibleLayers.length);
  return (
    <VideoSceneScaffold
      purpose="system-architecture"
      groupTag="PRACTICE · 06"
      defaultEyebrow="Kiến trúc Trình biên dịch"
      defaultTitle="Luồng Biên dịch Đa tầng từ Mã nguồn đến Mã Máy"
      delayFrames={delayFrames}
      staggerFrames={staggerFrames}
      archetype="full-bleed-visual"
      chromeVariant="standard"
      density="dense"
      {...rest}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {visibleLayers.map((layer, idx) => {
          const reveal = resolveStaggeredReveal(frame, idx, staggerFrames, delayFrames + 4);
          return (
            <div
              key={idx}
              style={{
                padding: '12px 16px',
                borderRadius: theme.layout.radiusSm,
                backgroundColor: idx % 2 === 1 ? theme.colors.accentSoft : theme.colors.surfaceElevated,
                border: `1px solid ${theme.colors.border}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: theme.typography.bodySize,
                fontWeight: 600,
                color: theme.colors.textPrimary,
                opacity: reveal.opacity,
                transform: `translateY(${reveal.translateY}px)`,
              }}
            >
              <span>
                <strong style={{ fontFamily: 'monospace', color: theme.colors.accent, marginRight: 10 }}>
                  L{idx + 1}
                </strong>
                {layer}
              </span>
              {slaNotes[idx] ? (
                <span style={{ fontFamily: 'monospace', fontSize: theme.typography.captionSize, color: theme.colors.accent }}>
                  {slaNotes[idx]}
                </span>
              ) : null}
            </div>
          );
        })}
        {overflowCount > 0 ? (
          <div style={{ fontSize: theme.typography.captionSize, color: theme.colors.textMuted }}>
            +{overflowCount} tầng khác
          </div>
        ) : null}
      </div>
      {children}
    </VideoSceneScaffold>
  );
};
