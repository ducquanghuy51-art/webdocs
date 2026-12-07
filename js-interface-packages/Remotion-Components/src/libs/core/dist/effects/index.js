// src/libs/core/effects/attention/SpotlightMask.tsx
import { interpolate } from "remotion";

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
var LIGHT_THEME = {
  mode: "light",
  colors: {
    background: "#f8fafc",
    surface: "#ffffff",
    surfaceElevated: "#f1f5f9",
    surfaceOverlay: "rgba(255, 255, 255, 0.94)",
    surfaceCode: "#ffffff",
    surfaceCodeHeader: "#f1f5f9",
    border: "rgba(15, 23, 42, 0.16)",
    borderSubtle: "rgba(15, 23, 42, 0.08)",
    textPrimary: "#0f172a",
    textSecondary: "#334155",
    textMuted: "#64748b",
    textOnAccent: "#ffffff",
    accent: "#0284c7",
    accentSoft: "rgba(2, 132, 199, 0.18)",
    grid: "#e2e8f0",
    axis: "#475569",
    success: "#059669",
    warning: "#d97706",
    danger: "#dc2626",
    seriesPalette: ["#0284c7", "#7c3aed", "#059669", "#d97706", "#db2777"]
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
      spatial: { durationSec: 0.45, bounce: 0.12 },
      effects: { durationSec: 0.35, bounce: 0 },
      snappy: { durationSec: 0.32, bounce: 0.1 },
      gentle: { durationSec: 0.65, bounce: 0.04 },
      bouncy: { durationSec: 0.5, bounce: 0.28 },
      editorial: { durationSec: 0.55, bounce: -0.1 }
    }
  },
  effects: {
    spotlightBackdrop: "rgba(15, 23, 42, 0.56)",
    spotlightRing: "rgba(2, 132, 199, 0.85)",
    glassBg: "rgba(255, 255, 255, 0.76)",
    glassBorder: "rgba(15, 23, 42, 0.12)",
    glassBlurPx: 14,
    sheenColor: "rgba(255, 255, 255, 0.55)",
    highlightMarker: "rgba(253, 224, 71, 0.58)",
    highlightStroke: "#d97706",
    glowStrength: 0.45,
    grainOpacity: 0.03,
    auroraPalette: ["#0284c7", "#6366f1", "#059669"],
    glassFallbackBg: "rgba(255, 255, 255, 0.96)",
    glassRimTopLeft: "rgba(255, 255, 255, 0.95)",
    glassRimBottomRight: "rgba(15, 23, 42, 0.10)",
    elevationShadows: {
      sm: "0 1px 2px rgba(15, 23, 42, 0.06), 0 4px 10px rgba(15, 23, 42, 0.06)",
      md: "0 1px 3px rgba(15, 23, 42, 0.08), 0 14px 30px rgba(15, 23, 42, 0.10)",
      lg: "0 3px 8px rgba(15, 23, 42, 0.08), 0 24px 48px rgba(15, 23, 42, 0.14)",
      floating: "0 6px 14px rgba(15, 23, 42, 0.10), 0 32px 64px rgba(15, 23, 42, 0.18)"
    },
    calloutLineColor: "#334155",
    calloutHaloColor: "rgba(248, 250, 252, 0.92)",
    vignetteColor: "rgba(15, 23, 42, 0.10)",
    prismColors: ["#0284c7", "#db2777"]
  }
};
var DEFAULT_THEME = DARK_THEME;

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
var lerpRgbColor = (c1, c2, t) => {
  const clamped = Math.max(0, Math.min(1, t));
  const a = parseRgbColor(c1);
  const b = parseRgbColor(c2);
  if (!a || !b) {
    return c2;
  }
  const r = Math.round(a[0] + (b[0] - a[0]) * clamped);
  const g = Math.round(a[1] + (b[1] - a[1]) * clamped);
  const bl = Math.round(a[2] + (b[2] - a[2]) * clamped);
  return `rgb(${r}, ${g}, ${bl})`;
};
var linearizeSrgbChannel = (channel255) => {
  const srgb = channel255 / 255;
  return srgb <= 0.04045 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
};
var getRelativeLuminance = (color) => {
  const rgb = parseRgbColor(color);
  if (!rgb) {
    return 0;
  }
  const r = linearizeSrgbChannel(rgb[0]);
  const g = linearizeSrgbChannel(rgb[1]);
  const b = linearizeSrgbChannel(rgb[2]);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
var getContrastRatio = (fg, bg) => {
  if (!parseRgbColor(fg) || !parseRgbColor(bg)) {
    return 1;
  }
  const l1 = getRelativeLuminance(fg);
  const l2 = getRelativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
};
var pickReadableTextColor = (bg, lightText = DARK_THEME.colors.textPrimary, darkText = LIGHT_THEME.colors.textPrimary) => {
  if (!parseRgbColor(bg)) {
    return lightText;
  }
  const lightContrast = getContrastRatio(lightText, bg);
  const darkContrast = getContrastRatio(darkText, bg);
  return darkContrast >= lightContrast ? darkText : lightText;
};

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
function computeSubTimelineFrame(baseFrame, { offsetFrames = 0, playbackRate = 1, loopFrames }) {
  const safeBase = Number.isFinite(baseFrame) ? baseFrame : 0;
  const safeOffset = Number.isFinite(offsetFrames) ? offsetFrames : 0;
  const safeRate = Number.isFinite(playbackRate) ? playbackRate : 1;
  const scaled = (safeBase - safeOffset) * safeRate;
  if (typeof loopFrames === "number" && Number.isFinite(loopFrames) && loopFrames > 0) {
    const wrapped = (scaled % loopFrames + loopFrames) % loopFrames;
    return Object.is(wrapped, -0) ? 0 : wrapped;
  }
  return Math.max(0, scaled);
}
var StaticFrameContext = createContext3(null);
var StaticFrameProvider = ({
  children,
  frame,
  defaultFrame,
  fps,
  width,
  height,
  durationInFrames,
  offsetFrames,
  playbackRate,
  loopFrames
}) => {
  const parent = useContext4(StaticFrameContext);
  const hasLocalTransform = offsetFrames !== void 0 || playbackRate !== void 0 || loopFrames !== void 0;
  const value = useMemo3(() => {
    const applyLocal = (raw) => computeSubTimelineFrame(raw, { offsetFrames, playbackRate, loopFrames });
    if (frame !== void 0) {
      const resolvedFrame = hasLocalTransform ? applyLocal(frame) : frame;
      return {
        frame: resolvedFrame,
        defaultFrame: defaultFrame ?? parent?.defaultFrame ?? DEFAULT_STATIC_FRAME,
        fps: fps ?? parent?.fps ?? DEFAULT_STATIC_VIDEO_CONFIG.fps,
        width: width ?? parent?.width ?? DEFAULT_STATIC_VIDEO_CONFIG.width,
        height: height ?? parent?.height ?? DEFAULT_STATIC_VIDEO_CONFIG.height,
        durationInFrames: durationInFrames ?? parent?.durationInFrames ?? DEFAULT_STATIC_VIDEO_CONFIG.durationInFrames,
        transformFrame: void 0
      };
    }
    const inheritedFrame = parent?.frame !== void 0 ? hasLocalTransform ? applyLocal(parent.frame) : parent.frame : void 0;
    const parentTransform = parent?.transformFrame;
    const composedTransform = inheritedFrame !== void 0 ? void 0 : hasLocalTransform ? parentTransform ? (raw) => applyLocal(parentTransform(raw)) : applyLocal : parentTransform;
    return {
      frame: inheritedFrame,
      defaultFrame: defaultFrame ?? parent?.defaultFrame ?? DEFAULT_STATIC_FRAME,
      fps: fps ?? parent?.fps ?? DEFAULT_STATIC_VIDEO_CONFIG.fps,
      width: width ?? parent?.width ?? DEFAULT_STATIC_VIDEO_CONFIG.width,
      height: height ?? parent?.height ?? DEFAULT_STATIC_VIDEO_CONFIG.height,
      durationInFrames: durationInFrames ?? parent?.durationInFrames ?? DEFAULT_STATIC_VIDEO_CONFIG.durationInFrames,
      transformFrame: composedTransform
    };
  }, [
    parent,
    frame,
    defaultFrame,
    fps,
    width,
    height,
    durationInFrames,
    hasLocalTransform,
    offsetFrames,
    playbackRate,
    loopFrames
  ]);
  return /* @__PURE__ */ jsx4(StaticFrameContext.Provider, { value, children });
};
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

// src/libs/core/stage/StageLayout.tsx
import { createContext as createContext5, useContext as useContext6, useMemo as useMemo5 } from "react";
import { AbsoluteFill } from "remotion";
import { jsx as jsx6, jsxs } from "react/jsx-runtime";
var STAGE_Z_LAYERS = {
  backdrop: 0,
  content: 10,
  annotations: 20,
  spotlight: 30,
  hud: 40,
  atmosphere: 50
};
function computeStageSafeInsets(width, height, safeArea = "none") {
  if (safeArea === "broadcast-action") {
    const padX = Math.round(width * 0.035);
    const padY = Math.round(height * 0.035);
    return { top: padY, right: padX, bottom: padY, left: padX };
  }
  if (safeArea === "broadcast-title") {
    const padX = Math.round(width * 0.08);
    const padY = Math.round(height * 0.06);
    return { top: padY, right: padX, bottom: padY, left: padX };
  }
  if (safeArea === "social-vertical") {
    return {
      top: Math.round(height * 0.12),
      right: Math.round(width * 0.15),
      bottom: Math.round(height * 0.28),
      left: Math.round(width * 0.05)
    };
  }
  return { top: 0, right: 0, bottom: 0, left: 0 };
}
function deriveStageContextValue(width, height, safeArea = "none") {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const aspectRatio = safeW / safeH;
  const maxDim = Math.max(safeW, safeH);
  const orientation = Math.abs(safeW - safeH) <= maxDim * 0.05 ? "square" : safeH > safeW ? "portrait" : "landscape";
  const scaleFrom1080p = Math.min(safeW / 1920, safeH / 1080);
  return {
    width: safeW,
    height: safeH,
    aspectRatio,
    orientation,
    isPortrait: orientation === "portrait",
    isLandscape: orientation === "landscape",
    isSquare: orientation === "square",
    scaleFrom1080p,
    safeArea,
    safeInsets: computeStageSafeInsets(safeW, safeH, safeArea),
    zLayers: STAGE_Z_LAYERS
  };
}
var StageContext = createContext5(null);
function useStageContext() {
  const ctx = useContext6(StageContext);
  const { width, height } = useSafeVideoConfig();
  return useMemo5(
    () => ctx ?? deriveStageContextValue(width, height, "none"),
    [ctx, width, height]
  );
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

// src/libs/core/effects/attention/SpotlightMask.tsx
import { jsx as jsx7, jsxs as jsxs2 } from "react/jsx-runtime";
var clamp013 = (v) => Math.max(0, Math.min(1, v));
var resolveTargetBox = (target, unit, anchor, canvasWidth, canvasHeight, defaultRectRadius) => {
  const w = unit === "percent" ? target.width / 100 * canvasWidth : target.width;
  const h = unit === "percent" ? target.height / 100 * canvasHeight : target.height;
  const rawX = unit === "percent" ? target.x / 100 * canvasWidth : target.x;
  const rawY = unit === "percent" ? target.y / 100 * canvasHeight : target.y;
  const cx = anchor === "center" ? rawX : rawX + w / 2;
  const cy = anchor === "center" ? rawY : rawY + h / 2;
  const shape = target.shape ?? "rect";
  const defaultRadius = shape === "pill" ? Math.min(w, h) / 2 : shape === "circle" ? Math.max(w, h) / 2 : defaultRectRadius;
  return {
    cx,
    cy,
    width: Math.max(1, w),
    height: Math.max(1, h),
    borderRadius: target.borderRadius ?? defaultRadius,
    shape,
    label: target.label
  };
};
var interpolateBoxes = (a, b, t) => ({
  cx: a.cx + (b.cx - a.cx) * t,
  cy: a.cy + (b.cy - a.cy) * t,
  width: a.width + (b.width - a.width) * t,
  height: a.height + (b.height - a.height) * t,
  borderRadius: a.borderRadius + (b.borderRadius - a.borderRadius) * t,
  shape: t >= 0.5 ? b.shape : a.shape,
  label: t >= 0.5 ? b.label : a.label
});
var interpolateBoxArrays = (boxesA, boxesB, t) => {
  if (t <= 0) {
    return boxesA;
  }
  if (t >= 1) {
    return boxesB;
  }
  const count = Math.max(boxesA.length, boxesB.length);
  return Array.from(
    { length: count },
    (_, i) => interpolateBoxes(
      boxesA[i % boxesA.length],
      boxesB[i % boxesB.length],
      t
    )
  );
};
var SpotlightMask = ({
  targets,
  unit = "px",
  anchor = "center",
  dimColor,
  dimOpacity = 1,
  featherPx = 12,
  blurMode = "auto",
  ringColor,
  ringWidth,
  showRing = true,
  transitionFrames,
  transitionSec,
  transitionEasing = "editorialOut",
  easing = "editorialOut",
  rateFunction,
  inFrames,
  inSec,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  delayFrames,
  delaySec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  zIndex = STAGE_Z_LAYERS.spotlight,
  style
}) => {
  const maskId = useSvgId("spotlight-mask");
  const blurId = useSvgId("spotlight-blur");
  const gradBaseId = useSvgId("spotlight-grad");
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const {
    width: canvasWidth,
    height: canvasHeight,
    fps,
    isStatic,
    hasExplicitFrame
  } = useSafeVideoConfig();
  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;
  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const resolvedTransition = resolveTimingFrames({
    frames: transitionFrames,
    seconds: transitionSec,
    fps,
    fallbackFrames: 20
  });
  const resolvedIn = resolveTimingFrames({
    frames: inFrames,
    seconds: inSec,
    fps,
    fallbackFrames: 12
  });
  const resolvedOut = resolveTimingFrames({
    frames: outFrames,
    seconds: outSec,
    fps,
    fallbackFrames: 0
  });
  const hasTotal = typeof totalFrames === "number" || typeof totalSec === "number";
  const resolvedTotal = hasTotal ? resolveTimingFrames({
    frames: totalFrames,
    seconds: totalSec,
    fps,
    fallbackFrames: 0
  }) : void 0;
  if (disabled || targets.length === 0) {
    return null;
  }
  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior !== "final") {
    return null;
  }
  const defaultRectRadius = theme.layout.radiusLg;
  const stepMap = /* @__PURE__ */ new Map();
  targets.forEach((t, idx) => {
    const resolvedAt = resolveTimingFrames({
      frames: t.atFrame,
      seconds: t.atSec,
      fps,
      fallbackFrames: 0
    });
    const key = t.group ? `group:${t.group}` : `frame:${resolvedAt}`;
    const box = resolveTargetBox(
      t,
      unit,
      anchor,
      canvasWidth,
      canvasHeight,
      defaultRectRadius
    );
    const existing = stepMap.get(key);
    if (existing) {
      existing.atFrame = Math.min(existing.atFrame, resolvedAt);
      existing.boxes.push(box);
    } else {
      stepMap.set(key || `idx:${idx}`, {
        key: key || `idx:${idx}`,
        atFrame: resolvedAt,
        boxes: [box]
      });
    }
  });
  const sortedSteps = Array.from(stepMap.values()).sort(
    (a, b) => a.atFrame - b.atFrame
  );
  const localFrame = frame - resolvedDelay;
  let activeBoxes;
  let fadeOpacity = 1;
  if (isStatic && !hasExplicitFrame) {
    activeBoxes = sortedSteps[sortedSteps.length - 1].boxes;
  } else {
    if (localFrame < 0) {
      return null;
    }
    const rawFadeIn = capabilities.reducedMotion || resolvedIn <= 0 ? 1 : interpolate(localFrame, [0, resolvedIn], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp"
    });
    const fadeIn = capabilities.reducedMotion ? rawFadeIn : applyEasing(rawFadeIn, easing);
    let fadeOut = 1;
    if (resolvedOut > 0 && typeof resolvedTotal === "number") {
      if (capabilities.reducedMotion) {
        fadeOut = frame >= resolvedTotal ? 0 : 1;
      } else {
        const outStart = Math.max(0, resolvedTotal - resolvedOut);
        const rawOut = interpolate(frame, [outStart, resolvedTotal], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp"
        });
        fadeOut = applyEasing(rawOut, "emphasizedDecelerate");
      }
    }
    fadeOpacity = clamp013(fadeIn * fadeOut);
    if (fadeOpacity <= 1e-3) {
      return null;
    }
    activeBoxes = sortedSteps[0].boxes;
    for (let i = 0; i < sortedSteps.length - 1; i++) {
      const curr = sortedSteps[i];
      const next = sortedSteps[i + 1];
      if (localFrame >= next.atFrame) {
        activeBoxes = next.boxes;
      } else if (!capabilities.reducedMotion) {
        const transitionStart = Math.max(
          curr.atFrame,
          next.atFrame - Math.max(1, resolvedTransition)
        );
        if (localFrame > transitionStart) {
          const rawT = next.atFrame > transitionStart ? (localFrame - transitionStart) / (next.atFrame - transitionStart) : 1;
          const curveT = rateFunction ? applyRateFunction(rawT, rateFunction) : applyEasing(rawT, transitionEasing);
          activeBoxes = interpolateBoxArrays(curr.boxes, next.boxes, curveT);
          break;
        } else {
          break;
        }
      } else {
        break;
      }
    }
  }
  const allTargetsAreCircles = targets.every((t) => t.shape === "circle");
  const allBoxesAreCircles = activeBoxes.every((b) => b.shape === "circle");
  const wantsFeather = featherPx > 0 && resolvedQuality !== "fast";
  const useGradientFeather = wantsFeather && (blurMode === "gradient" && allBoxesAreCircles || blurMode === "auto" && allTargetsAreCircles && resolvedQuality !== "high");
  const useFilterBlur = wantsFeather && !useGradientFeather;
  const effectiveBlurStdDev = resolvedQuality === "balanced" ? Math.min(4, featherPx / 2) : featherPx / 2;
  const resolvedDimColor = dimColor ?? theme.effects?.spotlightBackdrop ?? "rgba(2, 6, 23, 0.76)";
  const resolvedRingColor = ringColor ?? theme.effects?.spotlightRing ?? theme.colors.accent;
  const resolvedRingWidth = ringWidth ?? theme.layout.strokeBase;
  const clampedIntensity = clamp013(intensity);
  const labeledBoxes = activeBoxes.filter((b) => Boolean(b.label));
  return /* @__PURE__ */ jsxs2(
    "div",
    {
      style: {
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex,
        opacity: fadeOpacity,
        ...style
      },
      children: [
        /* @__PURE__ */ jsxs2(
          "svg",
          {
            width: "100%",
            height: "100%",
            viewBox: `0 0 ${canvasWidth} ${canvasHeight}`,
            preserveAspectRatio: "none",
            "aria-hidden": "true",
            style: {
              position: "absolute",
              inset: 0,
              pointerEvents: "none"
            },
            children: [
              /* @__PURE__ */ jsxs2("defs", { children: [
                useFilterBlur && /* @__PURE__ */ jsx7("filter", { id: blurId, x: "-30%", y: "-30%", width: "160%", height: "160%", children: /* @__PURE__ */ jsx7("feGaussianBlur", { stdDeviation: effectiveBlurStdDev }) }),
                useGradientFeather && activeBoxes.map((box, idx) => {
                  const r = Math.max(box.width, box.height) / 2;
                  const outerR = Math.max(1, r + featherPx * 0.65);
                  const innerR = Math.max(0, r - featherPx * 0.5);
                  const innerPct = `${(innerR / outerR * 100).toFixed(2)}%`;
                  return /* @__PURE__ */ jsxs2(
                    "radialGradient",
                    {
                      id: `${gradBaseId}-${idx}`,
                      cx: "50%",
                      cy: "50%",
                      r: "50%",
                      children: [
                        /* @__PURE__ */ jsx7("stop", { offset: "0%", stopColor: "black", stopOpacity: 1 }),
                        /* @__PURE__ */ jsx7("stop", { offset: innerPct, stopColor: "black", stopOpacity: 1 }),
                        /* @__PURE__ */ jsx7("stop", { offset: "100%", stopColor: "black", stopOpacity: 0 })
                      ]
                    },
                    `grad-${idx}`
                  );
                }),
                /* @__PURE__ */ jsxs2("mask", { id: maskId, children: [
                  /* @__PURE__ */ jsx7(
                    "rect",
                    {
                      x: 0,
                      y: 0,
                      width: canvasWidth,
                      height: canvasHeight,
                      fill: "white"
                    }
                  ),
                  activeBoxes.map((box, idx) => {
                    const xPos = box.cx - box.width / 2;
                    const yPos = box.cy - box.height / 2;
                    const circleRadius = Math.max(box.width, box.height) / 2;
                    const rectRadius = box.shape === "pill" ? Math.min(box.width, box.height) / 2 : Math.min(
                      box.borderRadius,
                      box.width / 2,
                      box.height / 2
                    );
                    if (box.shape === "circle") {
                      const gradRadius = useGradientFeather ? circleRadius + featherPx * 0.65 : circleRadius;
                      return /* @__PURE__ */ jsx7(
                        "circle",
                        {
                          cx: box.cx,
                          cy: box.cy,
                          r: gradRadius,
                          fill: useGradientFeather ? `url(#${gradBaseId}-${idx})` : "black",
                          filter: useFilterBlur ? `url(#${blurId})` : void 0
                        },
                        `cutout-${idx}`
                      );
                    }
                    return /* @__PURE__ */ jsx7(
                      "rect",
                      {
                        x: xPos,
                        y: yPos,
                        width: box.width,
                        height: box.height,
                        rx: rectRadius,
                        ry: rectRadius,
                        fill: "black",
                        filter: useFilterBlur ? `url(#${blurId})` : void 0
                      },
                      `cutout-${idx}`
                    );
                  })
                ] })
              ] }),
              /* @__PURE__ */ jsx7(
                "rect",
                {
                  x: 0,
                  y: 0,
                  width: canvasWidth,
                  height: canvasHeight,
                  fill: resolvedDimColor,
                  fillOpacity: dimOpacity * clampedIntensity,
                  mask: `url(#${maskId})`
                }
              ),
              showRing && activeBoxes.map((box, idx) => {
                const xPos = box.cx - box.width / 2;
                const yPos = box.cy - box.height / 2;
                const circleRadius = Math.max(box.width, box.height) / 2;
                const rectRadius = box.shape === "pill" ? Math.min(box.width, box.height) / 2 : Math.min(box.borderRadius, box.width / 2, box.height / 2);
                return box.shape === "circle" ? /* @__PURE__ */ jsx7(
                  "circle",
                  {
                    cx: box.cx,
                    cy: box.cy,
                    r: circleRadius,
                    fill: "none",
                    stroke: resolvedRingColor,
                    strokeWidth: resolvedRingWidth,
                    strokeOpacity: 0.9 * clampedIntensity
                  },
                  `ring-${idx}`
                ) : /* @__PURE__ */ jsx7(
                  "rect",
                  {
                    x: xPos,
                    y: yPos,
                    width: box.width,
                    height: box.height,
                    rx: rectRadius,
                    ry: rectRadius,
                    fill: "none",
                    stroke: resolvedRingColor,
                    strokeWidth: resolvedRingWidth,
                    strokeOpacity: 0.9 * clampedIntensity
                  },
                  `ring-${idx}`
                );
              })
            ]
          }
        ),
        labeledBoxes.map((box, idx) => {
          const label = box.label;
          const placement = label.placement ?? "top";
          const leftPct = box.cx / Math.max(1, canvasWidth) * 100;
          const edgeY = placement === "bottom" ? box.cy + box.height / 2 + 14 : box.cy - box.height / 2 - 14;
          const topPct = edgeY / Math.max(1, canvasHeight) * 100;
          const badgeBg = label.backgroundColor ?? resolvedRingColor;
          const badgeText = label.color ?? pickReadableTextColor(badgeBg);
          return /* @__PURE__ */ jsxs2(
            "div",
            {
              style: {
                position: "absolute",
                left: `${leftPct.toFixed(3)}%`,
                top: `${topPct.toFixed(3)}%`,
                transform: placement === "bottom" ? "translate(-50%, 0%)" : "translate(-50%, -100%)",
                backgroundColor: badgeBg,
                color: badgeText,
                borderRadius: theme.layout.radiusMd,
                padding: "8px 16px",
                fontSize: label.fontSize ?? theme.typography.labelSize,
                fontWeight: 600,
                fontFamily: theme.typography.fontFamily,
                boxShadow: theme.effects?.elevationShadows?.sm,
                whiteSpace: "nowrap",
                display: "inline-flex",
                alignItems: "center",
                gap: 8
              },
              children: [
                label.text && /* @__PURE__ */ jsx7("span", { children: label.text }),
                label.latex && /* @__PURE__ */ jsx7(
                  Latex,
                  {
                    latex: label.latex,
                    color: badgeText,
                    fontSize: label.fontSize ?? theme.typography.labelSize
                  }
                )
              ]
            },
            `spotlight-label-${idx}`
          );
        })
      ]
    }
  );
};

// src/libs/core/effects/attention/HighlighterSweep.tsx
import { random } from "remotion";

// src/libs/core/runtime/SeedContext.tsx
import { createContext as createContext6, useContext as useContext7, useMemo as useMemo6 } from "react";
import { jsx as jsx8 } from "react/jsx-runtime";
var SeedContext = createContext6(null);
function useDeterministicSeed(explicitSeed, scopePrefix = "fx") {
  const ctx = useContext7(SeedContext);
  const instanceToken = useSvgId(scopePrefix);
  if (explicitSeed !== void 0) {
    return ctx ? `${ctx.seed}:${explicitSeed}` : explicitSeed;
  }
  return ctx ? `${ctx.seed}:${instanceToken}` : instanceToken;
}

