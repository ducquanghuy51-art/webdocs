import React from 'react';
import {
  MIN_TEXT_PX,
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
        gap: theme.spacing[24],
        width: '100%',
        fontFamily: theme.fonts.body,
        opacity: progress,
        ...style,
      }}
    >
      <div
        style={{
          padding: `${theme.spacing[12]}px ${theme.spacing[32]}px`,
          borderRadius: theme.radius.md,
          backgroundColor: theme.colors.surfaceElevated,
          border: `2px solid ${accent}`,
          color: theme.colors.textPrimary,
          fontSize: Math.max(MIN_TEXT_PX.body, 24),
          fontWeight: 600,
        }}
      >
        {root.label.normalize('NFC')}
      </div>
      {children.length > 0 ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${Math.min(4, children.length)}, minmax(0, 1fr))`,
            gap: theme.spacing[16],
            width: '100%',
          }}
        >
          {children.map((child, idx) => {
            const col =
              theme.colors.series[idx % theme.colors.series.length] ??
              accent;
            return (
              <div
                key={child.id}
                style={{
                  padding: theme.spacing[16],
                  borderRadius: theme.radius.md,
                  backgroundColor: theme.colors.surface,
                  border: `1px solid ${col}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: theme.spacing[8],
                }}
              >
                <div
                  style={{
                    fontSize: Math.max(MIN_TEXT_PX.body, 24),
                    fontWeight: 600,
                    color: theme.colors.textPrimary,
                  }}
                >
                  {child.label.normalize('NFC')}
                </div>
                {child.children && child.children.length > 0 ? (
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: theme.spacing[24],
                      color: theme.colors.textSecondary,
                      fontSize: Math.max(MIN_TEXT_PX.caption, 18),
                      lineHeight: theme.lineHeights.body,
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
