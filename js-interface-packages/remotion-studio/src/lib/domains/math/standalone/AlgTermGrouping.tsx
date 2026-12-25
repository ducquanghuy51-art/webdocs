import React from 'react';
import {
  interpolate} from 'remotion';
import {
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  Latex,
} from '@lib/primitives';

export interface TermGroupItem {
  id: string;
  latex: string;
  operatorBefore?: string;
  annotation?: string;
  annotationMath?: string;
  position?: 'bottom' | 'top';
  color?: string;
  highlight?: boolean;
  delayFrames?: number;
}

export interface AlgTermGroupingProps {
  groups: TermGroupItem[];
  fontSize?: number;
  staggerFrames?: number;
  style?: React.CSSProperties;
}

const HorizontalCurlyBrace: React.FC<{
  color: string;
  flipTop?: boolean;
}> = ({color, flipTop = false}) => {
  const path = flipTop
    ? 'M 2 22 Q 2 10 18 10 L 86 10 Q 100 10 100 2 Q 100 10 114 10 L 182 10 Q 198 10 198 22'
    : 'M 2 2 Q 2 14 18 14 L 86 14 Q 100 14 100 22 Q 100 14 114 14 L 182 14 Q 198 14 198 2';

  return (
    <svg
      width="100%"
      height={24}
      viewBox="0 0 200 24"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{display: 'block', maxWidth: '100%', height: 'auto', overflow: 'visible'}}
    >
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
};

export const AlgTermGrouping: React.FC<AlgTermGroupingProps> = ({
  groups,
  fontSize = 38,
  staggerFrames = 20,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: 14,
        fontFamily: theme.typography.fontFamily,
        ...style,
      }}
    >
      {groups.map((item, idx) => {
        const delay = item.delayFrames ?? idx * staggerFrames;
        const localFrame = frame - delay;
        const braceProgress = interpolate(localFrame, [0, 18], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        const accentColor = item.color ?? theme.colors.accent;
        const hasAnnotation = Boolean(item.annotation || item.annotationMath);
        const isTop = item.position === 'top';

        const annotationBlock = hasAnnotation && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              opacity: braceProgress,
            }}
          >
            {!isTop && <HorizontalCurlyBrace color={accentColor} />}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: Math.max(18, Math.round(fontSize * 0.56)),
                fontWeight: 600,
                color: accentColor,
                whiteSpace: 'nowrap',
              }}
            >
              {item.annotation && <span>{item.annotation}</span>}
              {item.annotationMath && (
                <Latex
                  latex={item.annotationMath}
                  fontSize={Math.max(18, Math.round(fontSize * 0.58))}
                  color={accentColor}
                />
              )}
            </div>
            {isTop && <HorizontalCurlyBrace color={accentColor} flipTop />}
          </div>
        );

        return (
          <React.Fragment key={item.id}>
            {item.operatorBefore && (
              <Latex
                latex={item.operatorBefore}
                fontSize={fontSize}
                color={theme.colors.textSecondary}
              />
            )}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
              }}
            >
              {isTop && annotationBlock}
              <div
                style={{
                  padding: item.highlight ? '6px 14px' : '4px 6px',
                  borderRadius: 10,
                  backgroundColor: item.highlight ? theme.colors.accentSoft : 'transparent',
                }}
              >
                <Latex
                  latex={item.latex}
                  fontSize={fontSize}
                  color={item.highlight || hasAnnotation ? accentColor : theme.colors.textPrimary}
                />
              </div>
              {!isTop && annotationBlock}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};
