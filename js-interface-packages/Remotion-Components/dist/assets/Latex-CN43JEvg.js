var e=`import React, {useMemo} from 'react';\r
import {\r
  MathRenderBackend,\r
  useMathBackend,\r
} from '../runtime/MathBackendContext';\r
import {useVideoTheme} from '../runtime/ThemeContext';\r
import {DEFAULT_THEME, VideoTheme} from '../kernel/tokens';\r
import {useSvgId} from '../kernel/useSvgId';\r
\r
export type LatexColorValue =\r
  | string\r
  | number;\r
\r
export type LatexColorMap = Record<string, LatexColorValue>;\r
\r
const SAFE_COLOR_PATTERN =\r
  /^(#[0-9a-fA-F]{3,8}|[a-zA-Z]{3,24}|rgb\\(\\s*\\d{1,3}\\s*,\\s*\\d{1,3}\\s*,\\s*\\d{1,3}\\s*\\))$/;\r
\r
const SEMANTIC_THEME_COLOR_KEYS = new Set([\r
  'accent',\r
  'success',\r
  'warning',\r
  'danger',\r
  'textPrimary',\r
  'textSecondary',\r
  'textMuted',\r
]);\r
\r
function resolveLatexTokenColor(\r
  value: LatexColorValue,\r
  theme: VideoTheme\r
): string | null {\r
  const palette = theme.colors.seriesPalette;\r
\r
  if (typeof value === 'number' && Number.isInteger(value) && value >= 0) {\r
    if (palette.length === 0) {\r
      return theme.colors.accent;\r
    }\r
    return palette[value % palette.length];\r
  }\r
\r
  if (typeof value !== 'string') {\r
    return null;\r
  }\r
\r
  const trimmed = value.trim();\r
  if (trimmed.startsWith('series:')) {\r
    const idx = Number.parseInt(trimmed.slice('series:'.length), 10);\r
    if (Number.isInteger(idx) && idx >= 0 && palette.length > 0) {\r
      return palette[idx % palette.length];\r
    }\r
    return theme.colors.accent;\r
  }\r
\r
  if (SEMANTIC_THEME_COLOR_KEYS.has(trimmed)) {\r
    return theme.colors[\r
      trimmed as\r
        | 'accent'\r
        | 'success'\r
        | 'warning'\r
        | 'danger'\r
        | 'textPrimary'\r
        | 'textSecondary'\r
        | 'textMuted'\r
    ];\r
  }\r
\r
  return SAFE_COLOR_PATTERN.test(trimmed) ? trimmed : null;\r
}\r
\r
function escapeRegExp(literal: string): string {\r
  return literal.replace(/[.*+?^\${}()|[\\]\\\\]/g, '\\\\$&');\r
}\r
\r
/**\r
 * Safely wraps matched LaTeX tokens in \`\\\\textcolor{<color>}{<token>}\` compatible\r
 * with KaTeX \`trust: false\`. Supports direct colors, semantic theme color keys\r
 * (\`'accent'\`, \`'success'\`, \`'warning'\`, \`'danger'\`), and \`seriesPalette\` indices (\`0\`, \`1\`, \`'series:2'\`).\r
 */\r
export function colorizeLatex(\r
  latex: string,\r
  tokenColors: LatexColorMap,\r
  theme: VideoTheme = DEFAULT_THEME\r
): string {\r
  const entries = Object.entries(tokenColors)\r
    .map(([token, colorSpec]) => ({\r
      token,\r
      color: resolveLatexTokenColor(colorSpec, theme),\r
    }))\r
    .filter(\r
      (entry): entry is {token: string; color: string} =>\r
        entry.token.length > 0 && entry.color !== null\r
    )\r
    .sort((a, b) => b.token.length - a.token.length);\r
\r
  if (entries.length === 0) {\r
    return latex;\r
  }\r
\r
  const colorByToken = new Map<string, string>(\r
    entries.map((entry) => [entry.token, entry.color])\r
  );\r
\r
  // Preserve existing \\textcolor{...}{...} groups untouched while matching longest tokens first\r
  const tokenAlternation = entries.map((e) => escapeRegExp(e.token)).join('|');\r
  const matcher = new RegExp(\r
    \`(\\\\\\\\textcolor\\\\{[^}]*\\\\}\\\\{[^}]*\\\\})|(\${tokenAlternation})\`,\r
    'g'\r
  );\r
\r
  return latex.replace(\r
    matcher,\r
    (fullMatch, existingColored: string | undefined, matchedToken: string | undefined, offset: number) => {\r
      if (existingColored || !matchedToken) {\r
        return fullMatch;\r
      }\r
\r
      // Avoid clobbering LaTeX command names (e.g. matching "x" inside "\\text" or "\\exp")\r
      if (/^[a-zA-Z]/.test(matchedToken)) {\r
        const prevChar = offset > 0 ? latex[offset - 1] : '';\r
        if (prevChar === '\\\\') {\r
          return fullMatch;\r
        }\r
        if (/^[a-zA-Z]$/.test(matchedToken)) {\r
          const nextChar = latex[offset + matchedToken.length] ?? '';\r
          if (/[a-zA-Z]/.test(prevChar) || /[a-zA-Z]/.test(nextChar)) {\r
            return fullMatch;\r
          }\r
        }\r
      }\r
\r
      const color = colorByToken.get(matchedToken);\r
      if (!color) {\r
        return fullMatch;\r
      }\r
      return \`\\\\textcolor{\${color}}{\${matchedToken}}\`;\r
    }\r
  );\r
}\r
\r
export interface LatexProps {\r
  latex: string;\r
  displayMode?: boolean;\r
  /** Force \`\\displaystyle\` sizing for fractions/radicals while keeping inline-block layout. */\r
  mathStyle?: 'display' | 'inline';\r
  fontSize?: number | 'inherit';\r
  inlineScale?: number;\r
  color?: string;\r
  /** Optional map of LaTeX sub-expressions to colors or theme series indices (0, 1, 'accent', 'success', ...). */\r
  colorMap?: LatexColorMap;\r
  /** Accessible natural-language description for screen readers (defaults to raw \`latex\`). */\r
  spokenLabel?: string;\r
  /** Optional per-instance math renderer backend override (defaults to \`MathBackendProvider\` / KaTeX DOM). */\r
  backend?: MathRenderBackend;\r
  style?: React.CSSProperties;\r
}\r
\r
export const Latex: React.FC<LatexProps> = ({\r
  latex,\r
  displayMode = false,\r
  mathStyle,\r
  fontSize,\r
  inlineScale,\r
  color,\r
  colorMap,\r
  spokenLabel,\r
  backend,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const contextBackend = useMathBackend();\r
  const activeBackend = backend ?? contextBackend;\r
  const resolvedColor = color ?? theme.colors.textPrimary;\r
  const resolvedBaseSize = fontSize ?? theme.typography.bodySize;\r
  const resolvedInlineScale =\r
    displayMode || mathStyle === 'display' ? (inlineScale ?? 1) : (inlineScale ?? 0.85);\r
  const mathScale = theme.typography.mathScale ?? 1;\r
  const computedFontSize: number | string =\r
    resolvedBaseSize === 'inherit'\r
      ? \`\${(resolvedInlineScale * mathScale).toFixed(3)}em\`\r
      : Math.round(resolvedBaseSize * resolvedInlineScale * mathScale * 10) / 10;\r
\r
  const processedLatex = useMemo(() => {\r
    const colored = colorMap ? colorizeLatex(latex, colorMap, theme) : latex;\r
    if (mathStyle === 'display' && !displayMode) {\r
      return \`\\\\displaystyle \${colored}\`;\r
    }\r
    return colored;\r
  }, [latex, colorMap, theme, mathStyle, displayMode]);\r
\r
  const rendered = useMemo(\r
    () =>\r
      activeBackend.render({\r
        latex: processedLatex,\r
        displayMode,\r
        fontSize: computedFontSize,\r
        color: resolvedColor,\r
        theme,\r
      }),\r
    [activeBackend, processedLatex, displayMode, computedFontSize, resolvedColor, theme]\r
  );\r
\r
  const accessibleLabel = spokenLabel ?? latex;\r
\r
  const rootStyle = {\r
    fontSize: computedFontSize,\r
    color: resolvedColor,\r
    lineHeight: 1.2,\r
    display: displayMode ? 'block' : 'inline-block',\r
    '--remotion-ui-font': theme.typography.fontFamily,\r
    ...style,\r
  } as React.CSSProperties;\r
\r
  if (rendered.kind === 'svg') {\r
    return (\r
      <span\r
        role="math"\r
        aria-label={accessibleLabel}\r
        data-math-backend={activeBackend.id}\r
        style={rootStyle}\r
        dangerouslySetInnerHTML={{__html: rendered.svgMarkup}}\r
      />\r
    );\r
  }\r
\r
  return (\r
    <span\r
      role="math"\r
      aria-label={accessibleLabel}\r
      data-math-backend={activeBackend.id}\r
      style={rootStyle}\r
      dangerouslySetInnerHTML={{__html: rendered.html}}\r
    />\r
  );\r
};\r
\r
export interface SvgLatexProps {\r
  latex: string;\r
  x: number;\r
  y: number;\r
  fontSize?: number;\r
  color?: string;\r
  /** Optional map of LaTeX sub-expressions to colors or theme series indices. */\r
  colorMap?: LatexColorMap;\r
  /** Accessible natural-language description for screen readers (defaults to raw \`latex\`). */\r
  spokenLabel?: string;\r
  /** Optional per-instance math renderer backend override. */\r
  backend?: MathRenderBackend;\r
  anchor?: 'start' | 'center' | 'end';\r
  vAnchor?: 'top' | 'center' | 'bottom';\r
  opacity?: number;\r
  boxWidth?: number;\r
  boxHeight?: number;\r
  halo?: boolean | string;\r
  rotation?: number;\r
  /** Prevent line wrapping inside \`<foreignObject>\` for single-line math labels. */\r
  nowrap?: boolean;\r
  /** Force \`\\displaystyle\` sizing for fractions/radicals inside SVG labels. */\r
  mathStyle?: 'display' | 'inline';\r
}\r
\r
/**\r
 * Deterministic, pure-JS recursive estimator for the rendered pixel width of a LaTeX expression.\r
 * Avoids DOM measurement (\`getBoundingClientRect\`) so layouts remain 100% SSR & seek-safe.\r
 */\r
export function measureLatexWidthPx(\r
  latex: string,\r
  fontSize = 24,\r
  mathStyle: 'display' | 'inline' = 'inline'\r
): number {\r
  if (!latex) {\r
    return 0;\r
  }\r
\r
  const readBraced = (src: string, start: number): {content: string; next: number} => {\r
    if (start >= src.length) return {content: '', next: start};\r
    if (src[start] !== '{') return {content: src[start], next: start + 1};\r
    let depth = 0;\r
    let i = start;\r
    while (i < src.length) {\r
      if (src[i] === '{') depth++;\r
      else if (src[i] === '}') {\r
        depth--;\r
        if (depth === 0) {\r
          return {content: src.slice(start + 1, i), next: i + 1};\r
        }\r
      }\r
      i++;\r
    }\r
    return {content: src.slice(start + 1), next: src.length};\r
  };\r
\r
  const measureInner = (src: string, fs: number): number => {\r
    let total = 0;\r
    let i = 0;\r
    while (i < src.length) {\r
      const ch = src[i];\r
      if (ch === ' ' || ch === '\\t' || ch === '\\n') {\r
        i++;\r
        continue;\r
      }\r
      if (ch === '{') {\r
        const {content, next} = readBraced(src, i);\r
        total += measureInner(content, fs);\r
        i = next;\r
        continue;\r
      }\r
      if (ch === '^' || ch === '_') {\r
        const {content, next} = readBraced(src, i + 1);\r
        total += measureInner(content, fs * 0.68);\r
        i = next;\r
        continue;\r
      }\r
      if (ch === '\\\\') {\r
        if (src[i + 1] === ',' || src[i + 1] === ';' || src[i + 1] === ' ') {\r
          total += fs * 0.22;\r
          i += 2;\r
          continue;\r
        }\r
        const m = /^\\\\([a-zA-Z]+)/.exec(src.slice(i));\r
        if (!m) {\r
          total += fs * 0.55;\r
          i += 2;\r
          continue;\r
        }\r
        const cmd = m[1];\r
        i += m[0].length;\r
        if (cmd === 'frac' || cmd === 'dfrac' || cmd === 'tfrac') {\r
          while (src[i] === ' ') i++;\r
          const num = readBraced(src, i);\r
          i = num.next;\r
          while (src[i] === ' ') i++;\r
          const den = readBraced(src, i);\r
          i = den.next;\r
          const scale =\r
            cmd === 'tfrac' ? 0.72 : cmd === 'dfrac' || mathStyle === 'display' ? 1.0 : 0.85;\r
          total += Math.max(measureInner(num.content, fs * scale), measureInner(den.content, fs * scale)) + fs * 0.45;\r
          continue;\r
        }\r
        if (cmd === 'sqrt') {\r
          if (src[i] === '[') {\r
            const closeBracket = src.indexOf(']', i);\r
            if (closeBracket !== -1) i = closeBracket + 1;\r
          }\r
          while (src[i] === ' ') i++;\r
          const rad = readBraced(src, i);\r
          i = rad.next;\r
          total += measureInner(rad.content, fs) + fs * 0.85;\r
          continue;\r
        }\r
        if (cmd === 'text' || cmd === 'mathrm' || cmd === 'mathbf') {\r
          while (src[i] === ' ') i++;\r
          const txt = readBraced(src, i);\r
          i = txt.next;\r
          total += txt.content.length * fs * 0.52;\r
          continue;\r
        }\r
        if (cmd === 'left' || cmd === 'right') {\r
          total += fs * 0.35;\r
          if (i < src.length && src[i] !== '\\\\') i++;\r
          continue;\r
        }\r
        if (cmd === 'infty') {\r
          total += fs * 1.05;\r
          continue;\r
        }\r
        if (cmd === 'pi' || cmd === 'alpha' || cmd === 'beta' || cmd === 'theta') {\r
          total += fs * 0.65;\r
          continue;\r
        }\r
        if (cmd === 'sin' || cmd === 'cos' || cmd === 'tan' || cmd === 'cot' || cmd === 'ln' || cmd === 'log') {\r
          total += cmd.length * fs * 0.54 + fs * 0.15;\r
          continue;\r
        }\r
        total += fs * 0.7;\r
        continue;\r
      }\r
      if (ch === '=' || ch === '<' || ch === '>') {\r
        total += fs * 1.25;\r
      } else if (ch === '+' || ch === '-') {\r
        total += fs * 1.05;\r
      } else if (ch === '(' || ch === ')' || ch === '[' || ch === ']') {\r
        total += fs * 0.46;\r
      } else if (ch === '.' || ch === ',' || ch === '|' || ch === '!') {\r
        total += fs * 0.34;\r
      } else {\r
        total += fs * 0.62;\r
      }\r
      i++;\r
    }\r
    return total;\r
  };\r
\r
  return Math.ceil(measureInner(latex, fontSize) + 16);\r
}\r
\r
/**\r
 * Deterministic height estimator (in px) for a LaTeX expression so vertical table rows\r
 * and padding adapt cleanly to tall \`\\displaystyle\` fractions and nested radicals.\r
 */\r
export function measureLatexHeightPx(\r
  latex: string,\r
  fontSize = 24,\r
  mathStyle: 'display' | 'inline' = 'inline'\r
): number {\r
  if (!latex) {\r
    return 0;\r
  }\r
  const hasFrac = /\\\\(frac|dfrac)\\b/.test(latex);\r
  const hasSqrt = /\\\\sqrt\\b/.test(latex);\r
  if (hasFrac && mathStyle === 'display') {\r
    return Math.ceil(fontSize * (hasSqrt ? 2.65 : 2.35));\r
  }\r
  if (hasFrac) {\r
    return Math.ceil(fontSize * 1.75);\r
  }\r
  if (hasSqrt) {\r
    return Math.ceil(fontSize * 1.5);\r
  }\r
  return Math.ceil(fontSize * 1.3);\r
}\r
\r
/**\r
 * Renders a LaTeX expression inside an inline <svg>.\r
 * Uses pure vector SVG placement when a pure-SVG \`MathRenderBackend\` (e.g. MathJax SVG / Typst WASM)\r
 * is provided, and falls back to \`<foreignObject>\` + KaTeX for the default DOM backend.\r
 */\r
export const SvgLatex: React.FC<SvgLatexProps> = ({\r
  latex,\r
  x,\r
  y,\r
  fontSize,\r
  color,\r
  colorMap,\r
  spokenLabel,\r
  backend,\r
  anchor = 'center',\r
  vAnchor = 'center',\r
  opacity = 1,\r
  boxWidth = 260,\r
  boxHeight = 64,\r
  halo = false,\r
  rotation = 0,\r
  nowrap = false,\r
  mathStyle,\r
}) => {\r
  const theme = useVideoTheme();\r
  const contextBackend = useMathBackend();\r
  const activeBackend = backend ?? contextBackend;\r
  const resolvedFontSize = fontSize ?? Math.round(theme.typography.bodySize * 0.86);\r
  const filterId = useSvgId('latex-halo');\r
  const resolvedColor = color ?? theme.colors.textPrimary;\r
  const haloColor = typeof halo === 'string' ? halo : theme.colors.background;\r
  const accessibleLabel = spokenLabel ?? latex;\r
\r
  const processedLatex = useMemo(\r
    () => (colorMap ? colorizeLatex(latex, colorMap, theme) : latex),\r
    [latex, colorMap, theme]\r
  );\r
\r
  // Pure vector SVG path (zero <foreignObject>) when a vector math backend is installed\r
  if (activeBackend.supportsPureSvg) {\r
    const output = activeBackend.render({\r
      latex: processedLatex,\r
      displayMode: false,\r
      fontSize: resolvedFontSize,\r
      color: resolvedColor,\r
      theme,\r
    });\r
    if (output.kind === 'svg') {\r
      const svgW = output.widthPx ?? boxWidth;\r
      const svgH = output.heightPx ?? boxHeight;\r
      const svgX =\r
        anchor === 'start' ? x : anchor === 'end' ? x - svgW : x - svgW / 2;\r
      const svgY =\r
        vAnchor === 'top' ? y : vAnchor === 'bottom' ? y - svgH : y - svgH / 2;\r
\r
      return (\r
        <g\r
          key={filterId}\r
          role="img"\r
          aria-label={accessibleLabel}\r
          data-math-backend={activeBackend.id}\r
          opacity={opacity}\r
          transform={rotation !== 0 ? \`rotate(\${rotation} \${x} \${y})\` : undefined}\r
          style={{color: resolvedColor, pointerEvents: 'none'}}\r
        >\r
          <svg\r
            x={svgX}\r
            y={svgY}\r
            width={svgW}\r
            height={svgH}\r
            viewBox={output.viewBox}\r
            overflow="visible"\r
            dangerouslySetInnerHTML={{__html: output.svgMarkup}}\r
          />\r
        </g>\r
      );\r
    }\r
  }\r
\r
  let foX = x - boxWidth / 2;\r
  let justifyContent: React.CSSProperties['justifyContent'] = 'center';\r
\r
  if (anchor === 'start') {\r
    foX = x;\r
    justifyContent = 'flex-start';\r
  } else if (anchor === 'end') {\r
    foX = x - boxWidth;\r
    justifyContent = 'flex-end';\r
  }\r
\r
  let foY = y - boxHeight / 2;\r
  let alignItems: React.CSSProperties['alignItems'] = 'center';\r
\r
  if (vAnchor === 'top') {\r
    foY = y;\r
    alignItems = 'flex-start';\r
  } else if (vAnchor === 'bottom') {\r
    foY = y - boxHeight;\r
    alignItems = 'flex-end';\r
  }\r
\r
  const content = (\r
    <foreignObject\r
      x={foX}\r
      y={foY}\r
      width={boxWidth}\r
      height={boxHeight}\r
      role="img"\r
      aria-label={accessibleLabel}\r
      data-math-backend={activeBackend.id}\r
      style={{overflow: 'visible', pointerEvents: 'none'}}\r
    >\r
      <div\r
        style={{\r
          width: '100%',\r
          height: '100%',\r
          display: 'flex',\r
          alignItems,\r
          justifyContent,\r
          opacity,\r
          ...(nowrap ? {whiteSpace: 'nowrap'} : {}),\r
        }}\r
      >\r
        <Latex\r
          latex={latex}\r
          mathStyle={mathStyle}\r
          colorMap={colorMap}\r
          spokenLabel={accessibleLabel}\r
          backend={activeBackend}\r
          fontSize={resolvedFontSize}\r
          inlineScale={1}\r
          color={resolvedColor}\r
          style={\r
            halo || nowrap\r
              ? {\r
                  ...(nowrap ? {whiteSpace: 'nowrap', flexShrink: 0} : {}),\r
                  ...(halo\r
                    ? {\r
                        textShadow: \`0 0 6px \${haloColor}, 0 0 3px \${haloColor}, 1px 1px 0 \${haloColor}, -1px -1px 0 \${haloColor}, 1px -1px 0 \${haloColor}, -1px 1px 0 \${haloColor}\`,\r
                      }\r
                    : {}),\r
                }\r
              : undefined\r
          }\r
        />\r
      </div>\r
    </foreignObject>\r
  );\r
\r
  if (rotation !== 0) {\r
    return (\r
      <g key={filterId} transform={\`rotate(\${rotation} \${x} \${y})\`}>\r
        {content}\r
      </g>\r
    );\r
  }\r
\r
  return content;\r
};\r
`;export{e as default};