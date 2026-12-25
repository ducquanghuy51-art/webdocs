import React from 'react';
import {
  interpolate} from 'remotion';
import {
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';

export interface DisjointSetGroup {
  root: string;
  members: string[];
  color?: string;
}

export interface GraphDisjointSetViewProps extends MotionTimingProps {
  /** Current DSU components grouped by representative root. */
  groups: DisjointSetGroup[];
  /** Optional pair `[u, v]` currently being queried/unioned. */
  activePair?: [string, string];
  title?: string;
  style?: React.CSSProperties;
}

export const GraphDisjointSetView: React.FC<GraphDisjointSetViewProps> = ({
  groups,
  activePair,
  title = 'Disjoint Set Union (DSU)',
  delayFrames = 0,
  durationFrames = 22,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();

  const localFrame = frame - delayFrames;
  const progress =
    durationFrames > 0
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : localFrame >= 0
        ? 1
        : 0;

  if (progress <= 0.002) {
    return null;
  }

  const activeSet = new Set(activePair ?? []);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        padding: 18,
        borderRadius: theme.radius.lg,
        backgroundColor: toRgba(theme.colors.surfaceElevated, 0.92),
        border: `1.5px solid ${toRgba(theme.colors.border, 0.85)}`,
        fontFamily: theme.fonts.body,
        color: theme.colors.textPrimary,
        opacity: progress,
        ...style,
      }}
    >
      <div style={{fontFamily: theme.fonts.display, fontSize: 16, fontWeight: theme.fonts.displayWeight}}>{title}</div>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 12}}>
        {groups.map((grp, idx) => {
          const tone =
            grp.color ??
            theme.colors.series[idx % theme.colors.series.length];
          return (
            <div
              key={`${grp.root}-${idx}`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                padding: '10px 14px',
                borderRadius: theme.radius.md,
                backgroundColor: toRgba(tone, 0.1),
                border: `1.5px solid ${toRgba(tone, 0.45)}`,
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  fontFamily: theme.fonts.mono,
                  color: tone,
                  fontWeight: 600,
                }}
              >
                root: {grp.root}
              </div>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: 6}}>
                {grp.members.map((m) => {
                  const isHit = activeSet.has(m);
                  return (
                    <span
                      key={m}
                      style={{
                        padding: '4px 10px',
                        borderRadius: 999,
                        fontSize: 15,
                        fontWeight: 600,
                        backgroundColor: isHit
                          ? toRgba(theme.colors.tones.warning.ink, 0.25)
                          : toRgba(theme.colors.background, 0.75),
                        color: isHit
                          ? theme.colors.tones.warning.ink
                          : theme.colors.textPrimary,
                        border: `1.5px solid ${
                          isHit ? theme.colors.tones.warning.ink : toRgba(tone, 0.4)
                        }`,
                      }}
                    >
                      {m}
                    </span>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
