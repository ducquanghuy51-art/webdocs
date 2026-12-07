var e=`import React, {useMemo} from 'react';\r
import {random} from 'remotion';\r
import {useRenderCapabilities} from '../runtime/RenderCapabilitiesContext';\r
import {useVideoTheme} from '../runtime/ThemeContext';\r
import {\r
  resolveTimingFrames,\r
  useSafeFrame,\r
  useSafeVideoConfig,\r
} from '../timeline/TimelineContext';\r
import {\r
  applyEasing,\r
  EasingPreset,\r
  SpringPresetName,\r
  StaticBehavior,\r
  useMotionProgress,\r
} from '../timeline/useMotionProgress';\r
import type {MotionTimingProps} from '../kernel/tokens';\r
\r
export type KineticTextPreset =\r
  | 'mask-up'\r
  | 'blur-fade'\r
  | 'spring-pop'\r
  | 'wave-rise'\r
  | 'typewriter';\r
\r
export type KineticTextSplitBy = 'word' | 'grapheme' | 'line';\r
export type KineticTextOrder = 'forward' | 'reverse' | 'center-out';\r
\r
export interface KineticTextProps extends MotionTimingProps {\r
  /** Text to animate (automatically normalized to Unicode NFC to preserve Vietnamese diacritics). */\r
  text: string;\r
  /** Tokenization granularity: \`'word'\`, \`'grapheme'\`, or \`'line'\` (default \`'word'\`). */\r
  splitBy?: KineticTextSplitBy;\r
  /** Animation preset (default \`'mask-up'\`). */\r
  preset?: KineticTextPreset;\r
  /** Per-token stagger in frames (default \`4\` for word, \`2\` for grapheme, \`8\` for line). */\r
  staggerFrames?: number;\r
  /** Per-token stagger in seconds (FPS-independent). */\r
  staggerSec?: number;\r
  /** Optional bounded total reveal window in frames (distributes tokens with \`lagRatio\` so none overflow timeline). */\r
  totalRevealFrames?: number;\r
  /** Optional bounded total reveal window in seconds. */\r
  totalRevealSec?: number;\r
  /** Overlap ratio in \`[0.01, 1]\` used with \`totalReveal*\` (default \`0.18\`). */\r
  lagRatio?: number;\r
  /** Reveal cascade order (default \`'forward'\`). */\r
  order?: KineticTextOrder;\r
  /** Safe padding inside mask-up clip windows to protect tall Vietnamese diacritics & descenders (default \`'0.16em'\`). */\r
  overflowPadding?: string | number;\r
  /** Optical blur radius in px for \`'blur-fade'\` preset (default \`10\`). */\r
  blurPx?: number;\r
  /** Displays deterministic blinking cursor when \`preset="typewriter"\` (default \`true\`). */\r
  showCursor?: boolean;\r
  /** Custom cursor glyph for \`'typewriter'\` (default \`'▎'\`). */\r
  cursorChar?: string;\r
  easing?: EasingPreset;\r
  springPreset?: SpringPresetName;\r
  staticBehavior?: StaticBehavior;\r
  disabled?: boolean;\r
  style?: React.CSSProperties;\r
}\r
\r
interface TextSegment {\r
  text: string;\r
  isWhitespace: boolean;\r
  animIndex: number;\r
}\r
\r
const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));\r
\r
const segmentGraphemes = (nfcText: string): string[] => {\r
  const IntlWithSegmenter = Intl as typeof Intl & {\r
    Segmenter?: new (\r
      locale?: string,\r
      options?: {granularity: 'grapheme' | 'word' | 'sentence'}\r
    ) => {segment: (input: string) => Iterable<{segment: string; isWordLike?: boolean}>};\r
  };\r
\r
  if (typeof IntlWithSegmenter.Segmenter === 'function') {\r
    const seg = new IntlWithSegmenter.Segmenter('vi', {granularity: 'grapheme'});\r
    return Array.from(seg.segment(nfcText), (item) => item.segment);\r
  }\r
  return Array.from(nfcText);\r
};\r
\r
export const segmentKineticText = (\r
  rawText: string,\r
  splitBy: KineticTextSplitBy = 'word'\r
): {normalized: string; segments: TextSegment[]; animatedCount: number} => {\r
  const normalized = rawText.normalize('NFC');\r
  const rawChunks: Array<{text: string; isWhitespace: boolean}> = [];\r
\r
  if (splitBy === 'line') {\r
    const lines = normalized.split(/\\r?\\n/);\r
    lines.forEach((line, idx) => {\r
      rawChunks.push({text: line, isWhitespace: line.trim().length === 0});\r
      if (idx < lines.length - 1) {\r
        rawChunks.push({text: '\\n', isWhitespace: true});\r
      }\r
    });\r
  } else if (splitBy === 'grapheme') {\r
    const graphemes = segmentGraphemes(normalized);\r
    for (const g of graphemes) {\r
      rawChunks.push({text: g, isWhitespace: /^\\s+$/.test(g)});\r
    }\r
  } else {\r
    // Word splitting preserving whitespace & punctuation intact with NFC words\r
    const parts = normalized.split(/(\\s+)/);\r
    for (const part of parts) {\r
      if (part.length === 0) continue;\r
      rawChunks.push({text: part, isWhitespace: /^\\s+$/.test(part)});\r
    }\r
  }\r
\r
  let animIdx = 0;\r
  const segments: TextSegment[] = rawChunks.map((chunk) => {\r
    if (chunk.isWhitespace) {\r
      return {...chunk, animIndex: -1};\r
    }\r
    const idx = animIdx;\r
    animIdx += 1;\r
    return {...chunk, animIndex: idx};\r
  });\r
\r
  return {normalized, segments, animatedCount: animIdx};\r
};\r
\r
const formatPaddingCss = (value: string | number | undefined): string => {\r
  if (value === undefined) return '0.16em';\r
  if (typeof value === 'number') return \`\${value}px\`;\r
  return value;\r
};\r
\r
export const KineticText: React.FC<KineticTextProps> = ({\r
  text,\r
  splitBy = 'word',\r
  preset = 'mask-up',\r
  delayFrames,\r
  delaySec,\r
  durationFrames,\r
  durationSec,\r
  staggerFrames,\r
  staggerSec,\r
  totalRevealFrames,\r
  totalRevealSec,\r
  lagRatio = 0.18,\r
  order = 'forward',\r
  overflowPadding = '0.16em',\r
  blurPx = 10,\r
  showCursor = true,\r
  cursorChar = '▎',\r
  easing,\r
  springPreset,\r
  staticBehavior,\r
  disabled = false,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
  const frame = useSafeFrame();\r
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();\r
\r
  const {normalized, segments, animatedCount} = useMemo(\r
    () => segmentKineticText(text, splitBy),\r
    [text, splitBy]\r
  );\r
\r
  const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;\r
\r
  const fallbackStagger =\r
    splitBy === 'grapheme' ? 2 : splitBy === 'line' ? 8 : 4;\r
  const fallbackDuration =\r
    preset === 'typewriter' ? 2 : splitBy === 'grapheme' ? 12 : 18;\r
\r
  const resolvedInitialDelay = resolveTimingFrames({\r
    frames: delayFrames,\r
    seconds: delaySec,\r
    fps,\r
    fallbackFrames: 0,\r
  });\r
  const resolvedStagger = resolveTimingFrames({\r
    frames: staggerFrames,\r
    seconds: staggerSec,\r
    fps,\r
    fallbackFrames: fallbackStagger,\r
  });\r
  const hasExplicitDuration =\r
    typeof durationFrames === 'number' || typeof durationSec === 'number';\r
  const explicitTokenDuration = resolveTimingFrames({\r
    frames: durationFrames,\r
    seconds: durationSec,\r
    fps,\r
    fallbackFrames: fallbackDuration,\r
  });\r
\r
  const hasTotalReveal =\r
    typeof totalRevealFrames === 'number' || typeof totalRevealSec === 'number';\r
  const resolvedTotalReveal = hasTotalReveal\r
    ? resolveTimingFrames({\r
        frames: totalRevealFrames,\r
        seconds: totalRevealSec,\r
        fps,\r
        fallbackFrames: 30,\r
      })\r
    : 0;\r
\r
  // Deterministic whole-element fallback for disabled or reducedMotion\r
  const reducedMotionHook = useMotionProgress({\r
    delayFrames: resolvedInitialDelay,\r
    durationFrames: 8,\r
    easing: 'linear',\r
    staticBehavior: resolvedStatic,\r
    disabled: disabled || !capabilities.reducedMotion,\r
  });\r
\r
  if (disabled) {\r
    return (\r
      <div aria-label={normalized} style={style}>\r
        {normalized}\r
      </div>\r
    );\r
  }\r
\r
  if (capabilities.reducedMotion) {\r
    return (\r
      <div\r
        aria-label={normalized}\r
        style={{\r
          ...style,\r
          opacity: clamp01(reducedMotionHook.progress),\r
        }}\r
      >\r
        <span aria-hidden="true" style={{whiteSpace: 'pre-wrap'}}>\r
          {normalized}\r
        </span>\r
      </div>\r
    );\r
  }\r
\r
  let tokenDuration = explicitTokenDuration;\r
  let boundedSpan = 0;\r
\r
  if (hasTotalReveal && animatedCount > 1) {\r
    const safeLag = Math.max(0.01, Math.min(1, lagRatio));\r
    if (!hasExplicitDuration) {\r
      tokenDuration = Math.max(\r
        1,\r
        Math.round(resolvedTotalReveal / (1 + safeLag * (animatedCount - 1)))\r
      );\r
    }\r
    boundedSpan = Math.max(0, resolvedTotalReveal - tokenDuration);\r
  } else if (hasTotalReveal && animatedCount <= 1) {\r
    tokenDuration = hasExplicitDuration\r
      ? explicitTokenDuration\r
      : Math.max(1, resolvedTotalReveal);\r
  }\r
\r
  const rawRanks = Array.from({length: animatedCount}, (_, i) => {\r
    if (order === 'reverse') return animatedCount - 1 - i;\r
    if (order === 'center-out') {\r
      const center = (animatedCount - 1) / 2;\r
      return Math.abs(i - center);\r
    }\r
    return i;\r
  });\r
  const minRank = rawRanks.length > 0 ? Math.min(...rawRanks) : 0;\r
  const maxRank = rawRanks.length > 0 ? Math.max(...rawRanks) : 0;\r
  const rankSpan = maxRank - minRank;\r
\r
  const getTokenDelay = (animIdx: number): number => {\r
    if (animIdx < 0 || animatedCount <= 1) return resolvedInitialDelay;\r
    if (hasTotalReveal) {\r
      const u = rankSpan > 0 ? (rawRanks[animIdx] - minRank) / rankSpan : 0;\r
      return Math.round(resolvedInitialDelay + u * boundedSpan);\r
    }\r
    return Math.round(resolvedInitialDelay + rawRanks[animIdx] * resolvedStagger);\r
  };\r
\r
  const evaluateTokenProgress = (tokenDelay: number): number => {\r
    if (isStatic && !hasExplicitFrame) {\r
      return resolvedStatic === 'final' ? 1 : 0;\r
    }\r
    const localF = frame - tokenDelay;\r
    if (localF < 0) return 0;\r
    if (tokenDuration <= 0) return 1;\r
    const raw = clamp01(localF / tokenDuration);\r
    if (preset === 'typewriter') {\r
      return raw >= 0.5 ? 1 : 0;\r
    }\r
    const resolvedEasing: EasingPreset =\r
      easing ??\r
      (preset === 'spring-pop'\r
        ? 'easeOutBack'\r
        : preset === 'wave-rise'\r
          ? 'easeOutExpo'\r
          : 'editorialOut');\r
    if (resolvedEasing === 'spring') {\r
      return applyEasing(raw, 'easeOutBack');\r
    }\r
    return applyEasing(raw, resolvedEasing);\r
  };\r
\r
  const padCss = formatPaddingCss(overflowPadding);\r
  const hasPad = padCss !== '0' && padCss !== '0px' && padCss !== '0em';\r
  const useBlur =\r
    preset === 'blur-fade' &&\r
    capabilities.quality !== 'fast' &&\r
    blurPx > 0;\r
\r
  // Determine active typewriter cursor visibility deterministically\r
  let typingFinished = true;\r
  if (preset === 'typewriter' && animatedCount > 0 && !(isStatic && !hasExplicitFrame)) {\r
    const lastDelay = getTokenDelay(\r
      order === 'reverse' ? 0 : animatedCount - 1\r
    );\r
    typingFinished = frame >= lastDelay + tokenDuration;\r
  }\r
  const cursorBlink =\r
    isStatic && !hasExplicitFrame\r
      ? false\r
      : Math.floor(Math.max(0, frame) / 15) % 2 === 0 || !typingFinished;\r
\r
  const containerStyle: React.CSSProperties = {\r
    display: splitBy === 'line' ? 'flex' : 'block',\r
    flexDirection: splitBy === 'line' ? 'column' : undefined,\r
    ...style,\r
  };\r
\r
  void springPreset;\r
  void random;\r
\r
  return (\r
    <div aria-label={normalized} style={containerStyle}>\r
      <span\r
        aria-hidden="true"\r
        style={{\r
          display: splitBy === 'line' ? 'flex' : 'inline',\r
          flexDirection: splitBy === 'line' ? 'column' : undefined,\r
          whiteSpace: splitBy === 'line' ? 'normal' : 'pre-wrap',\r
        }}\r
      >\r
        {segments.map((seg, idx) => {\r
          if (seg.isWhitespace) {\r
            if (seg.text === '\\n') {\r
              return <br key={\`br-\${idx}\`} />;\r
            }\r
            return (\r
              <span key={\`ws-\${idx}\`} style={{whiteSpace: 'pre'}}>\r
                {seg.text}\r
              </span>\r
            );\r
          }\r
\r
          const tokenDelay = getTokenDelay(seg.animIndex);\r
          const p = evaluateTokenProgress(tokenDelay);\r
          const clampedP = clamp01(p);\r
\r
          if (preset === 'typewriter') {\r
            return (\r
              <span\r
                key={\`tw-\${idx}\`}\r
                style={{\r
                  display: splitBy === 'line' ? 'block' : 'inline',\r
                  opacity: p > 0 ? 1 : 0,\r
                }}\r
              >\r
                {seg.text}\r
              </span>\r
            );\r
          }\r
\r
          if (preset === 'mask-up') {\r
            const tyPct = (1 - p) * 112;\r
            return (\r
              <span\r
                key={\`mu-\${idx}\`}\r
                style={{\r
                  display: splitBy === 'line' ? 'block' : 'inline-block',\r
                  overflow: 'hidden',\r
                  verticalAlign: 'bottom',\r
                  ...(hasPad\r
                    ? {\r
                        padding: padCss,\r
                        margin: \`calc((\${padCss}) * -1)\`,\r
                      }\r
                    : null),\r
                }}\r
              >\r
                <span\r
                  style={{\r
                    display: 'inline-block',\r
                    opacity: p <= 0.001 ? 0 : 1,\r
                    transform: \`translate3d(0.00px, \${tyPct.toFixed(2)}%, 0)\`,\r
                  }}\r
                >\r
                  {seg.text}\r
                </span>\r
              </span>\r
            );\r
          }\r
\r
          if (preset === 'blur-fade') {\r
            const ty = (1 - p) * 10;\r
            const currentBlur = useBlur ? Math.max(0, blurPx * (1 - clampedP)) : 0;\r
            return (\r
              <span\r
                key={\`bf-\${idx}\`}\r
                style={{\r
                  display: splitBy === 'line' ? 'block' : 'inline-block',\r
                  opacity: clampedP,\r
                  transform: \`translate3d(0.00px, \${ty.toFixed(2)}px, 0)\`,\r
                  filter:\r
                    currentBlur > 0.05\r
                      ? \`blur(\${currentBlur.toFixed(2)}px)\`\r
                      : undefined,\r
                }}\r
              >\r
                {seg.text}\r
              </span>\r
            );\r
          }\r
\r
          if (preset === 'spring-pop') {\r
            const sc = 0.65 + 0.35 * p;\r
            return (\r
              <span\r
                key={\`sp-\${idx}\`}\r
                style={{\r
                  display: splitBy === 'line' ? 'block' : 'inline-block',\r
                  opacity: clampedP,\r
                  transform: \`scale(\${sc.toFixed(4)}) translate3d(0, 0, 0)\`,\r
                  transformOrigin: 'center bottom',\r
                }}\r
              >\r
                {seg.text}\r
              </span>\r
            );\r
          }\r
\r
          // 'wave-rise'\r
          const waveY = (1 - p) * 26;\r
          const waveTilt = (1 - p) * 3;\r
          return (\r
            <span\r
              key={\`wr-\${idx}\`}\r
              style={{\r
                display: splitBy === 'line' ? 'block' : 'inline-block',\r
                opacity: clampedP,\r
                transform: \`translate3d(0.00px, \${waveY.toFixed(2)}px, 0) rotate(\${waveTilt.toFixed(2)}deg)\`,\r
                transformOrigin: 'left bottom',\r
              }}\r
            >\r
              {seg.text}\r
            </span>\r
          );\r
        })}\r
        {preset === 'typewriter' && showCursor && (\r
          <span\r
            style={{\r
              display: 'inline-block',\r
              color: theme.colors.accent,\r
              opacity: cursorBlink ? 1 : 0,\r
              marginLeft: '0.08em',\r
            }}\r
          >\r
            {cursorChar}\r
          </span>\r
        )}\r
      </span>\r
    </div>\r
  );\r
};\r
`;export{e as default};