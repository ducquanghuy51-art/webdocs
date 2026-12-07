// src/libs/core/typography/Latex.tsx
import { useMemo as useMemo2 } from "react";

// src/libs/core/runtime/MathBackendContext.tsx
import katex from "katex";
import { createContext, useContext } from "react";
import { jsx } from "react/jsx-runtime";
var KATEX_DOM_BACKEND = {
  id: "katex-dom",
  supportsPureSvg: false,
  render: ({ latex, displayMode }) => ({
    kind: "html",
    html: katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      trust: false,
      strict: false
    })
  })
};
var MathBackendContext = createContext(KATEX_DOM_BACKEND);
function useMathBackend() {
  return useContext(MathBackendContext);
}

// src/libs/core/runtime/ThemeContext.tsx
import { createContext as createContext2, useContext as useContext2, useMemo } from "react";

// src/libs/core/kernel/tokens.ts
var DARK_THEME = {
  mode: "dark",
  colors: {
    background: "#0f172a",
    surface: "#1e293b",
    surfaceElevated: "#1e293b",
    surfaceOverlay: "rgba(15, 23, 42, 0.92)",
    surfaceCode: "#0b1120",
    surfaceCodeHeader: "#111a2e",
    border: "rgba(148, 163, 184, 0.25)",
    borderSubtle: "rgba(148, 163, 184, 0.14)",
    textPrimary: "#f8fafc",
    textSecondary: "#cbd5e1",
    textMuted: "#94a3b8",
    textOnAccent: "#0f172a",
    accent: "#38bdf8",
    accentSoft: "rgba(56, 189, 248, 0.28)",
    grid: "#1e293b",
    axis: "#cbd5e1",
    success: "#34d399",
    warning: "#fbbf24",
    danger: "#f87171",
    seriesPalette: ["#38bdf8", "#a78bfa", "#34d399", "#fbbf24", "#f472b6"]
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
    monoFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    titleSize: 96,
    headingSize: 56,
    subtitleSize: 38,
    bodySize: 28,
    labelSize: 22,
    captionSize: 18,
    codeSize: 22,
    lineHeightRatio: 1.45,
    mathScale: 1
  },
  layout: {
    radiusSm: 6,
    radiusMd: 10,
    radiusLg: 16,
    strokeThin: 1.5,
    strokeBase: 2.5,
    strokeBold: 4,
    panelPadding: 28
  },
  motion: {
    defaultDamping: 20,
    defaultStiffness: 120,
    exitSpeedMultiplier: 0.7,
    springs: {
      spatial: { durationSec: 0.45, bounce: 0.14 },
      effects: { durationSec: 0.35, bounce: 0 },
      snappy: { durationSec: 0.32, bounce: 0.12 },
      gentle: { durationSec: 0.65, bounce: 0.05 },
      bouncy: { durationSec: 0.5, bounce: 0.32 },
      editorial: { durationSec: 0.55, bounce: -0.1 }
    }
  },
  effects: {
    spotlightBackdrop: "rgba(2, 6, 23, 0.76)",
    spotlightRing: "rgba(56, 189, 248, 0.78)",
    glassBg: "rgba(30, 41, 59, 0.62)",
    glassBorder: "rgba(248, 250, 252, 0.16)",
    glassBlurPx: 14,
    sheenColor: "rgba(255, 255, 255, 0.20)",
    highlightMarker: "rgba(251, 191, 36, 0.34)",
    highlightStroke: "#fbbf24",
    glowStrength: 1,
    grainOpacity: 0.035,
    auroraPalette: ["#38bdf8", "#818cf8", "#34d399"],
    glassFallbackBg: "rgba(30, 41, 59, 0.94)",
    glassRimTopLeft: "rgba(248, 250, 252, 0.28)",
    glassRimBottomRight: "rgba(2, 6, 23, 0.36)",
    elevationShadows: {
      sm: "0 1px 3px rgba(2, 6, 23, 0.55), 0 6px 14px rgba(2, 6, 23, 0.35)",
      md: "0 2px 6px rgba(2, 6, 23, 0.60), 0 18px 36px rgba(2, 6, 23, 0.48)",
      lg: "0 4px 10px rgba(2, 6, 23, 0.65), 0 28px 56px rgba(2, 6, 23, 0.56)",
      floating: "0 8px 18px rgba(2, 6, 23, 0.72), 0 36px 72px rgba(2, 6, 23, 0.64)"
    },
    calloutLineColor: "#cbd5e1",
    calloutHaloColor: "rgba(15, 23, 42, 0.88)",
    vignetteColor: "rgba(2, 6, 23, 0.42)",
    prismColors: ["#38bdf8", "#f472b6"]
  }
};
var DEFAULT_THEME = DARK_THEME;

// src/libs/core/runtime/ThemeContext.tsx
import { jsx as jsx2 } from "react/jsx-runtime";
var ThemeContext = createContext2(DEFAULT_THEME);
var useVideoTheme = () => {
  return useContext2(ThemeContext);
};

// src/libs/core/kernel/useSvgId.ts
import { useId } from "react";
function useSvgId(prefix = "svg") {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const cleanPrefix = prefix.replace(/[^a-zA-Z0-9_-]/g, "");
  return cleanPrefix ? `${cleanPrefix}-${rawId}` : rawId;
}

