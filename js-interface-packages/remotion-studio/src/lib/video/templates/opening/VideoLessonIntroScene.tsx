import React from 'react';
import { useSafeFrame, useVideoTheme } from '@lib/core';
import { useStageContext } from '../../stage/shell/VideoStageLayout';
import {
  resolveSceneEntranceOpacity,
  resolveStaggeredReveal,
  resolveTemplateTypeScale,
  type VideoSceneTemplateBaseProps,
} from '../shared/video-template-helpers';

export interface VideoLessonIntroSceneProps extends VideoSceneTemplateBaseProps {
  lessonNumber?: string;
  courseLabel?: string;
  instructor?: string;
  objectives?: ReadonlyArray<string>;
  durationLabel?: string;
}

export const VideoLessonIntroScene: React.FC<VideoLessonIntroSceneProps> = ({
  lessonNumber = '08',
  title = 'Nguyên lý Bất biến & Ứng dụng Giải thuật',
  eyebrow = 'Mở đầu Bài học',
  subtitle = 'Xây dựng lập luận chặt chẽ về tính đúng đắn, điều kiện dừng và giới hạn trạng thái của hệ rời rạc.',
  courseLabel = 'CS204 · Toán Rời Rạc & Giải Thuật',
  instructor = 'TS. Nguyễn Minh Quân',
  objectives = [
    'Nhận diện đại lượng bất biến cốt lõi của bài toán rời rạc',
    'Thiết lập bộ ba điều kiện Khởi tạo — Bảo toàn — Kết thúc',
    'Kết hợp hàm đơn biến giảm ngặt để chứng minh điều kiện dừng',
  ],
  durationLabel = '90 phút · 2 tiết',
  maxItems,
  delayFrames = 0,
  staggerFrames = 3,
  style,
  children,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const stage = useStageContext();
  const { isPortrait } = stage;
  const typeScale = resolveTemplateTypeScale(theme, stage);
  const s = typeScale.scale;

  const visibleObjectives = maxItems !== undefined ? objectives.slice(0, Math.max(1, maxItems)) : objectives;
  const overflowCount = Math.max(0, objectives.length - visibleObjectives.length);
  const heroOpacity = resolveSceneEntranceOpacity(frame, delayFrames, 12);
  const heroTranslateY = Number(((1 - heroOpacity) * 14).toFixed(2));

  const padX = Math.round((isPortrait ? 72 : 112) * s);
  const padY = Math.round((isPortrait ? 84 : 76) * s);
  const sansFont = theme.typography.fontFamily || 'Inter, system-ui, sans-serif';
  const monoFont = theme.typography.monoFamily || 'ui-monospace, SFMono-Regular, monospace';

  return (
    <div
      data-video-scene-purpose="lesson-intro"
      data-template-archetype="editorial-hero"
      style={{
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        backgroundColor: theme.colors.background,
        color: theme.colors.textPrimary,
        fontFamily: sansFont,
        padding: `${padY}px ${padX}px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
    >
      {/* Top Editorial Rule */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: Math.round(24 * s),
          paddingBottom: Math.round(20 * s),
          borderBottom: `1px solid ${theme.colors.border}`,
          fontSize: Math.max(18, Math.round(22 * s)),
          color: theme.colors.textSecondary,
          letterSpacing: '0.02em',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: Math.round(14 * s), minWidth: 0 }}>
          <span style={{ fontWeight: 700, color: theme.colors.textPrimary, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {courseLabel}
          </span>
          <span style={{ color: theme.colors.textMuted }}>·</span>
          <span style={{ color: theme.colors.textMuted, whiteSpace: 'nowrap' }}>{eyebrow}</span>
        </div>
        <span
          style={{
            fontFamily: monoFont,
            fontSize: Math.max(16, Math.round(20 * s)),
            color: theme.colors.textMuted,
            letterSpacing: '0.06em',
            whiteSpace: 'nowrap',
          }}
        >
          OPENING · {lessonNumber}
        </span>
      </div>

      {/* Centered Editorial 2-Column Hero */}
      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: isPortrait ? '1fr' : '1.18fr 1fr',
          gap: Math.round((isPortrait ? 52 : 76) * s),
          alignItems: 'center',
          padding: `${Math.round(32 * s)}px 0`,
          opacity: heroOpacity,
          transform: `translateY(${heroTranslateY}px)`,
        }}
      >
        {/* Left: Lesson Number + Serif Title + Subtitle */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: Math.round(26 * s), minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: Math.round(22 * s) }}>
            <span
              style={{
                fontFamily: theme.typography.displayFamily,
                fontSize: Math.round((isPortrait ? 116 : 124) * s),
                fontWeight: theme.typography.displayWeight,
                lineHeight: 0.88,
                color: theme.colors.accent,
                fontVariantNumeric: 'tabular-nums',
                letterSpacing: '-0.03em',
              }}
            >
              {lessonNumber}
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: Math.round(6 * s), paddingBottom: Math.round(8 * s) }}>
              <span
                style={{
                  fontSize: Math.max(16, Math.round(20 * s)),
                  fontWeight: 800,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: theme.colors.accent,
                }}
              >
                {eyebrow}
              </span>
              <span
                style={{
                  fontSize: Math.max(18, Math.round(22 * s)),
                  color: theme.colors.textSecondary,
                }}
              >
                {courseLabel}
              </span>
            </div>
          </div>

          <h1
            style={{
              margin: 0,
              fontFamily: theme.typography.displayFamily,
              fontSize: Math.round((isPortrait ? 72 : 82) * s),
              fontWeight: theme.typography.displayWeight,
              lineHeight: 1.12,
              letterSpacing: 0,
              color: theme.colors.textPrimary,
            }}
          >
            {title}
          </h1>

          {subtitle ? (
            <p
              style={{
                margin: 0,
                fontSize: Math.max(22, Math.round(30 * s)),
                lineHeight: 1.45,
                color: theme.colors.textSecondary,
                maxWidth: '92%',
              }}
            >
              {subtitle}
            </p>
          ) : null}
        </div>

        {/* Right: Framed Objectives Card */}
        <div
          style={{
            padding: `${Math.round(40 * s)}px ${Math.round(44 * s)}px`,
            borderRadius: Math.max(10, Math.round(theme.layout.radiusMd)),
            backgroundColor: theme.colors.surfaceElevated,
            border: `1px solid ${theme.colors.border}`,
            borderTop: `${Math.max(4, Math.round(5 * s))}px solid ${theme.colors.accent}`,
            boxShadow: '0 18px 40px -24px rgba(15, 23, 42, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            gap: Math.round(24 * s),
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              paddingBottom: Math.round(16 * s),
              borderBottom: `1px solid ${theme.colors.border}`,
            }}
          >
            <span
              style={{
                fontSize: Math.max(18, Math.round(22 * s)),
                fontWeight: 800,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: theme.colors.accent,
              }}
            >
              Mục tiêu bài học
            </span>
            <span
              style={{
                fontFamily: monoFont,
                fontSize: Math.max(16, Math.round(20 * s)),
                color: theme.colors.textMuted,
              }}
            >
              {String(objectives.length).padStart(2, '0')} trọng tâm
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {visibleObjectives.map((obj, idx) => {
              const reveal = resolveStaggeredReveal(frame, idx, staggerFrames, delayFrames + 4);
              const isLast = idx === visibleObjectives.length - 1;
              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: Math.round(20 * s),
                    padding: `${Math.round(20 * s)}px 0`,
                    borderBottom: isLast ? 'none' : `1px solid ${theme.colors.border}`,
                    opacity: reveal.opacity,
                    transform: `translateY(${reveal.translateY}px)`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: monoFont,
                      fontVariantNumeric: 'tabular-nums',
                      fontSize: Math.max(20, Math.round(24 * s)),
                      fontWeight: 700,
                      color: theme.colors.accent,
                      lineHeight: 1.35,
                      flexShrink: 0,
                    }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    style={{
                      fontSize: Math.max(22, Math.round(28 * s)),
                      lineHeight: 1.38,
                      fontWeight: 500,
                      color: theme.colors.textPrimary,
                    }}
                  >
                    {obj}
                  </span>
                </div>
              );
            })}
            {overflowCount > 0 ? (
              <div
                style={{
                  fontSize: Math.max(16, Math.round(20 * s)),
                  color: theme.colors.textMuted,
                  paddingTop: Math.round(12 * s),
                }}
              >
                +{overflowCount} mục khác
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {/* Thin Bottom Metadata Rule */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: Math.round(24 * s),
          paddingTop: Math.round(22 * s),
          borderTop: `1px solid ${theme.colors.border}`,
          fontSize: Math.max(18, Math.round(22 * s)),
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: Math.round(12 * s) }}>
          <span
            style={{
              fontSize: Math.max(14, Math.round(18 * s)),
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: theme.colors.textMuted,
            }}
          >
            Giảng viên
          </span>
          <strong style={{ color: theme.colors.textPrimary, fontWeight: 700 }}>{instructor}</strong>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: Math.round(36 * s) }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: Math.round(12 * s) }}>
            <span
              style={{
                fontSize: Math.max(14, Math.round(18 * s)),
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: theme.colors.textMuted,
              }}
            >
              Thời lượng
            </span>
            <span style={{ color: theme.colors.textPrimary, fontFamily: monoFont, fontWeight: 600 }}>
              {durationLabel}
            </span>
          </div>
          {!isPortrait ? (
            <div style={{ display: 'flex', alignItems: 'baseline', gap: Math.round(12 * s) }}>
              <span
                style={{
                  fontSize: Math.max(14, Math.round(18 * s)),
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: theme.colors.textMuted,
                }}
              >
                Học phần
              </span>
              <span style={{ color: theme.colors.textPrimary, fontWeight: 600 }}>{courseLabel}</span>
            </div>
          ) : null}
        </div>
      </div>

      {children}
    </div>
  );
};
