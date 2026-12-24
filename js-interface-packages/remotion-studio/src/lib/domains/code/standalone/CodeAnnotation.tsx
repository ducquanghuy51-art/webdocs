import React from 'react';
import {
  interpolate} from 'remotion';
import {
  Fade,
  SpringSlide,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  Latex,
} from '@lib/primitives';
import {useCodeContext} from '../contexts/CodeContext';

export interface CodeAnnotationProps {
  targetLine?: number;
  targetRange?: [number, number];
  side?: 'right' | 'left' | 'bottom' | 'inline-below';
  maxWidth?: number;
  text: string;
  latex?: string;
  lineHeight?: number;
  paddingTop?: number;
  headerHeight?: number;
  accentColor?: string;
  delayFrames?: number;
  style?: React.CSSProperties;
}

export const CodeAnnotation: React.FC<CodeAnnotationProps> = ({
  targetLine,
  targetRange,
  side = 'right',
  maxWidth,
  text,
  latex,
  lineHeight,
  paddingTop,
  headerHeight = 0,
  accentColor,
  delayFrames = 0,
  style,
}) => {
  const theme = useVideoTheme();
  const codeCtx = useCodeContext();
  const resolvedLineHeight = lineHeight ?? codeCtx?.lineHeight ?? 40;
  const resolvedPaddingTop = paddingTop ?? codeCtx?.paddingTop ?? 24;
  const resolvedAccent = accentColor ?? theme.colors.warning;

  const frame = useSafeFrame();
  const arrowProgress = interpolate(frame - delayFrames, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const startLine = targetRange ? Math.min(targetRange[0], targetRange[1]) : (targetLine ?? 1);
  const endLine = targetRange ? Math.max(targetRange[0], targetRange[1]) : (targetLine ?? 1);
  const isRange = Boolean(targetRange && endLine > startLine);
  const centerLine = (startLine + endLine) / 2;

  const targetY = headerHeight + resolvedPaddingTop + (centerLine - 0.5) * resolvedLineHeight;
  const rangeSpanHeight = Math.max(48, (endLine - startLine + 1) * resolvedLineHeight);

  const isBottomLayout = side === 'bottom' || side === 'inline-below';
  const effectiveMaxWidth = maxWidth ?? (isBottomLayout ? 540 : undefined);

  const calloutCard = (
    <div
      style={{
        backgroundColor: theme.colors.surfaceOverlay,
        border: `1.5px solid ${resolvedAccent}`,
        borderRadius: 10,
        padding: '12px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        maxWidth: effectiveMaxWidth,
        whiteSpace: effectiveMaxWidth ? 'normal' : 'nowrap',
        lineHeight: 1.35,
      }}
    >
      <span style={{fontSize: 22, fontWeight: 600, color: theme.colors.textPrimary}}>{text}</span>
      {latex && <Latex latex={latex} fontSize={22} color={resolvedAccent} />}
    </div>
  );

  if (isBottomLayout) {
    const bottomY = headerHeight + resolvedPaddingTop + endLine * resolvedLineHeight + 6;
    return (
      <div
        style={{
          position: 'absolute',
          left: 68,
          top: bottomY,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 4,
          pointerEvents: 'none',
          fontFamily: theme.typography.fontFamily,
          zIndex: 4,
          ...style,
        }}
      >
        <svg
          width={36}
          height={32}
          viewBox="0 0 36 32"
          aria-hidden="true"
          style={{display: 'block', maxWidth: '100%', height: 'auto'}}
        >
          <path
            d="M 18 30 L 18 10"
            fill="none"
            stroke={resolvedAccent}
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeDasharray={24}
            strokeDashoffset={24 * (1 - arrowProgress)}
          />
          <polygon points="18,2 10,14 26,14" fill={resolvedAccent} opacity={arrowProgress} />
        </svg>
        <Fade delayFrames={delayFrames + 6} inFrames={14}>
          <SpringSlide delayFrames={delayFrames + 6} fromX={0} fromY={12}>
            {calloutCard}
          </SpringSlide>
        </Fade>
      </div>
    );
  }

  const isLeft = side === 'left';
  const braceSvgWidth = 72;
  const braceH = rangeSpanHeight;
  const midY = braceH / 2;
  const topPad = 6;
  const botPad = braceH - 6;

  // Curly bracket path pointing toward the callout (left->right for side='right', mirrored for side='left')
  const rightBracePath = `M 8 ${topPad} Q 22 ${topPad} 22 ${Math.min(midY - 6, topPad + 16)} L 22 ${Math.max(topPad + 16, midY - 8)} Q 22 ${midY} 34 ${midY} Q 22 ${midY} 22 ${Math.min(botPad - 16, midY + 8)} L 22 ${Math.max(midY + 6, botPad - 16)} Q 22 ${botPad} 8 ${botPad}`;
  const leftBracePath = `M 64 ${topPad} Q 50 ${topPad} 50 ${Math.min(midY - 6, topPad + 16)} L 50 ${Math.max(topPad + 16, midY - 8)} Q 50 ${midY} 38 ${midY} Q 50 ${midY} 50 ${Math.min(botPad - 16, midY + 8)} L 50 ${Math.max(midY + 6, botPad - 16)} Q 50 ${botPad} 64 ${botPad}`;

  return (
    <div
      style={{
        position: 'absolute',
        ...(isLeft
          ? {right: '100%', marginRight: 14, flexDirection: 'row-reverse' as const}
          : {left: '100%', marginLeft: 14, flexDirection: 'row' as const}),
        top: targetY,
        transform: 'translateY(-50%)',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        pointerEvents: 'none',
        fontFamily: theme.typography.fontFamily,
        zIndex: 4,
        ...style,
      }}
    >
      {isRange ? (
        <svg
          width={braceSvgWidth}
          height={braceH}
          viewBox={`0 0 ${braceSvgWidth} ${braceH}`}
          aria-hidden="true"
          style={{display: 'block', maxWidth: '100%', height: 'auto'}}
        >
          <path
            d={isLeft ? leftBracePath : rightBracePath}
            fill="none"
            stroke={resolvedAccent}
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={braceH * 2}
            strokeDashoffset={braceH * 2 * (1 - arrowProgress)}
          />
          <path
            d={isLeft ? `M 38 ${midY} L 6 ${midY}` : `M 34 ${midY} L 66 ${midY}`}
            fill="none"
            stroke={resolvedAccent}
            strokeWidth={3}
            strokeLinecap="round"
            strokeDasharray={36}
            strokeDashoffset={36 * (1 - arrowProgress)}
          />
        </svg>
      ) : (
        <svg
          width={88}
          height={56}
          viewBox="0 0 88 56"
          aria-hidden="true"
          style={{display: 'block', maxWidth: '100%', height: 'auto'}}
        >
          <path
            d={isLeft ? 'M 4 28 Q 40 28 76 28' : 'M 84 28 Q 48 28 12 28'}
            fill="none"
            stroke={resolvedAccent}
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeDasharray={76}
            strokeDashoffset={76 * (1 - arrowProgress)}
          />
          <polygon
            points={isLeft ? '84,28 70,20 70,36' : '4,28 18,20 18,36'}
            fill={resolvedAccent}
            opacity={arrowProgress}
          />
        </svg>
      )}

      <Fade delayFrames={delayFrames + 6} inFrames={14}>
        <SpringSlide delayFrames={delayFrames + 6} fromX={isLeft ? -18 : 18} fromY={0}>
          {calloutCard}
        </SpringSlide>
      </Fade>
    </div>
  );
};
