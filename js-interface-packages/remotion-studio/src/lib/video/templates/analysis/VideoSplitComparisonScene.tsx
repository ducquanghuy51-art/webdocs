import React from 'react';
import { useSafeFrame, useVideoTheme } from '@lib/core';
import { useStageContext } from '../../stage/shell/VideoStageLayout';
import { VideoSceneScaffold } from '../shared/VideoSceneScaffold';
import {
  resolveStaggeredReveal,
  resolveTemplateTypeScale,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';

export interface VideoSplitComparisonSceneProps extends VideoSceneTemplateBaseProps {
  leftTitle?: string;
  leftBody?: string;
  rightTitle?: string;
  rightBody?: string;
  rows?: ReadonlyArray<{ criterion: string; left: string; right: string }>;
}

export const VideoSplitComparisonScene: React.FC<VideoSplitComparisonSceneProps> = ({
  leftTitle = 'Breadth-First Search (BFS)',
  leftBody = 'Mở rộng theo từng lớp khoảng cách bằng hàng đợi FIFO.',
  rightTitle = 'Depth-First Search (DFS)',
  rightBody = 'Đi sâu tối đa theo một nhánh bằng ngăn xếp LIFO.',
  rows = [
    { criterion: 'Cấu trúc lõi', left: 'Queue (FIFO)', right: 'Stack / Đệ quy' },
    { criterion: 'Đường đi ngắn nhất', left: 'Đảm bảo (không trọng số)', right: 'Không đảm bảo' },
    { criterion: 'Bộ nhớ xấu nhất', left: 'O(b^d)', right: 'O(h)' },
  ],
  maxItems,
  delayFrames = 0,
  staggerFrames = 3,
  children,
  ...rest
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const stage = useStageContext();
  const { isPortrait } = stage;
  const typeScale = resolveTemplateTypeScale(theme, stage);
  const visibleRows = maxItems !== undefined ? rows.slice(0, Math.max(1, maxItems)) : rows;
  const overflowCount = Math.max(0, rows.length - visibleRows.length);
  return (
    <VideoSceneScaffold
      purpose="split-comparison"
      groupTag="ANALYSIS · 01"
      defaultEyebrow="Đối chiếu Phương pháp"
      defaultTitle="So sánh BFS và DFS trên Đồ thị"
      delayFrames={delayFrames}
      staggerFrames={staggerFrames}
      archetype="asymmetric-split"
      chromeVariant="standard"
      density="standard"
      {...rest}
    >
      <div style={{ display: 'grid', gridTemplateColumns: isPortrait ? '1fr' : '1fr 1fr', gap: 16 }}>
        <div
          style={{
            padding: 14,
            borderRadius: theme.radius.md,
            backgroundColor: theme.colors.accentSoft,
            border: `1px solid ${theme.colors.border}`,
          }}
        >
          <div style={{ fontFamily: theme.fonts.display, fontWeight: theme.fonts.displayWeight, color: theme.colors.textPrimary, fontSize: typeScale.cardHeading }}>{leftTitle}</div>
          <div style={{ fontSize: theme.textSizes.caption, color: theme.colors.textSecondary }}>{leftBody}</div>
        </div>
        <div
          style={{
            padding: 14,
            borderRadius: theme.radius.md,
            backgroundColor: theme.colors.surfaceElevated,
            border: `1px solid ${theme.colors.border}`,
          }}
        >
          <div style={{ fontFamily: theme.fonts.display, fontWeight: theme.fonts.displayWeight, color: theme.colors.textPrimary, fontSize: typeScale.cardHeading }}>{rightTitle}</div>
          <div style={{ fontSize: theme.textSizes.caption, color: theme.colors.textSecondary }}>{rightBody}</div>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {visibleRows.map((row, idx) => {
          const reveal = resolveStaggeredReveal(frame, idx, staggerFrames, delayFrames + 4);
          return (
            <div
              key={idx}
              style={{
                display: 'grid',
                gridTemplateColumns: isPortrait ? '1fr' : '1fr 1.2fr 1.2fr',
                gap: 12,
                padding: '10px 14px',
                borderRadius: theme.radius.sm,
                backgroundColor: theme.colors.surfaceElevated,
                border: `1px solid ${theme.colors.border}`,
                fontSize: theme.textSizes.caption,
                opacity: reveal.opacity,
                transform: `translateY(${reveal.translateY}px)`,
              }}
            >
              <strong style={{ color: theme.colors.accent }}>{row.criterion}</strong>
              <span style={{ color: theme.colors.textPrimary }}>{row.left}</span>
              <span style={{ color: theme.colors.textSecondary }}>{row.right}</span>
            </div>
          );
        })}
      </div>
      {overflowCount > 0 ? (
        <div style={{ fontSize: theme.textSizes.caption, color: theme.colors.textSecondary }}>
          +{overflowCount} tiêu chí khác
        </div>
      ) : null}
      {children}
    </VideoSceneScaffold>
  );
};
