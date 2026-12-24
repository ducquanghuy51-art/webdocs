import React from 'react';
import { useRenderCapabilities, useSafeFrame, useVideoTheme } from '@lib/core';

export interface VideoSequenceFlowProps {
  direction?: 'column' | 'row';
  gap?: number;
  staggerFrames?: number;
  padding?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

/**
 * Sequential flow container that lays out video scene beats with deterministic frame-driven stagger.
 */
export const VideoSequenceFlow: React.FC<VideoSequenceFlowProps> = ({
  direction = 'column',
  gap,
  staggerFrames = 3,
  padding = 0,
  style,
  children,
}) => {
  const frame = useSafeFrame();
  const theme = useVideoTheme();
  const { reducedMotion } = useRenderCapabilities();
  const resolvedGap = gap ?? theme.layout.spacing.s5;
  const items = React.Children.toArray(children);

  return (
    <div
      data-video-sequence-flow={direction}
      style={{
        display: 'flex',
        flexDirection: direction,
        gap: resolvedGap,
        padding,
        width: '100%',
        boxSizing: 'border-box',
        fontFamily: theme.typography.fontFamily,
        ...style,
      }}
    >
      {items.map((child, idx) => {
        const start = idx * staggerFrames;
        const opacity =
          reducedMotion || staggerFrames <= 0
            ? 1
            : Math.max(0, Math.min(1, (frame - start + 8) / 8));
        const translateY = reducedMotion ? '0.00' : ((1 - opacity) * 10).toFixed(2);
        return (
          <div
            key={idx}
            style={{
              opacity,
              transform: `translateY(${translateY}px)`,
              minWidth: 0,
            }}
          >
            {child}
          </div>
        );
      })}
    </div>
  );
};