// src/libs/core/effects/attention/HighlighterSweep.tsx
import { Fragment, jsx as jsx9, jsxs as jsxs3 } from "react/jsx-runtime";
var clamp014 = (v) => Math.max(0, Math.min(1, v));
var buildWavePath = (yBase, amplitude, cycles) => {
  const segments = Math.max(4, Math.round(cycles * 2));
  const step = 96 / segments;
  let d = `M 2 ${yBase.toFixed(2)}`;
  for (let i = 0; i < segments; i++) {
    const xStart = 2 + i * step;
    const xMid = xStart + step * 0.5;
    const xEnd = xStart + step;
    const yCtrl = i % 2 === 0 ? yBase - amplitude : yBase + amplitude;
    d += ` Q ${xMid.toFixed(2)} ${yCtrl.toFixed(2)} ${xEnd.toFixed(2)} ${yBase.toFixed(2)}`;
  }
  return d;
};
var HighlighterSweep = ({
  children,
  variant = "underline",
  color,
  strokeWidth,
  organicRoughness = 0.35,
  padding = 6,
  delayFrames,
  delaySec,
  durationFrames = 20,
  durationSec,
  easing = "editorialOut",
  rateFunction,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  exit,
  exitEasing,
  intensity = 1,
  staticBehavior,
  disabled = false,
  seed,
  style
}) => {
  const theme = useVideoTheme();
  const resolvedSeed = useDeterministicSeed(seed, "highlighter");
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
  if (disabled) {
    return /* @__PURE__ */ jsx9("span", { style: { display: "inline-flex", alignItems: "center", ...style }, children });
  }
  const clampedProgress = clamp014(progress);
  const clampedIntensity = clamp014(intensity);
  const roughness = clamp014(organicRoughness);
  const j1 = (random(`${resolvedSeed}-1`) - 0.5) * 8 * roughness;
  const j2 = (random(`${resolvedSeed}-2`) - 0.5) * 8 * roughness;
  const j3 = (random(`${resolvedSeed}-3`) - 0.5) * 6 * roughness;
  const j4 = (random(`${resolvedSeed}-4`) - 0.5) * 6 * roughness;
  if (variant === "marker") {
    const markerBg = color ?? theme.effects?.highlightMarker ?? "rgba(251, 191, 36, 0.34)";
    const hiddenRightPct = ((1 - clampedProgress) * 100).toFixed(2);
    const tiltDeg = (-1.1 + j3 * 0.15).toFixed(2);
    return /* @__PURE__ */ jsxs3(
      "span",
      {
        style: {
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          paddingInline: Math.max(4, padding * 0.8),
          ...style
        },
        children: [
          /* @__PURE__ */ jsx9(
            "span",
            {
              "aria-hidden": "true",
              style: {
                position: "absolute",
                inset: `${Math.round(-padding * 0.25)}px 0px`,
                backgroundColor: markerBg,
                borderRadius: theme.layout.radiusSm,
                transform: `rotate(${tiltDeg}deg)`,
                clipPath: `inset(0% ${hiddenRightPct}% 0% 0%)`,
                opacity: clampedProgress > 2e-3 ? clampedIntensity : 0,
                mixBlendMode: theme.mode === "light" ? "multiply" : "normal",
                pointerEvents: "none",
                zIndex: 0
              }
            }
          ),
          /* @__PURE__ */ jsx9("span", { style: { position: "relative", zIndex: 1 }, children })
        ]
      }
    );
  }
  const defaultColor = variant === "cross" || variant === "strikethrough" ? theme.colors.danger : theme.effects?.highlightStroke ?? theme.colors.warning;
  const strokeColor = color ?? defaultColor;
  const resolvedStrokeWidth = strokeWidth ?? theme.layout.strokeBold;
  const underlinePath = `M 2 ${(94 + j1 * 0.4).toFixed(2)} Q 50 ${(88 + j2).toFixed(2)} 98 ${(93 + j3 * 0.4).toFixed(2)}`;
  const doubleLine1 = `M 2 ${(89 + j1 * 0.3).toFixed(2)} Q 50 ${(85 + j2 * 0.5).toFixed(2)} 98 ${(88 + j3 * 0.3).toFixed(2)}`;
  const doubleLine2 = `M 4 ${(98 + j4 * 0.3).toFixed(2)} Q 52 ${(94 + j1 * 0.4).toFixed(2)} 96 ${(97 + j2 * 0.3).toFixed(2)}`;
  const circlePath = `M ${(18 + j1 * 0.35).toFixed(2)} ${(17 + j2 * 0.35).toFixed(2)} C 52 ${(4 + j3 * 0.5).toFixed(2)}, 98 ${(17 + j4 * 0.5).toFixed(2)}, 96 ${(51 + j1 * 0.35).toFixed(2)} C 94 ${(86 + j2 * 0.5).toFixed(2)}, 45 ${(97 + j3 * 0.5).toFixed(2)}, 6 ${(82 + j4 * 0.5).toFixed(2)} C 0 ${(50 + j1 * 0.5).toFixed(2)}, 9 ${(15 + j2 * 0.5).toFixed(2)}, ${(31 + j3 * 0.4).toFixed(2)} ${(13 + j4 * 0.3).toFixed(2)}`;
  const bracketLeft = `M 14 6 L 3 6 L 3 94 L 14 94`;
  const bracketRight = `M 86 6 L 97 6 L 97 94 L 86 94`;
  const strikePath = `M 2 ${(53 + j1 * 0.4).toFixed(2)} Q 50 ${(47 + j2 * 0.5).toFixed(2)} 98 ${(50 + j3 * 0.4).toFixed(2)}`;
  const crossLine1 = `M ${(6 + j1 * 0.3).toFixed(2)} ${(10 + j2 * 0.3).toFixed(2)} Q 50 ${(49 + j3 * 0.4).toFixed(2)} ${(94 + j4 * 0.3).toFixed(2)} ${(90 + j1 * 0.3).toFixed(2)}`;
  const crossLine2 = `M ${(94 + j2 * 0.3).toFixed(2)} ${(10 + j3 * 0.3).toFixed(2)} Q 50 ${(51 + j4 * 0.4).toFixed(2)} ${(6 + j1 * 0.3).toFixed(2)} ${(90 + j2 * 0.3).toFixed(2)}`;
  const boxPath = `M ${(4 + j1 * 0.25).toFixed(2)} ${(7 + j2 * 0.25).toFixed(2)} L ${(96 + j3 * 0.25).toFixed(2)} ${(6 + j4 * 0.25).toFixed(2)} L ${(97 + j1 * 0.25).toFixed(2)} ${(94 + j2 * 0.25).toFixed(2)} L ${(3 + j3 * 0.25).toFixed(2)} ${(93 + j4 * 0.25).toFixed(2)} Z`;
  const wavePath = buildWavePath(91 + j1 * 0.2, 5.5, 4);
  const isDualStroke = variant === "double-underline" || variant === "bracket" || variant === "cross";
  const p1 = isDualStroke ? clamp014(clampedProgress / (variant === "cross" ? 0.55 : 0.65)) : clampedProgress;
  const p2 = isDualStroke ? clamp014(
    (clampedProgress - (variant === "cross" ? 0.42 : 0.35)) / (variant === "cross" ? 0.58 : 0.65)
  ) : clampedProgress;
  return /* @__PURE__ */ jsxs3(
    "span",
    {
      style: {
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        ...style
      },
      children: [
        /* @__PURE__ */ jsx9("span", { style: { position: "relative", zIndex: 1 }, children }),
        /* @__PURE__ */ jsxs3(
          "svg",
          {
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            "aria-hidden": "true",
            style: {
              position: "absolute",
              left: -padding,
              top: -padding,
              width: `calc(100% + ${padding * 2}px)`,
              height: `calc(100% + ${padding * 2}px)`,
              overflow: "visible",
              pointerEvents: "none",
              zIndex: 2
            },
            children: [
              variant === "underline" && /* @__PURE__ */ jsx9(
                "path",
                {
                  d: underlinePath,
                  fill: "none",
                  stroke: strokeColor,
                  strokeWidth: resolvedStrokeWidth,
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  vectorEffect: "non-scaling-stroke",
                  pathLength: 1,
                  strokeDasharray: 1,
                  strokeDashoffset: 1 - p1,
                  strokeOpacity: p1 > 2e-3 ? clampedIntensity : 0
                }
              ),
              variant === "double-underline" && /* @__PURE__ */ jsxs3(Fragment, { children: [
                /* @__PURE__ */ jsx9(
                  "path",
                  {
                    d: doubleLine1,
                    fill: "none",
                    stroke: strokeColor,
                    strokeWidth: Math.max(2, resolvedStrokeWidth * 0.8),
                    strokeLinecap: "round",
                    vectorEffect: "non-scaling-stroke",
                    pathLength: 1,
                    strokeDasharray: 1,
                    strokeDashoffset: 1 - p1,
                    strokeOpacity: p1 > 2e-3 ? clampedIntensity : 0
                  }
                ),
                /* @__PURE__ */ jsx9(
                  "path",
                  {
                    d: doubleLine2,
                    fill: "none",
                    stroke: strokeColor,
                    strokeWidth: Math.max(2, resolvedStrokeWidth * 0.8),
                    strokeLinecap: "round",
                    vectorEffect: "non-scaling-stroke",
                    pathLength: 1,
                    strokeDasharray: 1,
                    strokeDashoffset: 1 - p2,
                    strokeOpacity: p2 > 2e-3 ? clampedIntensity : 0
                  }
                )
              ] }),
              variant === "circle" && /* @__PURE__ */ jsx9(
                "path",
                {
                  d: circlePath,
                  fill: "none",
                  stroke: strokeColor,
                  strokeWidth: resolvedStrokeWidth,
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  vectorEffect: "non-scaling-stroke",
                  pathLength: 1,
                  strokeDasharray: 1,
                  strokeDashoffset: 1 - p1,
                  strokeOpacity: p1 > 2e-3 ? clampedIntensity : 0
                }
              ),
              variant === "bracket" && /* @__PURE__ */ jsxs3(Fragment, { children: [
                /* @__PURE__ */ jsx9(
                  "path",
                  {
                    d: bracketLeft,
                    fill: "none",
                    stroke: strokeColor,
                    strokeWidth: resolvedStrokeWidth,
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    vectorEffect: "non-scaling-stroke",
                    pathLength: 1,
                    strokeDasharray: 1,
                    strokeDashoffset: 1 - p1,
                    strokeOpacity: p1 > 2e-3 ? clampedIntensity : 0
                  }
                ),
                /* @__PURE__ */ jsx9(
                  "path",
                  {
                    d: bracketRight,
                    fill: "none",
                    stroke: strokeColor,
                    strokeWidth: resolvedStrokeWidth,
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    vectorEffect: "non-scaling-stroke",
                    pathLength: 1,
                    strokeDasharray: 1,
                    strokeDashoffset: 1 - p2,
                    strokeOpacity: p2 > 2e-3 ? clampedIntensity : 0
                  }
                )
              ] }),
              variant === "strikethrough" && /* @__PURE__ */ jsx9(
                "path",
                {
                  d: strikePath,
                  fill: "none",
                  stroke: strokeColor,
                  strokeWidth: resolvedStrokeWidth,
                  strokeLinecap: "round",
                  vectorEffect: "non-scaling-stroke",
                  pathLength: 1,
                  strokeDasharray: 1,
                  strokeDashoffset: 1 - p1,
                  strokeOpacity: p1 > 2e-3 ? clampedIntensity : 0
                }
              ),
              variant === "cross" && /* @__PURE__ */ jsxs3(Fragment, { children: [
                /* @__PURE__ */ jsx9(
                  "path",
                  {
                    d: crossLine1,
                    fill: "none",
                    stroke: strokeColor,
                    strokeWidth: resolvedStrokeWidth,
                    strokeLinecap: "round",
                    vectorEffect: "non-scaling-stroke",
                    pathLength: 1,
                    strokeDasharray: 1,
                    strokeDashoffset: 1 - p1,
                    strokeOpacity: p1 > 2e-3 ? clampedIntensity : 0
                  }
                ),
                /* @__PURE__ */ jsx9(
                  "path",
                  {
                    d: crossLine2,
                    fill: "none",
                    stroke: strokeColor,
                    strokeWidth: resolvedStrokeWidth,
                    strokeLinecap: "round",
                    vectorEffect: "non-scaling-stroke",
                    pathLength: 1,
                    strokeDasharray: 1,
                    strokeDashoffset: 1 - p2,
                    strokeOpacity: p2 > 2e-3 ? clampedIntensity : 0
                  }
                )
              ] }),
              variant === "box" && /* @__PURE__ */ jsx9(
                "path",
                {
                  d: boxPath,
                  fill: "none",
                  stroke: strokeColor,
                  strokeWidth: resolvedStrokeWidth,
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  vectorEffect: "non-scaling-stroke",
                  pathLength: 1,
                  strokeDasharray: 1,
                  strokeDashoffset: 1 - p1,
                  strokeOpacity: p1 > 2e-3 ? clampedIntensity : 0
                }
              ),
              variant === "underline-wave" && /* @__PURE__ */ jsx9(
                "path",
                {
                  d: wavePath,
                  fill: "none",
                  stroke: strokeColor,
                  strokeWidth: Math.max(2, resolvedStrokeWidth * 0.85),
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  vectorEffect: "non-scaling-stroke",
                  pathLength: 1,
                  strokeDasharray: 1,
                  strokeDashoffset: 1 - p1,
                  strokeOpacity: p1 > 2e-3 ? clampedIntensity : 0
                }
              )
            ]
          }
        )
      ]
    }
  );
};

