import React from 'react';
import {Latex} from './Latex';
import {useRenderCapabilities} from '@lib/core';
import {
  EasingPreset,
  SpringPresetName,
  StaticBehavior,
  useMotionProgress,
} from '@lib/core';
import type {MotionTimingProps} from '@lib/core';
import {useBlockType} from './blockFrame';
import type {TextSizeName} from '@webdocs/domain-visuals/contracts';

export type VideoAnimatedNumberMode = 'interpolate' | 'odometer';

export interface VideoAnimatedNumberProps extends MotionTimingProps {
  /** Starting numeric value (default `0`). */
  from?: number;
  /** Target numeric value. */
  to: number;
  /** Display mode: smooth numeric interpolation or mechanical vertical digit drums (default `'interpolate'`). */
  mode?: VideoAnimatedNumberMode;
  /** Fixed decimal places (default `0`). */
  decimals?: number;
  /** Optional string prefix (e.g. `'$'`, `'+'`). */
  prefix?: string;
  /** Optional string suffix (e.g. `'%'`, `' m/s'`). */
  suffix?: string;
  /** BCP-47 locale for `Intl.NumberFormat` (e.g. `'vi-VN'`, `'en-US'`). */
  locale?: string;
  /** Custom numeric text formatter overriding `decimals`/`locale`. */
  formatValue?: (value: number) => string;
  /** When provided, renders the formatted value through `<Latex />` in scientific typography. */
  formatLatex?: (value: number) => string;
  /** Bậc cỡ chữ khi có `formatLatex`; bỏ trống thì theo chữ xung quanh. */
  textSize?: TextSizeName;
  easing?: EasingPreset;
  springPreset?: SpringPresetName;
  bounce?: number;
  staticBehavior?: StaticBehavior;
  disabled?: boolean;
  style?: React.CSSProperties;
}

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

const formatNumericPlain = (
  value: number,
  decimals: number,
  locale?: string,
  formatValue?: (val: number) => string
): string => {
  const safeVal = Number.isFinite(value) ? value : 0;
  if (formatValue) {
    return formatValue(safeVal);
  }
  const safeDecimals = Math.max(0, Math.min(8, Math.round(decimals)));
  if (locale) {
    try {
      return new Intl.NumberFormat(locale, {
        minimumFractionDigits: safeDecimals,
        maximumFractionDigits: safeDecimals,
      }).format(safeVal);
    } catch {
      return safeVal.toFixed(safeDecimals);
    }
  }
  return safeVal.toFixed(safeDecimals);
};

