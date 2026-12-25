'use client';

import type { ReactNode } from 'react';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { DeviceFrameType } from './types';
import type { PrimitiveSurface } from '../shared/types';

export interface DeviceMockupFrameProps {
  /** Minimalist vector device silhouette (`browser` | `laptop` | `phone` | `tablet`). Defaults to `'browser'`. */
  device?: DeviceFrameType;
  /** Optional window title or URL displayed in browser/laptop chrome. */
  title?: string;
  /** Optional status/meta label on the right of the chrome bar. */
  meta?: string;
  /** Content rendered inside the device screen viewport. */
  children: ReactNode;
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'kinetic'`. */
  surface?: PrimitiveSurface;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  className?: string;
}

/**
 * Minimalist ultra-thin vector device frame (`browser`, `laptop`, `phone`, `tablet`)
 * inspired by Apple Keynote product showcases — hairline geometry that elevates screen content.
 */
export function DeviceMockupFrame({
  device = 'browser',
  title = 'app.slidekit.dev',
  meta,
  children,
  surface = 'kinetic',
  morphId,
  className = '',
}: DeviceMockupFrameProps) {
  const tokens = getEffectivePrimitiveTokens(surface, 'kinetic');

  const innerFrame =
    device === 'phone' ? (
      <div
        data-testid="device-mockup-frame"
        data-primitive="device-mockup-frame"
        data-device="phone"
        data-surface={tokens.surface}
        style={{
          backgroundColor: tokens.panelBg,
          borderColor: tokens.borderStrong,
          fontFamily: tokens.fontBody,
        }}
        className={`w-[196px] mx-auto rounded-[28px] border-[2px] p-2.5 flex flex-col gap-2 shadow-sm ${className}`}
      >
        <div className="flex justify-center pt-0.5">
          <span
            aria-hidden="true"
            style={{ backgroundColor: tokens.borderStrong }}
            className="w-12 h-[4px] rounded-full"
          />
        </div>
        <div
          style={{
            backgroundColor: tokens.canvasBg,
            borderColor: tokens.border,
          }}
          className="flex-1 min-h-[168px] rounded-[18px] border overflow-hidden flex flex-col"
        >
          {children}
        </div>
        <div className="flex justify-center pb-0.5">
          <span
            aria-hidden="true"
            style={{ backgroundColor: tokens.borderStrong }}
            className="w-16 h-[3px] rounded-full opacity-70"
          />
        </div>
      </div>
    ) : device === 'tablet' ? (
      <div
        data-testid="device-mockup-frame"
        data-primitive="device-mockup-frame"
        data-device="tablet"
        data-surface={tokens.surface}
        style={{
          backgroundColor: tokens.panelBg,
          borderColor: tokens.borderStrong,
          fontFamily: tokens.fontBody,
        }}
        className={`w-full rounded-[20px] border-[2px] p-3 flex flex-col gap-2 ${className}`}
      >
        <div className="flex items-center justify-between px-1">
          <span
            style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
            className="text-[10px] truncate"
          >
            {title}
          </span>
          <span
            aria-hidden="true"
            style={{ backgroundColor: tokens.borderStrong }}
            className="w-1.5 h-1.5 rounded-full"
          />
        </div>
        <div
          style={{
            backgroundColor: tokens.canvasBg,
            borderColor: tokens.border,
          }}
          className="flex-1 min-h-0 rounded-[10px] border overflow-hidden flex flex-col"
        >
          {children}
        </div>
      </div>
    ) : device === 'laptop' ? (
      <div
        data-testid="device-mockup-frame"
        data-primitive="device-mockup-frame"
        data-device="laptop"
        data-surface={tokens.surface}
        style={{ fontFamily: tokens.fontBody }}
        className={`w-full flex flex-col items-center ${className}`}
      >
        {/* Screen lid */}
        <div
          style={{
            backgroundColor: tokens.panelBg,
            borderColor: tokens.borderStrong,
          }}
          className="w-[92%] flex-1 min-h-0 rounded-t-[12px] border-[1.5px] p-2 flex flex-col gap-1.5"
        >
          <div className="flex items-center justify-between px-1">
            <span
              style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
              className="text-[10px] truncate"
            >
              {title}
            </span>
            <span
              aria-hidden="true"
              style={{ backgroundColor: tokens.borderStrong }}
              className="w-1.5 h-1.5 rounded-full"
            />
            {meta ? (
              <span
                style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
                className="text-[10px] shrink-0"
              >
                {meta}
              </span>
            ) : (
              <span className="w-6" />
            )}
          </div>
          <div
            style={{
              backgroundColor: tokens.canvasBg,
              borderColor: tokens.border,
            }}
            className="flex-1 min-h-0 rounded-[6px] border overflow-hidden flex flex-col"
          >
            {children}
          </div>
        </div>
        {/* Laptop base deck */}
        <div
          style={{
            backgroundColor: tokens.panelElevatedBg,
            borderColor: tokens.borderStrong,
          }}
          className="w-full h-[11px] rounded-b-[8px] border border-t-0 flex justify-center items-start"
        >
          <span
            aria-hidden="true"
            style={{ backgroundColor: tokens.borderStrong }}
            className="w-14 h-[3px] rounded-b-full opacity-70"
          />
        </div>
      </div>
    ) : (
      /* Minimalist Browser Window */
      <div
        data-testid="device-mockup-frame"
        data-primitive="device-mockup-frame"
        data-device="browser"
        data-surface={tokens.surface}
        style={{
          backgroundColor: tokens.panelBg,
          borderColor: tokens.borderStrong,
          borderRadius: `${tokens.radiusPx}px`,
          fontFamily: tokens.fontBody,
        }}
        className={`w-full border overflow-hidden flex flex-col ${className}`}
      >
        <div
          style={{
            backgroundColor: tokens.panelElevatedBg,
            borderColor: tokens.border,
          }}
          className="h-8 px-3 border-b flex items-center justify-between gap-3 shrink-0"
        >
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span
              style={{ borderColor: tokens.borderStrong }}
              className="w-2.5 h-2.5 rounded-full border"
            />
            <span
              style={{ borderColor: tokens.borderStrong }}
              className="w-2.5 h-2.5 rounded-full border"
            />
            <span
              style={{ borderColor: tokens.borderStrong }}
              className="w-2.5 h-2.5 rounded-full border"
            />
          </div>

          <div
            style={{
              backgroundColor: tokens.canvasBg,
              borderColor: tokens.border,
              color: tokens.inkSecondary,
              fontFamily: tokens.fontMono,
            }}
            className="flex-1 max-w-[260px] h-5 px-2.5 rounded-[4px] border text-[10.5px] flex items-center justify-center truncate"
          >
            {title}
          </div>

          <span
            style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
            className="text-[10px] shrink-0"
          >
            {meta ?? ''}
          </span>
        </div>

        <div
          style={{ backgroundColor: tokens.canvasBg }}
          className="flex-1 min-h-0 overflow-hidden flex flex-col"
        >
          {children}
        </div>
      </div>
    );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {innerFrame}
      </SlideMorphElement>
    );
  }

  return innerFrame;
}