// src/libs/core/effects/attention/PulseWave.tsx
import { jsx as jsx10, jsxs as jsxs4 } from "react/jsx-runtime";
var clamp015 = (v) => Math.max(0, Math.min(1, v));
var SvgPulseWave = ({
  cx,
  cy,
  rings = 3,
  minRadius = 8,
  maxRadius = 64,
  shape = "circle",
  boxWidth,
  boxHeight,
  borderRadius = 14,
  color,
  strokeWidth = 3,
  fillCenterDot = true,
  centerDotRadius = 5,
  mode = "loop",
  easing = "easeOutCubic",
  delayFrames,
  delaySec,
  periodFrames,
  periodSec,
  durationFrames,
  durationSec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  style
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const { fps, isStatic, hasExplicitFrame } = useSafeVideoConfig();
  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;
  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const resolvedPeriod = resolveTimingFrames({
    frames: periodFrames,
    seconds: periodSec,
    fps,
    fallbackFrames: 60
  });
  const resolvedDuration = resolveTimingFrames({
    frames: durationFrames,
    seconds: durationSec,
    fps,
    fallbackFrames: 45
  });
  if (disabled) {
    return null;
  }
  const resolvedColor = color ?? theme.colors.accent;
  const clampedIntensity = clamp015(intensity);
  const maxRings = resolvedQuality === "fast" ? 2 : 5;
  const ringCount = Math.max(1, Math.min(maxRings, Math.round(rings)));
  const localFrame = frame - resolvedDelay;
  if (isStatic && !hasExplicitFrame) {
    if (resolvedStaticBehavior !== "final") {
      return null;
    }
  } else if (localFrame < 0) {
    return null;
  }
  const ringIndices = Array.from({ length: ringCount }, (_, i) => i);
  const safePeriod = Math.max(1, resolvedPeriod);
  const safeDuration = Math.max(1, resolvedDuration);
  const freezeOscillation = isStatic && !hasExplicitFrame || capabilities.reducedMotion;
  const baseW = boxWidth ?? minRadius * 2;
  const baseH = boxHeight ?? minRadius * 2;
  const radialGrow = Math.max(0, maxRadius - minRadius);
  return /* @__PURE__ */ jsxs4("g", { pointerEvents: "none", style, children: [
    ringIndices.map((idx) => {
      let u = 0;
      if (freezeOscillation) {
        u = (0.22 + idx / ringCount) % 1;
      } else if (mode === "loop") {
        u = (localFrame / safePeriod + idx / ringCount) % 1;
      } else {
        const stagger = idx * 0.18;
        const totalRatio = localFrame / safeDuration;
        u = clamp015((totalRatio - stagger) / Math.max(0.25, 1 - stagger));
        if (totalRatio < stagger || u >= 1) {
          return null;
        }
      }
      const eased = applyEasing(u, easing);
      const radius = minRadius + radialGrow * eased;
      const opacity = Math.pow(1 - u, 1.8) * 0.85 * clampedIntensity;
      const width = Math.max(0.75, strokeWidth * (1 - 0.7 * u));
      if (opacity <= 5e-3) {
        return null;
      }
      if (shape === "rect" || shape === "pill") {
        const w = baseW + radialGrow * 2 * eased;
        const h = baseH + radialGrow * 2 * eased;
        const rx = shape === "pill" ? Math.min(w, h) / 2 : Math.min(Math.min(w, h) / 2, borderRadius + radialGrow * 0.5 * eased);
        return /* @__PURE__ */ jsx10(
          "rect",
          {
            x: cx - w / 2,
            y: cy - h / 2,
            width: w,
            height: h,
            rx,
            ry: rx,
            fill: "none",
            stroke: resolvedColor,
            strokeWidth: width,
            strokeOpacity: opacity
          },
          `pulse-ring-${idx}`
        );
      }
      return /* @__PURE__ */ jsx10(
        "circle",
        {
          cx,
          cy,
          r: radius,
          fill: "none",
          stroke: resolvedColor,
          strokeWidth: width,
          strokeOpacity: opacity
        },
        `pulse-ring-${idx}`
      );
    }),
    shape === "crosshair" && /* @__PURE__ */ jsxs4(
      "g",
      {
        stroke: resolvedColor,
        strokeWidth: Math.max(1.5, strokeWidth * 0.75),
        strokeLinecap: "round",
        strokeOpacity: 0.85 * clampedIntensity,
        children: [
          /* @__PURE__ */ jsx10("line", { x1: cx - maxRadius * 0.9, y1: cy, x2: cx - minRadius * 0.9, y2: cy }),
          /* @__PURE__ */ jsx10("line", { x1: cx + minRadius * 0.9, y1: cy, x2: cx + maxRadius * 0.9, y2: cy }),
          /* @__PURE__ */ jsx10("line", { x1: cx, y1: cy - maxRadius * 0.9, x2: cx, y2: cy - minRadius * 0.9 }),
          /* @__PURE__ */ jsx10("line", { x1: cx, y1: cy + minRadius * 0.9, x2: cx, y2: cy + maxRadius * 0.9 })
        ]
      }
    ),
    fillCenterDot && shape !== "rect" && shape !== "pill" && /* @__PURE__ */ jsx10(
      "circle",
      {
        cx,
        cy,
        r: centerDotRadius,
        fill: resolvedColor,
        fillOpacity: 0.95 * clampedIntensity
      }
    )
  ] });
};
var PulseWave = ({
  children,
  cx = "50%",
  cy = "50%",
  size,
  maxRadius = 64,
  shape = "circle",
  boxWidth,
  boxHeight,
  style,
  ...svgProps
}) => {
  const boxSizeW = size ?? (shape === "rect" || shape === "pill" ? Math.max(boxWidth ?? maxRadius * 2, maxRadius * 2) + 24 : maxRadius * 2 + 16);
  const boxSizeH = size ?? (shape === "rect" || shape === "pill" ? Math.max(boxHeight ?? maxRadius * 2, maxRadius * 2) + 24 : maxRadius * 2 + 16);
  if (children) {
    return /* @__PURE__ */ jsxs4(
      "div",
      {
        style: {
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          ...style
        },
        children: [
          /* @__PURE__ */ jsx10(
            "svg",
            {
              width: boxSizeW,
              height: boxSizeH,
              viewBox: `0 0 ${boxSizeW} ${boxSizeH}`,
              "aria-hidden": "true",
              style: {
                position: "absolute",
                left: cx,
                top: cy,
                transform: "translate(-50%, -50%)",
                overflow: "visible",
                pointerEvents: "none",
                zIndex: 0
              },
              children: /* @__PURE__ */ jsx10(
                SvgPulseWave,
                {
                  cx: boxSizeW / 2,
                  cy: boxSizeH / 2,
                  maxRadius,
                  shape,
                  boxWidth,
                  boxHeight,
                  ...svgProps
                }
              )
            }
          ),
          /* @__PURE__ */ jsx10("div", { style: { position: "relative", zIndex: 1 }, children })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsx10(
    "svg",
    {
      width: boxSizeW,
      height: boxSizeH,
      viewBox: `0 0 ${boxSizeW} ${boxSizeH}`,
      "aria-hidden": "true",
      style: {
        overflow: "visible",
        pointerEvents: "none",
        ...style
      },
      children: /* @__PURE__ */ jsx10(
        SvgPulseWave,
        {
          cx: boxSizeW / 2,
          cy: boxSizeH / 2,
          maxRadius,
          shape,
          boxWidth,
          boxHeight,
          ...svgProps
        }
      )
    }
  );
};

// src/libs/core/effects/opticsMath.ts
function computeElbowCalloutPath({
  anchorX,
  anchorY,
  labelX,
  labelY,
  routing = "elbow-45",
  cornerRadius = 8
}) {
  const dx = labelX - anchorX;
  const dy = labelY - anchorY;
  const isRightward = dx >= 0;
  const sx = isRightward ? 1 : -1;
  const sy = dy >= 0 ? 1 : -1;
  const absDx = Math.abs(dx);
  const absDy = Math.abs(dy);
  if (routing === "straight" || absDx < 1 && absDy < 1) {
    const pathD2 = `M ${anchorX.toFixed(2)} ${anchorY.toFixed(2)} L ${labelX.toFixed(2)} ${labelY.toFixed(2)}`;
    return {
      pathD: pathD2,
      elbowPoints: [
        { x: anchorX, y: anchorY },
        { x: labelX, y: labelY }
      ],
      endX: labelX,
      endY: labelY,
      isRightward,
      textAlign: isRightward ? "left" : "right"
    };
  }
  if (routing === "orthogonal") {
    if (absDy < 2) {
      const pathD3 = `M ${anchorX.toFixed(2)} ${anchorY.toFixed(2)} L ${labelX.toFixed(2)} ${labelY.toFixed(2)}`;
      return {
        pathD: pathD3,
        elbowPoints: [
          { x: anchorX, y: anchorY },
          { x: labelX, y: labelY }
        ],
        endX: labelX,
        endY: labelY,
        isRightward,
        textAlign: isRightward ? "left" : "right"
      };
    }
    const midX = anchorX + dx * 0.45;
    const r2 = Math.max(
      0,
      Math.min(cornerRadius, absDy * 0.45, Math.abs(midX - anchorX) * 0.8, Math.abs(labelX - midX) * 0.8)
    );
    let pathD2;
    if (r2 > 0.5) {
      const p1x = midX - sx * r2;
      const p2y = anchorY + sy * r2;
      const p3y = labelY - sy * r2;
      const p4x = midX + sx * r2;
      pathD2 = [
        `M ${anchorX.toFixed(2)} ${anchorY.toFixed(2)}`,
        `L ${p1x.toFixed(2)} ${anchorY.toFixed(2)}`,
        `Q ${midX.toFixed(2)} ${anchorY.toFixed(2)} ${midX.toFixed(2)} ${p2y.toFixed(2)}`,
        `L ${midX.toFixed(2)} ${p3y.toFixed(2)}`,
        `Q ${midX.toFixed(2)} ${labelY.toFixed(2)} ${p4x.toFixed(2)} ${labelY.toFixed(2)}`,
        `L ${labelX.toFixed(2)} ${labelY.toFixed(2)}`
      ].join(" ");
    } else {
      pathD2 = [
        `M ${anchorX.toFixed(2)} ${anchorY.toFixed(2)}`,
        `L ${midX.toFixed(2)} ${anchorY.toFixed(2)}`,
        `L ${midX.toFixed(2)} ${labelY.toFixed(2)}`,
        `L ${labelX.toFixed(2)} ${labelY.toFixed(2)}`
      ].join(" ");
    }
    return {
      pathD: pathD2,
      elbowPoints: [
        { x: anchorX, y: anchorY },
        { x: midX, y: anchorY },
        { x: midX, y: labelY },
        { x: labelX, y: labelY }
      ],
      endX: labelX,
      endY: labelY,
      isRightward,
      textAlign: isRightward ? "left" : "right"
    };
  }
  const diagReach = Math.min(absDy, absDx * 0.65);
  const kx = anchorX + sx * diagReach;
  const ky = anchorY + sy * diagReach;
  if (absDy < 2 || absDx < 2) {
    const pathD2 = `M ${anchorX.toFixed(2)} ${anchorY.toFixed(2)} L ${labelX.toFixed(2)} ${labelY.toFixed(2)}`;
    return {
      pathD: pathD2,
      elbowPoints: [
        { x: anchorX, y: anchorY },
        { x: labelX, y: labelY }
      ],
      endX: labelX,
      endY: labelY,
      isRightward,
      textAlign: isRightward ? "left" : "right"
    };
  }
  const r = Math.max(0, Math.min(cornerRadius * 0.8, diagReach * 0.35, Math.abs(labelX - kx) * 0.45));
  let pathD;
  if (r > 0.5 && Math.abs(ky - labelY) < 0.5) {
    const len = Math.hypot(kx - anchorX, ky - anchorY) || 1;
    const ux = (kx - anchorX) / len;
    const uy = (ky - anchorY) / len;
    const preX = kx - ux * r;
    const preY = ky - uy * r;
    const postX = kx + sx * r;
    pathD = [
      `M ${anchorX.toFixed(2)} ${anchorY.toFixed(2)}`,
      `L ${preX.toFixed(2)} ${preY.toFixed(2)}`,
      `Q ${kx.toFixed(2)} ${ky.toFixed(2)} ${postX.toFixed(2)} ${labelY.toFixed(2)}`,
      `L ${labelX.toFixed(2)} ${labelY.toFixed(2)}`
    ].join(" ");
  } else {
    pathD = [
      `M ${anchorX.toFixed(2)} ${anchorY.toFixed(2)}`,
      `L ${kx.toFixed(2)} ${ky.toFixed(2)}`,
      `L ${labelX.toFixed(2)} ${labelY.toFixed(2)}`
    ].join(" ");
  }
  return {
    pathD,
    elbowPoints: [
      { x: anchorX, y: anchorY },
      { x: kx, y: ky },
      { x: labelX, y: labelY }
    ],
    endX: labelX,
    endY: labelY,
    isRightward,
    textAlign: isRightward ? "left" : "right"
  };
}
function resolveAutoCalloutLabelPoint({
  anchorX,
  anchorY,
  placement = "auto",
  distancePx = 92,
  boundsWidth = 1920,
  boundsHeight = 1080
}) {
  let effective;
  if (placement === "auto") {
    const rightSpace = boundsWidth - anchorX;
    const topSpace = anchorY;
    const preferRight = rightSpace >= anchorX * 0.85;
    const preferTop = topSpace >= boundsHeight * 0.28;
    if (preferRight && preferTop) {
      effective = "top-right";
    } else if (!preferRight && preferTop) {
      effective = "top-left";
    } else if (preferRight) {
      effective = "bottom-right";
    } else {
      effective = "bottom-left";
    }
  } else {
    effective = placement;
  }
  const dx = distancePx;
  const dy = Math.round(distancePx * 0.68);
  switch (effective) {
    case "top-right":
      return { x: anchorX + dx, y: anchorY - dy, resolvedPlacement: effective };
    case "top-left":
      return { x: anchorX - dx, y: anchorY - dy, resolvedPlacement: effective };
    case "bottom-right":
      return { x: anchorX + dx, y: anchorY + dy, resolvedPlacement: effective };
    case "bottom-left":
      return { x: anchorX - dx, y: anchorY + dy, resolvedPlacement: effective };
    case "right":
      return { x: anchorX + dx, y: anchorY, resolvedPlacement: effective };
    case "left":
      return { x: anchorX - dx, y: anchorY, resolvedPlacement: effective };
  }
}
function relaxVerticalCalloutPositions(items, options = {}) {
  const {
    minGapPx = 44,
    minY = -Infinity,
    maxY = Infinity
  } = options;
  const safeGap = Math.max(0, minGapPx);
  const resolvedMap = /* @__PURE__ */ new Map();
  const sides = ["left", "right"];
  for (const side of sides) {
    const group = items.filter((item) => (item.side ?? "right") === side).map((item, idx) => ({ item, idx })).sort((a, b) => a.item.y - b.item.y || a.idx - b.idx);
    if (group.length === 0) {
      continue;
    }
    const ys = group.map(({ item }) => Math.max(minY, Math.min(maxY, item.y)));
    for (let i = 1; i < ys.length; i++) {
      if (ys[i] - ys[i - 1] < safeGap) {
        ys[i] = ys[i - 1] + safeGap;
      }
    }
    if (Number.isFinite(maxY) && ys[ys.length - 1] > maxY) {
      ys[ys.length - 1] = maxY;
      for (let i = ys.length - 2; i >= 0; i--) {
        if (ys[i + 1] - ys[i] < safeGap) {
          ys[i] = ys[i + 1] - safeGap;
        }
      }
      if (Number.isFinite(minY) && ys[0] < minY) {
        ys[0] = minY;
        for (let i = 1; i < ys.length; i++) {
          ys[i] = Math.min(maxY, Math.max(ys[i], ys[i - 1] + safeGap));
        }
      }
    }
    group.forEach(({ item }, i) => {
      resolvedMap.set(item.id, ys[i]);
    });
  }
  return items.map((item) => ({
    ...item,
    relaxedY: resolvedMap.get(item.id) ?? item.y
  }));
}
function computeParallaxLayerTransform({
  z,
  perspectivePx = 1200,
  cameraOffsetX = 0,
  cameraOffsetY = 0,
  preserveSize = true
}) {
  const safeF = Math.max(100, perspectivePx);
  const clampedZ = Math.min(z, safeF * 0.75);
  const gain = safeF / (safeF - clampedZ);
  return {
    scale: preserveSize ? 1 : gain,
    parallaxGain: gain,
    translateX: cameraOffsetX * gain,
    translateY: cameraOffsetY * gain
  };
}
function computeDofBlurPx(z, focusZ = 0, dofScale = 450, deadzone = 0.25, maxBlurPx = 8) {
  const delta = Math.abs(z - focusZ) / Math.max(1, dofScale);
  return Math.min(maxBlurPx, maxBlurPx * Math.max(0, delta - deadzone));
}
function computeFresnelSheenParams(rotateXDeg, rotateYDeg, shininess = 18) {
  const rx = rotateXDeg * Math.PI / 180;
  const ry = rotateYDeg * Math.PI / 180;
  const nx = -Math.sin(ry);
  const ny = Math.sin(rx);
  const nz = Math.cos(rx) * Math.cos(ry);
  const nLen = Math.hypot(nx, ny, nz) || 1;
  const unx = nx / nLen;
  const uny = ny / nLen;
  const unz = nz / nLen;
  const hx = -0.52;
  const hy = -0.52;
  const hz = 1.68;
  const hLen = Math.hypot(hx, hy, hz) || 1;
  const nDotH = Math.max(0, (unx * hx + uny * hy + unz * hz) / hLen);
  const nDotV = Math.max(0, unz);
  const f0 = 0.08;
  const fresnelRim = f0 + (1 - f0) * Math.pow(1 - nDotV, 3);
  return {
    sheenX: Math.max(5, Math.min(95, 50 - rotateYDeg * 3.2 - 8.3)),
    sheenY: Math.max(5, Math.min(95, 50 + rotateXDeg * 3.2 - 8.3)),
    specularIntensity: Math.pow(nDotH, shininess),
    fresnelRim
  };
}
function computeCameraViewportTransform({
  canvasWidth,
  canvasHeight,
  focusX,
  focusY,
  zoom,
  rotationDeg = 0,
  shakeX = 0,
  shakeY = 0
}) {
  const cx = canvasWidth / 2 + shakeX;
  const cy = canvasHeight / 2 + shakeY;
  const safeZoom = Math.max(0.1, zoom);
  return `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0) scale(${safeZoom.toFixed(4)}) rotate(${rotationDeg.toFixed(3)}deg) translate3d(${(-focusX).toFixed(2)}px, ${(-focusY).toFixed(2)}px, 0)`;
}
function evaluateCameraShake({
  elapsedSec,
  durationSec,
  amplitudePx,
  direction,
  frequencyHz = 18,
  dampingLambda = 5.2,
  phaseX = 0.4,
  phaseY = 1.9
}) {
  if (elapsedSec < 0 || durationSec <= 0 || elapsedSec >= durationSec || amplitudePx <= 0) {
    return { x: 0, y: 0 };
  }
  const ratio = elapsedSec / durationSec;
  const envelope = amplitudePx * Math.exp(-dampingLambda * ratio) * (1 - ratio);
  const wx = 2 * Math.PI * frequencyHz * elapsedSec + phaseX;
  const wy = 2 * Math.PI * (frequencyHz * 1.37) * elapsedSec + phaseY;
  if (direction) {
    const [dx, dy] = direction;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const osc = Math.sin(wx);
    return {
      x: envelope * osc * ux,
      y: envelope * osc * uy
    };
  }
  return {
    x: envelope * Math.sin(wx),
    y: envelope * Math.sin(wy)
  };
}

// src/libs/core/effects/attention/LeaderCallout.tsx
import { jsx as jsx11, jsxs as jsxs5 } from "react/jsx-runtime";
var clamp016 = (v) => Math.max(0, Math.min(1, v));
var AnchorMarkerSvg = ({
  marker,
  ax,
  ay,
  nextPoint,
  color,
  haloColor,
  strokeWidth,
  progress,
  intensity
}) => {
  if (marker === "none" || progress <= 2e-3) {
    return null;
  }
  const scale = 0.2 + 0.8 * progress;
  const opacity = progress * intensity;
  if (marker === "dot") {
    return /* @__PURE__ */ jsxs5("g", { opacity, children: [
      /* @__PURE__ */ jsx11(
        "circle",
        {
          cx: ax,
          cy: ay,
          r: Math.max(4, strokeWidth * 3.4) * scale,
          fill: color,
          fillOpacity: 0.2
        }
      ),
      /* @__PURE__ */ jsx11(
        "circle",
        {
          cx: ax,
          cy: ay,
          r: Math.max(3, strokeWidth * 1.9) * scale,
          fill: color
        }
      )
    ] });
  }
  if (marker === "ring") {
    return /* @__PURE__ */ jsx11(
      "circle",
      {
        cx: ax,
        cy: ay,
        r: Math.max(4.5, strokeWidth * 2.4) * scale,
        fill: haloColor,
        stroke: color,
        strokeWidth,
        opacity
      }
    );
  }
  if (marker === "crosshair") {
    const r = Math.max(7, strokeWidth * 3.6) * scale;
    return /* @__PURE__ */ jsxs5(
      "g",
      {
        stroke: color,
        strokeWidth: Math.max(1.5, strokeWidth * 0.85),
        strokeLinecap: "round",
        opacity,
        children: [
          /* @__PURE__ */ jsx11("line", { x1: ax - r, y1: ay, x2: ax - r * 0.35, y2: ay }),
          /* @__PURE__ */ jsx11("line", { x1: ax + r * 0.35, y1: ay, x2: ax + r, y2: ay }),
          /* @__PURE__ */ jsx11("line", { x1: ax, y1: ay - r, x2: ax, y2: ay - r * 0.35 }),
          /* @__PURE__ */ jsx11("line", { x1: ax, y1: ay + r * 0.35, x2: ax, y2: ay + r }),
          /* @__PURE__ */ jsx11("circle", { cx: ax, cy: ay, r: Math.max(2, strokeWidth * 0.9), fill: color, stroke: "none" })
        ]
      }
    );
  }
  const dx = ax - nextPoint.x;
  const dy = ay - nextPoint.y;
  const angleDeg = Math.atan2(dy, dx) * 180 / Math.PI;
  const size = Math.max(8, strokeWidth * 4.2) * scale;
  return /* @__PURE__ */ jsx11(
    "g",
    {
      transform: `translate(${ax.toFixed(2)}, ${ay.toFixed(2)}) rotate(${angleDeg.toFixed(2)})`,
      opacity,
      children: /* @__PURE__ */ jsx11(
        "path",
        {
          d: `M 0 0 L ${(-size).toFixed(2)} ${(-size * 0.45).toFixed(2)} L ${(-size * 0.72).toFixed(2)} 0 L ${(-size).toFixed(2)} ${(size * 0.45).toFixed(2)} Z`,
          fill: color
        }
      )
    }
  );
};
var SvgLeaderCallout = ({
  anchorX,
  anchorY,
  labelX,
  labelY,
  placement = "auto",
  distancePx = 92,
  routing = "elbow-45",
  cornerRadius = 8,
  marker = "dot",
  halo = true,
  haloWidth = 5,
  color,
  strokeWidth,
  latex,
  title,
  subtitle,
  children,
  lineLeadRatio = 0.55,
  badgeVariant = "solid",
  badgeWidth = 220,
  badgeHeight = 56,
  boundsWidth = 1e3,
  boundsHeight = 600,
  delayFrames,
  delaySec,
  durationFrames = 24,
  durationSec,
  easing = "editorialOut",
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  exit,
  exitEasing,
  intensity = 1,
  staticBehavior,
  disabled = false,
  style
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const { progress } = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: durationSec !== void 0 ? void 0 : durationFrames,
    durationSec,
    easing,
    outFrames,
    outSec,
    totalFrames,
    totalSec,
    exit,
    exitEasing,
    staticBehavior,
    disabled
  });
  if (disabled) {
    return null;
  }
  const resolvedColor = color ?? theme.effects?.calloutLineColor ?? theme.colors.accent;
  const resolvedHaloColor = theme.effects?.calloutHaloColor ?? theme.colors.background;
  const resolvedStroke = strokeWidth ?? theme.layout.strokeBase;
  const clampedIntensity = clamp016(intensity);
  const clampedProgress = clamp016(progress);
  if (clampedProgress <= 2e-3) {
    return null;
  }
  const autoPoint = resolveAutoCalloutLabelPoint({
    anchorX,
    anchorY,
    placement,
    distancePx,
    boundsWidth,
    boundsHeight
  });
  const endX = labelX ?? autoPoint.x;
  const endY = labelY ?? autoPoint.y;
  const route = computeElbowCalloutPath({
    anchorX,
    anchorY,
    labelX: endX,
    labelY: endY,
    routing,
    cornerRadius
  });
  const lead = Math.max(0.2, Math.min(0.88, lineLeadRatio));
  const markerProgress = capabilities.reducedMotion ? clampedProgress : clamp016(clampedProgress / 0.28);
  const lineProgress = capabilities.reducedMotion ? clampedProgress : clamp016((clampedProgress - 0.08) / lead);
  const badgeProgress = capabilities.reducedMotion ? clampedProgress : clamp016((clampedProgress - lead * 0.78) / Math.max(0.2, 1 - lead * 0.78));
  const badgeX = route.isRightward ? route.endX + 8 : route.endX - badgeWidth - 8;
  const badgeY = route.endY - badgeHeight / 2;
  const badgeSlideY = capabilities.reducedMotion ? 0 : (1 - badgeProgress) * 8;
  const cardBg = badgeVariant === "minimal" ? "none" : badgeVariant === "glass" ? theme.effects?.glassBg ?? theme.colors.surface : theme.colors.surfaceElevated;
  const cardBorder = badgeVariant === "minimal" ? "none" : resolvedColor;
  return /* @__PURE__ */ jsxs5("g", { style, children: [
    halo && /* @__PURE__ */ jsx11(
      "path",
      {
        d: route.pathD,
        fill: "none",
        stroke: resolvedHaloColor,
        strokeWidth: resolvedStroke + haloWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        pathLength: 1,
        strokeDasharray: 1,
        strokeDashoffset: 1 - lineProgress,
        strokeOpacity: lineProgress > 2e-3 ? 0.92 * clampedIntensity : 0
      }
    ),
    /* @__PURE__ */ jsx11(
      "path",
      {
        d: route.pathD,
        fill: "none",
        stroke: resolvedColor,
        strokeWidth: resolvedStroke,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        pathLength: 1,
        strokeDasharray: 1,
        strokeDashoffset: 1 - lineProgress,
        strokeOpacity: lineProgress > 2e-3 ? clampedIntensity : 0
      }
    ),
    /* @__PURE__ */ jsx11(
      AnchorMarkerSvg,
      {
        marker,
        ax: anchorX,
        ay: anchorY,
        nextPoint: route.elbowPoints[1] ?? { x: endX, y: endY },
        color: resolvedColor,
        haloColor: resolvedHaloColor,
        strokeWidth: resolvedStroke,
        progress: markerProgress,
        intensity: clampedIntensity
      }
    ),
    badgeProgress > 2e-3 && /* @__PURE__ */ jsxs5(
      "g",
      {
        transform: `translate(0, ${badgeSlideY.toFixed(2)})`,
        opacity: badgeProgress * clampedIntensity,
        children: [
          badgeVariant !== "minimal" && /* @__PURE__ */ jsx11(
            "rect",
            {
              x: badgeX,
              y: badgeY,
              width: badgeWidth,
              height: badgeHeight,
              rx: theme.layout.radiusMd,
              ry: theme.layout.radiusMd,
              fill: cardBg,
              stroke: cardBorder,
              strokeWidth: 1.5
            }
          ),
          latex ? /* @__PURE__ */ jsx11(
            SvgLatex,
            {
              latex,
              x: route.isRightward ? badgeX + 12 : badgeX + badgeWidth - 12,
              y: badgeY + badgeHeight / 2,
              boxWidth: Math.max(40, badgeWidth - 24),
              boxHeight: Math.max(24, badgeHeight - 8),
              fontSize: Math.max(18, theme.typography.labelSize),
              color: theme.colors.textPrimary,
              anchor: route.isRightward ? "start" : "end",
              vAnchor: "center"
            }
          ) : title || subtitle ? /* @__PURE__ */ jsxs5("g", { children: [
            title && /* @__PURE__ */ jsx11(
              "text",
              {
                x: route.isRightward ? badgeX + 14 : badgeX + badgeWidth - 14,
                y: badgeY + (subtitle ? badgeHeight * 0.42 : badgeHeight * 0.56),
                textAnchor: route.isRightward ? "start" : "end",
                dominantBaseline: "middle",
                fill: theme.colors.textPrimary,
                fontSize: Math.max(16, theme.typography.captionSize + 2),
                fontWeight: 700,
                fontFamily: theme.typography.fontFamily,
                children: title
              }
            ),
            subtitle && /* @__PURE__ */ jsx11(
              "text",
              {
                x: route.isRightward ? badgeX + 14 : badgeX + badgeWidth - 14,
                y: badgeY + badgeHeight * 0.74,
                textAnchor: route.isRightward ? "start" : "end",
                dominantBaseline: "middle",
                fill: theme.colors.textSecondary,
                fontSize: Math.max(13, theme.typography.captionSize - 2),
                fontWeight: 500,
                fontFamily: theme.typography.fontFamily,
                children: subtitle
              }
            )
          ] }) : children
        ]
      }
    )
  ] });
};
var LeaderCallout = ({
  anchorX,
  anchorY,
  labelX,
  labelY,
  placement = "auto",
  distancePx = 110,
  routing = "elbow-45",
  cornerRadius = 10,
  marker = "dot",
  halo = true,
  haloWidth = 6,
  color,
  strokeWidth,
  latex,
  title,
  subtitle,
  children,
  lineLeadRatio = 0.55,
  badgeVariant = "glass",
  unit = "px",
  width,
  height,
  zIndex = STAGE_Z_LAYERS.annotations,
  delayFrames,
  delaySec,
  durationFrames = 24,
  durationSec,
  easing = "editorialOut",
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  exit,
  exitEasing,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  style
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const { width: videoW, height: videoH } = useSafeVideoConfig();
  const resolvedQuality = quality ?? capabilities.quality;
  const { progress } = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: durationSec !== void 0 ? void 0 : durationFrames,
    durationSec,
    easing,
    outFrames,
    outSec,
    totalFrames,
    totalSec,
    exit,
    exitEasing,
    staticBehavior,
    disabled
  });
  if (disabled) {
    return null;
  }
  const canvasW = width ?? videoW;
  const canvasH = height ?? videoH;
  const ax = unit === "percent" ? anchorX / 100 * canvasW : anchorX;
  const ay = unit === "percent" ? anchorY / 100 * canvasH : anchorY;
  const autoPt = resolveAutoCalloutLabelPoint({
    anchorX: ax,
    anchorY: ay,
    placement,
    distancePx,
    boundsWidth: canvasW,
    boundsHeight: canvasH
  });
  const lx = labelX !== void 0 ? unit === "percent" ? labelX / 100 * canvasW : labelX : autoPt.x;
  const ly = labelY !== void 0 ? unit === "percent" ? labelY / 100 * canvasH : labelY : autoPt.y;
  const clampedProgress = clamp016(progress);
  const clampedIntensity = clamp016(intensity);
  if (clampedProgress <= 2e-3) {
    return null;
  }
  const resolvedColor = color ?? theme.effects?.calloutLineColor ?? theme.colors.accent;
  const resolvedHaloColor = theme.effects?.calloutHaloColor ?? theme.colors.background;
  const resolvedStroke = strokeWidth ?? theme.layout.strokeBase;
  const route = computeElbowCalloutPath({
    anchorX: ax,
    anchorY: ay,
    labelX: lx,
    labelY: ly,
    routing,
    cornerRadius
  });
  const lead = Math.max(0.2, Math.min(0.88, lineLeadRatio));
  const markerProgress = capabilities.reducedMotion ? clampedProgress : clamp016(clampedProgress / 0.28);
  const lineProgress = capabilities.reducedMotion ? clampedProgress : clamp016((clampedProgress - 0.08) / lead);
  const badgeProgress = capabilities.reducedMotion ? clampedProgress : clamp016((clampedProgress - lead * 0.78) / Math.max(0.2, 1 - lead * 0.78));
  const useGlass = badgeVariant === "glass";
  const glassBg = resolvedQuality === "fast" ? theme.effects?.glassFallbackBg ?? theme.colors.surface : theme.effects?.glassBg ?? theme.colors.surface;
  const blurPx = theme.effects?.glassBlurPx ?? 12;
  const badgeBg = badgeVariant === "minimal" ? "transparent" : useGlass ? glassBg : theme.colors.surfaceElevated;
  const textColor = badgeVariant === "minimal" ? theme.colors.textPrimary : pickReadableTextColor(badgeBg);
  const leftPct = route.endX / Math.max(1, canvasW) * 100;
  const topPct = route.endY / Math.max(1, canvasH) * 100;
  const slidePx = capabilities.reducedMotion ? 0 : (1 - badgeProgress) * 10;
  return /* @__PURE__ */ jsxs5(
    "div",
    {
      style: {
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex,
        ...style
      },
      children: [
        /* @__PURE__ */ jsxs5(
          "svg",
          {
            width: "100%",
            height: "100%",
            viewBox: `0 0 ${canvasW} ${canvasH}`,
            preserveAspectRatio: "none",
            "aria-hidden": "true",
            style: {
              position: "absolute",
              inset: 0,
              overflow: "visible",
              pointerEvents: "none"
            },
            children: [
              halo && /* @__PURE__ */ jsx11(
                "path",
                {
                  d: route.pathD,
                  fill: "none",
                  stroke: resolvedHaloColor,
                  strokeWidth: resolvedStroke + haloWidth,
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  pathLength: 1,
                  strokeDasharray: 1,
                  strokeDashoffset: 1 - lineProgress,
                  strokeOpacity: lineProgress > 2e-3 ? 0.9 * clampedIntensity : 0
                }
              ),
              /* @__PURE__ */ jsx11(
                "path",
                {
                  d: route.pathD,
                  fill: "none",
                  stroke: resolvedColor,
                  strokeWidth: resolvedStroke,
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  pathLength: 1,
                  strokeDasharray: 1,
                  strokeDashoffset: 1 - lineProgress,
                  strokeOpacity: lineProgress > 2e-3 ? clampedIntensity : 0
                }
              ),
              /* @__PURE__ */ jsx11(
                AnchorMarkerSvg,
                {
                  marker,
                  ax,
                  ay,
                  nextPoint: route.elbowPoints[1] ?? { x: lx, y: ly },
                  color: resolvedColor,
                  haloColor: resolvedHaloColor,
                  strokeWidth: resolvedStroke,
                  progress: markerProgress,
                  intensity: clampedIntensity
                }
              )
            ]
          }
        ),
        badgeProgress > 2e-3 && /* @__PURE__ */ jsxs5(
          "div",
          {
            style: {
              position: "absolute",
              left: `${leftPct.toFixed(3)}%`,
              top: `${topPct.toFixed(3)}%`,
              transform: `translate(${route.isRightward ? "10px" : "calc(-100% - 10px)"}, calc(-50% + ${slidePx.toFixed(2)}px))`,
              opacity: badgeProgress * clampedIntensity,
              backgroundColor: badgeBg,
              color: textColor,
              border: badgeVariant === "minimal" ? "none" : `1px solid ${badgeVariant === "glass" ? theme.effects?.glassBorder ?? resolvedColor : resolvedColor}`,
              borderBottom: badgeVariant === "minimal" ? `2px solid ${resolvedColor}` : void 0,
              borderRadius: badgeVariant === "minimal" ? 0 : theme.layout.radiusMd,
              padding: badgeVariant === "minimal" ? "4px 6px" : "10px 16px",
              boxShadow: badgeVariant === "minimal" ? void 0 : useGlass ? `inset 1px 1px 0 ${theme.effects?.glassRimTopLeft ?? "rgba(255,255,255,0.22)"}, ${theme.effects?.elevationShadows?.sm ?? "0 8px 24px rgba(0,0,0,0.25)"}` : theme.effects?.elevationShadows?.sm,
              backdropFilter: useGlass && resolvedQuality !== "fast" ? `blur(${blurPx}px)` : void 0,
              WebkitBackdropFilter: useGlass && resolvedQuality !== "fast" ? `blur(${blurPx}px)` : void 0,
              fontFamily: theme.typography.fontFamily,
              textAlign: route.textAlign,
              display: "inline-flex",
              flexDirection: "column",
              gap: 4,
              maxWidth: Math.round(canvasW * 0.34)
            },
            children: [
              title && /* @__PURE__ */ jsx11(
                "div",
                {
                  style: {
                    fontSize: Math.max(18, theme.typography.labelSize),
                    fontWeight: 700,
                    lineHeight: 1.25,
                    color: textColor
                  },
                  children: title
                }
              ),
              latex && /* @__PURE__ */ jsx11(
                Latex,
                {
                  latex,
                  fontSize: Math.max(20, theme.typography.labelSize + 2),
                  color: textColor
                }
              ),
              subtitle && /* @__PURE__ */ jsx11(
                "div",
                {
                  style: {
                    fontSize: Math.max(15, theme.typography.captionSize),
                    fontWeight: 500,
                    lineHeight: 1.35,
                    color: theme.colors.textSecondary
                  },
                  children: subtitle
                }
              ),
              children
            ]
          }
        )
      ]
    }
  );
};
var LeaderCalloutGroup = ({
  items,
  unit = "px",
  width,
  height,
  minGapPx = 64,
  minY,
  maxY,
  delayFrames,
  delaySec,
  staggerFrames,
  staggerSec,
  zIndex = STAGE_Z_LAYERS.annotations,
  style
}) => {
  const { width: videoW, height: videoH, fps } = useSafeVideoConfig();
  const canvasW = width ?? videoW;
  const canvasH = height ?? videoH;
  const baseDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const resolvedStagger = resolveTimingFrames({
    frames: staggerFrames,
    seconds: staggerSec,
    fps,
    fallbackFrames: 8
  });
  const resolvedTargets = items.map((item) => {
    const ax = unit === "percent" ? item.anchorX / 100 * canvasW : item.anchorX;
    const ay = unit === "percent" ? item.anchorY / 100 * canvasH : item.anchorY;
    const autoPt = resolveAutoCalloutLabelPoint({
      anchorX: ax,
      anchorY: ay,
      placement: item.placement ?? "auto",
      distancePx: item.distancePx ?? 110,
      boundsWidth: canvasW,
      boundsHeight: canvasH
    });
    const lx = item.labelX !== void 0 ? unit === "percent" ? item.labelX / 100 * canvasW : item.labelX : autoPt.x;
    const ly = item.labelY !== void 0 ? unit === "percent" ? item.labelY / 100 * canvasH : item.labelY : autoPt.y;
    const side = lx >= ax ? "right" : "left";
    return { item, ax, ay, lx, y: ly, side };
  });
  const relaxed = relaxVerticalCalloutPositions(
    resolvedTargets.map((t) => ({ id: t.item.id, y: t.y, side: t.side })),
    {
      minGapPx,
      minY: minY ?? Math.round(canvasH * 0.08),
      maxY: maxY ?? Math.round(canvasH * 0.92)
    }
  );
  const relaxedById = new Map(relaxed.map((r) => [r.id, r.relaxedY]));
  return /* @__PURE__ */ jsx11(
    "div",
    {
      style: {
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex,
        ...style
      },
      children: resolvedTargets.map(({ item, ax, ay, lx, y }, idx) => {
        const finalY = relaxedById.get(item.id) ?? y;
        const itemDelay = item.delayFrames !== void 0 || item.delaySec !== void 0 ? resolveTimingFrames({
          frames: item.delayFrames,
          seconds: item.delaySec,
          fps,
          fallbackFrames: 0
        }) : baseDelay + idx * resolvedStagger;
        return /* @__PURE__ */ jsx11(
          LeaderCallout,
          {
            ...item,
            unit: "px",
            width: canvasW,
            height: canvasH,
            anchorX: ax,
            anchorY: ay,
            labelX: lx,
            labelY: finalY,
            delayFrames: itemDelay,
            zIndex: 1
          },
          item.id
        );
      })
    }
  );
};

// src/libs/core/typography/EquationSweep.tsx
import { jsx as jsx12, jsxs as jsxs6 } from "react/jsx-runtime";
var clamp017 = (v) => Math.max(0, Math.min(1, v));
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
  const clampedIntensity = clamp017(intensity);
  const clampedProgress = clamp017(progress);
  const equationNode = latex ? /* @__PURE__ */ jsx12(
    Latex,
    {
      latex,
      displayMode,
      fontSize,
      color: resolvedColor
    }
  ) : children;
  if (disabled || capabilities.reducedMotion) {
    return /* @__PURE__ */ jsx12(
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
    return /* @__PURE__ */ jsxs6(
      "span",
      {
        style: {
          position: "relative",
          display: displayMode ? "inline-block" : "inline-flex",
          alignItems: "center",
          ...style
        },
        children: [
          /* @__PURE__ */ jsx12("span", { style: { clipPath: clip, display: "inline-block" }, children: equationNode }),
          showBeam && /* @__PURE__ */ jsx12(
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
  const activeEquationNode = latex ? /* @__PURE__ */ jsx12(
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
  return /* @__PURE__ */ jsxs6(
    "span",
    {
      style: {
        position: "relative",
        display: displayMode ? "inline-block" : "inline-flex",
        alignItems: "center",
        ...style
      },
      children: [
        /* @__PURE__ */ jsx12("span", { style: { opacity: dimBaseOpacity, display: "inline-block" }, children: equationNode }),
        /* @__PURE__ */ jsx12(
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
        bandOpacity > 0.01 && /* @__PURE__ */ jsx12(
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

// src/libs/core/effects/backdrops/AuroraMeshBackdrop.tsx
import { random as random2 } from "remotion";
import { jsx as jsx13, jsxs as jsxs7 } from "react/jsx-runtime";
var AuroraMeshBackdrop = ({
  variant = "orbs",
  palette,
  periodFrames,
  periodSec,
  speed = 1,
  baseOpacity,
  quietCenter = 0,
  angleDeg = -24,
  zIndex = STAGE_Z_LAYERS.backdrop,
  delayFrames,
  delaySec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  seed,
  style
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const resolvedSeed = useDeterministicSeed(seed, "aurora-mesh");
  const frame = useSafeFrame();
  const {
    width: canvasWidth,
    height: canvasHeight,
    fps,
    isStatic,
    hasExplicitFrame
  } = useSafeVideoConfig();
  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;
  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const resolvedPeriod = resolveTimingFrames({
    frames: periodFrames,
    seconds: periodSec,
    fps,
    fallbackFrames: 240
  });
  if (disabled) {
    return null;
  }
  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior === "disabled") {
    return null;
  }
  const colors = palette && palette.length > 0 ? palette : theme.effects?.auroraPalette ?? theme.colors.seriesPalette.slice(0, 3);
  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const bgLuminance = getRelativeLuminance(theme.colors.background);
  const defaultAlpha = theme.mode === "dark" ? bgLuminance < 0.015 ? 0.18 : 0.28 : bgLuminance > 0.92 ? 0.12 : 0.17;
  const resolvedAlpha = (baseOpacity ?? defaultAlpha) * clampedIntensity;
  const freezeDrift = isStatic && !hasExplicitFrame || capabilities.reducedMotion;
  const effectiveFrame = freezeDrift ? resolvedPeriod * 0.25 : Math.max(0, frame - resolvedDelay) * speed;
  const safePeriod = Math.max(1, resolvedPeriod);
  const theta = effectiveFrame / safePeriod * Math.PI * 2;
  const orbCount = variant === "spotlight-wash" ? Math.min(2, colors.length) : resolvedQuality === "fast" ? 2 : Math.min(4, Math.max(3, colors.length));
  const orbs = Array.from({ length: orbCount }, (_, idx) => {
    const color = colors[idx % colors.length];
    const baseX = variant === "spotlight-wash" ? 30 + idx * 40 : 20 + random2(`${resolvedSeed}-bx-${idx}`) * 60;
    const baseY = variant === "spotlight-wash" ? 14 + idx * 10 : 20 + random2(`${resolvedSeed}-by-${idx}`) * 60;
    const ampX = variant === "spotlight-wash" ? 6 + idx * 4 : 12 + random2(`${resolvedSeed}-ax-${idx}`) * 16;
    const ampY = variant === "spotlight-wash" ? 4 + idx * 3 : 10 + random2(`${resolvedSeed}-ay-${idx}`) * 14;
    const phaseX = random2(`${resolvedSeed}-px-${idx}`) * Math.PI * 2;
    const phaseY = random2(`${resolvedSeed}-py-${idx}`) * Math.PI * 2;
    const freqX = idx % 2 === 0 ? 1 : 2;
    const freqY = idx % 2 === 0 ? 2 : 1;
    const cxPct = baseX + ampX * Math.sin(theta * freqX + phaseX);
    const cyPct = baseY + ampY * Math.cos(theta * freqY + phaseY);
    const pxX = cxPct / 100 * canvasWidth;
    const pxY = cyPct / 100 * canvasHeight;
    const widthPct = variant === "ribbons" ? 92 + idx % 2 * 16 : variant === "spotlight-wash" ? 78 : 66 + idx % 3 * 10;
    const heightPct = variant === "ribbons" ? 34 + idx % 3 * 8 : variant === "spotlight-wash" ? 54 : widthPct;
    const rot = variant === "ribbons" ? angleDeg + (idx % 2 === 0 ? 8 : -10) + Math.sin(theta + idx) * 4 : 0;
    return {
      key: `aurora-orb-${idx}`,
      pxX,
      pxY,
      widthPct,
      heightPct,
      rot,
      color
    };
  });
  const safeQuiet = Math.max(0, Math.min(0.9, quietCenter));
  const transparentZero = toRgba(theme.colors.background, 0);
  return /* @__PURE__ */ jsxs7(
    "div",
    {
      "aria-hidden": "true",
      "data-aurora-variant": variant,
      style: {
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        zIndex,
        ...style
      },
      children: [
        orbs.map((orb) => {
          const c1 = toRgba(orb.color, resolvedAlpha);
          const c2 = toRgba(orb.color, resolvedAlpha * 0.56);
          const c3 = toRgba(orb.color, resolvedAlpha * 0.2);
          const c4 = toRgba(orb.color, 0);
          const shapeTerm = variant === "ribbons" ? "ellipse 50% 42%" : "circle";
          return /* @__PURE__ */ jsx13(
            "div",
            {
              "data-aurora-orb": "true",
              style: {
                position: "absolute",
                left: 0,
                top: 0,
                width: `${orb.widthPct}%`,
                height: `${orb.heightPct}%`,
                transform: `translate3d(${orb.pxX.toFixed(2)}px, ${orb.pxY.toFixed(2)}px, 0) translate3d(-50%, -50%, 0)${Math.abs(orb.rot) > 0.05 ? ` rotate(${orb.rot.toFixed(2)}deg)` : ""}`,
                background: `radial-gradient(${shapeTerm} at 50% 50%, ${c1} 0%, ${c2} 28%, ${c3} 52%, ${c4} 76%)`,
                mixBlendMode: resolvedQuality === "high" && theme.mode === "dark" ? "screen" : "normal",
                willChange: "transform"
              }
            },
            orb.key
          );
        }),
        safeQuiet > 0.01 && /* @__PURE__ */ jsx13(
          "div",
          {
            "aria-hidden": "true",
            style: {
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              background: `radial-gradient(ellipse 46% 42% at 50% 50%, ${toRgba(
                theme.colors.background,
                safeQuiet * 0.72
              )} 0%, ${toRgba(theme.colors.background, safeQuiet * 0.28)} 52%, ${transparentZero} 85%)`
            }
          }
        )
      ]
    }
  );
};

// src/libs/core/effects/backdrops/backdropMath.ts
var clamp = (v, min, max) => !Number.isFinite(v) ? min : Math.max(min, Math.min(max, v));
var smoothstep01 = (t) => {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
};
function backdropSmoothstep(edge0, edge1, x) {
  if (Math.abs(edge1 - edge0) < 1e-6) {
    return x >= edge1 ? 1 : 0;
  }
  return smoothstep01((x - edge0) / (edge1 - edge0));
}
function seededBackdropUnit(seed) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 16;
  h = Math.imul(h, 2246822507);
  h ^= h >>> 13;
  h = Math.imul(h, 3266489909);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
function computeQuietZoneAttenuation(px, py, width, height, strength, radiusRatio = 0.42, center = [0.5, 0.5]) {
  const safeStrength = clamp(strength, 0, 0.95);
  if (safeStrength <= 1e-3) {
    return 1;
  }
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const safeRadius = Math.max(0.08, radiusRatio);
  const dx = (px / safeW - center[0]) / safeRadius;
  const dy = (py / safeH - center[1]) / safeRadius;
  const normDist = Math.hypot(dx, dy);
  const clearWeight = 1 - smoothstep01(normDist);
  return 1 - safeStrength * clearWeight;
}
function computeEdgeFadeOpacity(px, py, width, height, fadePx = 64) {
  if (fadePx <= 0) {
    return px >= 0 && px <= width && py >= 0 && py <= height ? 1 : 0;
  }
  const mx = Math.min(fadePx, width * 0.45);
  const my = Math.min(fadePx, height * 0.45);
  const fx = backdropSmoothstep(0, mx, px) * backdropSmoothstep(width, width - mx, px);
  const fy = backdropSmoothstep(0, my, py) * backdropSmoothstep(height, height - my, py);
  return clamp(fx * fy, 0, 1);
}
function evaluateToroidalHarmonicField(nx, ny, theta, seedOffset = 0, frequency = 1) {
  const c = Math.cos(theta);
  const s = Math.sin(theta);
  const freq = Math.max(0.25, frequency);
  const sx = nx * freq;
  const sy = ny * freq;
  const w1 = Math.sin(sx * 4.2 + 0.55 * c + 0.35 * s + seedOffset * 1.1);
  const w2 = Math.cos(sy * 3.8 - 0.48 * s + 0.32 * c + seedOffset * 1.9);
  const w3 = Math.sin((sx - sy) * 3.1 + 0.62 * c - 0.25 * s + seedOffset * 2.7);
  const w4 = Math.cos((sx * 1.7 + sy * 2.4) * 1.5 + 0.4 * s + seedOffset * 3.3);
  return w1 * 0.36 + w2 * 0.3 + w3 * 0.22 + w4 * 0.12;
}
function sampleHarmonicRibbonPath({
  width,
  height,
  levelIndex,
  totalLevels,
  theta,
  frequency = 1,
  amplitude = 48,
  stepPx = 48
}) {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const safeTotal = Math.max(1, totalLevels);
  const tRatio = (levelIndex + 0.5) / safeTotal;
  const baselineY = safeH * (0.24 + tRatio * 0.56);
  const safeStep = Math.max(16, stepPx);
  const cols = Math.max(8, Math.ceil(safeW / safeStep) + 1);
  const freq = Math.max(0.25, frequency);
  const layerPhase = levelIndex * 0.68;
  const points = [];
  for (let i = 0; i < cols; i++) {
    const u = cols > 1 ? i / (cols - 1) : 0;
    const x = u * safeW;
    const primary = Math.sin(u * Math.PI * 2.2 * freq + theta + layerPhase);
    const secondary = 0.48 * Math.cos(u * Math.PI * 4.1 * freq - theta + layerPhase * 1.4);
    const envelope = 0.55 + 0.45 * Math.sin(u * Math.PI);
    const y = baselineY + (primary + secondary) * amplitude * envelope;
    points.push({ x, y });
  }
  const pathParts = points.map(
    (p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
  );
  const pathD = pathParts.join(" ");
  const skirtPathD = `${pathD} L ${safeW.toFixed(1)} ${safeH.toFixed(1)} L 0 ${safeH.toFixed(1)} Z`;
  return { pathD, skirtPathD, baselineY };
}
function stitchContourSegments(segments) {
  if (segments.length === 0) {
    return "";
  }
  const keyFor = (x, y) => `${Math.round(x * 4)}:${Math.round(y * 4)}`;
  const adj = /* @__PURE__ */ new Map();
  const used = new Uint8Array(segments.length);
  segments.forEach((seg, idx) => {
    const k1 = keyFor(seg.x1, seg.y1);
    const k2 = keyFor(seg.x2, seg.y2);
    const l1 = adj.get(k1);
    if (l1) l1.push(idx);
    else adj.set(k1, [idx]);
    const l2 = adj.get(k2);
    if (l2) l2.push(idx);
    else adj.set(k2, [idx]);
  });
  const paths = [];
  for (let startIdx = 0; startIdx < segments.length; startIdx++) {
    if (used[startIdx]) {
      continue;
    }
    used[startIdx] = 1;
    const s0 = segments[startIdx];
    const chain = [
      { x: s0.x1, y: s0.y1 },
      { x: s0.x2, y: s0.y2 }
    ];
    while (true) {
      const tail = chain[chain.length - 1];
      const candidates = adj.get(keyFor(tail.x, tail.y));
      let nextIdx = -1;
      if (candidates) {
        for (const c of candidates) {
          if (!used[c]) {
            nextIdx = c;
            break;
          }
        }
      }
      if (nextIdx === -1) {
        break;
      }
      used[nextIdx] = 1;
      const seg = segments[nextIdx];
      const d1 = Math.hypot(seg.x1 - tail.x, seg.y1 - tail.y);
      const d2 = Math.hypot(seg.x2 - tail.x, seg.y2 - tail.y);
      chain.push(d1 <= d2 ? { x: seg.x2, y: seg.y2 } : { x: seg.x1, y: seg.y1 });
    }
    while (true) {
      const head = chain[0];
      const candidates = adj.get(keyFor(head.x, head.y));
      let prevIdx = -1;
      if (candidates) {
        for (const c of candidates) {
          if (!used[c]) {
            prevIdx = c;
            break;
          }
        }
      }
      if (prevIdx === -1) {
        break;
      }
      used[prevIdx] = 1;
      const seg = segments[prevIdx];
      const d1 = Math.hypot(seg.x1 - head.x, seg.y1 - head.y);
      const d2 = Math.hypot(seg.x2 - head.x, seg.y2 - head.y);
      chain.unshift(d1 <= d2 ? { x: seg.x2, y: seg.y2 } : { x: seg.x1, y: seg.y1 });
    }
    if (chain.length >= 2) {
      const dStr = chain.map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join(" ");
      paths.push(dStr);
    }
  }
  return paths.join(" ");
}
var interpCrossing = (x1, y1, v1, x2, y2, v2, threshold) => {
  const denom = v2 - v1;
  const u = Math.abs(denom) < 1e-6 ? 0.5 : clamp((threshold - v1) / denom, 0, 1);
  return {
    x: x1 + (x2 - x1) * u,
    y: y1 + (y2 - y1) * u
  };
};
function sampleContourIsolines({
  width,
  height,
  cols = 26,
  rows = 15,
  levels = 7,
  theta,
  frequency = 1,
  amplitude = 1,
  seedOffset = 0
}) {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const safeCols = Math.max(6, Math.min(48, Math.round(cols)));
  const safeRows = Math.max(4, Math.min(32, Math.round(rows)));
  const safeLevels = Math.max(2, Math.min(14, Math.round(levels)));
  const safeAmp = Math.max(0.2, amplitude);
  const gridCols = safeCols + 1;
  const gridRows = safeRows + 1;
  const values = new Float32Array(gridCols * gridRows);
  for (let r = 0; r < gridRows; r++) {
    const ny = r / safeRows;
    for (let c = 0; c < gridCols; c++) {
      const nx = c / safeCols;
      values[r * gridCols + c] = evaluateToroidalHarmonicField(nx, ny, theta, seedOffset, frequency) * safeAmp;
    }
  }
  const cellW = safeW / safeCols;
  const cellH = safeH / safeRows;
  const result = [];
  for (let lv = 0; lv < safeLevels; lv++) {
    const threshold = (-0.78 + lv / Math.max(1, safeLevels - 1) * 1.56) * safeAmp;
    const segments = [];
    for (let r = 0; r < safeRows; r++) {
      const y0 = r * cellH;
      const y1 = (r + 1) * cellH;
      for (let c = 0; c < safeCols; c++) {
        const x0 = c * cellW;
        const x1 = (c + 1) * cellW;
        const v00 = values[r * gridCols + c];
        const v10 = values[r * gridCols + c + 1];
        const v11 = values[(r + 1) * gridCols + c + 1];
        const v01 = values[(r + 1) * gridCols + c];
        const b0 = v00 >= threshold ? 8 : 0;
        const b1 = v10 >= threshold ? 4 : 0;
        const b2 = v11 >= threshold ? 2 : 0;
        const b3 = v01 >= threshold ? 1 : 0;
        const code = b0 | b1 | b2 | b3;
        if (code === 0 || code === 15) {
          continue;
        }
        const top = () => interpCrossing(x0, y0, v00, x1, y0, v10, threshold);
        const right = () => interpCrossing(x1, y0, v10, x1, y1, v11, threshold);
        const bottom = () => interpCrossing(x0, y1, v01, x1, y1, v11, threshold);
        const left = () => interpCrossing(x0, y0, v00, x0, y1, v01, threshold);
        const pushPair = (p, q) => {
          if (Math.hypot(q.x - p.x, q.y - p.y) > 0.2) {
            segments.push({ x1: p.x, y1: p.y, x2: q.x, y2: q.y });
          }
        };
        switch (code) {
          case 1:
          case 14:
            pushPair(left(), bottom());
            break;
          case 2:
          case 13:
            pushPair(bottom(), right());
            break;
          case 3:
          case 12:
            pushPair(left(), right());
            break;
          case 4:
          case 11:
            pushPair(top(), right());
            break;
          case 5: {
            const center = (v00 + v10 + v11 + v01) * 0.25;
            if (center >= threshold) {
              pushPair(left(), top());
              pushPair(bottom(), right());
            } else {
              pushPair(left(), bottom());
              pushPair(top(), right());
            }
            break;
          }
          case 6:
          case 9:
            pushPair(top(), bottom());
            break;
          case 7:
          case 8:
            pushPair(left(), top());
            break;
          case 10: {
            const center = (v00 + v10 + v11 + v01) * 0.25;
            if (center >= threshold) {
              pushPair(left(), bottom());
              pushPair(top(), right());
            } else {
              pushPair(left(), top());
              pushPair(bottom(), right());
            }
            break;
          }
        }
      }
    }
    const pathD = stitchContourSegments(segments);
    if (pathD) {
      result.push({ levelIndex: lv, threshold, pathD });
    }
  }
  return result;
}
function traceAmbientFlowStreams({
  width,
  height,
  count = 20,
  steps = 26,
  stepLengthPx = 20,
  theta,
  seedPrefix = "flow"
}) {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const safeCount = Math.max(1, Math.min(48, Math.round(count)));
  const safeSteps = Math.max(4, Math.min(48, Math.round(steps)));
  const eps = 1e-3;
  const seedShift = seededBackdropUnit(seedPrefix) * Math.PI * 2;
  const velocityAt = (px, py) => {
    const nx = px / safeW;
    const ny = py / safeH;
    const psiY1 = evaluateToroidalHarmonicField(nx, ny + eps, theta, seedShift, 0.85);
    const psiY0 = evaluateToroidalHarmonicField(nx, ny - eps, theta, seedShift, 0.85);
    const psiX1 = evaluateToroidalHarmonicField(nx + eps, ny, theta, seedShift, 0.85);
    const psiX0 = evaluateToroidalHarmonicField(nx - eps, ny, theta, seedShift, 0.85);
    const curlX = (psiY1 - psiY0) / (2 * eps);
    const curlY = -(psiX1 - psiX0) / (2 * eps);
    const vx = curlX * 0.75 + 2.2;
    const vy = curlY * 0.75;
    const mag = Math.hypot(vx, vy) || 1;
    return { vx: vx / mag, vy: vy / mag };
  };
  const streams = [];
  for (let i = 0; i < safeCount; i++) {
    const rx = seededBackdropUnit(`${seedPrefix}-x-${i}`);
    const ry = seededBackdropUnit(`${seedPrefix}-y-${i}`);
    const phaseOffset = seededBackdropUnit(`${seedPrefix}-ph-${i}`);
    let x = rx * safeW * 0.92;
    let y = (0.08 + ry * 0.84) * safeH;
    const pts = [{ x, y }];
    for (let s = 0; s < safeSteps; s++) {
      const k1 = velocityAt(x, y);
      const midX = x + k1.vx * stepLengthPx * 0.5;
      const midY = y + k1.vy * stepLengthPx * 0.5;
      const k2 = velocityAt(midX, midY);
      x += k2.vx * stepLengthPx;
      y += k2.vy * stepLengthPx;
      pts.push({ x, y });
      if (x < -80 || x > safeW + 80 || y < -80 || y > safeH + 80) {
        break;
      }
    }
    if (pts.length >= 3) {
      const pathD = pts.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
      streams.push({
        id: `stream-${i}`,
        pathD,
        phaseOffset
      });
    }
  }
  return streams;
}
function buildConstellationNetwork({
  width,
  height,
  count,
  theta,
  connectRadiusPx = 210,
  quietStrength = 0.45,
  marginPx = 48,
  seedPrefix = "constellation"
}) {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const safeCount = Math.max(0, Math.min(60, Math.round(count)));
  const safeRadius = Math.max(20, connectRadiusPx);
  const padX = Math.min(marginPx, safeW * 0.15);
  const padY = Math.min(marginPx, safeH * 0.15);
  const spanW = Math.max(1, safeW - padX * 2);
  const spanH = Math.max(1, safeH - padY * 2);
  const nodes = [];
  for (let i = 0; i < safeCount; i++) {
    const bx = padX + seededBackdropUnit(`${seedPrefix}-bx-${i}`) * spanW;
    const by = padY + seededBackdropUnit(`${seedPrefix}-by-${i}`) * spanH;
    const ax = 28 + seededBackdropUnit(`${seedPrefix}-ax-${i}`) * 58;
    const ay = 24 + seededBackdropUnit(`${seedPrefix}-ay-${i}`) * 48;
    const px = seededBackdropUnit(`${seedPrefix}-px-${i}`) * Math.PI * 2;
    const py = seededBackdropUnit(`${seedPrefix}-py-${i}`) * Math.PI * 2;
    const r = 2 + seededBackdropUnit(`${seedPrefix}-r-${i}`) * 2.2;
    const freqX = i % 2 === 0 ? 1 : 2;
    const freqY = i % 3 === 0 ? 2 : 1;
    const x = bx + Math.sin(theta * freqX + px) * ax;
    const y = by + Math.cos(theta * freqY + py) * ay;
    const quiet = computeQuietZoneAttenuation(x, y, safeW, safeH, quietStrength, 0.42);
    nodes.push({
      id: `cn-${i}`,
      x,
      y,
      radius: r,
      opacity: clamp(quiet, 0.08, 1)
    });
  }
  const edges = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i];
      const b = nodes[j];
      const d = Math.hypot(b.x - a.x, b.y - a.y);
      if (d < safeRadius) {
        const proximity = 1 - d / safeRadius;
        const opacity = proximity * proximity * Math.min(a.opacity, b.opacity);
        if (opacity > 0.015) {
          edges.push({
            id: `ce-${i}-${j}`,
            x1: a.x,
            y1: a.y,
            x2: b.x,
            y2: b.y,
            opacity
          });
        }
      }
    }
  }
  return { nodes, edges };
}
function projectHorizonFloorGrid({
  width,
  height,
  vanishXRatio = 0.5,
  horizonYRatio = 0.42,
  travelPhase = 0,
  radialCount = 16,
  horizontalCount = 14
}) {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const vanishX = safeW * clamp(vanishXRatio, 0.1, 0.9);
  const horizonY = safeH * clamp(horizonYRatio, 0.15, 0.78);
  const floorDepth = Math.max(1, safeH - horizonY);
  const safeRadials = Math.max(4, Math.min(36, Math.round(radialCount)));
  const radialLines = [];
  const spreadBottom = safeW * 2.1;
  for (let i = 0; i <= safeRadials; i++) {
    const u = i / safeRadials - 0.5;
    const bottomX = vanishX + u * spreadBottom;
    radialLines.push({
      x1: vanishX,
      y1: horizonY,
      x2: bottomX,
      y2: safeH
    });
  }
  const safeHorizontals = Math.max(3, Math.min(28, Math.round(horizontalCount)));
  const wrappedPhase = (travelPhase % 1 + 1) % 1;
  const horizontalLines = [];
  for (let k = 0; k < safeHorizontals; k++) {
    const t = (k + wrappedPhase) / safeHorizontals;
    const depthRatio = Math.pow(t, 2.35);
    const y = horizonY + depthRatio * floorDepth;
    const opacity = smoothstep01(t * 2.2);
    horizontalLines.push({ y, opacity });
  }
  return { horizonY, vanishX, radialLines, horizontalLines };
}

// src/libs/core/effects/backdrops/DotGridBackdrop.tsx
import { Fragment as Fragment2, jsx as jsx14, jsxs as jsxs8 } from "react/jsx-runtime";
function renderPatternMarker(shape, cx, cy, radius, fillOrStroke) {
  if (shape === "dot") {
    return /* @__PURE__ */ jsx14("circle", { cx, cy, r: radius, fill: fillOrStroke });
  }
  if (shape === "diamond") {
    const r = radius * 1.45;
    return /* @__PURE__ */ jsx14(
      "path",
      {
        d: `M ${cx} ${cy - r} L ${cx + r} ${cy} L ${cx} ${cy + r} L ${cx - r} ${cy} Z`,
        fill: fillOrStroke
      }
    );
  }
  if (shape === "hex") {
    const r = radius * 1.6;
    const pts = Array.from({ length: 6 }, (_, k) => {
      const a = k * Math.PI / 3;
      return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
    });
    return /* @__PURE__ */ jsx14(
      "path",
      {
        d: `M ${pts.join(" L ")} Z`,
        fill: "none",
        stroke: fillOrStroke,
        strokeWidth: Math.max(1, radius * 0.65)
      }
    );
  }
  const arm = radius * (shape === "plus" ? 2.6 : 2.2);
  return /* @__PURE__ */ jsx14(
    "path",
    {
      d: `M ${(cx - arm).toFixed(2)} ${cy.toFixed(2)} H ${(cx + arm).toFixed(2)} M ${cx.toFixed(2)} ${(cy - arm).toFixed(2)} V ${(cy + arm).toFixed(2)}`,
      fill: "none",
      stroke: fillOrStroke,
      strokeWidth: Math.max(1, radius * 0.75)
    }
  );
}
var DotGridBackdrop = ({
  variant = "pattern",
  shape = "dot",
  renderMode = "auto",
  spacing = 64,
  dotRadius = 2,
  color,
  accentColor,
  origin = { x: 50, y: 50 },
  unit = "percent",
  periodFrames,
  periodSec,
  bandWidth = 170,
  edgeFadePct = 0,
  quietCenter = 0,
  zIndex = STAGE_Z_LAYERS.backdrop,
  delayFrames,
  delaySec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  style
}) => {
  const patternId = useSvgId("dot-grid-pattern");
  const maskBasePatId = useSvgId("dot-grid-basepat");
  const maskHiPatId = useSvgId("dot-grid-hipat");
  const waveGradId = useSvgId("dot-grid-wavegrad");
  const waveMaskId = useSvgId("dot-grid-wavemask");
  const vignetteGradId = useSvgId("dot-grid-vignette");
  const vignetteMaskId = useSvgId("dot-grid-vigmask");
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const {
    width: canvasWidth,
    height: canvasHeight,
    fps,
    isStatic,
    hasExplicitFrame
  } = useSafeVideoConfig();
  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;
  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const resolvedPeriod = resolveTimingFrames({
    frames: periodFrames,
    seconds: periodSec,
    fps,
    fallbackFrames: 120
  });
  if (disabled) {
    return null;
  }
  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior === "disabled") {
    return null;
  }
  const resolvedBaseColor = color ?? (theme.mode === "dark" ? toRgba(theme.colors.textMuted, 0.26) : toRgba(theme.colors.textPrimary, 0.14));
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const safeSpacing = Math.max(24, spacing);
  const safeEdgeFade = Math.max(0, Math.min(50, edgeFadePct));
  const safeQuiet = Math.max(0, Math.min(0.85, quietCenter));
  const effectiveVariant = resolvedQuality === "fast" || capabilities.reducedMotion ? "pattern" : variant;
  const renderEdgeAndQuietMaskDefs = safeEdgeFade > 0.5 || safeQuiet > 0.01 ? /* @__PURE__ */ jsxs8(Fragment2, { children: [
    /* @__PURE__ */ jsxs8("radialGradient", { id: vignetteGradId, cx: "50%", cy: "50%", r: "70%", children: [
      /* @__PURE__ */ jsx14(
        "stop",
        {
          offset: "0%",
          stopColor: theme.colors.textPrimary,
          stopOpacity: Math.max(0.08, 1 - safeQuiet)
        }
      ),
      /* @__PURE__ */ jsx14(
        "stop",
        {
          offset: `${Math.max(45, 100 - safeEdgeFade * 1.4).toFixed(1)}%`,
          stopColor: theme.colors.textPrimary,
          stopOpacity: 1
        }
      ),
      /* @__PURE__ */ jsx14(
        "stop",
        {
          offset: "100%",
          stopColor: theme.colors.textPrimary,
          stopOpacity: safeEdgeFade > 0.5 ? 0 : 1
        }
      )
    ] }),
    /* @__PURE__ */ jsx14("mask", { id: vignetteMaskId, maskContentUnits: "userSpaceOnUse", children: /* @__PURE__ */ jsx14(
      "rect",
      {
        x: 0,
        y: 0,
        width: canvasWidth,
        height: canvasHeight,
        fill: `url(#${vignetteGradId})`
      }
    ) })
  ] }) : null;
  const wrapMaskAttr = safeEdgeFade > 0.5 || safeQuiet > 0.01 ? `url(#${vignetteMaskId})` : void 0;
  if (effectiveVariant === "pattern") {
    const half = safeSpacing / 2;
    return /* @__PURE__ */ jsxs8(
      "svg",
      {
        width: "100%",
        height: "100%",
        viewBox: `0 0 ${canvasWidth} ${canvasHeight}`,
        preserveAspectRatio: "none",
        "aria-hidden": "true",
        "data-dot-grid-mode": "pattern",
        style: {
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex,
          opacity: clampedIntensity,
          ...style
        },
        children: [
          /* @__PURE__ */ jsxs8("defs", { children: [
            /* @__PURE__ */ jsx14(
              "pattern",
              {
                id: patternId,
                width: safeSpacing,
                height: safeSpacing,
                patternUnits: "userSpaceOnUse",
                children: renderPatternMarker(shape, half, half, dotRadius, resolvedBaseColor)
              }
            ),
            renderEdgeAndQuietMaskDefs
          ] }),
          /* @__PURE__ */ jsx14(
            "rect",
            {
              x: 0,
              y: 0,
              width: canvasWidth,
              height: canvasHeight,
              fill: `url(#${patternId})`,
              mask: wrapMaskAttr
            }
          )
        ]
      }
    );
  }
  const originX = unit === "percent" ? origin.x / 100 * canvasWidth : origin.x;
  const originY = unit === "percent" ? origin.y / 100 * canvasHeight : origin.y;
  const safePeriod = Math.max(1, resolvedPeriod);
  const localFrame = isStatic && !hasExplicitFrame ? safePeriod * 0.42 : Math.max(0, frame - resolvedDelay);
  const phase = localFrame % safePeriod / safePeriod;
  const maxDist = Math.hypot(
    Math.max(originX, canvasWidth - originX),
    Math.max(originY, canvasHeight - originY)
  );
  const waveRadius = phase * (maxDist + bandWidth);
  const radarX = phase * (canvasWidth + bandWidth * 2) - bandWidth;
  const cols = Math.floor(canvasWidth / safeSpacing);
  const rows = Math.floor(canvasHeight / safeSpacing);
  const totalCells = cols * rows;
  const useMaskEngine = renderMode === "mask" || effectiveVariant === "wave-mask" || renderMode === "auto" && (resolvedQuality !== "high" || totalCells > 360);
  if (useMaskEngine) {
    const half = safeSpacing / 2;
    const isRadar = effectiveVariant === "radar";
    const maskLight = toRgba(theme.colors.textPrimary, 1);
    const maskDark = toRgba(theme.colors.textPrimary, 0);
    let waveStopInner = 0;
    let waveStopPeak = 0.5;
    let waveStopOuter = 1;
    let radialOuterR = Math.max(1, maxDist + bandWidth);
    if (isRadar) {
      waveStopInner = Math.max(0, (radarX - bandWidth) / canvasWidth);
      waveStopPeak = Math.max(0, Math.min(1, radarX / canvasWidth));
      waveStopOuter = Math.min(1, (radarX + bandWidth) / canvasWidth);
    } else {
      radialOuterR = Math.max(1, waveRadius + bandWidth);
      waveStopInner = Math.max(0, (waveRadius - bandWidth) / radialOuterR);
      waveStopPeak = Math.max(0, Math.min(1, waveRadius / radialOuterR));
      waveStopOuter = 1;
    }
    return /* @__PURE__ */ jsxs8(
      "svg",
      {
        width: "100%",
        height: "100%",
        viewBox: `0 0 ${canvasWidth} ${canvasHeight}`,
        preserveAspectRatio: "none",
        "aria-hidden": "true",
        "data-dot-grid-mode": "mask",
        style: {
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex,
          opacity: clampedIntensity,
          ...style
        },
        children: [
          /* @__PURE__ */ jsxs8("defs", { children: [
            /* @__PURE__ */ jsx14(
              "pattern",
              {
                id: maskBasePatId,
                width: safeSpacing,
                height: safeSpacing,
                patternUnits: "userSpaceOnUse",
                children: renderPatternMarker(shape, half, half, dotRadius, resolvedBaseColor)
              }
            ),
            /* @__PURE__ */ jsx14(
              "pattern",
              {
                id: maskHiPatId,
                width: safeSpacing,
                height: safeSpacing,
                patternUnits: "userSpaceOnUse",
                children: renderPatternMarker(
                  shape,
                  half,
                  half,
                  dotRadius * 1.75,
                  resolvedAccent
                )
              }
            ),
            isRadar ? /* @__PURE__ */ jsxs8("linearGradient", { id: waveGradId, x1: "0%", y1: "0%", x2: "100%", y2: "0%", children: [
              /* @__PURE__ */ jsx14("stop", { offset: `${(waveStopInner * 100).toFixed(1)}%`, stopColor: maskDark, stopOpacity: 0 }),
              /* @__PURE__ */ jsx14("stop", { offset: `${(waveStopPeak * 100).toFixed(1)}%`, stopColor: maskLight, stopOpacity: 0.95 }),
              /* @__PURE__ */ jsx14("stop", { offset: `${(waveStopOuter * 100).toFixed(1)}%`, stopColor: maskDark, stopOpacity: 0 })
            ] }) : /* @__PURE__ */ jsxs8(
              "radialGradient",
              {
                id: waveGradId,
                gradientUnits: "userSpaceOnUse",
                cx: originX,
                cy: originY,
                r: radialOuterR,
                children: [
                  /* @__PURE__ */ jsx14("stop", { offset: `${(waveStopInner * 100).toFixed(1)}%`, stopColor: maskDark, stopOpacity: 0 }),
                  /* @__PURE__ */ jsx14("stop", { offset: `${(waveStopPeak * 100).toFixed(1)}%`, stopColor: maskLight, stopOpacity: 0.95 }),
                  /* @__PURE__ */ jsx14("stop", { offset: `${(waveStopOuter * 100).toFixed(1)}%`, stopColor: maskDark, stopOpacity: 0 })
                ]
              }
            ),
            /* @__PURE__ */ jsx14("mask", { id: waveMaskId, maskContentUnits: "userSpaceOnUse", children: /* @__PURE__ */ jsx14(
              "rect",
              {
                x: 0,
                y: 0,
                width: canvasWidth,
                height: canvasHeight,
                fill: `url(#${waveGradId})`
              }
            ) }),
            renderEdgeAndQuietMaskDefs
          ] }),
          /* @__PURE__ */ jsxs8("g", { mask: wrapMaskAttr, children: [
            /* @__PURE__ */ jsx14(
              "rect",
              {
                x: 0,
                y: 0,
                width: canvasWidth,
                height: canvasHeight,
                fill: `url(#${maskBasePatId})`
              }
            ),
            /* @__PURE__ */ jsx14(
              "rect",
              {
                x: 0,
                y: 0,
                width: canvasWidth,
                height: canvasHeight,
                fill: `url(#${maskHiPatId})`,
                mask: `url(#${waveMaskId})`
              }
            )
          ] })
        ]
      }
    );
  }
  const xOffset = (canvasWidth - (cols - 1) * safeSpacing) / 2;
  const yOffset = (canvasHeight - (rows - 1) * safeSpacing) / 2;
  const fadePx = safeEdgeFade / 100 * Math.min(canvasWidth, canvasHeight);
  const nodes = [];
  for (let r = 0; r < rows; r++) {
    const py = yOffset + r * safeSpacing;
    for (let c = 0; c < cols; c++) {
      const px = xOffset + c * safeSpacing;
      const dist = effectiveVariant === "radar" ? Math.abs(px - radarX) : Math.abs(Math.hypot(px - originX, py - originY) - waveRadius);
      const boost = Math.max(0, 1 - dist / Math.max(1, bandWidth));
      const smoothBoost = boost * boost * (3 - 2 * boost);
      const radius = dotRadius * (1 + smoothBoost * 1.15);
      const isHighlighted = smoothBoost > 0.15;
      const edgeMul = fadePx > 0 ? computeEdgeFadeOpacity(px, py, canvasWidth, canvasHeight, fadePx) : 1;
      const quietMul = safeQuiet > 0.01 ? computeQuietZoneAttenuation(px, py, canvasWidth, canvasHeight, safeQuiet) : 1;
      const alphaMul = clampedIntensity * edgeMul * quietMul;
      if (alphaMul <= 0.01) {
        continue;
      }
      if (shape === "dot") {
        nodes.push(
          /* @__PURE__ */ jsx14(
            "circle",
            {
              cx: px,
              cy: py,
              r: radius,
              fill: isHighlighted ? resolvedAccent : resolvedBaseColor,
              fillOpacity: isHighlighted ? (0.28 + smoothBoost * 0.65) * alphaMul : alphaMul
            },
            `d-${r}-${c}`
          )
        );
      } else {
        const arm = radius * (shape === "plus" ? 2.5 : 2.1);
        nodes.push(
          /* @__PURE__ */ jsx14(
            "path",
            {
              d: `M ${px - arm} ${py} H ${px + arm} M ${px} ${py - arm} V ${py + arm}`,
              stroke: isHighlighted ? resolvedAccent : resolvedBaseColor,
              strokeWidth: Math.max(1, dotRadius * (0.75 + smoothBoost * 0.6)),
              strokeOpacity: isHighlighted ? (0.3 + smoothBoost * 0.65) * alphaMul : alphaMul
            },
            `c-${r}-${c}`
          )
        );
      }
    }
  }
  return /* @__PURE__ */ jsx14(
    "svg",
    {
      width: "100%",
      height: "100%",
      viewBox: `0 0 ${canvasWidth} ${canvasHeight}`,
      preserveAspectRatio: "none",
      "aria-hidden": "true",
      "data-dot-grid-mode": "nodes",
      style: {
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex,
        ...style
      },
      children: nodes
    }
  );
};

// src/libs/core/effects/backdrops/ParticleField.tsx
import { random as random3 } from "remotion";
import { jsx as jsx15 } from "react/jsx-runtime";
var wrapModulo = (v, max) => {
  if (max <= 0) {
    return 0;
  }
  return (v % max + max) % max;
};
var ParticleField = ({
  preset = "dust",
  shape,
  count = 36,
  colors,
  minSize = 3,
  maxSize = 9,
  speed = 1,
  origin = { x: 50, y: 50 },
  depthStrata = 1,
  edgeFadePx = 64,
  avoidCenterPct = 0,
  seamlessLoop = false,
  zIndex = STAGE_Z_LAYERS.backdrop,
  delayFrames,
  delaySec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  seed,
  style
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const resolvedSeed = useDeterministicSeed(seed, "particle-field");
  const frame = useSafeFrame();
  const {
    width: canvasWidth,
    height: canvasHeight,
    fps,
    durationInFrames,
    isStatic,
    hasExplicitFrame
  } = useSafeVideoConfig();
  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;
  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  if (disabled) {
    return null;
  }
  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior === "disabled") {
    return null;
  }
  const resolvedShape = shape ?? (preset === "confetti" ? "rect" : "circle");
  const palette = colors && colors.length > 0 ? colors : [
    ...theme.effects?.auroraPalette ?? theme.colors.seriesPalette.slice(0, 3),
    theme.colors.warning
  ];
  const maxCap = resolvedQuality === "fast" ? 16 : resolvedQuality === "balanced" ? 48 : 96;
  const resolvedCount = Math.max(0, Math.min(maxCap, Math.round(count)));
  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const freezeParticles = isStatic && !hasExplicitFrame || capabilities.reducedMotion;
  const effectiveFrame = freezeParticles ? 45 : Math.max(0, frame - resolvedDelay);
  const safeLoopFrames = Math.max(1, durationInFrames);
  const loopPhase = (effectiveFrame % safeLoopFrames + safeLoopFrames) % safeLoopFrames / safeLoopFrames;
  const loopTheta = loopPhase * Math.PI * 2;
  const t = effectiveFrame / Math.max(1, fps) * speed;
  const originPxX = origin.x / 100 * canvasWidth;
  const originPxY = origin.y / 100 * canvasHeight;
  const safeStrata = Math.max(1, Math.min(3, depthStrata));
  const normalizedAvoidRatio = avoidCenterPct > 1 ? Math.min(0.95, avoidCenterPct / 100) : Math.max(0, Math.min(0.95, avoidCenterPct));
  const quietStrength = normalizedAvoidRatio;
  const particles = Array.from({ length: resolvedCount }, (_, idx) => {
    const r0 = random3(`${resolvedSeed}-x-${idx}`);
    const r1 = random3(`${resolvedSeed}-y-${idx}`);
    const r2 = random3(`${resolvedSeed}-vx-${idx}`);
    const r3 = random3(`${resolvedSeed}-vy-${idx}`);
    const r4 = random3(`${resolvedSeed}-sz-${idx}`);
    const r5 = random3(`${resolvedSeed}-ph-${idx}`);
    const r6 = random3(`${resolvedSeed}-op-${idx}`);
    const stratumIndex = safeStrata > 1 ? idx % safeStrata : 0;
    const stratumRatio = safeStrata > 1 ? 0.55 + stratumIndex / (safeStrata - 1) * 0.45 : 1;
    const size = (minSize + (maxSize - minSize) * r4) * stratumRatio;
    const color = palette[idx % palette.length];
    const phase = r5 * Math.PI * 2;
    const baseOpacity = (0.35 + 0.55 * r6) * clampedIntensity * (0.55 + 0.45 * stratumRatio);
    let px = r0 * canvasWidth;
    let py = r1 * canvasHeight;
    let vxAngleDeg = 0;
    let rotationDeg = 0;
    let scaleY = 1;
    let opacity = baseOpacity;
    if (seamlessLoop) {
      const kHarmonic = 1 + idx % 2;
      if (preset === "electrons") {
        const minDim = Math.min(canvasWidth, canvasHeight);
        const orbitRx = minDim * (0.14 + r0 * 0.34);
        const orbitRy = minDim * (0.09 + r1 * 0.24);
        const dir = idx % 2 === 0 ? 1 : -1;
        const tilt = (r3 - 0.5) * 0.7;
        const lx = orbitRx * Math.cos(dir * loopTheta * kHarmonic + phase);
        const ly = orbitRy * Math.sin(dir * loopTheta * kHarmonic + phase);
        px = originPxX + lx * Math.cos(tilt) - ly * Math.sin(tilt);
        py = originPxY + lx * Math.sin(tilt) + ly * Math.cos(tilt);
        opacity *= 0.65 + 0.35 * Math.sin(loopTheta + phase);
      } else {
        const cyclesX = preset === "flow" ? 1 : 0;
        const cyclesY = preset === "sparks" ? -1 : preset === "confetti" ? 1 : 0;
        const uX = wrapModulo(r0 + cyclesX * loopPhase * stratumRatio, 1);
        const uY = wrapModulo(r1 + cyclesY * loopPhase * stratumRatio, 1);
        const ampX = 24 + r2 * 36;
        const ampY = 18 + r3 * 28;
        px = wrapModulo(
          uX * canvasWidth + Math.sin(loopTheta * kHarmonic + phase) * ampX,
          canvasWidth
        );
        py = wrapModulo(
          uY * canvasHeight + Math.cos(loopTheta * kHarmonic + phase) * ampY,
          canvasHeight
        );
        rotationDeg = (r2 * 360 + loopPhase * 360 * kHarmonic) % 360;
        vxAngleDeg = preset === "sparks" ? -90 + Math.cos(loopTheta + phase) * 14 : Math.atan2(
          Math.sin(loopTheta + phase) * ampY,
          Math.cos(loopTheta + phase) * ampX + 40
        ) * (180 / Math.PI);
        opacity *= 0.7 + 0.3 * Math.sin(loopTheta + phase);
      }
    } else if (preset === "dust" || preset === "flow") {
      const vx = preset === "flow" ? (62 + r2 * 45) * stratumRatio : (r2 - 0.5) * 28 * stratumRatio;
      const vy = preset === "flow" ? (r3 - 0.5) * 20 * stratumRatio : (-10 - r3 * 22) * stratumRatio;
      const rawDx = vx * t + Math.sin(t * 1.1 + phase) * 26;
      const rawDy = vy * t + Math.cos(t * 0.8 + phase) * 18;
      px = wrapModulo(px + rawDx, canvasWidth);
      py = wrapModulo(py + rawDy, canvasHeight);
      vxAngleDeg = Math.atan2(
        vy - Math.sin(t * 0.8 + phase) * 14.4,
        vx + Math.cos(t * 1.1 + phase) * 28.6
      ) * 180 / Math.PI;
      opacity *= 0.6 + 0.4 * Math.sin(t * 1.4 + phase);
    } else if (preset === "sparks") {
      const vx = (r2 - 0.5) * 45 * stratumRatio;
      const vy = (-75 - r3 * 130) * stratumRatio;
      px = wrapModulo(
        px + vx * t + Math.sin(t * 3.2 + phase) * 18,
        canvasWidth
      );
      py = wrapModulo(py + vy * t, canvasHeight);
      vxAngleDeg = Math.atan2(vy, vx) * 180 / Math.PI;
      opacity *= 0.45 + 0.55 * Math.abs(Math.sin(t * 4 + phase));
    } else if (preset === "confetti") {
      const cycleSec = 4.2;
      const localSec = wrapModulo(t + r5 * cycleSec, cycleSec);
      const angle = (r2 - 0.5) * Math.PI * 1.4 - Math.PI / 2;
      const launchSpeed = 240 + r3 * 360;
      const vx = Math.cos(angle) * launchSpeed;
      const vy = Math.sin(angle) * launchSpeed;
      const gravity = 280;
      px = wrapModulo(
        originPxX + vx * localSec + Math.sin(localSec * 4 + phase) * 22,
        canvasWidth
      );
      py = originPxY + vy * localSec + 0.5 * gravity * localSec * localSec;
      rotationDeg = (r2 * 360 + localSec * (120 + r3 * 180)) % 360;
      scaleY = Math.cos(localSec * 6 + phase);
      opacity *= localSec > cycleSec - 0.6 ? Math.max(0, (cycleSec - localSec) / 0.6) : 1;
    } else {
      const minDim = Math.min(canvasWidth, canvasHeight);
      const orbitRx = minDim * (0.14 + r0 * 0.34);
      const orbitRy = minDim * (0.09 + r1 * 0.24);
      const omega = (0.7 + r2 * 1.1) * (idx % 2 === 0 ? 1 : -1) * stratumRatio;
      const tilt = (r3 - 0.5) * 0.7;
      const lx = orbitRx * Math.cos(omega * t + phase);
      const ly = orbitRy * Math.sin(omega * t + phase);
      px = originPxX + lx * Math.cos(tilt) - ly * Math.sin(tilt);
      py = originPxY + lx * Math.sin(tilt) + ly * Math.cos(tilt);
      vxAngleDeg = (omega * t + phase) * (180 / Math.PI) + 90;
      opacity *= 0.55 + 0.45 * Math.sin(t * 2.5 + phase);
    }
    if (edgeFadePx > 0 && preset !== "confetti" && preset !== "electrons") {
      opacity *= computeEdgeFadeOpacity(
        px,
        py,
        canvasWidth,
        canvasHeight,
        edgeFadePx
      );
    }
    if (quietStrength > 0.01) {
      opacity *= computeQuietZoneAttenuation(
        px,
        py,
        canvasWidth,
        canvasHeight,
        quietStrength,
        0.42
      );
    }
    return {
      key: `p-${idx}`,
      px,
      py,
      size,
      color,
      rotationDeg,
      vxAngleDeg,
      scaleY,
      opacity
    };
  });
  return /* @__PURE__ */ jsx15(
    "svg",
    {
      width: "100%",
      height: "100%",
      viewBox: `0 0 ${canvasWidth} ${canvasHeight}`,
      preserveAspectRatio: "none",
      "aria-hidden": "true",
      "data-particle-preset": preset,
      "data-particle-shape": resolvedShape,
      style: {
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex,
        ...style
      },
      children: particles.map((p) => {
        if (p.opacity <= 0.01 || p.py < -40 || p.py > canvasHeight + 40) {
          return null;
        }
        if (resolvedShape === "rect") {
          const w = p.size * 1.6;
          const h = p.size * 0.9;
          return /* @__PURE__ */ jsx15(
            "rect",
            {
              x: -w / 2,
              y: -h / 2,
              width: w,
              height: h,
              rx: 1.5,
              fill: p.color,
              fillOpacity: p.opacity,
              transform: `translate(${p.px.toFixed(2)}, ${p.py.toFixed(2)}) rotate(${p.rotationDeg.toFixed(1)}) scale(1, ${p.scaleY.toFixed(3)})`
            },
            p.key
          );
        }
        if (resolvedShape === "streak") {
          const len = p.size * 3.2;
          const thick = Math.max(1.5, p.size * 0.45);
          return /* @__PURE__ */ jsx15(
            "rect",
            {
              x: -len / 2,
              y: -thick / 2,
              width: len,
              height: thick,
              rx: thick / 2,
              fill: p.color,
              fillOpacity: p.opacity,
              transform: `translate(${p.px.toFixed(2)}, ${p.py.toFixed(2)}) rotate(${p.vxAngleDeg.toFixed(1)})`
            },
            p.key
          );
        }
        if (resolvedShape === "star") {
          const rOuter = p.size * 1.45;
          const rInner = rOuter * 0.42;
          const d = [
            `M 0 ${(-rOuter).toFixed(2)}`,
            `L ${rInner.toFixed(2)} ${(-rInner).toFixed(2)}`,
            `L ${rOuter.toFixed(2)} 0`,
            `L ${rInner.toFixed(2)} ${rInner.toFixed(2)}`,
            `L 0 ${rOuter.toFixed(2)}`,
            `L ${(-rInner).toFixed(2)} ${rInner.toFixed(2)}`,
            `L ${(-rOuter).toFixed(2)} 0`,
            `L ${(-rInner).toFixed(2)} ${(-rInner).toFixed(2)} Z`
          ].join(" ");
          return /* @__PURE__ */ jsx15(
            "path",
            {
              d,
              fill: p.color,
              fillOpacity: p.opacity,
              transform: `translate(${p.px.toFixed(2)}, ${p.py.toFixed(2)})`
            },
            p.key
          );
        }
        if (resolvedShape === "hexagon") {
          const r = p.size * 1.3;
          const pts = Array.from({ length: 6 }, (_, k) => {
            const a = k * Math.PI / 3;
            return `${(r * Math.cos(a)).toFixed(2)},${(r * Math.sin(a)).toFixed(2)}`;
          });
          return /* @__PURE__ */ jsx15(
            "polygon",
            {
              points: pts.join(" "),
              fill: p.color,
              fillOpacity: p.opacity,
              transform: `translate(${p.px.toFixed(2)}, ${p.py.toFixed(2)}) rotate(${p.rotationDeg.toFixed(1)})`
            },
            p.key
          );
        }
        return /* @__PURE__ */ jsx15(
          "circle",
          {
            cx: Number(p.px.toFixed(2)),
            cy: Number(p.py.toFixed(2)),
            r: p.size,
            fill: p.color,
            fillOpacity: p.opacity
          },
          p.key
        );
      })
    }
  );
};

// src/libs/core/effects/atmosphere/FilmGrainOverlay.tsx
import { jsx as jsx16, jsxs as jsxs9 } from "react/jsx-runtime";
var hashSeedNumber = (seed) => {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 9973;
  }
  return Math.max(1, hash);
};
var FilmGrainOverlay = ({
  variant = "silver-halide",
  opacity,
  baseFrequency,
  numOctaves = 2,
  animated = false,
  holdFrames = 4,
  tiled,
  tileSizePx = 256,
  blendMode,
  zIndex = STAGE_Z_LAYERS.atmosphere,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  seed,
  style
}) => {
  const filterId = useSvgId("film-grain");
  const tilePatternId = useSvgId("film-tile");
  const resolvedSeed = useDeterministicSeed(seed, "film-grain");
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const {
    width: canvasWidth,
    height: canvasHeight,
    isStatic,
    hasExplicitFrame
  } = useSafeVideoConfig();
  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;
  if (disabled || resolvedQuality === "fast") {
    return null;
  }
  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior === "disabled") {
    return null;
  }
  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const resolvedOpacity = (opacity ?? theme.effects?.grainOpacity ?? 0.035) * clampedIntensity;
  if (resolvedOpacity <= 1e-3) {
    return null;
  }
  const baseSeed = hashSeedNumber(resolvedSeed);
  const safeHold = Math.max(1, holdFrames);
  const shouldAnimateGrain = animated && !(isStatic && !hasExplicitFrame) && !capabilities.reducedMotion;
  const grainSeed = shouldAnimateGrain ? baseSeed + Math.floor(Math.max(0, frame) / safeHold) : baseSeed;
  const resolvedOctaves = resolvedQuality === "high" ? Math.max(1, Math.min(3, numOctaves)) : 1;
  const resolvedBaseFreq = baseFrequency ?? (variant === "paper-fibers" ? "0.18 0.92" : 0.78);
  const useTiledPattern = tiled !== void 0 ? tiled : resolvedQuality !== "high";
  const safeTileSize = Math.max(64, Math.min(512, Math.round(tileSizePx)));
  const resolvedBlendMode = blendMode ?? (variant === "paper-fibers" ? theme.mode === "light" ? "multiply" : "overlay" : void 0);
  return /* @__PURE__ */ jsxs9(
    "svg",
    {
      width: "100%",
      height: "100%",
      viewBox: `0 0 ${canvasWidth} ${canvasHeight}`,
      preserveAspectRatio: "none",
      "aria-hidden": "true",
      "data-film-grain-variant": variant,
      "data-film-grain-tiled": useTiledPattern ? "true" : "false",
      style: {
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex,
        opacity: resolvedOpacity,
        mixBlendMode: resolvedBlendMode,
        ...style
      },
      children: [
        /* @__PURE__ */ jsxs9("defs", { children: [
          /* @__PURE__ */ jsxs9("filter", { id: filterId, x: "0%", y: "0%", width: "100%", height: "100%", children: [
            /* @__PURE__ */ jsx16(
              "feTurbulence",
              {
                type: "fractalNoise",
                baseFrequency: resolvedBaseFreq,
                numOctaves: resolvedOctaves,
                seed: grainSeed,
                stitchTiles: "stitch"
              }
            ),
            /* @__PURE__ */ jsx16("feColorMatrix", { type: "saturate", values: "0" })
          ] }),
          useTiledPattern && /* @__PURE__ */ jsx16(
            "pattern",
            {
              id: tilePatternId,
              width: safeTileSize,
              height: safeTileSize,
              patternUnits: "userSpaceOnUse",
              children: /* @__PURE__ */ jsx16(
                "rect",
                {
                  x: 0,
                  y: 0,
                  width: safeTileSize,
                  height: safeTileSize,
                  fill: theme.colors.surface,
                  filter: `url(#${filterId})`
                }
              )
            }
          )
        ] }),
        useTiledPattern ? /* @__PURE__ */ jsx16(
          "rect",
          {
            x: 0,
            y: 0,
            width: canvasWidth,
            height: canvasHeight,
            fill: `url(#${tilePatternId})`
          }
        ) : /* @__PURE__ */ jsx16(
          "rect",
          {
            x: 0,
            y: 0,
            width: canvasWidth,
            height: canvasHeight,
            fill: theme.colors.surface,
            filter: `url(#${filterId})`
          }
        )
      ]
    }
  );
};

// src/libs/core/effects/backdrops/BlueprintGridBackdrop.tsx
import { Fragment as Fragment3, jsx as jsx17, jsxs as jsxs10 } from "react/jsx-runtime";
var clamp2 = (v, min, max) => !Number.isFinite(v) ? min : Math.max(min, Math.min(max, v));
var BlueprintGridBackdrop = ({
  variant = "graph-paper",
  majorStepPx = 120,
  subdivisions = 5,
  origin,
  radialDivisions = 12,
  showCrosshairs = true,
  animated = true,
  periodFrames,
  periodSec,
  radialFade = 0.65,
  color,
  accentColor,
  zIndex = STAGE_Z_LAYERS.backdrop,
  delayFrames,
  delaySec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  style
}) => {
  const minorPatternId = useSvgId("bp-minor");
  const majorPatternId = useSvgId("bp-major");
  const fadeGradId = useSvgId("bp-fade-grad");
  const fadeMaskId = useSvgId("bp-fade-mask");
  const radarGradId = useSvgId("bp-radar-grad");
  const horizonGradId = useSvgId("bp-horizon-grad");
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const stage = useStageContext();
  const frame = useSafeFrame();
  const {
    width: canvasWidth,
    height: canvasHeight,
    fps,
    isStatic,
    hasExplicitFrame
  } = useSafeVideoConfig();
  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;
  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const resolvedPeriod = resolveTimingFrames({
    frames: periodFrames,
    seconds: periodSec,
    fps,
    fallbackFrames: 240
  });
  if (disabled) {
    return null;
  }
  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior === "disabled") {
    return null;
  }
  const clampedIntensity = clamp2(intensity, 0, 1);
  if (clampedIntensity <= 1e-3) {
    return null;
  }
  const freezeMotion = !animated || capabilities.reducedMotion || isStatic && !hasExplicitFrame || resolvedQuality === "fast";
  const safePeriod = Math.max(1, resolvedPeriod);
  const localFrame = Math.max(0, frame - resolvedDelay);
  const loopPhase = freezeMotion ? 0 : (localFrame % safePeriod + safePeriod) % safePeriod / safePeriod;
  const theta = loopPhase * Math.PI * 2;
  const bgLuminance = getRelativeLuminance(theme.colors.background);
  const isVeryDark = theme.mode === "dark" && bgLuminance < 0.015;
  const isWarmLight = theme.mode === "light" && bgLuminance < 0.96;
  const majorBaseColor = color ?? (theme.mode === "dark" ? theme.colors.textMuted : isWarmLight ? theme.colors.accent : theme.colors.textPrimary);
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const majorAlpha = (isVeryDark ? 0.18 : theme.mode === "dark" ? 0.17 : isWarmLight ? 0.12 : 0.1) * clampedIntensity;
  const minorAlpha = majorAlpha * 0.42;
  const majorStroke = toRgba(majorBaseColor, majorAlpha);
  const minorStroke = toRgba(
    isWarmLight ? theme.colors.textMuted : majorBaseColor,
    minorAlpha
  );
  const crosshairStroke = toRgba(resolvedAccent, majorAlpha * 1.35);
  const densityScale = clamp2(stage.scaleFrom1080p || 1, 0.75, 1.25);
  const safeMajor = Math.max(48, majorStepPx * densityScale);
  const safeSubs = Math.max(2, Math.min(10, Math.round(subdivisions)));
  const minorStep = safeMajor / safeSubs;
  const safeRadialFade = clamp2(radialFade, 0, 1);
  const fadeMaskUrl = safeRadialFade > 0.02 ? `url(#${fadeMaskId})` : void 0;
  const renderFadeDefs = safeRadialFade > 0.02 ? /* @__PURE__ */ jsxs10(Fragment3, { children: [
    /* @__PURE__ */ jsxs10("radialGradient", { id: fadeGradId, cx: "50%", cy: "50%", r: "68%", children: [
      /* @__PURE__ */ jsx17(
        "stop",
        {
          offset: "0%",
          stopColor: theme.colors.textPrimary,
          stopOpacity: 1
        }
      ),
      /* @__PURE__ */ jsx17(
        "stop",
        {
          offset: `${(100 - safeRadialFade * 42).toFixed(1)}%`,
          stopColor: theme.colors.textPrimary,
          stopOpacity: 0.88
        }
      ),
      /* @__PURE__ */ jsx17(
        "stop",
        {
          offset: "100%",
          stopColor: theme.colors.textPrimary,
          stopOpacity: Math.max(0.05, 1 - safeRadialFade)
        }
      )
    ] }),
    /* @__PURE__ */ jsx17("mask", { id: fadeMaskId, maskContentUnits: "userSpaceOnUse", children: /* @__PURE__ */ jsx17(
      "rect",
      {
        x: 0,
        y: 0,
        width: canvasWidth,
        height: canvasHeight,
        fill: `url(#${fadeGradId})`
      }
    ) })
  ] }) : null;
  if (variant === "graph-paper") {
    const panX = freezeMotion ? 0 : loopPhase * safeMajor;
    const panY = freezeMotion ? 0 : loopPhase * safeMajor * 0.5;
    const patternTransform = panX !== 0 || panY !== 0 ? `translate(${panX.toFixed(2)} ${panY.toFixed(2)})` : void 0;
    const arm = Math.min(7, Math.max(3, safeMajor * 0.045));
    return /* @__PURE__ */ jsxs10(
      "svg",
      {
        width: "100%",
        height: "100%",
        viewBox: `0 0 ${canvasWidth} ${canvasHeight}`,
        preserveAspectRatio: "none",
        "aria-hidden": "true",
        "data-blueprint-variant": "graph-paper",
        "data-blueprint-frozen": freezeMotion ? "true" : "false",
        style: {
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex,
          ...style
        },
        children: [
          /* @__PURE__ */ jsxs10("defs", { children: [
            /* @__PURE__ */ jsx17(
              "pattern",
              {
                id: minorPatternId,
                width: minorStep,
                height: minorStep,
                patternUnits: "userSpaceOnUse",
                patternTransform,
                children: /* @__PURE__ */ jsx17(
                  "path",
                  {
                    d: `M ${minorStep.toFixed(2)} 0 L 0 0 0 ${minorStep.toFixed(2)}`,
                    fill: "none",
                    stroke: minorStroke,
                    strokeWidth: 0.75
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxs10(
              "pattern",
              {
                id: majorPatternId,
                width: safeMajor,
                height: safeMajor,
                patternUnits: "userSpaceOnUse",
                patternTransform,
                children: [
                  /* @__PURE__ */ jsx17(
                    "path",
                    {
                      d: `M ${safeMajor.toFixed(2)} 0 L 0 0 0 ${safeMajor.toFixed(2)}`,
                      fill: "none",
                      stroke: majorStroke,
                      strokeWidth: 1.25
                    }
                  ),
                  showCrosshairs && resolvedQuality !== "fast" && /* @__PURE__ */ jsx17(
                    "path",
                    {
                      d: `M 0 ${arm.toFixed(1)} V 0 H ${arm.toFixed(1)} M ${(safeMajor - arm).toFixed(1)} 0 H ${safeMajor.toFixed(1)}`,
                      fill: "none",
                      stroke: crosshairStroke,
                      strokeWidth: 1.4
                    }
                  )
                ]
              }
            ),
            renderFadeDefs
          ] }),
          /* @__PURE__ */ jsxs10("g", { mask: fadeMaskUrl, children: [
            resolvedQuality !== "fast" && /* @__PURE__ */ jsx17(
              "rect",
              {
                x: 0,
                y: 0,
                width: canvasWidth,
                height: canvasHeight,
                fill: `url(#${minorPatternId})`
              }
            ),
            /* @__PURE__ */ jsx17(
              "rect",
              {
                x: 0,
                y: 0,
                width: canvasWidth,
                height: canvasHeight,
                fill: `url(#${majorPatternId})`
              }
            )
          ] })
        ]
      }
    );
  }
  if (variant === "polar") {
    const resolvedOrigin2 = origin ?? { x: 50, y: stage.isPortrait ? 44 : 50 };
    const cx = clamp2(resolvedOrigin2.x, 0, 100) / 100 * canvasWidth;
    const cy = clamp2(resolvedOrigin2.y, 0, 100) / 100 * canvasHeight;
    const maxRadius = Math.hypot(
      Math.max(cx, canvasWidth - cx),
      Math.max(cy, canvasHeight - cy)
    );
    const ringCount = Math.max(
      3,
      Math.min(
        resolvedQuality === "fast" ? 5 : 10,
        Math.ceil(maxRadius / safeMajor)
      )
    );
    const spokeCap = resolvedQuality === "fast" ? 8 : resolvedQuality === "balanced" ? 16 : 24;
    const spokes = Math.max(4, Math.min(spokeCap, Math.round(radialDivisions)));
    const sweepArcSpan = Math.PI * 0.28;
    const sweepEndAngle = theta;
    const sweepStartAngle = theta - sweepArcSpan;
    const sweepR = maxRadius * 0.92;
    const x1 = cx + Math.cos(sweepStartAngle) * sweepR;
    const y1 = cy + Math.sin(sweepStartAngle) * sweepR;
    const x2 = cx + Math.cos(sweepEndAngle) * sweepR;
    const y2 = cy + Math.sin(sweepEndAngle) * sweepR;
    const sweepPathD = `M ${cx.toFixed(1)} ${cy.toFixed(1)} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${sweepR.toFixed(1)} ${sweepR.toFixed(1)} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`;
    return /* @__PURE__ */ jsxs10(
      "svg",
      {
        width: "100%",
        height: "100%",
        viewBox: `0 0 ${canvasWidth} ${canvasHeight}`,
        preserveAspectRatio: "none",
        "aria-hidden": "true",
        "data-blueprint-variant": "polar",
        "data-blueprint-frozen": freezeMotion ? "true" : "false",
        style: {
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex,
          ...style
        },
        children: [
          /* @__PURE__ */ jsxs10("defs", { children: [
            /* @__PURE__ */ jsxs10(
              "radialGradient",
              {
                id: radarGradId,
                gradientUnits: "userSpaceOnUse",
                cx,
                cy,
                r: sweepR,
                children: [
                  /* @__PURE__ */ jsx17("stop", { offset: "0%", stopColor: resolvedAccent, stopOpacity: 0.22 * clampedIntensity }),
                  /* @__PURE__ */ jsx17("stop", { offset: "65%", stopColor: resolvedAccent, stopOpacity: 0.08 * clampedIntensity }),
                  /* @__PURE__ */ jsx17("stop", { offset: "100%", stopColor: resolvedAccent, stopOpacity: 0 })
                ]
              }
            ),
            renderFadeDefs
          ] }),
          /* @__PURE__ */ jsxs10("g", { mask: fadeMaskUrl, children: [
            Array.from({ length: ringCount }, (_, idx) => {
              const r = (idx + 1) * safeMajor;
              const isMajor = (idx + 1) % 2 === 0;
              return /* @__PURE__ */ jsx17(
                "circle",
                {
                  cx,
                  cy,
                  r,
                  fill: "none",
                  stroke: isMajor ? majorStroke : minorStroke,
                  strokeWidth: isMajor ? 1.2 : 0.85,
                  strokeDasharray: isMajor ? void 0 : "4 6"
                },
                `polar-r-${idx}`
              );
            }),
            Array.from({ length: spokes }, (_, idx) => {
              const angle = idx / spokes * Math.PI * 2;
              const tx = cx + Math.cos(angle) * maxRadius;
              const ty = cy + Math.sin(angle) * maxRadius;
              const isCardinal = idx % Math.max(1, Math.round(spokes / 4)) === 0;
              return /* @__PURE__ */ jsx17(
                "line",
                {
                  x1: cx,
                  y1: cy,
                  x2: tx,
                  y2: ty,
                  stroke: isCardinal ? majorStroke : minorStroke,
                  strokeWidth: isCardinal ? 1.25 : 0.75
                },
                `polar-s-${idx}`
              );
            }),
            showCrosshairs && /* @__PURE__ */ jsx17(
              "path",
              {
                d: `M ${(cx - 12).toFixed(1)} ${cy.toFixed(1)} H ${(cx + 12).toFixed(1)} M ${cx.toFixed(1)} ${(cy - 12).toFixed(1)} V ${(cy + 12).toFixed(1)}`,
                fill: "none",
                stroke: crosshairStroke,
                strokeWidth: 1.5
              }
            ),
            !freezeMotion && /* @__PURE__ */ jsxs10("g", { children: [
              /* @__PURE__ */ jsx17("path", { d: sweepPathD, fill: `url(#${radarGradId})` }),
              /* @__PURE__ */ jsx17(
                "line",
                {
                  x1: cx,
                  y1: cy,
                  x2,
                  y2,
                  stroke: toRgba(resolvedAccent, majorAlpha * 1.9),
                  strokeWidth: 1.5
                }
              )
            ] })
          ] })
        ]
      }
    );
  }
  const resolvedOrigin = origin ?? { x: 50, y: stage.isPortrait ? 36 : 42 };
  const vanishXRatio = clamp2(resolvedOrigin.x, 10, 90) / 100;
  const horizonYRatio = clamp2(resolvedOrigin.y, 15, 78) / 100;
  const grid = projectHorizonFloorGrid({
    width: canvasWidth,
    height: canvasHeight,
    vanishXRatio,
    horizonYRatio,
    travelPhase: freezeMotion ? 0.25 : loopPhase,
    radialCount: resolvedQuality === "fast" ? Math.min(10, radialDivisions) : Math.min(28, Math.max(6, radialDivisions)),
    horizontalCount: resolvedQuality === "fast" ? 8 : 14
  });
  const glowAlpha = (theme.mode === "dark" ? 0.24 : 0.14) * clampedIntensity;
  return /* @__PURE__ */ jsxs10(
    "svg",
    {
      width: "100%",
      height: "100%",
      viewBox: `0 0 ${canvasWidth} ${canvasHeight}`,
      preserveAspectRatio: "none",
      "aria-hidden": "true",
      "data-blueprint-variant": "horizon-3d",
      "data-blueprint-frozen": freezeMotion ? "true" : "false",
      style: {
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex,
        ...style
      },
      children: [
        /* @__PURE__ */ jsxs10("defs", { children: [
          /* @__PURE__ */ jsxs10("linearGradient", { id: horizonGradId, x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
            /* @__PURE__ */ jsx17("stop", { offset: "0%", stopColor: resolvedAccent, stopOpacity: glowAlpha }),
            /* @__PURE__ */ jsx17("stop", { offset: "35%", stopColor: resolvedAccent, stopOpacity: glowAlpha * 0.22 }),
            /* @__PURE__ */ jsx17("stop", { offset: "100%", stopColor: resolvedAccent, stopOpacity: 0 })
          ] }),
          renderFadeDefs
        ] }),
        /* @__PURE__ */ jsxs10("g", { mask: fadeMaskUrl, children: [
          /* @__PURE__ */ jsx17(
            "rect",
            {
              x: 0,
              y: grid.horizonY,
              width: canvasWidth,
              height: Math.max(1, canvasHeight - grid.horizonY),
              fill: `url(#${horizonGradId})`
            }
          ),
          grid.radialLines.map((ln, idx) => /* @__PURE__ */ jsx17(
            "line",
            {
              x1: ln.x1,
              y1: ln.y1,
              x2: ln.x2,
              y2: ln.y2,
              stroke: majorStroke,
              strokeWidth: 1
            },
            `h3-r-${idx}`
          )),
          grid.horizontalLines.map((hl, idx) => /* @__PURE__ */ jsx17(
            "line",
            {
              x1: 0,
              y1: hl.y,
              x2: canvasWidth,
              y2: hl.y,
              stroke: majorStroke,
              strokeOpacity: hl.opacity,
              strokeWidth: 1.1
            },
            `h3-h-${idx}`
          )),
          /* @__PURE__ */ jsx17(
            "line",
            {
              x1: 0,
              y1: grid.horizonY,
              x2: canvasWidth,
              y2: grid.horizonY,
              stroke: toRgba(resolvedAccent, majorAlpha * 1.85),
              strokeWidth: 1.6
            }
          ),
          showCrosshairs && /* @__PURE__ */ jsx17(
            "circle",
            {
              cx: grid.vanishX,
              cy: grid.horizonY,
              r: 3.5,
              fill: resolvedAccent,
              fillOpacity: majorAlpha * 2.2
            }
          )
        ] })
      ]
    }
  );
};

// src/libs/core/effects/backdrops/ContourWaveBackdrop.tsx
import { Fragment as Fragment4, jsx as jsx18, jsxs as jsxs11 } from "react/jsx-runtime";
var clamp3 = (v, min, max) => !Number.isFinite(v) ? min : Math.max(min, Math.min(max, v));
function samplePaletteColor(palette, t) {
  if (palette.length === 0) {
    return "rgb(56, 189, 248)";
  }
  if (palette.length === 1) {
    return palette[0];
  }
  const clamped = clamp3(t, 0, 1);
  const scaled = clamped * (palette.length - 1);
  const idx = Math.min(palette.length - 2, Math.floor(scaled));
  const localT = scaled - idx;
  return lerpRgbColor(palette[idx], palette[idx + 1], localT);
}
var ContourWaveBackdrop = ({
  variant = "topographic",
  levels = 7,
  frequency = 1,
  amplitude,
  filledBands = true,
  quietCenter = 0.45,
  periodFrames,
  periodSec,
  colors,
  strokeWidth = 1.6,
  zIndex = STAGE_Z_LAYERS.backdrop,
  delayFrames,
  delaySec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  seed,
  style
}) => {
  const quietGradId = useSvgId("cw-quiet-grad");
  const quietMaskId = useSvgId("cw-quiet-mask");
  const silkGradBaseId = useSvgId("cw-silk-grad");
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const resolvedSeed = useDeterministicSeed(seed, "contour-wave");
  const frame = useSafeFrame();
  const {
    width: canvasWidth,
    height: canvasHeight,
    fps,
    isStatic,
    hasExplicitFrame
  } = useSafeVideoConfig();
  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;
  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const resolvedPeriod = resolveTimingFrames({
    frames: periodFrames,
    seconds: periodSec,
    fps,
    fallbackFrames: 240
  });
  if (disabled) {
    return null;
  }
  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior === "disabled") {
    return null;
  }
  const clampedIntensity = clamp3(intensity, 0, 1);
  if (clampedIntensity <= 1e-3) {
    return null;
  }
  const palette = colors && colors.length > 0 ? colors : theme.effects?.auroraPalette ?? theme.colors.seriesPalette.slice(0, 3);
  const bgLuminance = getRelativeLuminance(theme.colors.background);
  const defaultStrokeAlpha = theme.mode === "dark" ? bgLuminance < 0.015 ? 0.22 : 0.24 : bgLuminance > 0.92 ? 0.16 : 0.18;
  const resolvedStrokeAlpha = defaultStrokeAlpha * clampedIntensity;
  const freezeMotion = capabilities.reducedMotion || isStatic && !hasExplicitFrame;
  const safePeriod = Math.max(1, resolvedPeriod);
  const localFrame = Math.max(0, frame - resolvedDelay);
  const loopPhase = freezeMotion ? 0.14 : (localFrame % safePeriod + safePeriod) % safePeriod / safePeriod;
  const theta = loopPhase * Math.PI * 2;
  const maxLevels = resolvedQuality === "fast" ? 4 : resolvedQuality === "balanced" ? 7 : 10;
  const resolvedLevels = Math.max(2, Math.min(maxLevels, Math.round(levels)));
  const safeFreq = clamp3(frequency, 0.25, 4);
  const safeQuiet = clamp3(quietCenter, 0, 0.9);
  const maskAttr = safeQuiet > 0.01 ? `url(#${quietMaskId})` : void 0;
  const renderQuietMaskDefs = safeQuiet > 0.01 ? /* @__PURE__ */ jsxs11(Fragment4, { children: [
    /* @__PURE__ */ jsxs11("radialGradient", { id: quietGradId, cx: "50%", cy: "50%", r: "58%", children: [
      /* @__PURE__ */ jsx18(
        "stop",
        {
          offset: "0%",
          stopColor: theme.colors.textPrimary,
          stopOpacity: Math.max(0.06, 1 - safeQuiet)
        }
      ),
      /* @__PURE__ */ jsx18(
        "stop",
        {
          offset: "55%",
          stopColor: theme.colors.textPrimary,
          stopOpacity: Math.max(0.25, 1 - safeQuiet * 0.4)
        }
      ),
      /* @__PURE__ */ jsx18(
        "stop",
        {
          offset: "100%",
          stopColor: theme.colors.textPrimary,
          stopOpacity: 1
        }
      )
    ] }),
    /* @__PURE__ */ jsx18("mask", { id: quietMaskId, maskContentUnits: "userSpaceOnUse", children: /* @__PURE__ */ jsx18(
      "rect",
      {
        x: 0,
        y: 0,
        width: canvasWidth,
        height: canvasHeight,
        fill: `url(#${quietGradId})`
      }
    ) })
  ] }) : null;
  if (variant === "silks") {
    const silkAmplitude = amplitude ?? 52;
    const stepPx = resolvedQuality === "fast" ? 96 : resolvedQuality === "balanced" ? 56 : 36;
    const bands = Array.from({ length: resolvedLevels }, (_, lv) => {
      const ratio = resolvedLevels > 1 ? lv / (resolvedLevels - 1) : 0.5;
      const bandColor = samplePaletteColor(palette, ratio);
      const { pathD, skirtPathD, baselineY } = sampleHarmonicRibbonPath({
        width: canvasWidth,
        height: canvasHeight,
        levelIndex: lv,
        totalLevels: resolvedLevels,
        theta,
        frequency: safeFreq,
        amplitude: silkAmplitude,
        stepPx
      });
      return {
        key: `silk-${lv}`,
        gradId: `${silkGradBaseId}-${lv}`,
        bandColor,
        pathD,
        skirtPathD,
        baselineY,
        ratio
      };
    });
    return /* @__PURE__ */ jsxs11(
      "svg",
      {
        width: "100%",
        height: "100%",
        viewBox: `0 0 ${canvasWidth} ${canvasHeight}`,
        preserveAspectRatio: "none",
        "aria-hidden": "true",
        "data-contour-variant": "silks",
        "data-contour-frozen": freezeMotion ? "true" : "false",
        style: {
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex,
          ...style
        },
        children: [
          /* @__PURE__ */ jsxs11("defs", { children: [
            filledBands && resolvedQuality !== "fast" && bands.map((b) => /* @__PURE__ */ jsxs11(
              "linearGradient",
              {
                id: b.gradId,
                x1: "0%",
                y1: "0%",
                x2: "0%",
                y2: "100%",
                children: [
                  /* @__PURE__ */ jsx18(
                    "stop",
                    {
                      offset: "0%",
                      stopColor: b.bandColor,
                      stopOpacity: resolvedStrokeAlpha * 0.42
                    }
                  ),
                  /* @__PURE__ */ jsx18(
                    "stop",
                    {
                      offset: "48%",
                      stopColor: b.bandColor,
                      stopOpacity: resolvedStrokeAlpha * 0.12
                    }
                  ),
                  /* @__PURE__ */ jsx18("stop", { offset: "100%", stopColor: b.bandColor, stopOpacity: 0 })
                ]
              },
              b.gradId
            )),
            renderQuietMaskDefs
          ] }),
          /* @__PURE__ */ jsx18("g", { mask: maskAttr, children: bands.map((b) => /* @__PURE__ */ jsxs11("g", { children: [
            filledBands && resolvedQuality !== "fast" && /* @__PURE__ */ jsx18("path", { d: b.skirtPathD, fill: `url(#${b.gradId})` }),
            /* @__PURE__ */ jsx18(
              "path",
              {
                d: b.pathD,
                fill: "none",
                stroke: toRgba(
                  b.bandColor,
                  resolvedStrokeAlpha * (0.7 + b.ratio * 0.45)
                ),
                strokeWidth,
                strokeLinecap: "round",
                strokeLinejoin: "round"
              }
            )
          ] }, b.key)) })
        ]
      }
    );
  }
  const gridCols = resolvedQuality === "fast" ? 18 : resolvedQuality === "balanced" ? 26 : 38;
  const gridRows = resolvedQuality === "fast" ? 10 : resolvedQuality === "balanced" ? 15 : 22;
  const seedOffset = seededBackdropUnit(resolvedSeed) * 12;
  const topoAmplitude = amplitude !== void 0 ? clamp3(amplitude, 0.25, 2.5) : 1;
  const isolines = sampleContourIsolines({
    width: canvasWidth,
    height: canvasHeight,
    cols: gridCols,
    rows: gridRows,
    levels: resolvedLevels,
    theta,
    frequency: safeFreq,
    amplitude: topoAmplitude,
    seedOffset
  });
  return /* @__PURE__ */ jsxs11(
    "svg",
    {
      width: "100%",
      height: "100%",
      viewBox: `0 0 ${canvasWidth} ${canvasHeight}`,
      preserveAspectRatio: "none",
      "aria-hidden": "true",
      "data-contour-variant": "topographic",
      "data-contour-frozen": freezeMotion ? "true" : "false",
      style: {
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex,
        ...style
      },
      children: [
        /* @__PURE__ */ jsx18("defs", { children: renderQuietMaskDefs }),
        /* @__PURE__ */ jsx18("g", { mask: maskAttr, children: isolines.map((band) => {
          const t = resolvedLevels > 1 ? band.levelIndex / (resolvedLevels - 1) : 0.5;
          const bandColor = samplePaletteColor(palette, t);
          const isIndexContour = band.levelIndex % 2 === 0;
          return /* @__PURE__ */ jsx18(
            "path",
            {
              d: band.pathD,
              fill: "none",
              stroke: toRgba(
                bandColor,
                resolvedStrokeAlpha * (isIndexContour ? 1.15 : 0.78)
              ),
              strokeWidth: isIndexContour ? strokeWidth * 1.18 : strokeWidth * 0.86,
              strokeLinecap: "round",
              strokeLinejoin: "round"
            },
            `iso-${band.levelIndex}`
          );
        }) })
      ]
    }
  );
};

// src/libs/core/effects/backdrops/ConstellationBackdrop.tsx
import { jsx as jsx19, jsxs as jsxs12 } from "react/jsx-runtime";
var clamp4 = (v, min, max) => !Number.isFinite(v) ? min : Math.max(min, Math.min(max, v));
var ConstellationBackdrop = ({
  variant = "network",
  count,
  connectRadiusPx = 210,
  quietCenter = 0.45,
  periodFrames,
  periodSec,
  speed = 1,
  nodeColor,
  lineColor,
  accentColor,
  showPulse = true,
  zIndex = STAGE_Z_LAYERS.backdrop,
  delayFrames,
  delaySec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  seed,
  style
}) => {
  const quietGradId = useSvgId("cs-quiet-grad");
  const quietMaskId = useSvgId("cs-quiet-mask");
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const resolvedSeed = useDeterministicSeed(seed, "constellation");
  const frame = useSafeFrame();
  const {
    width: canvasWidth,
    height: canvasHeight,
    fps,
    isStatic,
    hasExplicitFrame
  } = useSafeVideoConfig();
  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;
  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const resolvedPeriod = resolveTimingFrames({
    frames: periodFrames,
    seconds: periodSec,
    fps,
    fallbackFrames: 240
  });
  if (disabled) {
    return null;
  }
  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior === "disabled") {
    return null;
  }
  const clampedIntensity = clamp4(intensity, 0, 1);
  if (clampedIntensity <= 1e-3) {
    return null;
  }
  const freezeMotion = capabilities.reducedMotion || isStatic && !hasExplicitFrame;
  const safePeriod = Math.max(1, resolvedPeriod);
  const localFrame = Math.max(0, frame - resolvedDelay) * speed;
  const loopPhase = freezeMotion ? 0.12 : (localFrame % safePeriod + safePeriod) % safePeriod / safePeriod;
  const theta = loopPhase * Math.PI * 2;
  const areaRatio = clamp4(
    Math.sqrt(canvasWidth * canvasHeight / (1920 * 1080)),
    0.65,
    1.35
  );
  const bgLuminance = getRelativeLuminance(theme.colors.background);
  const isVeryDark = theme.mode === "dark" && bgLuminance < 0.015;
  const baseNodeAlpha = (isVeryDark ? 0.55 : theme.mode === "dark" ? 0.45 : bgLuminance > 0.92 ? 0.28 : 0.32) * clampedIntensity;
  const baseLineAlpha = (isVeryDark ? 0.24 : theme.mode === "dark" ? 0.22 : bgLuminance > 0.92 ? 0.12 : 0.14) * clampedIntensity;
  const resolvedNodeColor = nodeColor ?? (theme.mode === "dark" ? theme.colors.textSecondary : theme.colors.textPrimary);
  const resolvedLineColor = lineColor ?? theme.colors.accent;
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const safeQuiet = clamp4(quietCenter, 0, 0.85);
  const pulseActive = showPulse && !freezeMotion && resolvedQuality !== "fast";
  if (variant === "flow-streams") {
    const streamCap = resolvedQuality === "fast" ? 12 : resolvedQuality === "balanced" ? 20 : 32;
    const defaultStreams = resolvedQuality === "fast" ? 10 : resolvedQuality === "balanced" ? 20 : 30;
    const requested = count ?? Math.round(defaultStreams * areaRatio);
    const resolvedStreamCount = Math.max(1, Math.min(streamCap, requested));
    const streams = traceAmbientFlowStreams({
      width: canvasWidth,
      height: canvasHeight,
      count: resolvedStreamCount,
      steps: resolvedQuality === "high" ? 30 : 22,
      stepLengthPx: 22 * areaRatio,
      theta,
      seedPrefix: resolvedSeed
    });
    const maskAttr = safeQuiet > 0.01 ? `url(#${quietMaskId})` : void 0;
    return /* @__PURE__ */ jsxs12(
      "svg",
      {
        width: "100%",
        height: "100%",
        viewBox: `0 0 ${canvasWidth} ${canvasHeight}`,
        preserveAspectRatio: "none",
        "aria-hidden": "true",
        "data-constellation-variant": "flow-streams",
        "data-constellation-frozen": freezeMotion ? "true" : "false",
        "data-constellation-nodes": streams.length,
        style: {
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex,
          ...style
        },
        children: [
          safeQuiet > 0.01 && /* @__PURE__ */ jsxs12("defs", { children: [
            /* @__PURE__ */ jsxs12("radialGradient", { id: quietGradId, cx: "50%", cy: "50%", r: "56%", children: [
              /* @__PURE__ */ jsx19(
                "stop",
                {
                  offset: "0%",
                  stopColor: theme.colors.textPrimary,
                  stopOpacity: Math.max(0.08, 1 - safeQuiet)
                }
              ),
              /* @__PURE__ */ jsx19(
                "stop",
                {
                  offset: "58%",
                  stopColor: theme.colors.textPrimary,
                  stopOpacity: Math.max(0.32, 1 - safeQuiet * 0.35)
                }
              ),
              /* @__PURE__ */ jsx19(
                "stop",
                {
                  offset: "100%",
                  stopColor: theme.colors.textPrimary,
                  stopOpacity: 1
                }
              )
            ] }),
            /* @__PURE__ */ jsx19("mask", { id: quietMaskId, maskContentUnits: "userSpaceOnUse", children: /* @__PURE__ */ jsx19(
              "rect",
              {
                x: 0,
                y: 0,
                width: canvasWidth,
                height: canvasHeight,
                fill: `url(#${quietGradId})`
              }
            ) })
          ] }),
          /* @__PURE__ */ jsx19("g", { mask: maskAttr, children: streams.map((stream, idx) => {
            const dashTravel = -((loopPhase + stream.phaseOffset) * 260);
            return /* @__PURE__ */ jsxs12("g", { children: [
              /* @__PURE__ */ jsx19(
                "path",
                {
                  d: stream.pathD,
                  fill: "none",
                  stroke: toRgba(resolvedLineColor, baseLineAlpha * 0.9),
                  strokeWidth: 1.35,
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                }
              ),
              pulseActive && idx % 2 === 0 && /* @__PURE__ */ jsx19(
                "path",
                {
                  d: stream.pathD,
                  fill: "none",
                  stroke: toRgba(resolvedAccent, baseNodeAlpha * 0.85),
                  strokeWidth: 2,
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  strokeDasharray: "24 140",
                  strokeDashoffset: dashTravel.toFixed(1)
                }
              )
            ] }, stream.id);
          }) })
        ]
      }
    );
  }
  const nodeCap = resolvedQuality === "fast" ? 14 : resolvedQuality === "balanced" ? 26 : 42;
  const defaultNodes = resolvedQuality === "fast" ? 12 : resolvedQuality === "balanced" ? 24 : 36;
  const requestedNodes = count ?? Math.round(defaultNodes * areaRatio);
  const resolvedNodeCount = Math.max(0, Math.min(nodeCap, requestedNodes));
  const scaledConnectRadius = Math.max(32, connectRadiusPx * areaRatio);
  const network = buildConstellationNetwork({
    width: canvasWidth,
    height: canvasHeight,
    count: resolvedNodeCount,
    theta,
    connectRadiusPx: scaledConnectRadius,
    quietStrength: safeQuiet,
    marginPx: 48 * areaRatio,
    seedPrefix: resolvedSeed
  });
  return /* @__PURE__ */ jsxs12(
    "svg",
    {
      width: "100%",
      height: "100%",
      viewBox: `0 0 ${canvasWidth} ${canvasHeight}`,
      preserveAspectRatio: "none",
      "aria-hidden": "true",
      "data-constellation-variant": "network",
      "data-constellation-frozen": freezeMotion ? "true" : "false",
      "data-constellation-nodes": network.nodes.length,
      style: {
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex,
        ...style
      },
      children: [
        network.edges.map((edge, idx) => {
          const isHighlighted = pulseActive && idx % 5 === 0;
          return /* @__PURE__ */ jsx19(
            "line",
            {
              x1: edge.x1.toFixed(2),
              y1: edge.y1.toFixed(2),
              x2: edge.x2.toFixed(2),
              y2: edge.y2.toFixed(2),
              stroke: isHighlighted ? resolvedAccent : resolvedLineColor,
              strokeOpacity: edge.opacity * baseLineAlpha * (isHighlighted ? 1.45 : 1),
              strokeWidth: isHighlighted ? 1.4 : 1.05
            },
            edge.id
          );
        }),
        network.nodes.map((node, idx) => {
          const isHub = idx % 5 === 0;
          const pulseWave = pulseActive ? 0.5 + 0.5 * Math.sin(theta * 2 + idx * 0.9) : 0;
          return /* @__PURE__ */ jsxs12("g", { children: [
            isHub && pulseActive && /* @__PURE__ */ jsx19(
              "circle",
              {
                cx: node.x.toFixed(2),
                cy: node.y.toFixed(2),
                r: (node.radius * (2.2 + pulseWave * 1.4)).toFixed(2),
                fill: "none",
                stroke: resolvedAccent,
                strokeOpacity: node.opacity * baseLineAlpha * (0.9 - pulseWave * 0.5),
                strokeWidth: 1.1
              }
            ),
            /* @__PURE__ */ jsx19(
              "circle",
              {
                cx: node.x.toFixed(2),
                cy: node.y.toFixed(2),
                r: node.radius.toFixed(2),
                fill: isHub ? resolvedAccent : resolvedNodeColor,
                fillOpacity: node.opacity * baseNodeAlpha
              }
            )
          ] }, node.id);
        })
      ]
    }
  );
};

// src/libs/core/effects/atmosphere/AtmosphericVignette.tsx
import { jsx as jsx20 } from "react/jsx-runtime";
var AtmosphericVignette = ({
  focusCenter = [50, 50],
  innerRadiusPct = 42,
  outerRadiusPct = 98,
  color,
  cornerGlowColor,
  cornerGlowPosition = [14, 14],
  zIndex = STAGE_Z_LAYERS.atmosphere,
  delayFrames = 0,
  delaySec,
  durationFrames = 0,
  durationSec,
  intensity = 1,
  staticBehavior,
  disabled = false,
  style
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;
  const { progress } = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: durationSec !== void 0 ? void 0 : durationFrames,
    durationSec,
    easing: "editorialOut",
    staticBehavior: resolvedStaticBehavior,
    disabled
  });
  if (disabled) {
    return null;
  }
  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  if (clampedIntensity <= 2e-3) {
    return null;
  }
  const baseColor = color ?? theme.effects.vignetteColor;
  const transparentEdge = toRgba(baseColor, 0);
  const safeInner = Math.max(0, Math.min(90, innerRadiusPct));
  const safeOuter = Math.max(safeInner + 5, Math.min(140, outerRadiusPct));
  const midStop = safeInner + (safeOuter - safeInner) * 0.55;
  const midTint = toRgba(baseColor, 0.42);
  const [fx, fy] = focusCenter;
  const vignetteGradient = `radial-gradient(ellipse at ${fx}% ${fy}%, ${transparentEdge} ${safeInner}%, ${midTint} ${midStop.toFixed(1)}%, ${baseColor} ${safeOuter}%)`;
  const layers = [vignetteGradient];
  if (cornerGlowColor) {
    const [gx, gy] = cornerGlowPosition;
    layers.unshift(
      `radial-gradient(circle at ${gx}% ${gy}%, ${toRgba(cornerGlowColor, 0.22)} 0%, ${toRgba(cornerGlowColor, 0)} 56%)`
    );
  }
  return /* @__PURE__ */ jsx20(
    "div",
    {
      "aria-hidden": "true",
      "data-atmospheric-vignette": "true",
      style: {
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex,
        opacity: Math.max(0, Math.min(1, progress * clampedIntensity)),
        background: layers.join(", "),
        ...style
      }
    }
  );
};

// src/libs/core/effects/backdrops/BackdropStage.tsx
import { Fragment as Fragment5, jsx as jsx21, jsxs as jsxs13 } from "react/jsx-runtime";
var QUIET_STRENGTH_MAP = {
  none: 0,
  subtle: 0.44,
  strong: 0.76
};
var BackdropStage = ({
  preset = "studio-aurora",
  quietCenter = "subtle",
  withVignette = true,
  withGrain = true,
  focusCenter = [50, 50],
  accentColor,
  zIndex = STAGE_Z_LAYERS.backdrop,
  delayFrames,
  delaySec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  seed,
  style,
  children
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const resolvedQuality = quality ?? capabilities.quality;
  if (disabled) {
    return children ? /* @__PURE__ */ jsx21(Fragment5, { children }) : null;
  }
  const quietStrength = QUIET_STRENGTH_MAP[quietCenter] ?? 0.44;
  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const bgLuminance = getRelativeLuminance(theme.colors.background);
  const isHighContrastDark = theme.mode === "dark" && bgLuminance < 6e-3;
  const customPalette = accentColor ? [accentColor, ...theme.effects?.auroraPalette?.slice(1) ?? [theme.colors.accent]] : void 0;
  const sharedTiming = {
    delayFrames,
    delaySec,
    intensity: clampedIntensity,
    quality: resolvedQuality,
    staticBehavior,
    seed
  };
  const renderPresetLayers = () => {
    switch (preset) {
      case "engineering-blueprint":
        return /* @__PURE__ */ jsxs13(Fragment5, { children: [
          /* @__PURE__ */ jsx21(
            BlueprintGridBackdrop,
            {
              ...sharedTiming,
              variant: "graph-paper",
              majorStepPx: 120,
              subdivisions: 5,
              showCrosshairs: true,
              radialFade: quietCenter === "strong" ? 0.85 : 0.65,
              color: accentColor,
              accentColor,
              zIndex: 1
            }
          ),
          /* @__PURE__ */ jsx21(
            DotGridBackdrop,
            {
              ...sharedTiming,
              variant: "pattern",
              shape: "cross",
              spacing: 120,
              edgeFadePct: 18,
              quietCenter: quietStrength,
              intensity: clampedIntensity * 0.4,
              color: accentColor,
              zIndex: 2
            }
          )
        ] });
      case "academic-notebook":
        return /* @__PURE__ */ jsxs13(Fragment5, { children: [
          /* @__PURE__ */ jsx21(
            BlueprintGridBackdrop,
            {
              ...sharedTiming,
              variant: "graph-paper",
              majorStepPx: 96,
              subdivisions: 4,
              showCrosshairs: false,
              animated: false,
              radialFade: quietCenter === "strong" ? 0.62 : 0.42,
              color: accentColor,
              accentColor,
              zIndex: 1
            }
          ),
          withGrain && /* @__PURE__ */ jsx21(
            FilmGrainOverlay,
            {
              ...sharedTiming,
              variant: "paper-fibers",
              tiled: true,
              tileSizePx: 256,
              opacity: isHighContrastDark ? 0.012 : theme.mode === "light" ? 0.032 : 0.022,
              zIndex: 3
            }
          )
        ] });
      case "quantum-mesh":
        return /* @__PURE__ */ jsxs13(Fragment5, { children: [
          /* @__PURE__ */ jsx21(
            AuroraMeshBackdrop,
            {
              ...sharedTiming,
              variant: "orbs",
              palette: customPalette,
              quietCenter: quietStrength,
              intensity: clampedIntensity * 0.78,
              zIndex: 1
            }
          ),
          /* @__PURE__ */ jsx21(
            DotGridBackdrop,
            {
              ...sharedTiming,
              variant: "ripple",
              shape: "dot",
              spacing: 56,
              edgeFadePct: 16,
              quietCenter: quietStrength,
              accentColor,
              intensity: clampedIntensity * 0.85,
              zIndex: 2
            }
          ),
          /* @__PURE__ */ jsx21(
            ParticleField,
            {
              ...sharedTiming,
              preset: "electrons",
              count: 24,
              avoidCenterPct: quietStrength,
              colors: customPalette,
              intensity: clampedIntensity * 0.75,
              zIndex: 3
            }
          )
        ] });
      case "topographic-zen":
        return /* @__PURE__ */ jsxs13(Fragment5, { children: [
          /* @__PURE__ */ jsx21(
            AuroraMeshBackdrop,
            {
              ...sharedTiming,
              variant: "spotlight-wash",
              palette: customPalette,
              quietCenter: quietStrength,
              intensity: clampedIntensity * 0.55,
              zIndex: 1
            }
          ),
          /* @__PURE__ */ jsx21(
            ContourWaveBackdrop,
            {
              ...sharedTiming,
              variant: "topographic",
              levels: 7,
              quietCenter: quietStrength,
              colors: customPalette,
              zIndex: 2
            }
          )
        ] });
      case "cyber-constellation":
        return /* @__PURE__ */ jsxs13(Fragment5, { children: [
          /* @__PURE__ */ jsx21(
            AuroraMeshBackdrop,
            {
              ...sharedTiming,
              variant: "spotlight-wash",
              palette: customPalette,
              quietCenter: quietStrength,
              intensity: clampedIntensity * 0.52,
              zIndex: 1
            }
          ),
          /* @__PURE__ */ jsx21(
            ConstellationBackdrop,
            {
              ...sharedTiming,
              variant: "network",
              quietCenter: quietStrength,
              accentColor,
              lineColor: accentColor,
              zIndex: 2
            }
          )
        ] });
      case "horizon-stage":
        return /* @__PURE__ */ jsxs13(Fragment5, { children: [
          /* @__PURE__ */ jsx21(
            AuroraMeshBackdrop,
            {
              ...sharedTiming,
              variant: "spotlight-wash",
              palette: customPalette,
              quietCenter: quietStrength * 0.65,
              intensity: clampedIntensity * 0.68,
              zIndex: 1
            }
          ),
          /* @__PURE__ */ jsx21(
            BlueprintGridBackdrop,
            {
              ...sharedTiming,
              variant: "horizon-3d",
              radialDivisions: 14,
              radialFade: 0.62,
              accentColor,
              zIndex: 2
            }
          ),
          /* @__PURE__ */ jsx21(
            ParticleField,
            {
              ...sharedTiming,
              preset: "flow",
              shape: "streak",
              count: 20,
              depthStrata: 2,
              avoidCenterPct: quietStrength,
              colors: customPalette,
              intensity: clampedIntensity * 0.7,
              zIndex: 3
            }
          )
        ] });
      case "studio-aurora":
      default:
        return /* @__PURE__ */ jsxs13(Fragment5, { children: [
          /* @__PURE__ */ jsx21(
            AuroraMeshBackdrop,
            {
              ...sharedTiming,
              variant: "ribbons",
              palette: customPalette,
              quietCenter: quietStrength,
              zIndex: 1
            }
          ),
          /* @__PURE__ */ jsx21(
            AuroraMeshBackdrop,
            {
              ...sharedTiming,
              variant: "spotlight-wash",
              palette: customPalette,
              quietCenter: quietStrength,
              intensity: clampedIntensity * 0.45,
              zIndex: 2
            }
          )
        ] });
    }
  };
  const [fx, fy] = focusCenter;
  const shouldRenderGlobalGrain = withGrain && preset !== "academic-notebook";
  const backdropStack = /* @__PURE__ */ jsxs13(
    "div",
    {
      "aria-hidden": "true",
      "data-backdrop-stage-preset": preset,
      "data-backdrop-quiet": quietCenter,
      style: {
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        zIndex,
        ...style
      },
      children: [
        renderPresetLayers(),
        quietStrength > 0.01 && /* @__PURE__ */ jsx21(
          "div",
          {
            "aria-hidden": "true",
            "data-backdrop-quiet-scrim": "true",
            style: {
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              zIndex: 4,
              background: `radial-gradient(ellipse 46% 42% at ${fx}% ${fy}%, ${toRgba(
                theme.colors.background,
                quietStrength * (theme.mode === "light" ? 0.78 : 0.64)
              )} 0%, ${toRgba(
                theme.colors.background,
                quietStrength * 0.25
              )} 52%, ${toRgba(theme.colors.background, 0)} 84%)`
            }
          }
        ),
        shouldRenderGlobalGrain && /* @__PURE__ */ jsx21(
          FilmGrainOverlay,
          {
            ...sharedTiming,
            variant: theme.mode === "light" ? "paper-fibers" : "silver-halide",
            tiled: true,
            tileSizePx: 256,
            opacity: isHighContrastDark ? 0.012 : void 0,
            zIndex: 5
          }
        ),
        withVignette && /* @__PURE__ */ jsx21(
          AtmosphericVignette,
          {
            focusCenter,
            cornerGlowColor: accentColor,
            intensity: clampedIntensity * (isHighContrastDark ? 0.45 : theme.mode === "light" ? 0.55 : 0.8),
            quality: resolvedQuality,
            staticBehavior,
            zIndex: 6
          }
        )
      ]
    }
  );
  if (!children) {
    return backdropStack;
  }
  return /* @__PURE__ */ jsxs13(
    "div",
    {
      style: {
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden"
      },
      children: [
        backdropStack,
        /* @__PURE__ */ jsx21(
          "div",
          {
            style: {
              position: "relative",
              zIndex: STAGE_Z_LAYERS.content,
              width: "100%",
              height: "100%"
            },
            children
          }
        )
      ]
    }
  );
};

// src/libs/core/effects/camera/CameraContext.tsx
import { createContext as createContext7, useContext as useContext8 } from "react";
import { jsx as jsx22 } from "react/jsx-runtime";
var DEFAULT_CAMERA_CONTEXT = {
  isActive: false,
  panOffsetX: 0,
  panOffsetY: 0,
  zoom: 1,
  rotationDeg: 0,
  shakeX: 0,
  shakeY: 0
};
var CameraContext = createContext7(DEFAULT_CAMERA_CONTEXT);
var useCameraContext = () => useContext8(CameraContext);
var CameraContextProvider = ({
  value,
  children
}) => /* @__PURE__ */ jsx22(CameraContext.Provider, { value, children });

// src/libs/core/surfaces/ShimmerSheen.tsx
import { jsx as jsx23, jsxs as jsxs14 } from "react/jsx-runtime";
var ShimmerSheen = ({
  children,
  mode = "loop",
  angleDeg = 115,
  bandWidthPct = 34,
  periodFrames,
  periodSec,
  pauseRatio = 0.45,
  color,
  borderRadius = 0,
  easing = "editorialOut",
  zIndex = 2,
  delayFrames,
  delaySec,
  durationFrames = 26,
  durationSec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  style
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const { fps, isStatic, hasExplicitFrame } = useSafeVideoConfig();
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;
  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const resolvedPeriod = Math.max(
    1,
    resolveTimingFrames({
      frames: periodFrames,
      seconds: periodSec,
      fps,
      fallbackFrames: Math.round(fps * 3)
    })
  );
  const { progress: impulseProgress } = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: durationSec !== void 0 ? void 0 : durationFrames,
    durationSec,
    easing: "linear",
    staticBehavior: resolvedStaticBehavior,
    disabled: disabled || mode !== "impulse"
  });
  const suppressSheen = disabled || capabilities.reducedMotion || clampedIntensity <= 0 || isStatic && !hasExplicitFrame && resolvedStaticBehavior === "disabled";
  let sweepProgress = -1;
  let sweepOpacity = 0;
  if (!suppressSheen) {
    if (mode === "impulse") {
      if (isStatic && !hasExplicitFrame) {
        if (resolvedStaticBehavior === "rest") {
          sweepProgress = 0.36;
          sweepOpacity = 0.65 * clampedIntensity;
        }
      } else if (impulseProgress > 0 && impulseProgress < 1) {
        sweepProgress = applyEasing(impulseProgress, easing);
        sweepOpacity = Math.sin(impulseProgress * Math.PI) * clampedIntensity;
      }
    } else {
      if (isStatic && !hasExplicitFrame) {
        sweepProgress = resolvedStaticBehavior === "rest" ? 0.34 : 0.42;
        sweepOpacity = 0.72 * clampedIntensity;
      } else {
        const localFrame = frame - resolvedDelay;
        if (localFrame >= 0) {
          const cyclePhase = localFrame % resolvedPeriod / resolvedPeriod;
          const clampedPause = Math.max(0, Math.min(0.85, pauseRatio));
          const activeRatio = Math.max(0.1, 1 - clampedPause);
          if (cyclePhase < activeRatio) {
            const rawT = cyclePhase / activeRatio;
            sweepProgress = applyEasing(rawT, easing);
            sweepOpacity = Math.sin(rawT * Math.PI) * clampedIntensity;
          }
        }
      }
    }
  }
  const baseColor = color ?? theme.effects.sheenColor;
  const edgeFade = toRgba(baseColor, 0);
  const safeBandWidth = Math.max(12, Math.min(85, bandWidthPct));
  const translateXPct = -120 + sweepProgress * 240;
  const sheenOverlay = sweepProgress >= 0 && sweepOpacity > 2e-3 ? /* @__PURE__ */ jsx23(
    "div",
    {
      "aria-hidden": "true",
      "data-shimmer-sheen-active": "true",
      style: {
        position: "absolute",
        inset: "-25%",
        pointerEvents: "none",
        zIndex,
        opacity: Math.max(0, Math.min(1, sweepOpacity)),
        transform: `translate3d(${translateXPct.toFixed(2)}%, 0, 0)`,
        background: `linear-gradient(${angleDeg}deg, ${edgeFade} ${50 - safeBandWidth / 2}%, ${baseColor} 50%, ${edgeFade} ${50 + safeBandWidth / 2}%)`,
        mixBlendMode: theme.mode === "dark" ? "screen" : "normal",
        willChange: "transform, opacity"
      }
    }
  ) : null;
  if (children === void 0 || children === null) {
    return /* @__PURE__ */ jsx23(
      "div",
      {
        "aria-hidden": "true",
        style: {
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          pointerEvents: "none",
          borderRadius,
          ...style
        },
        children: sheenOverlay
      }
    );
  }
  return /* @__PURE__ */ jsxs14(
    "div",
    {
      style: {
        position: "relative",
        overflow: "hidden",
        borderRadius,
        ...style
      },
      children: [
        /* @__PURE__ */ jsx23("div", { style: { position: "relative", zIndex: 1 }, children }),
        sheenOverlay
      ]
    }
  );
};

// src/libs/core/surfaces/GlassSurface.tsx
import { jsx as jsx24, jsxs as jsxs15 } from "react/jsx-runtime";
function scaleColorAlpha(colorStr, factor) {
  if (factor >= 0.999) {
    return colorStr;
  }
  const match = colorStr.match(
    /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([0-9.]+))?\s*\)$/i
  );
  if (!match) {
    return toRgba(colorStr, factor);
  }
  const baseAlpha = match[4] !== void 0 ? Number(match[4]) : 1;
  const scaled = Math.max(0, Math.min(1, baseAlpha * factor));
  return `rgba(${match[1]}, ${match[2]}, ${match[3]}, ${scaled.toFixed(3)})`;
}
var GlassSurface = ({
  children,
  elevation = "md",
  borderRadius = 18,
  padding = 24,
  rimLight = true,
  rimIntensity = 1,
  frostNoiseOpacity = 0,
  sheen = false,
  sheenMode = "impulse",
  backgroundColor,
  borderColor,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  style
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frostFilterId = useSvgId("glass-frost");
  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;
  if (disabled) {
    return /* @__PURE__ */ jsx24(
      "div",
      {
        style: {
          position: "relative",
          borderRadius,
          padding,
          ...style
        },
        children
      }
    );
  }
  const isFast = resolvedQuality === "fast";
  const resolvedBg = backgroundColor ?? (isFast ? theme.effects.glassFallbackBg : theme.effects.glassBg);
  const resolvedBorder = borderColor ?? theme.effects.glassBorder;
  const blurPx = theme.effects.glassBlurPx;
  const clampedRim = Math.max(0, Math.min(1, rimIntensity * Math.max(0, Math.min(1, intensity))));
  const rimTop = scaleColorAlpha(theme.effects.glassRimTopLeft, clampedRim);
  const rimBottom = scaleColorAlpha(theme.effects.glassRimBottomRight, clampedRim);
  const rimShadow = rimLight && clampedRim > 0.01 ? `inset 1px 1px 0 ${rimTop}, inset -1px -1px 0 ${rimBottom}` : "";
  const outerShadow = elevation === "flat" ? "" : theme.effects.elevationShadows[elevation];
  const combinedShadow = [rimShadow, outerShadow].filter(Boolean).join(", ") || void 0;
  const showFrostNoise = frostNoiseOpacity > 1e-3 && resolvedQuality === "high" && !capabilities.reducedMotion;
  return /* @__PURE__ */ jsxs15(
    "div",
    {
      "data-glass-surface": elevation,
      "data-glass-quality": resolvedQuality,
      style: {
        position: "relative",
        overflow: "hidden",
        borderRadius,
        padding,
        backgroundColor: resolvedBg,
        border: `1px solid ${resolvedBorder}`,
        backdropFilter: isFast ? void 0 : `blur(${blurPx}px) saturate(1.15)`,
        WebkitBackdropFilter: isFast ? void 0 : `blur(${blurPx}px) saturate(1.15)`,
        boxShadow: combinedShadow,
        ...style
      },
      children: [
        showFrostNoise && /* @__PURE__ */ jsxs15(
          "svg",
          {
            "aria-hidden": "true",
            width: "100%",
            height: "100%",
            style: {
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              opacity: Math.max(0, Math.min(0.25, frostNoiseOpacity)),
              mixBlendMode: theme.mode === "dark" ? "overlay" : "multiply",
              zIndex: 0
            },
            children: [
              /* @__PURE__ */ jsx24("defs", { children: /* @__PURE__ */ jsx24("filter", { id: frostFilterId, x: "0%", y: "0%", width: "100%", height: "100%", children: /* @__PURE__ */ jsx24(
                "feTurbulence",
                {
                  type: "fractalNoise",
                  baseFrequency: "0.85",
                  numOctaves: 2,
                  seed: 7,
                  stitchTiles: "stitch"
                }
              ) }) }),
              /* @__PURE__ */ jsx24("rect", { width: "100%", height: "100%", filter: `url(#${frostFilterId})` })
            ]
          }
        ),
        sheen && /* @__PURE__ */ jsx24(
          ShimmerSheen,
          {
            mode: sheenMode,
            delayFrames,
            delaySec,
            durationFrames,
            durationSec,
            intensity,
            quality: resolvedQuality,
            staticBehavior: resolvedStaticBehavior,
            borderRadius,
            zIndex: 2
          }
        ),
        /* @__PURE__ */ jsx24(
          "div",
          {
            style: {
              position: "relative",
              zIndex: 1,
              ...style?.height !== void 0 ? { width: "100%", height: "100%" } : null
            },
            children
          }
        )
      ]
    }
  );
};

// src/libs/core/surfaces/TiltCard3D.tsx
import { jsx as jsx25, jsxs as jsxs16 } from "react/jsx-runtime";
var TiltCard3D = ({
  children,
  mode = "float",
  perspective = 1200,
  maxRotateX = 5,
  maxRotateY = 7,
  tiltX = 0,
  tiltY = 0,
  fromRotateX = 14,
  fromRotateY = -16,
  periodFrames,
  periodSec,
  easing = "spring",
  showSheen = true,
  glass = true,
  elevation = "lg",
  rimLight = true,
  shimmer = false,
  shimmerMode = "impulse",
  frostNoiseOpacity = 0,
  borderRadius = 20,
  padding = 0,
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
  const frame = useSafeFrame();
  const { fps, isStatic, hasExplicitFrame } = useSafeVideoConfig();
  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;
  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const resolvedPeriod = resolveTimingFrames({
    frames: periodFrames,
    seconds: periodSec,
    fps,
    fallbackFrames: 150
  });
  const { progress } = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: durationSec !== void 0 ? void 0 : durationFrames,
    durationSec,
    easing,
    staticBehavior: resolvedStaticBehavior,
    disabled
  });
  if (disabled) {
    return /* @__PURE__ */ jsx25(
      "div",
      {
        style: {
          borderRadius,
          padding,
          ...style
        },
        children
      }
    );
  }
  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  let rotX = tiltX;
  let rotY = tiltY;
  let cardOpacity = 1;
  if (capabilities.reducedMotion) {
    rotX = tiltX;
    rotY = tiltY;
    cardOpacity = frame - resolvedDelay >= 0 ? 1 : 0;
  } else if (mode === "entrance") {
    rotX = fromRotateX + (tiltX - fromRotateX) * progress;
    rotY = fromRotateY + (tiltY - fromRotateY) * progress;
    cardOpacity = Math.max(0, Math.min(1, progress * 1.15));
  } else {
    const effectiveFrame = isStatic && !hasExplicitFrame ? resolvedPeriod * 0.2 : Math.max(0, frame - resolvedDelay);
    const theta = effectiveFrame / Math.max(1, resolvedPeriod) * Math.PI * 2;
    rotX = tiltX + Math.sin(theta) * maxRotateX * clampedIntensity;
    rotY = tiltY + Math.cos(theta) * maxRotateY * clampedIntensity;
  }
  const { sheenX, sheenY, specularIntensity, fresnelRim } = computeFresnelSheenParams(rotX, rotY);
  const sheenColor = theme.effects.sheenColor;
  const dynamicSheenFade = toRgba(sheenColor, 0);
  const sheenBoostOpacity = Math.max(0.55, Math.min(1, 0.55 + specularIntensity * 0.5));
  const modulatedRimIntensity = Math.max(0.35, Math.min(1, 0.55 + fresnelRim * 1.35));
  const sheenOverlay = showSheen ? /* @__PURE__ */ jsx25(
    "div",
    {
      "aria-hidden": "true",
      style: {
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity: sheenBoostOpacity,
        background: `radial-gradient(circle at ${sheenX.toFixed(1)}% ${sheenY.toFixed(1)}%, ${sheenColor} 0%, ${dynamicSheenFade} 62%)`,
        zIndex: 2
      }
    }
  ) : null;
  const transformStyle = {
    position: "relative",
    overflow: "hidden",
    borderRadius,
    opacity: cardOpacity,
    transform: `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translate3d(0, 0, 0)`,
    transformStyle: "preserve-3d"
  };
  return /* @__PURE__ */ jsx25(
    "div",
    {
      style: {
        perspective: `${perspective}px`,
        transformStyle: "preserve-3d",
        ...style
      },
      children: glass ? /* @__PURE__ */ jsxs16(
        GlassSurface,
        {
          elevation,
          borderRadius,
          padding: 0,
          rimLight,
          rimIntensity: modulatedRimIntensity,
          frostNoiseOpacity,
          sheen: shimmer,
          sheenMode: shimmerMode,
          delayFrames,
          delaySec,
          durationFrames,
          durationSec,
          intensity,
          quality: resolvedQuality,
          staticBehavior: resolvedStaticBehavior,
          style: transformStyle,
          children: [
            sheenOverlay,
            /* @__PURE__ */ jsx25("div", { style: { position: "relative", zIndex: 1, padding }, children })
          ]
        }
      ) : /* @__PURE__ */ jsxs16(
        "div",
        {
          style: {
            padding,
            boxShadow: elevation === "flat" ? void 0 : theme.effects.elevationShadows[elevation],
            ...transformStyle
          },
          children: [
            sheenOverlay,
            /* @__PURE__ */ jsx25("div", { style: { position: "relative", zIndex: 1 }, children })
          ]
        }
      )
    }
  );
};

// src/libs/core/effects/camera/DepthParallaxStack.tsx
import { createContext as createContext8, useContext as useContext9, useMemo as useMemo7 } from "react";
import { jsx as jsx26 } from "react/jsx-runtime";
var DEFAULT_PARALLAX_CONTEXT = {
  perspectivePx: 1200,
  cameraOffsetX: 0,
  cameraOffsetY: 0,
  focusZ: 0,
  dofBlurMaxPx: 0,
  dofScale: 450,
  quality: "balanced",
  reducedMotion: false
};
var DepthParallaxContext = createContext8(DEFAULT_PARALLAX_CONTEXT);
var useDepthParallaxContext = () => useContext9(DepthParallaxContext);
var DepthParallaxStack = ({
  children,
  perspectivePx = 1200,
  cameraOffsetX = 0,
  cameraOffsetY = 0,
  driftPx,
  driftPeriodFrames,
  driftPeriodSec,
  focusZ = 0,
  dofBlurMaxPx = 0,
  dofScale = 450,
  linkCamera = true,
  overflowHidden = true,
  width = "100%",
  height = "100%",
  delayFrames,
  delaySec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  style
}) => {
  const capabilities = useRenderCapabilities();
  const camera = useCameraContext();
  const frame = useSafeFrame();
  const { fps, isStatic, hasExplicitFrame } = useSafeVideoConfig();
  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;
  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const resolvedDriftPeriod = Math.max(
    1,
    resolveTimingFrames({
      frames: driftPeriodFrames,
      seconds: driftPeriodSec,
      fps,
      fallbackFrames: Math.round(fps * 6)
    })
  );
  let driftX = 0;
  let driftY = 0;
  if (driftPx && !disabled && !capabilities.reducedMotion && !(isStatic && !hasExplicitFrame && resolvedStaticBehavior === "disabled")) {
    const effectiveFrame = isStatic && !hasExplicitFrame ? resolvedDriftPeriod * 0.25 : Math.max(0, frame - resolvedDelay);
    const theta = effectiveFrame / resolvedDriftPeriod * Math.PI * 2;
    driftX = Math.sin(theta) * driftPx.x;
    driftY = Math.cos(theta * 0.5) * driftPx.y;
  }
  const linkedX = linkCamera && camera.isActive ? -camera.panOffsetX : 0;
  const linkedY = linkCamera && camera.isActive ? -camera.panOffsetY : 0;
  const effectiveOffsetX = disabled || capabilities.reducedMotion ? 0 : (cameraOffsetX + driftX + linkedX) * clampedIntensity;
  const effectiveOffsetY = disabled || capabilities.reducedMotion ? 0 : (cameraOffsetY + driftY + linkedY) * clampedIntensity;
  const contextValue = useMemo7(
    () => ({
      perspectivePx,
      cameraOffsetX: effectiveOffsetX,
      cameraOffsetY: effectiveOffsetY,
      focusZ,
      dofBlurMaxPx: disabled ? 0 : dofBlurMaxPx,
      dofScale,
      quality: resolvedQuality,
      reducedMotion: capabilities.reducedMotion
    }),
    [
      perspectivePx,
      effectiveOffsetX,
      effectiveOffsetY,
      focusZ,
      disabled,
      dofBlurMaxPx,
      dofScale,
      resolvedQuality,
      capabilities.reducedMotion
    ]
  );
  return /* @__PURE__ */ jsx26(DepthParallaxContext.Provider, { value: contextValue, children: /* @__PURE__ */ jsx26(
    "div",
    {
      "data-depth-parallax-stack": "true",
      style: {
        position: "relative",
        width,
        height,
        overflow: overflowHidden ? "hidden" : void 0,
        ...style
      },
      children
    }
  ) });
};
var ParallaxLayer = ({
  children,
  z,
  preserveSize = true,
  atmosphericFade = 0,
  zIndex,
  disableDof = false,
  style
}) => {
  const ctx = useDepthParallaxContext();
  const { scale, parallaxGain, translateX, translateY } = computeParallaxLayerTransform({
    z,
    perspectivePx: ctx.perspectivePx,
    cameraOffsetX: ctx.reducedMotion ? 0 : ctx.cameraOffsetX,
    cameraOffsetY: ctx.reducedMotion ? 0 : ctx.cameraOffsetY,
    preserveSize: ctx.reducedMotion ? true : preserveSize
  });
  const maxAllowedDof = ctx.reducedMotion || disableDof || ctx.quality === "fast" ? 0 : ctx.quality === "balanced" ? Math.min(3, ctx.dofBlurMaxPx) : ctx.dofBlurMaxPx;
  const blurPx = maxAllowedDof > 0.01 ? computeDofBlurPx(z, ctx.focusZ, ctx.dofScale, 0.25, maxAllowedDof) : 0;
  const safeFade = Math.max(0, Math.min(0.6, atmosphericFade));
  const depthFactor = safeFade > 0 && z < ctx.focusZ ? Math.min(1, Math.abs(z - ctx.focusZ) / Math.max(1, ctx.dofScale)) : 0;
  const layerOpacity = Math.max(0.2, 1 - safeFade * depthFactor);
  const resolvedZIndex = zIndex ?? Math.round(100 + z / 10);
  return /* @__PURE__ */ jsx26(
    "div",
    {
      "data-parallax-z": z,
      "data-parallax-gain": parallaxGain.toFixed(4),
      style: {
        position: "absolute",
        inset: 0,
        zIndex: resolvedZIndex,
        opacity: layerOpacity < 0.999 ? Number(layerOpacity.toFixed(3)) : void 0,
        transform: `translate3d(${translateX.toFixed(2)}px, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
        filter: blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)` : void 0,
        transformOrigin: "center center",
        willChange: "transform",
        ...style
      },
      children
    }
  );
};

// src/libs/core/effects/camera/CameraRig.tsx
import { useMemo as useMemo8 } from "react";
import { random as random4 } from "remotion";
import { jsx as jsx27 } from "react/jsx-runtime";
var CameraRig = ({
  children,
  keyframes,
  unit = "percent",
  shakes,
  perspectivePx = 0,
  defaultEasing = "editorialOut",
  clipToStage = true,
  width,
  height,
  delayFrames,
  delaySec,
  intensity = 1,
  staticBehavior,
  disabled = false,
  style
}) => {
  const frame = useSafeFrame();
  const videoConfig = useSafeVideoConfig();
  const capabilities = useRenderCapabilities();
  const rigSeed = useDeterministicSeed(void 0, "camera-rig");
  const stageWidth = Math.max(1, width ?? videoConfig.width);
  const stageHeight = Math.max(1, height ?? videoConfig.height);
  const fps = Math.max(1, videoConfig.fps);
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;
  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const sortedKeyframes = useMemo8(() => {
    const resolved = keyframes.map((kf, index) => {
      const frameAt = resolveTimingFrames({
        frames: kf.atFrame,
        seconds: kf.atSec,
        fps,
        fallbackFrames: 0
      });
      const pxX = unit === "percent" ? (kf.x ?? 50) / 100 * stageWidth : kf.x ?? stageWidth * 0.5;
      const pxY = unit === "percent" ? (kf.y ?? 50) / 100 * stageHeight : kf.y ?? stageHeight * 0.5;
      return {
        index,
        frameAt,
        x: pxX,
        y: pxY,
        zoom: Math.max(0.1, kf.zoom ?? 1),
        rotationDeg: kf.rotationDeg ?? 0,
        tiltXDeg: kf.tiltXDeg ?? 0,
        tiltYDeg: kf.tiltYDeg ?? 0,
        easing: kf.easing ?? defaultEasing
      };
    });
    return resolved.sort((a, b) => a.frameAt - b.frameAt || a.index - b.index);
  }, [keyframes, unit, stageWidth, stageHeight, fps, defaultEasing]);
  let focusX = stageWidth * 0.5;
  let focusY = stageHeight * 0.5;
  let zoom = 1;
  let rotationDeg = 0;
  let tiltXDeg = 0;
  let tiltYDeg = 0;
  let shakeX = 0;
  let shakeY = 0;
  if (!disabled && sortedKeyframes.length > 0) {
    const first = sortedKeyframes[0];
    const last = sortedKeyframes[sortedKeyframes.length - 1];
    let evalFrame = frame - resolvedDelay;
    if (videoConfig.isStatic && !videoConfig.hasExplicitFrame) {
      evalFrame = resolvedStaticBehavior === "final" ? last.frameAt : first.frameAt;
    }
    if (evalFrame <= first.frameAt || sortedKeyframes.length === 1) {
      focusX = first.x;
      focusY = first.y;
      zoom = first.zoom;
      rotationDeg = first.rotationDeg;
      tiltXDeg = first.tiltXDeg;
      tiltYDeg = first.tiltYDeg;
    } else if (evalFrame >= last.frameAt) {
      focusX = last.x;
      focusY = last.y;
      zoom = last.zoom;
      rotationDeg = last.rotationDeg;
      tiltXDeg = last.tiltXDeg;
      tiltYDeg = last.tiltYDeg;
    } else {
      let fromKf = first;
      let toKf = last;
      for (let i = 0; i < sortedKeyframes.length - 1; i++) {
        const cur = sortedKeyframes[i];
        const next = sortedKeyframes[i + 1];
        if (evalFrame >= cur.frameAt && evalFrame <= next.frameAt) {
          fromKf = cur;
          toKf = next;
          break;
        }
      }
      if (capabilities.reducedMotion) {
        const target = evalFrame >= toKf.frameAt ? toKf : fromKf;
        focusX = target.x;
        focusY = target.y;
        zoom = target.zoom;
      } else {
        const span = Math.max(1, toKf.frameAt - fromKf.frameAt);
        const rawT = Math.max(0, Math.min(1, (evalFrame - fromKf.frameAt) / span));
        const eased = applyEasing(rawT, toKf.easing);
        focusX = fromKf.x + (toKf.x - fromKf.x) * eased;
        focusY = fromKf.y + (toKf.y - fromKf.y) * eased;
        zoom = fromKf.zoom + (toKf.zoom - fromKf.zoom) * eased;
        rotationDeg = fromKf.rotationDeg + (toKf.rotationDeg - fromKf.rotationDeg) * eased;
        tiltXDeg = fromKf.tiltXDeg + (toKf.tiltXDeg - fromKf.tiltXDeg) * eased;
        tiltYDeg = fromKf.tiltYDeg + (toKf.tiltYDeg - fromKf.tiltYDeg) * eased;
      }
    }
    focusX = stageWidth * 0.5 + (focusX - stageWidth * 0.5) * clampedIntensity;
    focusY = stageHeight * 0.5 + (focusY - stageHeight * 0.5) * clampedIntensity;
    zoom = 1 + (zoom - 1) * clampedIntensity;
    rotationDeg = capabilities.reducedMotion ? 0 : rotationDeg * clampedIntensity;
    tiltXDeg = capabilities.reducedMotion ? 0 : tiltXDeg * clampedIntensity;
    tiltYDeg = capabilities.reducedMotion ? 0 : tiltYDeg * clampedIntensity;
    if (shakes && shakes.length > 0 && !capabilities.reducedMotion) {
      shakes.forEach((shake, sIdx) => {
        const startFrame = resolveTimingFrames({
          frames: shake.atFrame,
          seconds: shake.atSec,
          fps,
          fallbackFrames: 0
        });
        const shakeDurationFrames = resolveTimingFrames({
          frames: shake.durationFrames,
          seconds: shake.durationSec,
          fps,
          fallbackFrames: Math.round(fps * 0.35)
        });
        const elapsedSec = (evalFrame - startFrame) / fps;
        const durationSec = shakeDurationFrames / fps;
        const eventSeed = `${rigSeed}:shake:${sIdx}:${shake.seed ?? ""}`;
        const offset = evaluateCameraShake({
          elapsedSec,
          durationSec,
          amplitudePx: (shake.amplitudePx ?? 8) * clampedIntensity,
          direction: shake.direction,
          frequencyHz: shake.frequencyHz,
          dampingLambda: shake.dampingLambda,
          phaseX: random4(`${eventSeed}:px`) * Math.PI * 2,
          phaseY: random4(`${eventSeed}:py`) * Math.PI * 2
        });
        shakeX += offset.x;
        shakeY += offset.y;
      });
    }
  }
  const cameraContextValue = useMemo8(
    () => ({
      isActive: !disabled,
      panOffsetX: focusX - stageWidth * 0.5,
      panOffsetY: focusY - stageHeight * 0.5,
      zoom,
      rotationDeg,
      shakeX,
      shakeY
    }),
    [disabled, focusX, stageWidth, focusY, stageHeight, zoom, rotationDeg, shakeX, shakeY]
  );
  const viewportTransform = computeCameraViewportTransform({
    canvasWidth: stageWidth,
    canvasHeight: stageHeight,
    focusX,
    focusY,
    zoom,
    rotationDeg,
    shakeX,
    shakeY
  });
  const tiltTransform = !capabilities.reducedMotion && perspectivePx > 0 && (Math.abs(tiltXDeg) > 0.01 || Math.abs(tiltYDeg) > 0.01) ? ` perspective(${perspectivePx}px) rotateX(${tiltXDeg.toFixed(2)}deg) rotateY(${tiltYDeg.toFixed(2)}deg)` : "";
  return /* @__PURE__ */ jsx27(CameraContextProvider, { value: cameraContextValue, children: /* @__PURE__ */ jsx27(
    "div",
    {
      "data-camera-rig": "true",
      "data-camera-zoom": zoom.toFixed(3),
      "data-camera-reduced-motion": capabilities.reducedMotion ? "true" : "false",
      style: {
        position: "relative",
        width: stageWidth,
        height: stageHeight,
        overflow: clipToStage ? "hidden" : "visible",
        ...style
      },
      children: /* @__PURE__ */ jsx27(
        "div",
        {
          "data-camera-viewport": "true",
          style: {
            position: "relative",
            width: stageWidth,
            height: stageHeight,
            transformOrigin: "0 0",
            transform: `${viewportTransform}${tiltTransform}`,
            willChange: "transform"
          },
          children
        }
      )
    }
  ) });
};

// src/libs/core/motion/transitions/PrismSplitReveal.tsx
import { Fragment as Fragment6, jsx as jsx28, jsxs as jsxs17 } from "react/jsx-runtime";
var PrismSplitReveal = ({
  children,
  spreadPx = 22,
  verticalRatio = 0.3,
  prismColors,
  easing = "spring",
  springPreset = "snappy",
  ghostOpacity = 0.72,
  delayFrames,
  delaySec,
  durationFrames = 22,
  durationSec,
  intensity = 1,
  staticBehavior,
  disabled = false,
  style
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;
  const { progress } = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: durationSec !== void 0 ? void 0 : durationFrames,
    durationSec,
    easing,
    springPreset,
    staticBehavior: resolvedStaticBehavior,
    disabled
  });
  if (disabled) {
    return /* @__PURE__ */ jsx28("div", { style: { position: "relative", ...style }, children });
  }
  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const clampedProgress = Math.max(0, Math.min(1, progress));
  const [colorA, colorB] = prismColors ?? theme.effects.prismColors;
  const blendMode = theme.mode === "dark" ? "screen" : "multiply";
  if (capabilities.reducedMotion) {
    return /* @__PURE__ */ jsx28(
      "div",
      {
        "data-prism-split": "reduced",
        style: {
          position: "relative",
          opacity: clampedProgress,
          ...style
        },
        children
      }
    );
  }
  const remaining = Math.max(0, 1 - clampedProgress);
  const offsetX = spreadPx * clampedIntensity * remaining;
  const offsetY = offsetX * verticalRatio;
  const channelFade = clampedProgress > 2e-3 && remaining > 5e-3 ? Math.max(0, Math.min(1, ghostOpacity * Math.sin(clampedProgress * Math.PI) * clampedIntensity)) : 0;
  const showChannels = channelFade > 5e-3 && Math.abs(offsetX) > 0.25;
  const mainOpacity = Math.max(0, Math.min(1, clampedProgress * 1.12));
  return /* @__PURE__ */ jsxs17(
    "div",
    {
      "data-prism-split": showChannels ? "active" : "settled",
      style: {
        position: "relative",
        ...style
      },
      children: [
        showChannels && /* @__PURE__ */ jsxs17(Fragment6, { children: [
          /* @__PURE__ */ jsx28(
            "div",
            {
              "aria-hidden": "true",
              "data-prism-channel": "0",
              style: {
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
                color: colorA,
                textShadow: `0 0 1px ${colorA}`,
                opacity: channelFade,
                mixBlendMode: blendMode,
                transform: `translate3d(${(-offsetX).toFixed(2)}px, ${(-offsetY).toFixed(2)}px, 0)`,
                willChange: "transform, opacity"
              },
              children
            }
          ),
          /* @__PURE__ */ jsx28(
            "div",
            {
              "aria-hidden": "true",
              "data-prism-channel": "1",
              style: {
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
                color: colorB,
                textShadow: `0 0 1px ${colorB}`,
                opacity: channelFade,
                mixBlendMode: blendMode,
                transform: `translate3d(${offsetX.toFixed(2)}px, ${offsetY.toFixed(2)}px, 0)`,
                willChange: "transform, opacity"
              },
              children
            }
          )
        ] }),
        /* @__PURE__ */ jsx28(
          "div",
          {
            style: {
              position: "relative",
              zIndex: 1,
              opacity: mainOpacity
            },
            children
          }
        )
      ]
    }
  );
};

// src/libs/core/effects/temporal/MotionBlurTrail.tsx
import { jsx as jsx29, jsxs as jsxs18 } from "react/jsx-runtime";
var MotionBlurTrail = ({
  children,
  ghostCount = 4,
  stepFrames,
  stepSec,
  maxOpacity = 0.36,
  decay = 0.65,
  blurPx = 0,
  activeStartFrame,
  activeStartSec,
  activeEndFrame,
  activeEndSec,
  tintMode = "neutral",
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  style
}) => {
  const theme = useVideoTheme();
  const currentFrame = useSafeFrame();
  const videoConfig = useSafeVideoConfig();
  const capabilities = useRenderCapabilities();
  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;
  if (disabled || capabilities.reducedMotion) {
    return /* @__PURE__ */ jsx29("div", { "data-trail-ghosts": "0", style: { position: "relative", ...style }, children });
  }
  const resolvedStart = activeStartFrame !== void 0 || activeStartSec !== void 0 ? resolveTimingFrames({
    frames: activeStartFrame,
    seconds: activeStartSec,
    fps: videoConfig.fps,
    fallbackFrames: 0
  }) : -Infinity;
  const resolvedEnd = activeEndFrame !== void 0 || activeEndSec !== void 0 ? resolveTimingFrames({
    frames: activeEndFrame,
    seconds: activeEndSec,
    fps: videoConfig.fps,
    fallbackFrames: Infinity
  }) : Infinity;
  const isOutsideActiveWindow = currentFrame < resolvedStart || currentFrame > resolvedEnd;
  const qualityMaxGhosts = resolvedQuality === "fast" ? 2 : resolvedQuality === "balanced" ? 4 : 8;
  const effectiveGhosts = isOutsideActiveWindow || videoConfig.isStatic && !videoConfig.hasExplicitFrame && resolvedStaticBehavior !== "final" ? 0 : Math.max(0, Math.min(qualityMaxGhosts, Math.round(ghostCount)));
  if (effectiveGhosts === 0) {
    return /* @__PURE__ */ jsx29(
      "div",
      {
        "data-trail-ghosts": "0",
        "data-trail-tint": tintMode,
        style: { position: "relative", ...style },
        children: /* @__PURE__ */ jsx29("div", { style: { position: "relative", zIndex: 1 }, children })
      }
    );
  }
  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const safeStep = Math.max(
    1,
    resolveTimingFrames({
      frames: stepFrames,
      seconds: stepSec,
      fps: videoConfig.fps,
      fallbackFrames: 2
    })
  );
  const ghostOffsets = Array.from(
    { length: effectiveGhosts },
    (_, idx) => effectiveGhosts - idx
  );
  const chromaticColors = theme.effects.prismColors;
  return /* @__PURE__ */ jsxs18(
    "div",
    {
      "data-trail-ghosts": effectiveGhosts,
      "data-trail-tint": tintMode,
      style: { position: "relative", ...style },
      children: [
        ghostOffsets.map((k) => {
          const ghostFrame = Math.max(0, currentFrame - k * safeStep);
          const ghostOpacity = maxOpacity * Math.pow(Math.max(0.1, Math.min(0.95, decay)), k - 1) * clampedIntensity;
          const ghostBlur = resolvedQuality === "high" && blurPx > 0 ? `blur(${(blurPx * k * 0.5).toFixed(1)}px)` : void 0;
          const ghostTintColor = tintMode === "chromatic" ? chromaticColors[k % chromaticColors.length] : tintMode === "accent" ? theme.colors.accent : void 0;
          const ghostBlendMode = ghostTintColor ? theme.mode === "dark" ? "screen" : "multiply" : void 0;
          return /* @__PURE__ */ jsx29(
            StaticFrameProvider,
            {
              frame: ghostFrame,
              fps: videoConfig.fps,
              width: videoConfig.width,
              height: videoConfig.height,
              durationInFrames: videoConfig.durationInFrames,
              children: /* @__PURE__ */ jsx29(
                "div",
                {
                  "aria-hidden": "true",
                  "data-trail-ghost": k,
                  style: {
                    position: "absolute",
                    inset: 0,
                    opacity: ghostOpacity,
                    pointerEvents: "none",
                    filter: ghostBlur,
                    color: ghostTintColor,
                    mixBlendMode: ghostBlendMode
                  },
                  children
                }
              )
            },
            `trail-ghost-${k}`
          );
        }),
        /* @__PURE__ */ jsx29("div", { style: { position: "relative", zIndex: 1 }, children })
      ]
    }
  );
};
export {
  AtmosphericVignette,
  AuroraMeshBackdrop,
  BackdropStage,
  BlueprintGridBackdrop,
  CameraContext,
  CameraContextProvider,
  CameraRig,
  ConstellationBackdrop,
  ContourWaveBackdrop,
  DepthParallaxStack,
  DotGridBackdrop,
  EquationSweep,
  FilmGrainOverlay,
  GlassSurface,
  HighlighterSweep,
  LeaderCallout,
  LeaderCalloutGroup,
  MotionBlurTrail,
  ParallaxLayer,
  ParticleField,
  PrismSplitReveal,
  PulseWave,
  ShimmerSheen,
  SpotlightMask,
  SvgLeaderCallout,
  SvgPulseWave,
  TiltCard3D,
  backdropSmoothstep,
  buildConstellationNetwork,
  computeCameraViewportTransform,
  computeDofBlurPx,
  computeEdgeFadeOpacity,
  computeElbowCalloutPath,
  computeFresnelSheenParams,
  computeParallaxLayerTransform,
  computeQuietZoneAttenuation,
  evaluateCameraShake,
  evaluateToroidalHarmonicField,
  projectHorizonFloorGrid,
  relaxVerticalCalloutPositions,
  resolveAutoCalloutLabelPoint,
  sampleContourIsolines,
  sampleHarmonicRibbonPath,
  seededBackdropUnit,
  smoothstep01,
  traceAmbientFlowStreams,
  useCameraContext,
  useDepthParallaxContext
};
//# sourceMappingURL=index.js.map