export const VideoAnimatedNumber: React.FC<VideoAnimatedNumberProps> = ({
  from = 0,
  to,
  mode = 'interpolate',
  decimals = 0,
  prefix = '',
  suffix = '',
  locale,
  formatValue,
  formatLatex,
  textSize,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  easing = 'editorialOut',
  springPreset,
  bounce,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const capabilities = useRenderCapabilities();
  const {type} = useBlockType();
  const safeFrom = Number.isFinite(from) ? from : 0;
  const safeTo = Number.isFinite(to) ? to : 0;
  const safeDecimals = Number.isFinite(decimals) ? Math.max(0, Math.min(8, Math.round(decimals))) : 0;

  const hasExplicitDuration =
    typeof durationFrames === 'number' || typeof durationSec === 'number';

  const {progress, rawProgress, isStatic, hasExplicitFrame} = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: hasExplicitDuration ? durationFrames : 28,
    durationSec,
    easing,
    springPreset,
    bounce,
    staticBehavior,
    disabled,
  });

  const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;
  const baseStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'baseline',
    fontVariantNumeric: 'tabular-nums',
    ...style,
  };

  // Enforce exact settled `to` in static unpinned mode (`staticBehavior='final'`)
  const effectiveProgress =
    isStatic && !hasExplicitFrame
      ? resolvedStatic === 'final'
        ? 1
        : 0
      : disabled
        ? 1
        : progress;

  const currentValue = safeFrom + (safeTo - safeFrom) * effectiveProgress;
  const safeCurrentValue = Number.isFinite(currentValue) ? currentValue : safeTo;

  // Odometer automatically falls back to clean in-place interpolation under reducedMotion or formatLatex
  const useOdometer =
    mode === 'odometer' &&
    !capabilities.reducedMotion &&
    !formatLatex &&
    !disabled;

  if (formatLatex) {
    const latexStr = formatLatex(safeCurrentValue);
    return (
      <span style={baseStyle}>
        <Latex
          latex={latexStr}
          fontSize={textSize ? type[textSize] : 'inherit'}
          color="inherit"
        />
      </span>
    );
  }

  if (!useOdometer) {
    const formatted = formatNumericPlain(
      safeCurrentValue,
      safeDecimals,
      locale,
      formatValue
    );
    return (
      <span style={baseStyle}>
        {prefix}
        {formatted}
        {suffix}
      </span>
    );
  }

  const targetFormatted = formatNumericPlain(
    safeTo,
    safeDecimals,
    locale,
    formatValue
  );
  const fromFormatted = formatNumericPlain(
    safeFrom,
    safeDecimals,
    locale,
    formatValue
  );

  const chars = Array.from(targetFormatted);
  const digitCount = chars.filter((c) => c >= '0' && c <= '9').length;
  const fromDigits = Array.from(fromFormatted).filter((c) => c >= '0' && c <= '9');

  // If static unpinned, snap cleanly to target digit without intermediate drum offset
  const settledStatic = isStatic && !hasExplicitFrame && resolvedStatic === 'final';
  let digitIndex = 0;

  return (
    <span
      aria-label={`${prefix}${targetFormatted}${suffix}`}
      style={baseStyle}
    >
      <span
        aria-hidden="true"
        style={{
          display: 'inline-flex',
          alignItems: 'baseline',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {prefix && <span>{prefix}</span>}
        {chars.map((ch, charIdx) => {
          if (ch < '0' || ch > '9') {
            return (
              <span key={`sep-${charIdx}`} style={{display: 'inline-block'}}>
                {ch}
              </span>
            );
          }

          const currentDigitIdx = digitIndex;
          digitIndex += 1;

          const targetDigit = Number(ch);
          const alignedFromOffset =
            fromDigits.length - (digitCount - currentDigitIdx);
          const startDigit =
            alignedFromOffset >= 0 && alignedFromOffset < fromDigits.length
              ? Number(fromDigits[alignedFromOffset])
              : 0;

          // Subtle right-to-left stagger inside the duration window so ones spin while leading digits settle smoothly
          const placeFromRight = digitCount - 1 - currentDigitIdx;
          const maxLag = Math.min(0.45, Math.max(0, (digitCount - 1) * 0.06));
          const lagOffset =
            digitCount > 1
              ? (placeFromRight / (digitCount - 1)) * maxLag
              : 0;
          const localU = settledStatic
            ? 1
            : clamp01(
                (rawProgress - lagOffset) / Math.max(0.2, 1 - maxLag)
              );
          const easedU = 1 - Math.pow(1 - localU, 3);

          // Spin through at most +10 only when settled target differs or we want mechanical roll
          const rollTarget =
            targetDigit >= startDigit ? targetDigit : targetDigit + 10;
          const displayStep =
            settledStatic
              ? targetDigit
              : startDigit + (rollTarget - startDigit) * easedU;
          const wrappedStep = ((displayStep % 10) + 10) % 10;
          const cellHeightEm = 1.2;

          return (
            <span
              key={`digit-${charIdx}`}
              style={{
                display: 'inline-block',
                height: `${cellHeightEm}em`,
                lineHeight: `${cellHeightEm}em`,
                overflow: 'hidden',
                verticalAlign: 'bottom',
              }}
            >
              <span
                data-ws-offscreen
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  transform: `translate3d(0.00px, ${(-wrappedStep * cellHeightEm).toFixed(4)}em, 0)`,
                }}
              >
                {DIGITS.map((d, digitIndex) => (
                  <span
                    key={digitIndex}
                    style={{
                      display: 'block',
                      height: `${cellHeightEm}em`,
                      lineHeight: `${cellHeightEm}em`,
                      textAlign: 'center',
                    }}
                  >
                    {d}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
        {suffix && <span>{suffix}</span>}
      </span>
    </span>
  );
};
