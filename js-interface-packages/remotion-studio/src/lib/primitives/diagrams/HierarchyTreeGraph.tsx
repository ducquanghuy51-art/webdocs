import React from 'react';
import {
  useMotionProgress,
  useVideoTheme,
  type MotionTimingProps,
} from '@lib/core';

export interface HierarchyTreeNode {
  id: string;
  label: string;
  children?: readonly HierarchyTreeNode[];
}

export interface HierarchyTreeGraphProps extends MotionTimingProps {
  root: HierarchyTreeNode;
  accentColor?: string;
  style?: React.CSSProperties;
}

export const HierarchyTreeGraph: React.FC<HierarchyTreeGraphProps> = ({
  root,
  accentColor,
  delayFrames = 0,
  durationFrames = 20,
  style,
}) => {
  const theme = useVideoTheme();
  const accent = accentColor ?? theme.colors.accent;
  const { progress } = useMotionProgress({
    delayFrames,
    durationFrames,
    easing: 'editorialOut',
  });

  const children = root.children ?? [];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: theme.layout.spacing.s5,
        width: '100%',
        fontFamily: theme.typography.fontFamily,
        opacity: progress,
        ...style,
      }}
    >
      <div
        style={{
          padding: `${theme.layout.spacing.s3}px ${theme.layout.spacing.s6}px`,
          borderRadius: theme.layout.radiusMd,
          backgroundColor: theme.colors.surfaceElevated,
          border: `2px solid ${accent}`,
          color: theme.colors.textPrimary,
          fontSize: Math.max(theme.typography.scaleFloors.minBodyPx, 24),
          fontWeight: 700,
        }}
      >
        {root.label.normalize('NFC')}
      </div>
      {children.length > 0 ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${Math.min(4, children.length)}, minmax(0, 1fr))`,
            gap: theme.layout.spacing.s4,
            width: '100%',
          }}
        >
          {children.map((child, idx) => {
            const col =
              theme.colors.seriesPalette[idx % theme.colors.seriesPalette.length] ??
              accent;
            return (
              <div
                key={child.id}
                style={{
                  padding: theme.layout.spacing.s4,
                  borderRadius: theme.layout.radiusMd,
                  backgroundColor: theme.colors.surface,
                  border: `1px solid ${col}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: theme.layout.spacing.s2,
                }}
              >
                <div
                  style={{
                    fontSize: Math.max(theme.typography.scaleFloors.minBodyPx, 24),
                    fontWeight: 700,
                    color: theme.colors.textPrimary,
                  }}
                >
                  {child.label.normalize('NFC')}
                </div>
                {child.children && child.children.length > 0 ? (
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: theme.layout.spacing.s5,
                      color: theme.colors.textSecondary,
                      fontSize: Math.max(theme.typography.scaleFloors.minCaptionPx, 18),
                      lineHeight: theme.typography.lineHeights.body,
                    }}
                  >
                    {child.children.map((leaf) => (
                      <li key={leaf.id}>{leaf.label.normalize('NFC')}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
};
