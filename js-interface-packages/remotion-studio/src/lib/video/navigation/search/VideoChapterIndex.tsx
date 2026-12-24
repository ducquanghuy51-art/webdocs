import React from 'react';
import { toRgba, useVideoTheme } from '@lib/core';

export interface VideoChapterItem {
  id: string;
  title: string;
  startFrame: number;
  durationFrames?: number;
}

export interface VideoChapterIndexProps {
  chapters: ReadonlyArray<VideoChapterItem>;
  activeChapterId?: string;
  query?: string;
  title?: string;
  style?: React.CSSProperties;
}

/**
 * Filterable chapter index card for multi-scene Remotion videos.
 */
export const VideoChapterIndex: React.FC<VideoChapterIndexProps> = ({
  chapters,
  activeChapterId,
  query = '',
  title = 'Mục lục Cảnh Video',
  style,
}) => {
  const theme = useVideoTheme();
  const normalizedQuery = query.normalize('NFC').trim().toLowerCase();
  const filtered = normalizedQuery
    ? chapters.filter((item) =>
        item.title.normalize('NFC').toLowerCase().includes(normalizedQuery),
      )
    : chapters;

  return (
    <div
      data-video-chapter-index="true"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        padding: theme.layout.panelPadding,
        borderRadius: theme.layout.radiusMd,
        backgroundColor: theme.colors.surface,
        border: `1px solid ${theme.colors.border}`,
        color: theme.colors.textPrimary,
        fontFamily: theme.typography.fontFamily,
        ...style,
      }}
    >
      <div
        style={{
          fontSize: theme.typography.labelSize,
          fontWeight: 700,
          color: theme.colors.textSecondary,
        }}
      >
        {title} ({filtered.length})
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {filtered.length === 0 ? (
          <div style={{ fontSize: theme.typography.captionSize, color: theme.colors.textMuted }}>
            Không tìm thấy cảnh phù hợp
          </div>
        ) : (
          filtered.map((chapter) => {
            const isActive = chapter.id === activeChapterId;
            return (
              <div
                key={chapter.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '8px 12px',
                  borderRadius: theme.layout.radiusSm,
                  backgroundColor: isActive
                    ? toRgba(theme.colors.accent, 0.16)
                    : theme.colors.surfaceElevated,
                  border: `1px solid ${
                    isActive ? theme.colors.accent : theme.colors.borderSubtle
                  }`,
                  fontSize: theme.typography.captionSize,
                }}
              >
                <span style={{ fontWeight: isActive ? 700 : 500 }}>
                  {chapter.title}
                </span>
                <span
                  style={{
                    fontFamily: theme.typography.monoFamily,
                    fontVariantNumeric: 'tabular-nums',
                    color: theme.colors.textMuted,
                  }}
                >
                  f{chapter.startFrame}
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
