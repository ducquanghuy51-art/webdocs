'use client';

import type { ReactNode } from 'react';
import { SlideMorph } from '../surfaces/slide-step';
import { useSlideTheme } from '../../core/tokens';
import type { DeviceFrameType } from './types';

export interface SlideDeviceMockupFrameProps {
  /** Minimalist vector device silhouette (`browser` | `laptop` | `phone` | `tablet`). Defaults to `'browser'`. */
  device?: DeviceFrameType;
  /** Optional window title or URL displayed in browser/laptop chrome. */
  title?: string;
  /** Optional status/meta label on the right of the chrome bar. */
  meta?: string;
  /** Content rendered inside the device screen viewport. */
  children: ReactNode;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  className?: string;
}

/**
 * Minimalist ultra-thin vector device frame (`browser`, `laptop`, `phone`, `tablet`)
 * inspired by Apple Keynote product showcases — hairline geometry that elevates screen content.
 */
export function SlideDeviceMockupFrame({
  device = 'browser',
  title = 'app.slidekit.dev',
  meta,
  children,
  morphId,
  className = '',
}: SlideDeviceMockupFrameProps) {
  const theme = useSlideTheme();

  const innerFrame =
    device === 'phone' ? (
      <div
        data-testid="device-mockup-frame"
        data-primitive="slide-device-mockup-frame"
        data-device="phone"
        style={{
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.borderStrong,
          fontFamily: theme.fonts.body,
        }}
        className={`w-[196px] mx-auto rounded-[28px] border-[2px] p-2.5 flex flex-col gap-2 shadow-sm ${className}`}
      >
        <div className="flex justify-center pt-0.5">
          <span
            aria-hidden="true"
            style={{ backgroundColor: theme.colors.borderStrong }}
            className="w-12 h-[4px] rounded-full"
          />
        </div>
        <div
          style={{
            backgroundColor: theme.colors.background,
            borderColor: theme.colors.border,
          }}
          className="flex-1 min-h-[168px] rounded-[18px] border overflow-hidden flex flex-col"
        >
          {children}
        </div>
        <div className="flex justify-center pb-0.5">
          <span
            aria-hidden="true"
            style={{ backgroundColor: theme.colors.borderStrong }}
            className="w-16 h-[3px] rounded-full opacity-70"
          />
        </div>
      </div>
    ) : device === 'tablet' ? (
      <div
        data-testid="device-mockup-frame"
        data-primitive="slide-device-mockup-frame"
        data-device="tablet"
        style={{
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.borderStrong,
          fontFamily: theme.fonts.body,
        }}
        className={`w-full rounded-[20px] border-[2px] p-3 flex flex-col gap-2 ${className}`}
      >
        <div className="flex items-center justify-between px-1">
          <span
            style={{ color: theme.colors.textSecondary, fontFamily: theme.fonts.mono, fontSize: theme.textSizes.figureLabel }}
            className="truncate"
          >
            {title}
          </span>
          <span
            aria-hidden="true"
            style={{ backgroundColor: theme.colors.borderStrong }}
            className="w-1.5 h-1.5 rounded-full"
          />
        </div>
        <div
          style={{
            backgroundColor: theme.colors.background,
            borderColor: theme.colors.border,
          }}
          className="flex-1 min-h-0 rounded-[10px] border overflow-hidden flex flex-col"
        >
          {children}
        </div>
      </div>
    ) : device === 'laptop' ? (
      <div
        data-testid="device-mockup-frame"
        data-primitive="slide-device-mockup-frame"
        data-device="laptop"
        style={{ fontFamily: theme.fonts.body }}
        className={`w-full flex flex-col items-center ${className}`}
      >
        {/* Screen lid */}
        <div
          style={{
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.borderStrong,
          }}
          className="w-[92%] flex-1 min-h-0 rounded-t-[12px] border-[1.5px] p-2 flex flex-col gap-1.5"
        >
          <div className="flex items-center justify-between px-1">
            <span
              style={{ color: theme.colors.textSecondary, fontFamily: theme.fonts.mono, fontSize: theme.textSizes.figureLabel }}
              className="truncate"
            >
              {title}
            </span>
            <span
              aria-hidden="true"
              style={{ backgroundColor: theme.colors.borderStrong }}
              className="w-1.5 h-1.5 rounded-full"
            />
            {meta ? (
              <span
                style={{ color: theme.colors.textSecondary, fontFamily: theme.fonts.mono, fontSize: theme.textSizes.figureLabel }}
                className="shrink-0"
              >
                {meta}
              </span>
            ) : (
              <span className="w-6" />
            )}
          </div>
          <div
            style={{
              backgroundColor: theme.colors.background,
              borderColor: theme.colors.border,
            }}
            className="flex-1 min-h-0 rounded-[6px] border overflow-hidden flex flex-col"
          >
            {children}
          </div>
        </div>
        {/* Laptop base deck */}
        <div
          style={{
            backgroundColor: theme.colors.surfaceElevated,
            borderColor: theme.colors.borderStrong,
          }}
          className="w-full h-[11px] rounded-b-[8px] border border-t-0 flex justify-center items-start"
        >
          <span
            aria-hidden="true"
            style={{ backgroundColor: theme.colors.borderStrong }}
            className="w-14 h-[3px] rounded-b-full opacity-70"
          />
        </div>
      </div>
    ) : (
      /* Minimalist Browser Window */
      <div
        data-testid="device-mockup-frame"
        data-primitive="slide-device-mockup-frame"
        data-device="browser"
        style={{
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.borderStrong,
          borderRadius: `${theme.radius.md}px`,
          fontFamily: theme.fonts.body,
        }}
        className={`w-full border overflow-hidden flex flex-col ${className}`}
      >
        <div
          style={{
            backgroundColor: theme.colors.surfaceElevated,
            borderColor: theme.colors.border,
          }}
          className="h-9 px-3 border-b flex items-center justify-between gap-3 shrink-0"
        >
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span
              style={{ borderColor: theme.colors.borderStrong }}
              className="w-2.5 h-2.5 rounded-full border"
            />
            <span
              style={{ borderColor: theme.colors.borderStrong }}
              className="w-2.5 h-2.5 rounded-full border"
            />
            <span
              style={{ borderColor: theme.colors.borderStrong }}
              className="w-2.5 h-2.5 rounded-full border"
            />
          </div>

          <div
            style={{
              backgroundColor: theme.colors.background,
              borderColor: theme.colors.border,
              color: theme.colors.textSecondary,
              fontFamily: theme.fonts.mono,
              fontSize: theme.textSizes.figureLabel,
            }}
            className="flex-1 max-w-[320px] h-6 px-2.5 rounded-[4px] border flex items-center justify-center truncate"
          >
            {title}
          </div>

          <span
            style={{ color: theme.colors.textSecondary, fontFamily: theme.fonts.mono, fontSize: theme.textSizes.figureLabel }}
            className="shrink-0"
          >
            {meta ?? ''}
          </span>
        </div>

        <div
          style={{ backgroundColor: theme.colors.background }}
          className="flex-1 min-h-0 overflow-hidden flex flex-col"
        >
          {children}
        </div>
      </div>
    );

  return <SlideMorph morphId={morphId}>{innerFrame}</SlideMorph>;
}