// src/libs/core/typography/Latex.tsx
import { jsx as jsx3 } from "react/jsx-runtime";
var SAFE_COLOR_PATTERN = /^(#[0-9a-fA-F]{3,8}|[a-zA-Z]{3,24}|rgb\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\))$/;
var SEMANTIC_THEME_COLOR_KEYS = /* @__PURE__ */ new Set([
  "accent",
  "success",
  "warning",
  "danger",
  "textPrimary",
  "textSecondary",
  "textMuted"
]);
function resolveLatexTokenColor(value, theme) {
  const palette = theme.colors.seriesPalette;
  if (typeof value === "number" && Number.isInteger(value) && value >= 0) {
    if (palette.length === 0) {
      return theme.colors.accent;
    }
    return palette[value % palette.length];
  }
  if (typeof value !== "string") {
    return null;
  }
  const trimmed = value.trim();
  if (trimmed.startsWith("series:")) {
    const idx = Number.parseInt(trimmed.slice("series:".length), 10);
    if (Number.isInteger(idx) && idx >= 0 && palette.length > 0) {
      return palette[idx % palette.length];
    }
    return theme.colors.accent;
  }
  if (SEMANTIC_THEME_COLOR_KEYS.has(trimmed)) {
    return theme.colors[trimmed];
  }
  return SAFE_COLOR_PATTERN.test(trimmed) ? trimmed : null;
}
function escapeRegExp(literal) {
  return literal.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function colorizeLatex(latex, tokenColors, theme = DEFAULT_THEME) {
  const entries = Object.entries(tokenColors).map(([token, colorSpec]) => ({
    token,
    color: resolveLatexTokenColor(colorSpec, theme)
  })).filter(
    (entry) => entry.token.length > 0 && entry.color !== null
  ).sort((a, b) => b.token.length - a.token.length);
  if (entries.length === 0) {
    return latex;
  }
  const colorByToken = new Map(
    entries.map((entry) => [entry.token, entry.color])
  );
  const tokenAlternation = entries.map((e) => escapeRegExp(e.token)).join("|");
  const matcher = new RegExp(
    `(\\\\textcolor\\{[^}]*\\}\\{[^}]*\\})|(${tokenAlternation})`,
    "g"
  );
  return latex.replace(
    matcher,
    (fullMatch, existingColored, matchedToken, offset) => {
      if (existingColored || !matchedToken) {
        return fullMatch;
      }
      if (/^[a-zA-Z]/.test(matchedToken)) {
        const prevChar = offset > 0 ? latex[offset - 1] : "";
        if (prevChar === "\\") {
          return fullMatch;
        }
        if (/^[a-zA-Z]$/.test(matchedToken)) {
          const nextChar = latex[offset + matchedToken.length] ?? "";
          if (/[a-zA-Z]/.test(prevChar) || /[a-zA-Z]/.test(nextChar)) {
            return fullMatch;
          }
        }
      }
      const color = colorByToken.get(matchedToken);
      if (!color) {
        return fullMatch;
      }
      return `\\textcolor{${color}}{${matchedToken}}`;
    }
  );
}
var Latex = ({
  latex,
  displayMode = false,
  mathStyle,
  fontSize,
  inlineScale,
  color,
  colorMap,
  spokenLabel,
  backend,
  style
}) => {
  const theme = useVideoTheme();
  const contextBackend = useMathBackend();
  const activeBackend = backend ?? contextBackend;
  const resolvedColor = color ?? theme.colors.textPrimary;
  const resolvedBaseSize = fontSize ?? theme.typography.bodySize;
  const resolvedInlineScale = displayMode || mathStyle === "display" ? inlineScale ?? 1 : inlineScale ?? 0.85;
  const mathScale = theme.typography.mathScale ?? 1;
  const computedFontSize = resolvedBaseSize === "inherit" ? `${(resolvedInlineScale * mathScale).toFixed(3)}em` : Math.round(resolvedBaseSize * resolvedInlineScale * mathScale * 10) / 10;
  const processedLatex = useMemo2(() => {
    const colored = colorMap ? colorizeLatex(latex, colorMap, theme) : latex;
    if (mathStyle === "display" && !displayMode) {
      return `\\displaystyle ${colored}`;
    }
    return colored;
  }, [latex, colorMap, theme, mathStyle, displayMode]);
  const rendered = useMemo2(
    () => activeBackend.render({
      latex: processedLatex,
      displayMode,
      fontSize: computedFontSize,
      color: resolvedColor,
      theme
    }),
    [activeBackend, processedLatex, displayMode, computedFontSize, resolvedColor, theme]
  );
  const accessibleLabel = spokenLabel ?? latex;
  const rootStyle = {
    fontSize: computedFontSize,
    color: resolvedColor,
    lineHeight: 1.2,
    display: displayMode ? "block" : "inline-block",
    "--remotion-ui-font": theme.typography.fontFamily,
    ...style
  };
  if (rendered.kind === "svg") {
    return /* @__PURE__ */ jsx3(
      "span",
      {
        role: "math",
        "aria-label": accessibleLabel,
        "data-math-backend": activeBackend.id,
        style: rootStyle,
        dangerouslySetInnerHTML: { __html: rendered.svgMarkup }
      }
    );
  }
  return /* @__PURE__ */ jsx3(
    "span",
    {
      role: "math",
      "aria-label": accessibleLabel,
      "data-math-backend": activeBackend.id,
      style: rootStyle,
      dangerouslySetInnerHTML: { __html: rendered.html }
    }
  );
};
function measureLatexWidthPx(latex, fontSize = 24, mathStyle = "inline") {
  if (!latex) {
    return 0;
  }
  const readBraced = (src, start) => {
    if (start >= src.length) return { content: "", next: start };
    if (src[start] !== "{") return { content: src[start], next: start + 1 };
    let depth = 0;
    let i = start;
    while (i < src.length) {
      if (src[i] === "{") depth++;
      else if (src[i] === "}") {
        depth--;
        if (depth === 0) {
          return { content: src.slice(start + 1, i), next: i + 1 };
        }
      }
      i++;
    }
    return { content: src.slice(start + 1), next: src.length };
  };
  const measureInner = (src, fs) => {
    let total = 0;
    let i = 0;
    while (i < src.length) {
      const ch = src[i];
      if (ch === " " || ch === "	" || ch === "\n") {
        i++;
        continue;
      }
      if (ch === "{") {
        const { content, next } = readBraced(src, i);
        total += measureInner(content, fs);
        i = next;
        continue;
      }
      if (ch === "^" || ch === "_") {
        const { content, next } = readBraced(src, i + 1);
        total += measureInner(content, fs * 0.68);
        i = next;
        continue;
      }
      if (ch === "\\") {
        if (src[i + 1] === "," || src[i + 1] === ";" || src[i + 1] === " ") {
          total += fs * 0.22;
          i += 2;
          continue;
        }
        const m = /^\\([a-zA-Z]+)/.exec(src.slice(i));
        if (!m) {
          total += fs * 0.55;
          i += 2;
          continue;
        }
        const cmd = m[1];
        i += m[0].length;
        if (cmd === "frac" || cmd === "dfrac" || cmd === "tfrac") {
          while (src[i] === " ") i++;
          const num = readBraced(src, i);
          i = num.next;
          while (src[i] === " ") i++;
          const den = readBraced(src, i);
          i = den.next;
          const scale = cmd === "tfrac" ? 0.72 : cmd === "dfrac" || mathStyle === "display" ? 1 : 0.85;
          total += Math.max(measureInner(num.content, fs * scale), measureInner(den.content, fs * scale)) + fs * 0.45;
          continue;
        }
        if (cmd === "sqrt") {
          if (src[i] === "[") {
            const closeBracket = src.indexOf("]", i);
            if (closeBracket !== -1) i = closeBracket + 1;
          }
          while (src[i] === " ") i++;
          const rad = readBraced(src, i);
          i = rad.next;
          total += measureInner(rad.content, fs) + fs * 0.85;
          continue;
        }
        if (cmd === "text" || cmd === "mathrm" || cmd === "mathbf") {
          while (src[i] === " ") i++;
          const txt = readBraced(src, i);
          i = txt.next;
          total += txt.content.length * fs * 0.52;
          continue;
        }
        if (cmd === "left" || cmd === "right") {
          total += fs * 0.35;
          if (i < src.length && src[i] !== "\\") i++;
          continue;
        }
        if (cmd === "infty") {
          total += fs * 1.05;
          continue;
        }
        if (cmd === "pi" || cmd === "alpha" || cmd === "beta" || cmd === "theta") {
          total += fs * 0.65;
          continue;
        }
        if (cmd === "sin" || cmd === "cos" || cmd === "tan" || cmd === "cot" || cmd === "ln" || cmd === "log") {
          total += cmd.length * fs * 0.54 + fs * 0.15;
          continue;
        }
        total += fs * 0.7;
        continue;
      }
      if (ch === "=" || ch === "<" || ch === ">") {
        total += fs * 1.25;
      } else if (ch === "+" || ch === "-") {
        total += fs * 1.05;
      } else if (ch === "(" || ch === ")" || ch === "[" || ch === "]") {
        total += fs * 0.46;
      } else if (ch === "." || ch === "," || ch === "|" || ch === "!") {
        total += fs * 0.34;
      } else {
        total += fs * 0.62;
      }
      i++;
    }
    return total;
  };
  return Math.ceil(measureInner(latex, fontSize) + 16);
}
function measureLatexHeightPx(latex, fontSize = 24, mathStyle = "inline") {
  if (!latex) {
    return 0;
  }
  const hasFrac = /\\(frac|dfrac)\b/.test(latex);
  const hasSqrt = /\\sqrt\b/.test(latex);
  if (hasFrac && mathStyle === "display") {
    return Math.ceil(fontSize * (hasSqrt ? 2.65 : 2.35));
  }
  if (hasFrac) {
    return Math.ceil(fontSize * 1.75);
  }
  if (hasSqrt) {
    return Math.ceil(fontSize * 1.5);
  }
  return Math.ceil(fontSize * 1.3);
}
var SvgLatex = ({
  latex,
  x,
  y,
  fontSize,
  color,
  colorMap,
  spokenLabel,
  backend,
  anchor = "center",
  vAnchor = "center",
  opacity = 1,
  boxWidth = 260,
  boxHeight = 64,
  halo = false,
  rotation = 0,
  nowrap = false,
  mathStyle
}) => {
  const theme = useVideoTheme();
  const contextBackend = useMathBackend();
  const activeBackend = backend ?? contextBackend;
  const resolvedFontSize = fontSize ?? Math.round(theme.typography.bodySize * 0.86);
  const filterId = useSvgId("latex-halo");
  const resolvedColor = color ?? theme.colors.textPrimary;
  const haloColor = typeof halo === "string" ? halo : theme.colors.background;
  const accessibleLabel = spokenLabel ?? latex;
  const processedLatex = useMemo2(
    () => colorMap ? colorizeLatex(latex, colorMap, theme) : latex,
    [latex, colorMap, theme]
  );
  if (activeBackend.supportsPureSvg) {
    const output = activeBackend.render({
      latex: processedLatex,
      displayMode: false,
      fontSize: resolvedFontSize,
      color: resolvedColor,
      theme
    });
    if (output.kind === "svg") {
      const svgW = output.widthPx ?? boxWidth;
      const svgH = output.heightPx ?? boxHeight;
      const svgX = anchor === "start" ? x : anchor === "end" ? x - svgW : x - svgW / 2;
      const svgY = vAnchor === "top" ? y : vAnchor === "bottom" ? y - svgH : y - svgH / 2;
      return /* @__PURE__ */ jsx3(
        "g",
        {
          role: "img",
          "aria-label": accessibleLabel,
          "data-math-backend": activeBackend.id,
          opacity,
          transform: rotation !== 0 ? `rotate(${rotation} ${x} ${y})` : void 0,
          style: { color: resolvedColor, pointerEvents: "none" },
          children: /* @__PURE__ */ jsx3(
            "svg",
            {
              x: svgX,
              y: svgY,
              width: svgW,
              height: svgH,
              viewBox: output.viewBox,
              overflow: "visible",
              dangerouslySetInnerHTML: { __html: output.svgMarkup }
            }
          )
        },
        filterId
      );
    }
  }
  let foX = x - boxWidth / 2;
  let justifyContent = "center";
  if (anchor === "start") {
    foX = x;
    justifyContent = "flex-start";
  } else if (anchor === "end") {
    foX = x - boxWidth;
    justifyContent = "flex-end";
  }
  let foY = y - boxHeight / 2;
  let alignItems = "center";
  if (vAnchor === "top") {
    foY = y;
    alignItems = "flex-start";
  } else if (vAnchor === "bottom") {
    foY = y - boxHeight;
    alignItems = "flex-end";
  }
  const content = /* @__PURE__ */ jsx3(
    "foreignObject",
    {
      x: foX,
      y: foY,
      width: boxWidth,
      height: boxHeight,
      role: "img",
      "aria-label": accessibleLabel,
      "data-math-backend": activeBackend.id,
      style: { overflow: "visible", pointerEvents: "none" },
      children: /* @__PURE__ */ jsx3(
        "div",
        {
          style: {
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems,
            justifyContent,
            opacity,
            ...nowrap ? { whiteSpace: "nowrap" } : {}
          },
          children: /* @__PURE__ */ jsx3(
            Latex,
            {
              latex,
              mathStyle,
              colorMap,
              spokenLabel: accessibleLabel,
              backend: activeBackend,
              fontSize: resolvedFontSize,
              inlineScale: 1,
              color: resolvedColor,
              style: halo || nowrap ? {
                ...nowrap ? { whiteSpace: "nowrap", flexShrink: 0 } : {},
                ...halo ? {
                  textShadow: `0 0 6px ${haloColor}, 0 0 3px ${haloColor}, 1px 1px 0 ${haloColor}, -1px -1px 0 ${haloColor}, 1px -1px 0 ${haloColor}, -1px 1px 0 ${haloColor}`
                } : {}
              } : void 0
            }
          )
        }
      )
    }
  );
  if (rotation !== 0) {
    return /* @__PURE__ */ jsx3("g", { transform: `rotate(${rotation} ${x} ${y})`, children: content }, filterId);
  }
  return content;
};

// src/libs/core/kernel/colorUtils.ts
var clampByte = (value) => Math.max(0, Math.min(255, Math.round(value)));
var parseHexRgb = (hex) => {
  const clean = hex.trim().replace("#", "");
  if (clean.length === 3 && /^[0-9a-fA-F]{3}$/.test(clean)) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return [r, g, b];
  }
  if (clean.length === 4 && /^[0-9a-fA-F]{4}$/.test(clean)) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return [r, g, b];
  }
  if (clean.length === 6 && /^[0-9a-fA-F]{6}$/.test(clean)) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return [r, g, b];
  }
  if (clean.length === 8 && /^[0-9a-fA-F]{8}$/.test(clean)) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return [r, g, b];
  }
  return null;
};
var parseRgbColor = (colorStr) => {
  const trimmed = colorStr.trim();
  const hex = parseHexRgb(trimmed);
  if (hex) {
    return hex;
  }
  const rgbMatch = trimmed.match(/^rgba?\(\s*([^)]+)\s*\)$/i);
  if (rgbMatch) {
    const rawBody = rgbMatch[1].split("/")[0].trim();
    const parts = rawBody.includes(",") ? rawBody.split(",").map((p) => p.trim()) : rawBody.split(/\s+/);
    if (parts.length >= 3) {
      const r = Number(parts[0]);
      const g = Number(parts[1]);
      const b = Number(parts[2]);
      if (Number.isFinite(r) && Number.isFinite(g) && Number.isFinite(b)) {
        return [clampByte(r), clampByte(g), clampByte(b)];
      }
    }
  }
  return null;
};
var toRgba = (color, alpha, fallback) => {
  const a = Math.max(0, Math.min(1, alpha));
  const alphaStr = Number(a.toFixed(3)).toString();
  const rgb = parseRgbColor(color);
  if (rgb) {
    return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alphaStr})`;
  }
  return fallback ?? color;
};

// src/libs/core/runtime/RenderCapabilitiesContext.tsx
import { createContext as createContext4, useContext as useContext5, useMemo as useMemo4 } from "react";

// src/libs/core/timeline/TimelineContext.tsx
import { createContext as createContext3, useContext as useContext4, useMemo as useMemo3 } from "react";

// src/libs/core/timeline/remotionBridge.ts
import { useContext as useContext3 } from "react";
import { Internals } from "remotion";
function useRemotionVideoConfig() {
  const unsafeConfig = Internals.useUnsafeVideoConfig();
  if (!unsafeConfig) {
    return null;
  }
  return {
    id: unsafeConfig.id,
    width: unsafeConfig.width,
    height: unsafeConfig.height,
    fps: unsafeConfig.fps,
    durationInFrames: unsafeConfig.durationInFrames
  };
}
function useRemotionTimelineSnapshot() {
  const canUseRemotionHooks = useContext3(Internals.CanUseRemotionHooks);
  const timelineState = useContext3(Internals.TimelineContext);
  const sequenceContext = useContext3(Internals.SequenceContext);
  const rootVideoConfig = Internals.useVideo();
  const unsafeConfig = Internals.useUnsafeVideoConfig();
  const activeConfig = rootVideoConfig ?? unsafeConfig;
  if (!canUseRemotionHooks || activeConfig === null || timelineState === null) {
    return {
      frame: null,
      config: activeConfig ? {
        id: activeConfig.id,
        width: activeConfig.width,
        height: activeConfig.height,
        fps: activeConfig.fps,
        durationInFrames: activeConfig.durationInFrames
      } : null,
      isRemotionActive: false
    };
  }
  let rawFrame = timelineState.frame[activeConfig.id];
  if (rawFrame === void 0) {
    if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
      rawFrame = Internals.Timeline.getFrameForComposition(activeConfig.id);
    } else {
      rawFrame = 0;
    }
  }
  const clamped = timelineState.isInsideFreeze ? rawFrame : Internals.Timeline.clampFrameToCompositionRange(
    rawFrame,
    activeConfig.durationInFrames
  );
  const contextOffset = sequenceContext ? sequenceContext.cumulatedFrom + sequenceContext.relativeFrom : 0;
  const resolvedFrame = (clamped - contextOffset) * (sequenceContext?.playbackRate ?? 1);
  return {
    frame: resolvedFrame,
    config: {
      id: activeConfig.id,
      width: activeConfig.width,
      height: activeConfig.height,
      fps: activeConfig.fps,
      durationInFrames: activeConfig.durationInFrames
    },
    isRemotionActive: true
  };
}

// src/libs/core/timeline/TimelineContext.tsx
import { jsx as jsx4 } from "react/jsx-runtime";
var DEFAULT_STATIC_FRAME = 120;
var DEFAULT_STATIC_VIDEO_CONFIG = {
  defaultFrame: DEFAULT_STATIC_FRAME,
  fps: 30,
  width: 1920,
  height: 1080,
  durationInFrames: 180
};
var StaticFrameContext = createContext3(null);
function resolveTimingFrames({
  frames,
  seconds,
  fps,
  fallbackFrames = 0,
  fallbackSeconds
}) {
  const safeFps = fps > 0 && Number.isFinite(fps) ? fps : DEFAULT_STATIC_VIDEO_CONFIG.fps;
  if (typeof frames === "number" && Number.isFinite(frames)) {
    return frames;
  }
  if (typeof seconds === "number" && Number.isFinite(seconds)) {
    return Math.round(seconds * safeFps);
  }
  if (typeof fallbackSeconds === "number" && Number.isFinite(fallbackSeconds)) {
    return Math.round(fallbackSeconds * safeFps);
  }
  return Number.isFinite(fallbackFrames) ? fallbackFrames : 0;
}
function useSafeFrame(fallbackFrame) {
  const staticCtx = useContext4(StaticFrameContext);
  const remotionSnapshot = useRemotionTimelineSnapshot();
  if (staticCtx?.frame !== void 0) {
    return staticCtx.frame;
  }
  if (remotionSnapshot.isRemotionActive && remotionSnapshot.frame !== null) {
    return staticCtx?.transformFrame ? staticCtx.transformFrame(remotionSnapshot.frame) : remotionSnapshot.frame;
  }
  const baseFallback = fallbackFrame ?? staticCtx?.defaultFrame ?? DEFAULT_STATIC_FRAME;
  return staticCtx?.transformFrame ? staticCtx.transformFrame(baseFallback) : baseFallback;
}
function useSafeVideoConfig() {
  const staticCtx = useContext4(StaticFrameContext);
  const remotionConfig = useRemotionVideoConfig();
  if (remotionConfig !== null && staticCtx?.frame === void 0) {
    return {
      width: staticCtx?.width ?? remotionConfig.width,
      height: staticCtx?.height ?? remotionConfig.height,
      fps: staticCtx?.fps ?? remotionConfig.fps,
      durationInFrames: staticCtx?.durationInFrames ?? remotionConfig.durationInFrames,
      isStatic: false,
      hasExplicitFrame: false
    };
  }
  return {
    width: staticCtx?.width ?? remotionConfig?.width ?? DEFAULT_STATIC_VIDEO_CONFIG.width,
    height: staticCtx?.height ?? remotionConfig?.height ?? DEFAULT_STATIC_VIDEO_CONFIG.height,
    fps: staticCtx?.fps ?? remotionConfig?.fps ?? DEFAULT_STATIC_VIDEO_CONFIG.fps,
    durationInFrames: staticCtx?.durationInFrames ?? remotionConfig?.durationInFrames ?? DEFAULT_STATIC_VIDEO_CONFIG.durationInFrames,
    isStatic: true,
    hasExplicitFrame: staticCtx?.frame !== void 0
  };
}

// src/libs/core/runtime/RenderCapabilitiesContext.tsx
import { jsx as jsx5 } from "react/jsx-runtime";
var RenderCapabilitiesContext = createContext4(null);
function useRenderCapabilities() {
  const ctx = useContext5(RenderCapabilitiesContext);
  const { isStatic } = useSafeVideoConfig();
  const detectedEnv = isStatic ? "static" : "remotion";
  if (!ctx) {
    return {
      quality: "balanced",
      reducedMotion: false,
      staticBehavior: "final",
      environment: detectedEnv
    };
  }
  return {
    quality: ctx.quality,
    reducedMotion: ctx.reducedMotion,
    staticBehavior: ctx.staticBehavior,
    environment: ctx.environment ?? detectedEnv
  };
}

// src/libs/core/timeline/useMotionProgress.ts
import { spring } from "remotion";

// src/libs/core/timeline/motionMath.ts
var clamp01 = (v) => {
  if (!Number.isFinite(v)) {
    return 0;
  }
  return Math.max(0, Math.min(1, v));
};
var smootherstep = (rawT) => {
  const t = clamp01(rawT);
  return t * t * t * (t * (t * 6 - 15) + 10);
};
var sampleBezierComponent = (u, p1, p2) => {
  const mu = 1 - u;
  return 3 * mu * mu * u * p1 + 3 * mu * u * u * p2 + u * u * u;
};
var sampleBezierDerivative = (u, p1, p2) => {
  const mu = 1 - u;
  return 3 * mu * mu * p1 + 6 * mu * u * (p2 - p1) + 3 * u * u * (1 - p2);
};
var cubicBezier = (x1, y1, x2, y2) => {
  const cx1 = clamp01(x1);
  const cx2 = clamp01(x2);
  return (rawT) => {
    const t = clamp01(rawT);
    if (t === 0) return 0;
    if (t === 1) return 1;
    let lo = 0;
    let hi = 1;
    let u = t;
    for (let i = 0; i < 6; i++) {
      const err = sampleBezierComponent(u, cx1, cx2) - t;
      if (Math.abs(err) < 1e-6) {
        return sampleBezierComponent(u, y1, y2);
      }
      if (err < 0) {
        lo = u;
      } else {
        hi = u;
      }
      const slope = sampleBezierDerivative(u, cx1, cx2);
      if (Math.abs(slope) > 1e-6) {
        const next = u - err / slope;
        u = next > lo && next < hi ? next : 0.5 * (lo + hi);
      } else {
        u = 0.5 * (lo + hi);
      }
    }
    for (let i = 0; i < 12; i++) {
      const err = sampleBezierComponent(u, cx1, cx2) - t;
      if (Math.abs(err) < 1e-6) {
        break;
      }
      if (err < 0) {
        lo = u;
      } else {
        hi = u;
      }
      u = 0.5 * (lo + hi);
    }
    return sampleBezierComponent(u, y1, y2);
  };
};
var resolvePerceptualSpring = ({
  durationSec,
  bounce,
  mass = 1
}) => {
  const safeDuration = Math.max(0.01, Number.isFinite(durationSec) ? durationSec : 0.45);
  const safeBounce = Math.max(-0.95, Math.min(0.95, Number.isFinite(bounce) ? bounce : 0));
  const safeMass = Math.max(0.01, Number.isFinite(mass) ? mass : 1);
  const omega0 = 2 * Math.PI / safeDuration;
  const zeta = safeBounce >= 0 ? 1 - safeBounce : 1 / (1 + safeBounce);
  const stiffness = safeMass * omega0 * omega0;
  const damping = 2 * safeMass * zeta * omega0;
  return {
    stiffness,
    damping,
    mass: safeMass,
    zeta,
    omega0,
    durationSec: safeDuration,
    bounce: safeBounce
  };
};
var evaluateAnalyticalSpring = (timeSec, params) => {
  if (!Number.isFinite(timeSec) || timeSec <= 0) {
    return { value: 0, velocity: 0 };
  }
  const m = Math.max(0.01, params.mass);
  const k = Math.max(1e-6, params.stiffness);
  const c = Math.max(0, params.damping);
  const omega0 = Math.sqrt(k / m);
  const zeta = c / (2 * Math.sqrt(k * m));
  if (Math.abs(zeta - 1) < 1e-6) {
    const expTerm = Math.exp(-omega0 * timeSec);
    return {
      value: 1 - expTerm * (1 + omega0 * timeSec),
      velocity: omega0 * omega0 * timeSec * expTerm
    };
  }
  if (zeta < 1) {
    const omegaD = omega0 * Math.sqrt(1 - zeta * zeta);
    const expTerm = Math.exp(-zeta * omega0 * timeSec);
    const sinTerm = Math.sin(omegaD * timeSec);
    const cosTerm = Math.cos(omegaD * timeSec);
    return {
      value: 1 - expTerm * (cosTerm + zeta * omega0 / omegaD * sinTerm),
      velocity: omega0 * omega0 / omegaD * expTerm * sinTerm
    };
  }
  const gamma = omega0 * Math.sqrt(zeta * zeta - 1);
  const r1 = -omega0 * zeta + gamma;
  const r2 = -omega0 * zeta - gamma;
  const e1 = Math.exp(r1 * timeSec);
  const e2 = Math.exp(r2 * timeSec);
  const denom = r2 - r1;
  return {
    value: 1 - (r2 * e1 - r1 * e2) / denom,
    velocity: r1 * r2 / denom * (e2 - e1)
  };
};
var anticipateCurve = cubicBezier(0.36, -0.6, 0.22, 1);
var EASING_PRESETS = {
  linear: (t) => clamp01(t),
  easeInOut: (t) => {
    const x = clamp01(t);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  },
  easeOutCubic: (t) => {
    const x = clamp01(t);
    return 1 - Math.pow(1 - x, 3);
  },
  easeInCubic: (t) => {
    const x = clamp01(t);
    return x * x * x;
  },
  easeOutExpo: (t) => {
    const x = clamp01(t);
    return x >= 1 ? 1 : 1 - Math.pow(2, -10 * x);
  },
  editorialOut: cubicBezier(0.16, 1, 0.3, 1),
  emphasizedDecelerate: cubicBezier(0.05, 0.7, 0.1, 1),
  emphasizedAccelerate: cubicBezier(0.3, 0, 0.8, 0.15),
  easeOutBack: (t) => {
    const x = clamp01(t);
    if (x === 0) return 0;
    if (x === 1) return 1;
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  },
  anticipate: anticipateCurve
};
var applyEasing = (t, easing = "easeOutCubic") => {
  if (typeof easing === "function") {
    return easing(clamp01(t));
  }
  return EASING_PRESETS[easing](t);
};
var lingeringCurve = cubicBezier(0.08, 0.88, 0.25, 1);
var RATE_FUNCTIONS = {
  thereAndBack: (t) => {
    const u = clamp01(t);
    return u < 0.5 ? smootherstep(2 * u) : smootherstep(2 * (1 - u));
  },
  thereAndBackWithPause: (t) => {
    const u = clamp01(t);
    const pauseRatio = 0.3;
    const ramp = (1 - pauseRatio) / 2;
    if (u < ramp) {
      return smootherstep(u / ramp);
    }
    if (u <= 1 - ramp) {
      return 1;
    }
    return smootherstep((1 - u) / ramp);
  },
  wiggle: (t) => {
    const u = clamp01(t);
    return Math.sin(2 * Math.PI * 3 * u) * Math.sin(Math.PI * u);
  },
  runningStart: anticipateCurve,
  doubleSmooth: (t) => {
    const u = clamp01(t);
    return u < 0.5 ? 0.5 * smootherstep(2 * u) : 0.5 * (1 + smootherstep(2 * (u - 0.5)));
  },
  lingering: lingeringCurve
};
var applyRateFunction = (t, rateFn = "thereAndBack") => {
  if (typeof rateFn === "function") {
    return rateFn(clamp01(t));
  }
  return RATE_FUNCTIONS[rateFn](t);
};

// src/libs/core/timeline/useMotionProgress.ts
var clamp012 = (v) => Math.max(0, Math.min(1, v));
function useMotionProgress(options = {}) {
  const {
    delayFrames: rawDelayFrames,
    delaySec,
    durationFrames: rawDurationFrames,
    durationSec,
    easing = "easeOutCubic",
    springPreset,
    bounce,
    damping,
    stiffness,
    mass = 1,
    overshootClamping = false,
    rateFunction,
    outFrames: rawOutFrames,
    outSec,
    totalFrames: rawTotalFrames,
    totalSec,
    exit = "none",
    exitEasing = "emphasizedAccelerate",
    staticBehavior: explicitStaticBehavior,
    reducedMotion: explicitReducedMotion,
    disabled = false
  } = options;
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const { fps, isStatic, hasExplicitFrame } = useSafeVideoConfig();
  const staticBehavior = explicitStaticBehavior ?? capabilities.staticBehavior;
  const reducedMotion = explicitReducedMotion ?? capabilities.reducedMotion;
  const hasPerceptualSpring = springPreset !== void 0 || bounce !== void 0;
  const presetConfig = springPreset ? theme.motion.springs[springPreset] : theme.motion.springs.spatial;
  const defaultDurationFrames = hasPerceptualSpring ? Math.max(1, Math.round(presetConfig.durationSec * fps)) : 24;
  const delayFrames = resolveTimingFrames({
    frames: rawDelayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const durationFrames = resolveTimingFrames({
    frames: rawDurationFrames,
    seconds: durationSec,
    fps,
    fallbackFrames: defaultDurationFrames
  });
  const hasTotal = typeof rawTotalFrames === "number" || typeof totalSec === "number";
  const resolvedTotal = hasTotal ? resolveTimingFrames({
    frames: rawTotalFrames,
    seconds: totalSec,
    fps,
    fallbackFrames: 0
  }) : void 0;
  const hasExplicitOut = typeof rawOutFrames === "number" || typeof outSec === "number";
  const resolvedOut = hasExplicitOut ? resolveTimingFrames({
    frames: rawOutFrames,
    seconds: outSec,
    fps,
    fallbackFrames: 0
  }) : exit === "auto" && hasTotal ? Math.max(
    1,
    Math.round(durationFrames * theme.motion.exitSpeedMultiplier)
  ) : 0;
  const localFrame = frame - delayFrames;
  if (disabled) {
    return {
      progress: 1,
      inProgress: 1,
      outProgress: 0,
      velocity: 0,
      phase: "holding",
      rawProgress: 1,
      frame,
      localFrame,
      fps,
      delayFrames,
      durationFrames,
      isActive: true,
      isSettled: true,
      isStatic,
      hasExplicitFrame
    };
  }
  if (isStatic && !hasExplicitFrame) {
    const settled = staticBehavior === "final";
    return {
      progress: settled ? 1 : 0,
      inProgress: settled ? 1 : 0,
      outProgress: 0,
      velocity: 0,
      phase: settled ? "holding" : "before",
      rawProgress: settled ? 1 : 0,
      frame,
      localFrame,
      fps,
      delayFrames,
      durationFrames,
      isActive: settled,
      isSettled: settled,
      isStatic,
      hasExplicitFrame
    };
  }
  if (localFrame < 0) {
    return {
      progress: 0,
      inProgress: 0,
      outProgress: 0,
      velocity: 0,
      phase: "before",
      rawProgress: 0,
      frame,
      localFrame,
      fps,
      delayFrames,
      durationFrames,
      isActive: false,
      isSettled: false,
      isStatic,
      hasExplicitFrame
    };
  }
  const hasExitWindow = resolvedOut > 0 && typeof resolvedTotal === "number";
  const outStart = hasExitWindow ? Math.max(delayFrames, resolvedTotal - resolvedOut) : Infinity;
  if (reducedMotion) {
    const isExited = hasExitWindow && frame >= resolvedTotal;
    const settledVal = isExited ? 0 : 1;
    return {
      progress: settledVal,
      inProgress: 1,
      outProgress: isExited ? 1 : 0,
      velocity: 0,
      phase: isExited ? "exited" : "holding",
      rawProgress: 1,
      frame,
      localFrame,
      fps,
      delayFrames,
      durationFrames,
      isActive: true,
      isSettled: true,
      isStatic,
      hasExplicitFrame
    };
  }
  const rawProgress = durationFrames > 0 ? clamp012(localFrame / durationFrames) : 1;
  let inProgress;
  let inVelocity = 0;
  if (rateFunction) {
    inProgress = applyRateFunction(rawProgress, rateFunction);
    if (durationFrames > 0 && rawProgress > 0 && rawProgress < 1) {
      const dt = 2e-3;
      const pNext = applyRateFunction(clamp012(rawProgress + dt), rateFunction);
      const pPrev = applyRateFunction(clamp012(rawProgress - dt), rateFunction);
      const durationSecActual = durationFrames / Math.max(1, fps);
      inVelocity = (pNext - pPrev) / (2 * dt * durationSecActual);
    }
  } else if (easing === "spring") {
    const useAnalytical = hasPerceptualSpring && damping === void 0 && stiffness === void 0;
    if (useAnalytical) {
      const targetDurationSec = typeof durationSec === "number" ? durationSec : typeof rawDurationFrames === "number" ? rawDurationFrames / Math.max(1, fps) : presetConfig.durationSec;
      const targetBounce = bounce ?? presetConfig.bounce;
      const springParams = resolvePerceptualSpring({
        durationSec: targetDurationSec,
        bounce: targetBounce,
        mass
      });
      const sample = evaluateAnalyticalSpring(localFrame / Math.max(1, fps), springParams);
      inProgress = overshootClamping ? clamp012(sample.value) : sample.value;
      inVelocity = overshootClamping && (sample.value <= 0 || sample.value >= 1) ? 0 : sample.velocity;
    } else {
      const resolvedDamping = damping ?? theme.motion.defaultDamping;
      const resolvedStiffness = stiffness ?? theme.motion.defaultStiffness;
      const evalSpringAt = (f) => spring({
        frame: Math.max(0, f),
        fps,
        config: {
          damping: resolvedDamping,
          stiffness: resolvedStiffness,
          mass,
          overshootClamping
        }
      });
      inProgress = evalSpringAt(localFrame);
      const df = 0.25;
      inVelocity = (evalSpringAt(localFrame + df) - evalSpringAt(Math.max(0, localFrame - df))) / (2 * df) * fps;
    }
  } else if (typeof easing === "function") {
    inProgress = easing(rawProgress);
    if (durationFrames > 0 && rawProgress > 0 && rawProgress < 1) {
      const dt = 2e-3;
      const durationSecActual = durationFrames / Math.max(1, fps);
      inVelocity = (easing(clamp012(rawProgress + dt)) - easing(clamp012(rawProgress - dt))) / (2 * dt * durationSecActual);
    }
  } else if (hasPerceptualSpring) {
    const targetDurationSec = typeof durationSec === "number" ? durationSec : typeof rawDurationFrames === "number" ? rawDurationFrames / Math.max(1, fps) : presetConfig.durationSec;
    const springParams = resolvePerceptualSpring({
      durationSec: targetDurationSec,
      bounce: bounce ?? presetConfig.bounce,
      mass
    });
    const sample = evaluateAnalyticalSpring(localFrame / Math.max(1, fps), springParams);
    inProgress = overshootClamping ? clamp012(sample.value) : sample.value;
    inVelocity = overshootClamping && (sample.value <= 0 || sample.value >= 1) ? 0 : sample.velocity;
  } else {
    inProgress = applyEasing(rawProgress, easing);
    if (durationFrames > 0 && rawProgress > 0 && rawProgress < 1) {
      const dt = 2e-3;
      const durationSecActual = durationFrames / Math.max(1, fps);
      inVelocity = (applyEasing(clamp012(rawProgress + dt), easing) - applyEasing(clamp012(rawProgress - dt), easing)) / (2 * dt * durationSecActual);
    }
  }
  let outProgress = 0;
  let outVelocity = 0;
  if (hasExitWindow && frame >= outStart) {
    const outRaw = clamp012((frame - outStart) / resolvedOut);
    outProgress = applyEasing(outRaw, exitEasing);
    if (outRaw > 0 && outRaw < 1) {
      const dt = 2e-3;
      const outDurationSec = resolvedOut / Math.max(1, fps);
      outVelocity = (applyEasing(clamp012(outRaw + dt), exitEasing) - applyEasing(clamp012(outRaw - dt), exitEasing)) / (2 * dt * outDurationSec);
    }
  }
  const progress = inProgress * (1 - outProgress);
  const velocity = inVelocity * (1 - outProgress) - inProgress * outVelocity;
  let phase = "holding";
  if (hasExitWindow && resolvedTotal !== void 0 && frame >= resolvedTotal) {
    phase = "exited";
  } else if (hasExitWindow && frame >= outStart) {
    phase = "exiting";
  } else if (rawProgress < 1 && (easing !== "spring" || Math.abs(inProgress - 1) > 2e-3)) {
    phase = "entering";
  }
  return {
    progress,
    inProgress,
    outProgress,
    velocity,
    phase,
    rawProgress,
    frame,
    localFrame,
    fps,
    delayFrames,
    durationFrames,
    isActive: true,
    isSettled: phase === "holding" && rawProgress >= 1 || phase === "exited",
    isStatic,
    hasExplicitFrame
  };
}

// src/libs/core/typography/EquationSweep.tsx
import { jsx as jsx6, jsxs } from "react/jsx-runtime";
var clamp013 = (v) => Math.max(0, Math.min(1, v));
var EquationSweep = ({
  latex,
  displayMode = false,
  fontSize,
  color,
  children,
  mode = "reveal",
  direction = "ltr",
  beamWidthPx = 44,
  beamColor,
  dimBaseOpacity = 0.28,
  easing = "editorialOut",
  rateFunction,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  exit,
  exitEasing,
  delayFrames,
  delaySec,
  durationFrames = 28,
  durationSec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  style
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const resolvedQuality = quality ?? capabilities.quality;
  const { progress } = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: durationSec !== void 0 ? void 0 : durationFrames,
    durationSec,
    easing,
    rateFunction,
    outFrames,
    outSec,
    totalFrames,
    totalSec,
    exit,
    exitEasing,
    staticBehavior,
    disabled
  });
  const resolvedColor = color ?? theme.colors.textPrimary;
  const resolvedBeamColor = beamColor ?? theme.colors.accent;
  const clampedIntensity = clamp013(intensity);
  const clampedProgress = clamp013(progress);
  const equationNode = latex ? /* @__PURE__ */ jsx6(
    Latex,
    {
      latex,
      displayMode,
      fontSize,
      color: resolvedColor
    }
  ) : children;
  if (disabled || capabilities.reducedMotion) {
    return /* @__PURE__ */ jsx6(
      "span",
      {
        style: {
          position: "relative",
          display: displayMode ? "block" : "inline-block",
          opacity: disabled ? 1 : clampedProgress,
          ...style
        },
        children: equationNode
      }
    );
  }
  const pct = clampedProgress * 100;
  const isLtr = direction === "ltr";
  if (mode === "reveal" || mode === "dual-wave") {
    const clip = isLtr ? `inset(-12% ${(100 - pct).toFixed(2)}% -12% 0%)` : `inset(-12% 0% -12% ${(100 - pct).toFixed(2)}%)`;
    const beamAlpha = clampedProgress > 0.01 && clampedProgress < 0.985 ? Math.sin(Math.PI * clampedProgress) * 0.9 * clampedIntensity : 0;
    const showBeam = beamAlpha > 0.01 && resolvedQuality !== "fast";
    const edgeLeftPct = isLtr ? pct : 100 - pct;
    return /* @__PURE__ */ jsxs(
      "span",
      {
        style: {
          position: "relative",
          display: displayMode ? "inline-block" : "inline-flex",
          alignItems: "center",
          ...style
        },
        children: [
          /* @__PURE__ */ jsx6("span", { style: { clipPath: clip, display: "inline-block" }, children: equationNode }),
          showBeam && /* @__PURE__ */ jsx6(
            "span",
            {
              "aria-hidden": "true",
              style: {
                position: "absolute",
                top: "-10%",
                bottom: "-10%",
                left: `${edgeLeftPct.toFixed(2)}%`,
                width: beamWidthPx,
                transform: "translateX(-50%)",
                opacity: beamAlpha,
                pointerEvents: "none",
                background: `linear-gradient(90deg, ${toRgba(resolvedBeamColor, 0)} 0%, ${toRgba(resolvedBeamColor, 0.55)} 50%, ${toRgba(resolvedBeamColor, 0)} 100%)`,
                mixBlendMode: theme.mode === "dark" ? "screen" : "multiply"
              }
            }
          )
        ]
      }
    );
  }
  const activeEquationNode = latex ? /* @__PURE__ */ jsx6(
    Latex,
    {
      latex,
      displayMode,
      fontSize,
      color: resolvedBeamColor
    }
  ) : children;
  const activeClip = isLtr ? `inset(-12% ${(100 - pct).toFixed(2)}% -12% 0%)` : `inset(-12% 0% -12% ${(100 - pct).toFixed(2)}%)`;
  const sweepBandWidth = Math.max(18, beamWidthPx);
  const bandPosPct = isLtr ? pct : 100 - pct;
  const bandOpacity = clampedProgress > 0.01 && clampedProgress < 0.99 && resolvedQuality !== "fast" ? Math.sin(Math.PI * clampedProgress) * 0.65 * clampedIntensity : 0;
  return /* @__PURE__ */ jsxs(
    "span",
    {
      style: {
        position: "relative",
        display: displayMode ? "inline-block" : "inline-flex",
        alignItems: "center",
        ...style
      },
      children: [
        /* @__PURE__ */ jsx6("span", { style: { opacity: dimBaseOpacity, display: "inline-block" }, children: equationNode }),
        /* @__PURE__ */ jsx6(
          "span",
          {
            "aria-hidden": "true",
            style: {
              position: "absolute",
              inset: 0,
              clipPath: activeClip,
              display: "inline-block",
              pointerEvents: "none"
            },
            children: activeEquationNode
          }
        ),
        bandOpacity > 0.01 && /* @__PURE__ */ jsx6(
          "span",
          {
            "aria-hidden": "true",
            style: {
              position: "absolute",
              top: "-12%",
              bottom: "-12%",
              left: `${bandPosPct.toFixed(2)}%`,
              width: sweepBandWidth,
              transform: "translateX(-50%)",
              opacity: bandOpacity,
              borderRadius: 999,
              pointerEvents: "none",
              background: `linear-gradient(90deg, ${toRgba(resolvedBeamColor, 0)} 0%, ${toRgba(resolvedBeamColor, 0.35)} 50%, ${toRgba(resolvedBeamColor, 0)} 100%)`
            }
          }
        )
      ]
    }
  );
};

// src/libs/core/typography/KineticText.tsx
import { useMemo as useMemo5 } from "react";
import { random } from "remotion";
import { jsx as jsx7, jsxs as jsxs2 } from "react/jsx-runtime";
var clamp014 = (v) => Math.max(0, Math.min(1, v));
var segmentGraphemes = (nfcText) => {
  const IntlWithSegmenter = Intl;
  if (typeof IntlWithSegmenter.Segmenter === "function") {
    const seg = new IntlWithSegmenter.Segmenter("vi", { granularity: "grapheme" });
    return Array.from(seg.segment(nfcText), (item) => item.segment);
  }
  return Array.from(nfcText);
};
var segmentKineticText = (rawText, splitBy = "word") => {
  const normalized = rawText.normalize("NFC");
  const rawChunks = [];
  if (splitBy === "line") {
    const lines = normalized.split(/\r?\n/);
    lines.forEach((line, idx) => {
      rawChunks.push({ text: line, isWhitespace: line.trim().length === 0 });
      if (idx < lines.length - 1) {
        rawChunks.push({ text: "\n", isWhitespace: true });
      }
    });
  } else if (splitBy === "grapheme") {
    const graphemes = segmentGraphemes(normalized);
    for (const g of graphemes) {
      rawChunks.push({ text: g, isWhitespace: /^\s+$/.test(g) });
    }
  } else {
    const parts = normalized.split(/(\s+)/);
    for (const part of parts) {
      if (part.length === 0) continue;
      rawChunks.push({ text: part, isWhitespace: /^\s+$/.test(part) });
    }
  }
  let animIdx = 0;
  const segments = rawChunks.map((chunk) => {
    if (chunk.isWhitespace) {
      return { ...chunk, animIndex: -1 };
    }
    const idx = animIdx;
    animIdx += 1;
    return { ...chunk, animIndex: idx };
  });
  return { normalized, segments, animatedCount: animIdx };
};
var formatPaddingCss = (value) => {
  if (value === void 0) return "0.16em";
  if (typeof value === "number") return `${value}px`;
  return value;
};
var KineticText = ({
  text,
  splitBy = "word",
  preset = "mask-up",
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  staggerFrames,
  staggerSec,
  totalRevealFrames,
  totalRevealSec,
  lagRatio = 0.18,
  order = "forward",
  overflowPadding = "0.16em",
  blurPx = 10,
  showCursor = true,
  cursorChar = "\u258E",
  easing,
  springPreset,
  staticBehavior,
  disabled = false,
  style
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const { fps, isStatic, hasExplicitFrame } = useSafeVideoConfig();
  const { normalized, segments, animatedCount } = useMemo5(
    () => segmentKineticText(text, splitBy),
    [text, splitBy]
  );
  const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;
  const fallbackStagger = splitBy === "grapheme" ? 2 : splitBy === "line" ? 8 : 4;
  const fallbackDuration = preset === "typewriter" ? 2 : splitBy === "grapheme" ? 12 : 18;
  const resolvedInitialDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const resolvedStagger = resolveTimingFrames({
    frames: staggerFrames,
    seconds: staggerSec,
    fps,
    fallbackFrames: fallbackStagger
  });
  const hasExplicitDuration = typeof durationFrames === "number" || typeof durationSec === "number";
  const explicitTokenDuration = resolveTimingFrames({
    frames: durationFrames,
    seconds: durationSec,
    fps,
    fallbackFrames: fallbackDuration
  });
  const hasTotalReveal = typeof totalRevealFrames === "number" || typeof totalRevealSec === "number";
  const resolvedTotalReveal = hasTotalReveal ? resolveTimingFrames({
    frames: totalRevealFrames,
    seconds: totalRevealSec,
    fps,
    fallbackFrames: 30
  }) : 0;
  const reducedMotionHook = useMotionProgress({
    delayFrames: resolvedInitialDelay,
    durationFrames: 8,
    easing: "linear",
    staticBehavior: resolvedStatic,
    disabled: disabled || !capabilities.reducedMotion
  });
  if (disabled) {
    return /* @__PURE__ */ jsx7("div", { "aria-label": normalized, style, children: normalized });
  }
  if (capabilities.reducedMotion) {
    return /* @__PURE__ */ jsx7(
      "div",
      {
        "aria-label": normalized,
        style: {
          ...style,
          opacity: clamp014(reducedMotionHook.progress)
        },
        children: /* @__PURE__ */ jsx7("span", { "aria-hidden": "true", style: { whiteSpace: "pre-wrap" }, children: normalized })
      }
    );
  }
  let tokenDuration = explicitTokenDuration;
  let boundedSpan = 0;
  if (hasTotalReveal && animatedCount > 1) {
    const safeLag = Math.max(0.01, Math.min(1, lagRatio));
    if (!hasExplicitDuration) {
      tokenDuration = Math.max(
        1,
        Math.round(resolvedTotalReveal / (1 + safeLag * (animatedCount - 1)))
      );
    }
    boundedSpan = Math.max(0, resolvedTotalReveal - tokenDuration);
  } else if (hasTotalReveal && animatedCount <= 1) {
    tokenDuration = hasExplicitDuration ? explicitTokenDuration : Math.max(1, resolvedTotalReveal);
  }
  const rawRanks = Array.from({ length: animatedCount }, (_, i) => {
    if (order === "reverse") return animatedCount - 1 - i;
    if (order === "center-out") {
      const center = (animatedCount - 1) / 2;
      return Math.abs(i - center);
    }
    return i;
  });
  const minRank = rawRanks.length > 0 ? Math.min(...rawRanks) : 0;
  const maxRank = rawRanks.length > 0 ? Math.max(...rawRanks) : 0;
  const rankSpan = maxRank - minRank;
  const getTokenDelay = (animIdx) => {
    if (animIdx < 0 || animatedCount <= 1) return resolvedInitialDelay;
    if (hasTotalReveal) {
      const u = rankSpan > 0 ? (rawRanks[animIdx] - minRank) / rankSpan : 0;
      return Math.round(resolvedInitialDelay + u * boundedSpan);
    }
    return Math.round(resolvedInitialDelay + rawRanks[animIdx] * resolvedStagger);
  };
  const evaluateTokenProgress = (tokenDelay) => {
    if (isStatic && !hasExplicitFrame) {
      return resolvedStatic === "final" ? 1 : 0;
    }
    const localF = frame - tokenDelay;
    if (localF < 0) return 0;
    if (tokenDuration <= 0) return 1;
    const raw = clamp014(localF / tokenDuration);
    if (preset === "typewriter") {
      return raw >= 0.5 ? 1 : 0;
    }
    const resolvedEasing = easing ?? (preset === "spring-pop" ? "easeOutBack" : preset === "wave-rise" ? "easeOutExpo" : "editorialOut");
    if (resolvedEasing === "spring") {
      return applyEasing(raw, "easeOutBack");
    }
    return applyEasing(raw, resolvedEasing);
  };
  const padCss = formatPaddingCss(overflowPadding);
  const hasPad = padCss !== "0" && padCss !== "0px" && padCss !== "0em";
  const useBlur = preset === "blur-fade" && capabilities.quality !== "fast" && blurPx > 0;
  let typingFinished = true;
  if (preset === "typewriter" && animatedCount > 0 && !(isStatic && !hasExplicitFrame)) {
    const lastDelay = getTokenDelay(
      order === "reverse" ? 0 : animatedCount - 1
    );
    typingFinished = frame >= lastDelay + tokenDuration;
  }
  const cursorBlink = isStatic && !hasExplicitFrame ? false : Math.floor(Math.max(0, frame) / 15) % 2 === 0 || !typingFinished;
  const containerStyle = {
    display: splitBy === "line" ? "flex" : "block",
    flexDirection: splitBy === "line" ? "column" : void 0,
    ...style
  };
  void springPreset;
  void random;
  return /* @__PURE__ */ jsx7("div", { "aria-label": normalized, style: containerStyle, children: /* @__PURE__ */ jsxs2(
    "span",
    {
      "aria-hidden": "true",
      style: {
        display: splitBy === "line" ? "flex" : "inline",
        flexDirection: splitBy === "line" ? "column" : void 0,
        whiteSpace: splitBy === "line" ? "normal" : "pre-wrap"
      },
      children: [
        segments.map((seg, idx) => {
          if (seg.isWhitespace) {
            if (seg.text === "\n") {
              return /* @__PURE__ */ jsx7("br", {}, `br-${idx}`);
            }
            return /* @__PURE__ */ jsx7("span", { style: { whiteSpace: "pre" }, children: seg.text }, `ws-${idx}`);
          }
          const tokenDelay = getTokenDelay(seg.animIndex);
          const p = evaluateTokenProgress(tokenDelay);
          const clampedP = clamp014(p);
          if (preset === "typewriter") {
            return /* @__PURE__ */ jsx7(
              "span",
              {
                style: {
                  display: splitBy === "line" ? "block" : "inline",
                  opacity: p > 0 ? 1 : 0
                },
                children: seg.text
              },
              `tw-${idx}`
            );
          }
          if (preset === "mask-up") {
            const tyPct = (1 - p) * 112;
            return /* @__PURE__ */ jsx7(
              "span",
              {
                style: {
                  display: splitBy === "line" ? "block" : "inline-block",
                  overflow: "hidden",
                  verticalAlign: "bottom",
                  ...hasPad ? {
                    padding: padCss,
                    margin: `calc((${padCss}) * -1)`
                  } : null
                },
                children: /* @__PURE__ */ jsx7(
                  "span",
                  {
                    style: {
                      display: "inline-block",
                      opacity: p <= 1e-3 ? 0 : 1,
                      transform: `translate3d(0.00px, ${tyPct.toFixed(2)}%, 0)`
                    },
                    children: seg.text
                  }
                )
              },
              `mu-${idx}`
            );
          }
          if (preset === "blur-fade") {
            const ty = (1 - p) * 10;
            const currentBlur = useBlur ? Math.max(0, blurPx * (1 - clampedP)) : 0;
            return /* @__PURE__ */ jsx7(
              "span",
              {
                style: {
                  display: splitBy === "line" ? "block" : "inline-block",
                  opacity: clampedP,
                  transform: `translate3d(0.00px, ${ty.toFixed(2)}px, 0)`,
                  filter: currentBlur > 0.05 ? `blur(${currentBlur.toFixed(2)}px)` : void 0
                },
                children: seg.text
              },
              `bf-${idx}`
            );
          }
          if (preset === "spring-pop") {
            const sc = 0.65 + 0.35 * p;
            return /* @__PURE__ */ jsx7(
              "span",
              {
                style: {
                  display: splitBy === "line" ? "block" : "inline-block",
                  opacity: clampedP,
                  transform: `scale(${sc.toFixed(4)}) translate3d(0, 0, 0)`,
                  transformOrigin: "center bottom"
                },
                children: seg.text
              },
              `sp-${idx}`
            );
          }
          const waveY = (1 - p) * 26;
          const waveTilt = (1 - p) * 3;
          return /* @__PURE__ */ jsx7(
            "span",
            {
              style: {
                display: splitBy === "line" ? "block" : "inline-block",
                opacity: clampedP,
                transform: `translate3d(0.00px, ${waveY.toFixed(2)}px, 0) rotate(${waveTilt.toFixed(2)}deg)`,
                transformOrigin: "left bottom"
              },
              children: seg.text
            },
            `wr-${idx}`
          );
        }),
        preset === "typewriter" && showCursor && /* @__PURE__ */ jsx7(
          "span",
          {
            style: {
              display: "inline-block",
              color: theme.colors.accent,
              opacity: cursorBlink ? 1 : 0,
              marginLeft: "0.08em"
            },
            children: cursorChar
          }
        )
      ]
    }
  ) });
};

// src/libs/core/typography/AnimatedNumber.tsx
import { jsx as jsx8, jsxs as jsxs3 } from "react/jsx-runtime";
var clamp015 = (v) => Math.max(0, Math.min(1, v));
var DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
var formatNumericPlain = (value, decimals, locale, formatValue) => {
  const safeVal = Number.isFinite(value) ? value : 0;
  if (formatValue) {
    return formatValue(safeVal);
  }
  const safeDecimals = Math.max(0, Math.min(8, Math.round(decimals)));
  if (locale) {
    try {
      return new Intl.NumberFormat(locale, {
        minimumFractionDigits: safeDecimals,
        maximumFractionDigits: safeDecimals
      }).format(safeVal);
    } catch {
      return safeVal.toFixed(safeDecimals);
    }
  }
  return safeVal.toFixed(safeDecimals);
};
var AnimatedNumber = ({
  from = 0,
  to,
  mode = "interpolate",
  decimals = 0,
  prefix = "",
  suffix = "",
  locale,
  formatValue,
  formatLatex,
  latexFontSize,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  easing = "editorialOut",
  springPreset,
  bounce,
  staticBehavior,
  disabled = false,
  style
}) => {
  const capabilities = useRenderCapabilities();
  const safeFrom = Number.isFinite(from) ? from : 0;
  const safeTo = Number.isFinite(to) ? to : 0;
  const safeDecimals = Number.isFinite(decimals) ? Math.max(0, Math.min(8, Math.round(decimals))) : 0;
  const hasExplicitDuration = typeof durationFrames === "number" || typeof durationSec === "number";
  const { progress, rawProgress, isStatic, hasExplicitFrame } = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: hasExplicitDuration ? durationFrames : 28,
    durationSec,
    easing,
    springPreset,
    bounce,
    staticBehavior,
    disabled
  });
  const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;
  const baseStyle = {
    display: "inline-flex",
    alignItems: "baseline",
    fontVariantNumeric: "tabular-nums",
    ...style
  };
  const effectiveProgress = isStatic && !hasExplicitFrame ? resolvedStatic === "final" ? 1 : 0 : disabled ? 1 : progress;
  const currentValue = safeFrom + (safeTo - safeFrom) * effectiveProgress;
  const safeCurrentValue = Number.isFinite(currentValue) ? currentValue : safeTo;
  const useOdometer = mode === "odometer" && !capabilities.reducedMotion && !formatLatex && !disabled;
  if (formatLatex) {
    const latexStr = formatLatex(safeCurrentValue);
    return /* @__PURE__ */ jsx8("span", { style: baseStyle, children: /* @__PURE__ */ jsx8(
      Latex,
      {
        latex: latexStr,
        fontSize: latexFontSize,
        color: typeof style?.color === "string" ? style.color : void 0
      }
    ) });
  }
  if (!useOdometer) {
    const formatted = formatNumericPlain(
      safeCurrentValue,
      safeDecimals,
      locale,
      formatValue
    );
    return /* @__PURE__ */ jsxs3("span", { style: baseStyle, children: [
      prefix,
      formatted,
      suffix
    ] });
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
  const digitCount = chars.filter((c) => c >= "0" && c <= "9").length;
  const fromDigits = Array.from(fromFormatted).filter((c) => c >= "0" && c <= "9");
  const settledStatic = isStatic && !hasExplicitFrame && resolvedStatic === "final";
  let digitIndex = 0;
  return /* @__PURE__ */ jsx8(
    "span",
    {
      "aria-label": `${prefix}${targetFormatted}${suffix}`,
      style: baseStyle,
      children: /* @__PURE__ */ jsxs3(
        "span",
        {
          "aria-hidden": "true",
          style: {
            display: "inline-flex",
            alignItems: "baseline",
            fontVariantNumeric: "tabular-nums"
          },
          children: [
            prefix && /* @__PURE__ */ jsx8("span", { children: prefix }),
            chars.map((ch, charIdx) => {
              if (ch < "0" || ch > "9") {
                return /* @__PURE__ */ jsx8("span", { style: { display: "inline-block" }, children: ch }, `sep-${charIdx}`);
              }
              const currentDigitIdx = digitIndex;
              digitIndex += 1;
              const targetDigit = Number(ch);
              const alignedFromOffset = fromDigits.length - (digitCount - currentDigitIdx);
              const startDigit = alignedFromOffset >= 0 && alignedFromOffset < fromDigits.length ? Number(fromDigits[alignedFromOffset]) : 0;
              const placeFromRight = digitCount - 1 - currentDigitIdx;
              const maxLag = Math.min(0.45, Math.max(0, (digitCount - 1) * 0.06));
              const lagOffset = digitCount > 1 ? placeFromRight / (digitCount - 1) * maxLag : 0;
              const localU = settledStatic ? 1 : clamp015(
                (rawProgress - lagOffset) / Math.max(0.2, 1 - maxLag)
              );
              const easedU = 1 - Math.pow(1 - localU, 3);
              const rollTarget = targetDigit >= startDigit ? targetDigit : targetDigit + 10;
              const displayStep = settledStatic ? targetDigit : startDigit + (rollTarget - startDigit) * easedU;
              const wrappedStep = (displayStep % 10 + 10) % 10;
              const cellHeightEm = 1.2;
              return /* @__PURE__ */ jsx8(
                "span",
                {
                  style: {
                    display: "inline-block",
                    height: `${cellHeightEm}em`,
                    lineHeight: `${cellHeightEm}em`,
                    overflow: "hidden",
                    verticalAlign: "bottom"
                  },
                  children: /* @__PURE__ */ jsx8(
                    "span",
                    {
                      style: {
                        display: "flex",
                        flexDirection: "column",
                        transform: `translate3d(0.00px, ${(-wrappedStep * cellHeightEm).toFixed(4)}em, 0)`
                      },
                      children: DIGITS.map((d) => /* @__PURE__ */ jsx8(
                        "span",
                        {
                          style: {
                            display: "block",
                            height: `${cellHeightEm}em`,
                            lineHeight: `${cellHeightEm}em`,
                            textAlign: "center"
                          },
                          children: d
                        },
                        d
                      ))
                    }
                  )
                },
                `digit-${charIdx}`
              );
            }),
            suffix && /* @__PURE__ */ jsx8("span", { children: suffix })
          ]
        }
      )
    }
  );
};
export {
  AnimatedNumber,
  EquationSweep,
  KineticText,
  Latex,
  SvgLatex,
  colorizeLatex,
  measureLatexHeightPx,
  measureLatexWidthPx,
  segmentKineticText
};
//# sourceMappingURL=index.js.map
