var e=`import React from 'react';\r
import {Latex} from './Latex';\r
import {useRenderCapabilities} from '../runtime/RenderCapabilitiesContext';\r
import {\r
  EasingPreset,\r
  SpringPresetName,\r
  StaticBehavior,\r
  useMotionProgress,\r
} from '../timeline/useMotionProgress';\r
import type {MotionTimingProps} from '../kernel/tokens';\r
\r
export type AnimatedNumberMode = 'interpolate' | 'odometer';\r
\r
export interface AnimatedNumberProps extends MotionTimingProps {\r
  /** Starting numeric value (default \`0\`). */\r
  from?: number;\r
  /** Target numeric value. */\r
  to: number;\r
  /** Display mode: smooth numeric interpolation or mechanical vertical digit drums (default \`'interpolate'\`). */\r
  mode?: AnimatedNumberMode;\r
  /** Fixed decimal places (default \`0\`). */\r
  decimals?: number;\r
  /** Optional string prefix (e.g. \`'$'\`, \`'+'\`). */\r
  prefix?: string;\r
  /** Optional string suffix (e.g. \`'%'\`, \`' m/s'\`). */\r
  suffix?: string;\r
  /** BCP-47 locale for \`Intl.NumberFormat\` (e.g. \`'vi-VN'\`, \`'en-US'\`). */\r
  locale?: string;\r
  /** Custom numeric text formatter overriding \`decimals\`/\`locale\`. */\r
  formatValue?: (value: number) => string;\r
  /** When provided, renders the formatted value through \`<Latex />\` in scientific typography. */\r
  formatLatex?: (value: number) => string;\r
  /** Optional LaTeX font size when \`formatLatex\` is used. */\r
  latexFontSize?: number | 'inherit';\r
  easing?: EasingPreset;\r
  springPreset?: SpringPresetName;\r
  bounce?: number;\r
  staticBehavior?: StaticBehavior;\r
  disabled?: boolean;\r
  style?: React.CSSProperties;\r
}\r
\r
const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));\r
\r
const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];\r
\r
const formatNumericPlain = (\r
  value: number,\r
  decimals: number,\r
  locale?: string,\r
  formatValue?: (val: number) => string\r
): string => {\r
  const safeVal = Number.isFinite(value) ? value : 0;\r
  if (formatValue) {\r
    return formatValue(safeVal);\r
  }\r
  const safeDecimals = Math.max(0, Math.min(8, Math.round(decimals)));\r
  if (locale) {\r
    try {\r
      return new Intl.NumberFormat(locale, {\r
        minimumFractionDigits: safeDecimals,\r
        maximumFractionDigits: safeDecimals,\r
      }).format(safeVal);\r
    } catch {\r
      return safeVal.toFixed(safeDecimals);\r
    }\r
  }\r
  return safeVal.toFixed(safeDecimals);\r
};\r
\r
export const AnimatedNumber: React.FC<AnimatedNumberProps> = ({\r
  from = 0,\r
  to,\r
  mode = 'interpolate',\r
  decimals = 0,\r
  prefix = '',\r
  suffix = '',\r
  locale,\r
  formatValue,\r
  formatLatex,\r
  latexFontSize,\r
  delayFrames,\r
  delaySec,\r
  durationFrames,\r
  durationSec,\r
  easing = 'editorialOut',\r
  springPreset,\r
  bounce,\r
  staticBehavior,\r
  disabled = false,\r
  style,\r
}) => {\r
  const capabilities = useRenderCapabilities();\r
  const safeFrom = Number.isFinite(from) ? from : 0;\r
  const safeTo = Number.isFinite(to) ? to : 0;\r
  const safeDecimals = Number.isFinite(decimals) ? Math.max(0, Math.min(8, Math.round(decimals))) : 0;\r
\r
  const hasExplicitDuration =\r
    typeof durationFrames === 'number' || typeof durationSec === 'number';\r
\r
  const {progress, rawProgress, isStatic, hasExplicitFrame} = useMotionProgress({\r
    delayFrames,\r
    delaySec,\r
    durationFrames: hasExplicitDuration ? durationFrames : 28,\r
    durationSec,\r
    easing,\r
    springPreset,\r
    bounce,\r
    staticBehavior,\r
    disabled,\r
  });\r
\r
  const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;\r
  const baseStyle: React.CSSProperties = {\r
    display: 'inline-flex',\r
    alignItems: 'baseline',\r
    fontVariantNumeric: 'tabular-nums',\r
    ...style,\r
  };\r
\r
  // Enforce exact settled \`to\` in static unpinned mode (\`staticBehavior='final'\`)\r
  const effectiveProgress =\r
    isStatic && !hasExplicitFrame\r
      ? resolvedStatic === 'final'\r
        ? 1\r
        : 0\r
      : disabled\r
        ? 1\r
        : progress;\r
\r
  const currentValue = safeFrom + (safeTo - safeFrom) * effectiveProgress;\r
  const safeCurrentValue = Number.isFinite(currentValue) ? currentValue : safeTo;\r
\r
  // Odometer automatically falls back to clean in-place interpolation under reducedMotion or formatLatex\r
  const useOdometer =\r
    mode === 'odometer' &&\r
    !capabilities.reducedMotion &&\r
    !formatLatex &&\r
    !disabled;\r
\r
  if (formatLatex) {\r
    const latexStr = formatLatex(safeCurrentValue);\r
    return (\r
      <span style={baseStyle}>\r
        <Latex\r
          latex={latexStr}\r
          fontSize={latexFontSize}\r
          color={typeof style?.color === 'string' ? style.color : undefined}\r
        />\r
      </span>\r
    );\r
  }\r
\r
  if (!useOdometer) {\r
    const formatted = formatNumericPlain(\r
      safeCurrentValue,\r
      safeDecimals,\r
      locale,\r
      formatValue\r
    );\r
    return (\r
      <span style={baseStyle}>\r
        {prefix}\r
        {formatted}\r
        {suffix}\r
      </span>\r
    );\r
  }\r
\r
  const targetFormatted = formatNumericPlain(\r
    safeTo,\r
    safeDecimals,\r
    locale,\r
    formatValue\r
  );\r
  const fromFormatted = formatNumericPlain(\r
    safeFrom,\r
    safeDecimals,\r
    locale,\r
    formatValue\r
  );\r
\r
  const chars = Array.from(targetFormatted);\r
  const digitCount = chars.filter((c) => c >= '0' && c <= '9').length;\r
  const fromDigits = Array.from(fromFormatted).filter((c) => c >= '0' && c <= '9');\r
\r
  // If static unpinned, snap cleanly to target digit without intermediate drum offset\r
  const settledStatic = isStatic && !hasExplicitFrame && resolvedStatic === 'final';\r
  let digitIndex = 0;\r
\r
  return (\r
    <span\r
      aria-label={\`\${prefix}\${targetFormatted}\${suffix}\`}\r
      style={baseStyle}\r
    >\r
      <span\r
        aria-hidden="true"\r
        style={{\r
          display: 'inline-flex',\r
          alignItems: 'baseline',\r
          fontVariantNumeric: 'tabular-nums',\r
        }}\r
      >\r
        {prefix && <span>{prefix}</span>}\r
        {chars.map((ch, charIdx) => {\r
          if (ch < '0' || ch > '9') {\r
            return (\r
              <span key={\`sep-\${charIdx}\`} style={{display: 'inline-block'}}>\r
                {ch}\r
              </span>\r
            );\r
          }\r
\r
          const currentDigitIdx = digitIndex;\r
          digitIndex += 1;\r
\r
          const targetDigit = Number(ch);\r
          const alignedFromOffset =\r
            fromDigits.length - (digitCount - currentDigitIdx);\r
          const startDigit =\r
            alignedFromOffset >= 0 && alignedFromOffset < fromDigits.length\r
              ? Number(fromDigits[alignedFromOffset])\r
              : 0;\r
\r
          // Subtle right-to-left stagger inside the duration window so ones spin while leading digits settle smoothly\r
          const placeFromRight = digitCount - 1 - currentDigitIdx;\r
          const maxLag = Math.min(0.45, Math.max(0, (digitCount - 1) * 0.06));\r
          const lagOffset =\r
            digitCount > 1\r
              ? (placeFromRight / (digitCount - 1)) * maxLag\r
              : 0;\r
          const localU = settledStatic\r
            ? 1\r
            : clamp01(\r
                (rawProgress - lagOffset) / Math.max(0.2, 1 - maxLag)\r
              );\r
          const easedU = 1 - Math.pow(1 - localU, 3);\r
\r
          // Spin through at most +10 only when settled target differs or we want mechanical roll\r
          const rollTarget =\r
            targetDigit >= startDigit ? targetDigit : targetDigit + 10;\r
          const displayStep =\r
            settledStatic\r
              ? targetDigit\r
              : startDigit + (rollTarget - startDigit) * easedU;\r
          const wrappedStep = ((displayStep % 10) + 10) % 10;\r
          const cellHeightEm = 1.2;\r
\r
          return (\r
            <span\r
              key={\`digit-\${charIdx}\`}\r
              style={{\r
                display: 'inline-block',\r
                height: \`\${cellHeightEm}em\`,\r
                lineHeight: \`\${cellHeightEm}em\`,\r
                overflow: 'hidden',\r
                verticalAlign: 'bottom',\r
              }}\r
            >\r
              <span\r
                style={{\r
                  display: 'flex',\r
                  flexDirection: 'column',\r
                  transform: \`translate3d(0.00px, \${(-wrappedStep * cellHeightEm).toFixed(4)}em, 0)\`,\r
                }}\r
              >\r
                {DIGITS.map((d) => (\r
                  <span\r
                    key={d}\r
                    style={{\r
                      display: 'block',\r
                      height: \`\${cellHeightEm}em\`,\r
                      lineHeight: \`\${cellHeightEm}em\`,\r
                      textAlign: 'center',\r
                    }}\r
                  >\r
                    {d}\r
                  </span>\r
                ))}\r
              </span>\r
            </span>\r
          );\r
        })}\r
        {suffix && <span>{suffix}</span>}\r
      </span>\r
    </span>\r
  );\r
};\r
`;export{e as default};