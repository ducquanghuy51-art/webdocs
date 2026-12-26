import React from 'react';
import {
  toRgba,
  useMotionProgress,
  type MotionTimingProps,
} from '@lib/core';
import {useBlockType} from '../typography/blockFrame';
import {richNode} from '../typography/richNode';

export type VideoSpeechBubbleTail = 'top' | 'bottom' | 'left' | 'right' | 'none';

export interface VideoSpeechBubbleProps extends MotionTimingProps {
  speaker?: string;
  children: React.ReactNode;
  tail?: VideoSpeechBubbleTail;
  maxWidth?: number | string;
  style?: React.CSSProperties;
}

/**
 * Directional speech/note bubble with a 4-way pointer tail for annotating diagrams or characters.
 */
export const VideoSpeechBubble: React.FC<VideoSpeechBubbleProps> = ({
  speaker,
  children,
  tail = 'bottom',
  maxWidth,
  delayFrames = 0,
  durationFrames = 18,
  style,
}) => {
  const {theme, type, space} = useBlockType();
  const {progress} = useMotionProgress({
    delayFrames,
    durationFrames,
    easing: 'editorialOut',
  });

  const accent = theme.colors.accent;
  const bg = theme.colors.surfaceElevated;
  const borderCol = toRgba(accent, 0.55);

  const tailStyle: React.CSSProperties | null =
    tail === 'none'
      ? null
      : {
          position: 'absolute',
          width: 14,
          height: 14,
          backgroundColor: bg,
          transform: 'rotate(45deg)',
          ...(tail === 'bottom'
            ? {
                bottom: -8,
                left: 32,
                borderRight: `1.5px solid ${borderCol}`,
                borderBottom: `1.5px solid ${borderCol}`,
              }
            : tail === 'top'
              ? {
                  top: -8,
                  left: 32,
                  borderLeft: `1.5px solid ${borderCol}`,
                  borderTop: `1.5px solid ${borderCol}`,
                }
              : tail === 'left'
                ? {
                    left: -8,
                    top: 22,
                    borderLeft: `1.5px solid ${borderCol}`,
                    borderBottom: `1.5px solid ${borderCol}`,
                  }
                : {
                    right: -8,
                    top: 22,
                    borderRight: `1.5px solid ${borderCol}`,
                    borderTop: `1.5px solid ${borderCol}`,
                  }),
        };

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-block',
        maxWidth: maxWidth ?? Math.round(560 * type.unit),
        padding: `${space(12)}px ${space(24)}px`,
        borderRadius: theme.radius.md,
        backgroundColor: bg,
        border: `1.5px solid ${borderCol}`,
        boxShadow: theme.effects.elevationShadows.md,
        fontFamily: theme.fonts.body,
        opacity: progress,
        transform: `scale(${(0.92 + 0.08 * progress).toFixed(3)})`,
        ...style,
      }}
    >
      {tailStyle ? <div style={tailStyle} /> : null}
      {speaker ? (
        <div
          style={{
            fontSize: type.caption,
            fontWeight: 600,
            color: accent,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            marginBottom: 4,
          }}
        >
          {speaker}
        </div>
      ) : null}
      <div
        style={{
          fontSize: type.label,
          lineHeight: theme.lineHeights.body,
          color: theme.colors.textPrimary,
        }}
      >
        {richNode(children)}
      </div>
    </div>
  );
};
