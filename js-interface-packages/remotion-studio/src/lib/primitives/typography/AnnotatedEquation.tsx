import React from 'react';
import {
  toRgba,
  useMotionProgress,
  useVideoTheme,
  type MotionTimingProps,
} from '@lib/core';
import {Latex} from './Latex';

export interface EquationTermAnnotation {
  id: string;
  label: string;
  sublabel?: string;
  /** Horizontal anchor position along the formula box in percent (`0..100`). */
  offsetPercent: number;
  position?: 'top' | 'bottom';
  color?: string;
  delayFrames?: number;
}

export interface AnnotatedEquationProps extends MotionTimingProps {
  latex: string;
  annotations: readonly EquationTermAnnotation[];
  fontSize?: number;
  color?: string;
  staggerFrames?: number;
  style?: React.CSSProperties;
}

const AnnotationCallout: React.FC<{
  item: EquationTermAnnotation;
  defaultColor: string;
  delayFrames: number;
  durationFrames: number;
}> = ({item, defaultColor, delayFrames, durationFrames}) => {
  const theme = useVideoTheme();
  const {progress} = useMotionProgress({
    delayFrames,
    durationFrames,
    easing: 'editorialOut',
  });
  const col = item.color ?? defaultColor;
  const isTop = (item.position ?? 'top') === 'top';
  const shiftY = (1 - progress) * (isTop ? 10 : -10);

  return (
    <div
      style={{
        position: 'absolute',
        left: `${item.offsetPercent}%`,
        ...(isTop ? {bottom: '100%', marginBottom: 8} : {top: '100%', marginTop: 8}),
        transform: `translate(-50%, ${shiftY.toFixed(2)}px)`,
        opacity: progress,
        display: 'flex',
        flexDirection: isTop ? 'column' : 'column-reverse',
        alignItems: 'center',
        pointerEvents: 'none',
        whiteSpace: 'nowrap',
      }}
    >
      <div
        style={{
          padding: '6px 12px',
          borderRadius: 10,
          backgroundColor: toRgba(col, 0.14),
          border: `1.5px solid ${toRgba(col, 0.55)}`,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: theme.typography.fontFamily,
            fontSize: 18,
            fontWeight: 700,
            color: col,
            lineHeight: 1.25,
          }}
        >
          {item.label}
        </div>
        {item.sublabel ? (
          <div
            style={{
              fontFamily: theme.typography.fontFamily,
              fontSize: 14,
              color: theme.colors.textSecondary,
              lineHeight: theme.typography.lineHeights.body,
              textWrap: 'pretty',
              marginTop: 2,
            }}
          >
            {item.sublabel}
          </div>
        ) : null}
      </div>
      <div
        style={{
          width: 2,
          height: 22,
          backgroundColor: col,
        }}
      />
      <div
        style={{
          width: 7,
          height: 7,
          borderRadius: 999,
          backgroundColor: col,
        }}
      />
    </div>
  );
};

/**
 * Displays a central LaTeX formula with animated top/bottom anatomical term callouts.
 */
export const AnnotatedEquation: React.FC<AnnotatedEquationProps> = ({
  latex,
  annotations,
  fontSize = 48,
  color,
  staggerFrames = 3,
  delayFrames = 0,
  durationFrames = 20,
  style,
}) => {
  const theme = useVideoTheme();
  const {progress: eqProgress} = useMotionProgress({
    delayFrames,
    durationFrames,
    easing: 'editorialOut',
  });

  const hasTop = annotations.some((a) => (a.position ?? 'top') === 'top');
  const hasBottom = annotations.some((a) => a.position === 'bottom');

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: hasTop ? 104 : 16,
        paddingBottom: hasBottom ? 104 : 16,
        paddingLeft: 48,
        paddingRight: 48,
        ...style,
      }}
    >
      <div
        style={{
          position: 'relative',
          display: 'inline-block',
          opacity: eqProgress,
        }}
      >
        <Latex
          latex={latex}
          displayMode
          fontSize={fontSize}
          color={color ?? theme.colors.textPrimary}
        />
        {annotations.map((ann, idx) => (
          <AnnotationCallout
            key={ann.id}
            item={ann}
            defaultColor={theme.colors.seriesPalette[idx % theme.colors.seriesPalette.length] ?? theme.colors.accent}
            delayFrames={ann.delayFrames ?? delayFrames + 12 + idx * staggerFrames}
            durationFrames={durationFrames}
          />
        ))}
      </div>
    </div>
  );
};
