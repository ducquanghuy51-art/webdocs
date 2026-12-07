var e=`import React from 'react';
import {interpolate} from 'remotion';
import {
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';

export interface MinHeapQueueItem {
  id: string;
  label: string;
  priority?: number | string;
  state?: 'active' | 'queued' | 'popped';
}

export interface MinHeapQueueViewProps extends MotionTimingProps {
  /** Queue / Min-Heap / Stack entries. */
  items: MinHeapQueueItem[];
  title?: string;
  mode?: 'min-heap' | 'queue' | 'stack';
  style?: React.CSSProperties;
}

export const MinHeapQueueView: React.FC<MinHeapQueueViewProps> = ({
  items,
  title = 'MinHeap / Priority Queue',
  mode = 'min-heap',
  delayFrames = 0,
  durationFrames = 20,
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

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        padding: 16,
        borderRadius: theme.layout.radiusMd,
        backgroundColor: toRgba(theme.colors.surfaceElevated, 0.92),
        border: \`1.5px solid \${toRgba(theme.colors.border, 0.85)}\`,
        fontFamily: theme.typography.fontFamily,
        color: theme.colors.textPrimary,
        opacity: progress,
        ...style,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <span style={{fontSize: 16, fontWeight: 700}}>{title}</span>
        <span
          style={{
            fontSize: 12,
            fontFamily: theme.typography.monoFamily,
            color: theme.colors.accent,
            textTransform: 'uppercase',
          }}
        >
          {mode}
        </span>
      </div>

      <div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
        {items.length === 0 ? (
          <span style={{fontSize: 14, color: theme.colors.textMuted}}>
            (Rỗng)
          </span>
        ) : (
          items.map((item) => {
            const tone =
              item.state === 'active'
                ? theme.colors.warning
                : item.state === 'popped'
                  ? theme.colors.textMuted
                  : theme.colors.accent;
            return (
              <div
                key={item.id}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 12px',
                  borderRadius: 8,
                  backgroundColor: toRgba(tone, 0.14),
                  border: \`1px solid \${toRgba(tone, 0.45)}\`,
                  opacity: item.state === 'popped' ? 0.5 : 1,
                }}
              >
                <span style={{fontSize: 16, fontWeight: 700}}>{item.label}</span>
                {item.priority !== undefined && (
                  <span
                    style={{
                      fontSize: 14,
                      fontFamily: theme.typography.monoFamily,
                      color: tone,
                    }}
                  >
                    :{item.priority}
                  </span>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
`;export{e as default};