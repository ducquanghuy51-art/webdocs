import React from 'react';
import type {CorePrimitiveProps} from '@webdocs/domain-visuals/contracts';
import {
  resolveSpacing,
  useMotionProgress,
  useRenderCapabilities,
  useSafeVideoConfig,
  useVideoTheme,
  type MotionTimingProps,
} from '@lib/core';
import {computeStageType} from '../../layouts/math/layoutMath';
import {VideoRichMathText} from '../typography/VideoRichMathText';
import {richNode} from '../typography/richNode';
import {CALLOUT_TONE_LABELS, CalloutToneIcon} from './calloutTone';

export type VideoCalloutVariant = 'accent-bar' | 'subtle' | 'outline';

/**
 * `tone` chọn sắc thái, mặc định `neutral`. `children` là chữ thì viết được `$công thức$`.
 * `variant`: vạch màu bên trái, nền nhạt, hoặc khung viền mảnh.
 */
export type VideoCalloutProps = CorePrimitiveProps<'video', 'Callout'> &
  Pick<MotionTimingProps, 'delayFrames' | 'durationFrames'>;

/** Hộp ghi chú năm sắc thái. Mỗi sắc thái có biểu tượng riêng nên không chỉ phân biệt bằng màu. */
export const VideoCallout: React.FC<VideoCalloutProps> = ({
  title,
  tone = 'neutral',
  variant = 'accent-bar',
  showIcon = true,
  animate = true,
  delayFrames = 0,
  durationFrames = 18,
  children,
  className,
  style,
}) => {
  const theme = useVideoTheme();
  const {width, height} = useSafeVideoConfig();
  const {reducedMotion} = useRenderCapabilities();
  const {progress} = useMotionProgress({
    delayFrames,
    durationFrames,
    easing: 'editorialOut',
    disabled: !animate || reducedMotion,
  });
  const type = computeStageType(width, height, theme.textSizes);
  const space = (step: 4 | 12 | 16 | 24) => resolveSpacing(theme, step, 'standard', type.unit);
  const {ink, soft, border} = theme.colors.tones[tone];
  const {measureCh, lineHeights} = theme;
  // Không có biểu tượng thì sắc thái phải được viết thành chữ.
  const heading = title ?? (showIcon ? null : CALLOUT_TONE_LABELS[tone]);

  const surface: React.CSSProperties =
    variant === 'accent-bar'
      ? {
          borderLeft: `${theme.stroke.emphasis}px solid ${ink}`,
          padding: `${space(4)}px 0 ${space(4)}px ${space(24)}px`,
        }
      : {
          border: `${Math.max(1, theme.stroke.axis)}px solid ${variant === 'subtle' ? soft : border}`,
          background: variant === 'subtle' ? soft : 'transparent',
          borderRadius: theme.radius.md,
          padding: `${space(16)}px ${space(24)}px`,
        };

  return (
    <aside
      data-callout-tone={tone}
      data-callout-variant={variant}
      className={className}
      style={{
        boxSizing: 'border-box',
        width: '100%',
        display: 'flex',
        gap: space(16),
        fontFamily: theme.fonts.body,
        fontSize: type.body,
        lineHeight: lineHeights.body,
        color: theme.colors.textPrimary,
        ...surface,
        opacity: progress,
        transform:
          progress < 1 ? `translateY(${((1 - progress) * space(16)).toFixed(2)}px)` : undefined,
        ...style,
      }}
    >
      {showIcon ? (
        // Cao bằng một dòng chữ để biểu tượng nằm giữa dòng đầu tiên.
        <span style={{height: `${lineHeights.body}em`, display: 'flex', alignItems: 'center'}}>
          <CalloutToneIcon
            tone={tone}
            color={ink}
            size="1.15em"
            label={CALLOUT_TONE_LABELS[tone]}
          />
        </span>
      ) : null}
      <div style={{flex: '1 1 0%', minWidth: 0, maxWidth: `${measureCh}ch`, textWrap: 'pretty'}}>
        {heading ? <div style={{fontWeight: 600, color: ink}}>{richNode(heading)}</div> : null}
        {typeof children === 'string' ? (
          <VideoRichMathText
            content={children}
            animation="none"
            style={{color: 'inherit', fontSize: 'inherit', ['--video-highlight' as string]: ink}}
          />
        ) : (
          children
        )}
      </div>
    </aside>
  );
};
