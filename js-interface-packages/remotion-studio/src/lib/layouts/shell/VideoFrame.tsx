import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {ShellLayoutProps} from '@webdocs/domain-visuals/contracts';
import {useSafeVideoConfig} from '@lib/core';
import {useStageContext} from '../../video/stage/shell/VideoStageLayout';
import {
  VideoCompositeBackdrop,
  type BackdropQuietLevel,
  type BackdropStagePreset,
} from '../../primitives/effects/backdrops/VideoCompositeBackdrop';
import {clampLayoutValue} from '../math/layoutMath';
import {LayoutFit} from './LayoutFit';
import {LayoutHeader} from './LayoutHeader';
import {LayoutReveal} from './LayoutReveal';
import {LayoutNestingContext, insetPadding, useLayoutFrame, type LayoutFrameProps} from './useLayoutFrame';

export type VideoContentAlign = 'center' | 'start' | 'stretch';

export interface VideoFrameProps extends ShellLayoutProps, LayoutFrameProps {
  /** Số bước, đặt trước phần đầu. */
  step?: string | number;
  /** Số thứ tự cảnh, tính từ 1. */
  slideNumber?: number;
  /** Tổng số cảnh, đi cùng `slideNumber`. */
  totalSlides?: number;
  /** Thanh tiến độ ở đáy. Mặc định hiện khi có đủ `slideNumber` và `totalSlides`. */
  showProgressBar?: boolean;
  backdropPreset?: BackdropStagePreset;
  backdropQuietCenter?: BackdropQuietLevel;
  /** Căn nội dung trong phần còn lại của khung. */
  contentAlign?: VideoContentAlign;
}

const twoDigits = (value: string | number): string => String(value).padStart(2, '0');

/** Khung ngoài của một cảnh: phần đầu, nội dung, phần chân, lề an toàn và tiến độ. */
export const VideoFrame: React.FC<VideoFrameProps> = ({
  header,
  children,
  footer,
  gap = 32,
  step,
  slideNumber,
  totalSlides,
  showProgressBar,
  backdropPreset,
  backdropQuietCenter = 'subtle',
  contentAlign = 'stretch',
  density,
  padding,
  respectSafeArea = true,
  delayFrames = 0,
  durationFrames = 18,
  animate,
  className,
  style,
}) => {
  const {isStatic} = useSafeVideoConfig();
  const frame = useLayoutFrame(useStageContext(), {density, padding, respectSafeArea, animate});
  const {theme, stage, type, unit, space, insets} = frame;

  const counted = slideNumber !== undefined && totalSlides !== undefined && totalSlides > 0;
  const progress = counted ? clampLayoutValue(slideNumber / totalSlides, 0, 1) : 0;
  const counter = counted ? `${twoDigits(slideNumber)} / ${twoDigits(totalSlides)}` : null;
  const showBar = showProgressBar ?? counted;
  const stepLabel = step === undefined ? null : twoDigits(step);
  const hasHeader = Boolean(header) || stepLabel !== null;
  const hasFooter = Boolean(footer) || counter !== null || showBar;

  const body = (
    <>
      {backdropPreset ? (
        <VideoCompositeBackdrop
          preset={backdropPreset}
          quietCenter={backdropQuietCenter}
          zIndex={stage.zLayers.backdrop}
        />
      ) : null}
      <div
        data-safe-area-box={respectSafeArea ? stage.safeArea : 'none'}
        style={{
          position: 'relative',
          zIndex: stage.zLayers.content,
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          ...insetPadding(insets),
        }}
      >
        <div
          data-slide-frame="true"
          className={className}
          style={{
            width: '100%',
            height: '100%',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            gap: space(gap),
            fontFamily: theme.fonts.body,
            fontSize: type.body,
            lineHeight: theme.lineHeights.body,
            color: theme.colors.textPrimary,
            ...style,
          }}
        >
          {hasHeader ? (
            <LayoutReveal
              frame={frame}
              delayFrames={delayFrames}
              durationFrames={durationFrames}
              style={{
                flexShrink: 0,
                display: 'flex',
                alignItems: 'baseline',
                gap: space(24),
              }}
            >
              {stepLabel ? (
                <span
                  data-slide-step={stepLabel}
                  style={{
                    flexShrink: 0,
                    fontFamily: theme.fonts.mono,
                    fontSize: type.subtitle,
                    fontWeight: 600,
                    color: theme.colors.accent,
                  }}
                >
                  {stepLabel}
                </span>
              ) : null}
              {header ? (
                <div style={{flex: '1 1 0%', minWidth: 0}}>
                  <LayoutHeader frame={frame}>{header}</LayoutHeader>
                </div>
              ) : null}
            </LayoutReveal>
          ) : null}
          <div
            data-slide-body="true"
            style={{flex: '1 1 0%', minWidth: 0, minHeight: 0, width: '100%', display: 'flex'}}
          >
            <LayoutNestingContext.Provider value>
              <LayoutFit
                frame={frame}
                style={{
                  minHeight: '100%',
                  justifyContent: contentAlign === 'start' ? 'flex-start' : 'center',
                  alignItems: {stretch: 'stretch', start: 'flex-start', center: 'center'}[
                    contentAlign
                  ],
                }}
              >
                {children}
              </LayoutFit>
            </LayoutNestingContext.Provider>
          </div>
          {hasFooter ? (
            <div
              data-slide-footer="true"
              style={{
                flexShrink: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: space(12),
                fontSize: type.caption,
                lineHeight: theme.lineHeights.heading,
                color: theme.colors.textSecondary,
              }}
            >
              {footer || counter ? (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    gap: space(24),
                  }}
                >
                  <div style={{minWidth: 0, flex: '1 1 auto'}}>{footer}</div>
                  {counter ? (
                    <span
                      data-slide-counter={counter}
                      style={{
                        flexShrink: 0,
                        fontFamily: theme.fonts.mono,
                        fontVariantNumeric: 'tabular-nums',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {counter}
                    </span>
                  ) : null}
                </div>
              ) : null}
              {showBar ? (
                <div
                  data-slide-progress={progress.toFixed(4)}
                  style={{
                    height: Math.max(3, Math.round(4 * unit)),
                    borderRadius: theme.radius.sm,
                    background: theme.colors.border,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    data-slide-progress-fill="true"
                    style={{
                      width: `${(progress * 100).toFixed(2)}%`,
                      height: '100%',
                      background: theme.colors.accent,
                    }}
                  />
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </>
  );

  const overflow = backdropPreset ? 'hidden' : undefined;
  return isStatic ? (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        overflow,
      }}
    >
      {body}
    </div>
  ) : (
    <AbsoluteFill style={{overflow}}>{body}</AbsoluteFill>
  );
};
