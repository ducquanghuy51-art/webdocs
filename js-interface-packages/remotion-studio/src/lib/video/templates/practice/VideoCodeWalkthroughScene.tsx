import React from 'react';
import { useSafeFrame, useSafeVideoConfig, useVideoTheme } from '@lib/core';
import { useStageContext } from '../../stage/shell/VideoStageLayout';
import { VideoSceneScaffold } from '../shared/VideoSceneScaffold';
import {
  resolveSceneProgress,
  resolveStaggeredReveal,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';

export interface VideoCodeWalkthroughSceneProps extends VideoSceneTemplateBaseProps {
  code?: string;
  language?: string;
  notes?: ReadonlyArray<{ lines: string; title: string; detail: string }>;
}

export const VideoCodeWalkthroughScene: React.FC<VideoCodeWalkthroughSceneProps> = ({
  code = `function lowerBound(arr: number[], target: number): number {
  let left = 0, right = arr.length;
  while (left < right) {
    const mid = left + ((right - left) >> 1);
    if (arr[mid] < target) left = mid + 1;
    else right = mid;
  }
  return left;
}`,
  language = 'typescript',
  notes = [
    { lines: '2', title: 'Nửa khoảng [left, right)', detail: 'Biểu diễn thống nhất mọi vị trí chèn từ 0 đến n.' },
    { lines: '4', title: 'Chia đôi an toàn', detail: 'Tránh tràn số nguyên và bảo đảm mid < right.' },
    { lines: '5-6', title: 'Thu hẹp nghiêm ngặt', detail: 'Độ dài đoạn giảm ít nhất 1 sau mỗi vòng lặp.' },
  ],
  maxItems,
  delayFrames = 0,
  staggerFrames = 3,
  children,
  ...rest
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const { durationInFrames } = useSafeVideoConfig();
  const { isPortrait } = useStageContext();
  const progress = resolveSceneProgress(frame, durationInFrames);
  const codeLines = code.split('\n');
  const activeLine = Math.min(codeLines.length, Math.max(1, Math.ceil(progress * codeLines.length)));
  const visibleNotes = maxItems !== undefined ? notes.slice(0, Math.max(1, maxItems)) : notes;
  const overflowCount = Math.max(0, notes.length - visibleNotes.length);
  return (
    <VideoSceneScaffold
      purpose="code-walkthrough"
      groupTag="PRACTICE · 02"
      defaultEyebrow={language}
      defaultTitle="Phân tích Mã nguồn Binary Search"
      delayFrames={delayFrames}
      staggerFrames={staggerFrames}
      archetype="asymmetric-split"
      chromeVariant="standard"
      density="dense"
      {...rest}
    >
      <div style={{ display: 'grid', gridTemplateColumns: isPortrait ? '1fr' : '1.25fr 1fr', gap: 18, alignItems: 'start' }}>
        <div
          style={{
            padding: 16,
            borderRadius: theme.layout.radiusMd,
            backgroundColor: theme.colors.surfaceCode,
            border: `1px solid ${theme.colors.border}`,
            fontFamily: theme.typography.monoFamily,
            fontSize: theme.typography.codeSize,
            lineHeight: 1.55,
          }}
        >
          {codeLines.map((line, idx) => {
            const isHot = idx + 1 === activeLine;
            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  gap: 12,
                  padding: '2px 8px',
                  borderRadius: 4,
                  backgroundColor: isHot ? theme.colors.accentSoft : 'transparent',
                  color: theme.colors.textPrimary,
                }}
              >
                <span style={{ color: theme.colors.textMuted, width: 22, userSelect: 'none' }}>{idx + 1}</span>
                <span>{line}</span>
              </div>
            );
          })}
          {overflowCount > 0 ? (
            <div style={{ fontSize: theme.typography.captionSize, color: theme.colors.textMuted }}>
              +{overflowCount} ghi chú khác
            </div>
          ) : null}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {visibleNotes.map((note, idx) => {
            const reveal = resolveStaggeredReveal(frame, idx, staggerFrames, delayFrames + 4);
            return (
              <div
                key={idx}
                style={{
                  padding: '10px 14px',
                  borderRadius: theme.layout.radiusSm,
                  backgroundColor: theme.colors.surfaceElevated,
                  border: `1px solid ${theme.colors.border}`,
                  opacity: reveal.opacity,
                  transform: `translateY(${reveal.translateY}px)`,
                }}
              >
                <div style={{ fontFamily: 'monospace', fontSize: theme.typography.captionSize, fontWeight: 800, color: theme.colors.accent }}>
                  Dòng {note.lines} · {note.title}
                </div>
                <div style={{ marginTop: 4, fontSize: theme.typography.captionSize, color: theme.colors.textSecondary }}>
                  {note.detail}
                </div>
              </div>
            );
          })}
          {overflowCount > 0 ? (
            <div style={{ fontSize: theme.typography.captionSize, color: theme.colors.textMuted }}>
              +{overflowCount} ghi chú khác
            </div>
          ) : null}
        </div>
      </div>
      {children}
    </VideoSceneScaffold>
  );
};
