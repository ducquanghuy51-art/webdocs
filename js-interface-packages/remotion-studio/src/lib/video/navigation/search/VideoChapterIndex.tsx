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
        padding: theme.spacing[24],
        borderRadius: theme.radius.md,
        backgroundColor: theme.colors.surface,
        border: `1px solid ${theme.colors.border}`,
        color: theme.colors.textPrimary,
        fontFamily: theme.fonts.body,
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: theme.fonts.display,
          fontSize: theme.textSizes.label,
          fontWeight: theme.fonts.displayWeight,
          color: theme.colors.textSecondary,
        }}
      >
        {title} ({filtered.length})
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {filtered.length === 0 ? (
          <div style={{ fontSize: theme.textSizes.caption, color: theme.colors.textSecondary }}>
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
                  borderRadius: theme.radius.sm,
                  backgroundColor: isActive
                    ? toRgba(theme.colors.accent, 0.16)
                    : theme.colors.surfaceElevated,
                  border: `1px solid ${
                    isActive ? theme.colors.accent : theme.colors.borderSubtle
                  }`,
                  fontSize: theme.textSizes.caption,
                }}
              >
                <span style={{ fontWeight: isActive ? 600 : 400 }}>
                  {chapter.title}
                </span>
                <span
                  style={{
                    fontFamily: theme.fonts.mono,
                    fontVariantNumeric: 'tabular-nums',
                    color: theme.colors.textSecondary,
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
