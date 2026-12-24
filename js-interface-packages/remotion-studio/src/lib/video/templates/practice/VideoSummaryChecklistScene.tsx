import React from 'react';
import { useSafeFrame, useVideoTheme } from '@lib/core';
import { VideoSceneScaffold } from '../shared/VideoSceneScaffold';
import {
  resolveStaggeredReveal,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';

export interface VideoSummaryChecklistSceneProps extends VideoSceneTemplateBaseProps {
  items?: ReadonlyArray<string>;
  nextAction?: string;
}

export const VideoSummaryChecklistScene: React.FC<VideoSummaryChecklistSceneProps> = ({
  items = [
    'Xác định đại lượng bảo toàn trước khi viết mã',
    'Kiểm chứng đủ 3 bước Khởi tạo — Bảo toàn — Kết thúc',
    'Tách riêng chứng minh dừng bằng hàm đơn biến giảm ngặt',
    'Ưu tiên quy ước nửa khoảng [left, right) để tránh lỗi biên ±1',
  ],
  nextAction = 'Tuần 05 · Phân tích Đệ quy & Định lý Master · Đọc CLRS Chương 2',
  maxItems,
  delayFrames = 0,
  staggerFrames = 3,
  children,
  ...rest
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const visibleItems = maxItems !== undefined ? items.slice(0, Math.max(1, maxItems)) : items;
  const overflowCount = Math.max(0, items.length - visibleItems.length);
  return (
    <VideoSceneScaffold
      purpose="summary-checklist"
      groupTag="PRACTICE · 04"
      defaultEyebrow="Tổng kết Buổi học"
      defaultTitle="Những Điểm Cốt lõi Cần Ghi nhớ"
      delayFrames={delayFrames}
      staggerFrames={staggerFrames}
      archetype="bento-grid"
      chromeVariant="standard"
      density="standard"
      {...rest}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {visibleItems.map((item, idx) => {
          const reveal = resolveStaggeredReveal(frame, idx, staggerFrames, delayFrames + 4);
          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 14px',
                borderRadius: theme.layout.radiusSm,
                backgroundColor: theme.colors.surfaceElevated,
                border: `1px solid ${theme.colors.border}`,
                fontSize: theme.typography.bodySize,
                color: theme.colors.textPrimary,
                opacity: reveal.opacity,
                transform: `translateY(${reveal.translateY}px)`,
              }}
            >
              <span style={{ color: theme.colors.accent, fontWeight: 800 }}>✓</span>
              <span>{item}</span>
            </div>
          );
        })}
        {overflowCount > 0 ? (
          <div style={{ fontSize: theme.typography.captionSize, color: theme.colors.textMuted }}>
            +{overflowCount} mục khác
          </div>
        ) : null}
      </div>
      <div
        style={{
          padding: '10px 14px',
          borderRadius: theme.layout.radiusSm,
          backgroundColor: theme.colors.accentSoft,
          fontSize: theme.typography.captionSize,
          color: theme.colors.textPrimary,
          fontWeight: 700,
        }}
      >
        Tiếp theo: {nextAction}
      </div>
      {children}
    </VideoSceneScaffold>
  );
};
