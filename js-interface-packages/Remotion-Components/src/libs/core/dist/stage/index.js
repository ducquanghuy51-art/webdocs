// src/libs/core/stage/StageLayout.tsx
import { createContext as createContext3, useContext as useContext4, useMemo as useMemo3 } from "react";
import { AbsoluteFill } from "remotion";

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

// src/libs/core/runtime/ThemeContext.tsx
import { createContext, useContext, useMemo } from "react";
import { jsx } from "react/jsx-runtime";
var ThemeContext = createContext(DEFAULT_THEME);
var useVideoTheme = () => {
  return useContext(ThemeContext);
};

// src/libs/core/timeline/TimelineContext.tsx
import { createContext as createContext2, useContext as useContext3, useMemo as useMemo2 } from "react";

// src/libs/core/timeline/remotionBridge.ts
import { useContext as useContext2 } from "react";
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

// src/libs/core/timeline/TimelineContext.tsx
import { jsx as jsx2 } from "react/jsx-runtime";
var DEFAULT_STATIC_FRAME = 120;
var DEFAULT_STATIC_VIDEO_CONFIG = {
  defaultFrame: DEFAULT_STATIC_FRAME,
  fps: 30,
  width: 1920,
  height: 1080,
  durationInFrames: 180
};
var StaticFrameContext = createContext2(null);
function useSafeVideoConfig() {
  const staticCtx = useContext3(StaticFrameContext);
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

// src/libs/core/stage/platformProfiles.ts
function computeInsets(width, height, safeArea) {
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
function buildProfile(id, label, width, height, fps, aspectLabel, orientation, safeArea, recommendedMaxStepsPerScene) {
  return {
    id,
    label,
    width,
    height,
    fps,
    aspectLabel,
    orientation,
    safeArea,
    safeInsets: computeInsets(width, height, safeArea),
    recommendedMaxStepsPerScene
  };
}
var PLATFORM_PROFILES = {
  "youtube-16x9": buildProfile(
    "youtube-16x9",
    "YouTube Video (16:9)",
    1920,
    1080,
    30,
    "16:9",
    "landscape",
    "broadcast-action",
    5
  ),
  "facebook-video-16x9": buildProfile(
    "facebook-video-16x9",
    "Facebook Video (16:9)",
    1920,
    1080,
    30,
    "16:9",
    "landscape",
    "broadcast-action",
    5
  ),
  "tiktok-9x16": buildProfile(
    "tiktok-9x16",
    "TikTok (9:16)",
    1080,
    1920,
    30,
    "9:16",
    "portrait",
    "social-vertical",
    3
  ),
  "youtube-shorts-9x16": buildProfile(
    "youtube-shorts-9x16",
    "YouTube Shorts (9:16)",
    1080,
    1920,
    30,
    "9:16",
    "portrait",
    "social-vertical",
    3
  ),
  "facebook-reels-9x16": buildProfile(
    "facebook-reels-9x16",
    "Facebook Reels (9:16)",
    1080,
    1920,
    30,
    "9:16",
    "portrait",
    "social-vertical",
    3
  ),
  "facebook-feed-4x5": buildProfile(
    "facebook-feed-4x5",
    "Facebook / Instagram Feed (4:5)",
    1080,
    1350,
    30,
    "4:5",
    "portrait",
    "broadcast-action",
    3
  ),
  "square-1x1": buildProfile(
    "square-1x1",
    "Square Post (1:1)",
    1080,
    1080,
    30,
    "1:1",
    "square",
    "broadcast-action",
    3
  )
};
function getPlatformProfile(id) {
  return PLATFORM_PROFILES[id];
}
function resolvePlatformSafeArea(platform, explicitSafeArea) {
  if (explicitSafeArea !== void 0) return explicitSafeArea;
  if (platform !== void 0) return PLATFORM_PROFILES[platform].safeArea;
  return "none";
}

// src/libs/core/stage/StageLayout.tsx
import { jsx as jsx3, jsxs } from "react/jsx-runtime";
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
var StageContext = createContext3(null);
function useStageContext() {
  const ctx = useContext4(StageContext);
  const { width, height } = useSafeVideoConfig();
  return useMemo3(
    () => ctx ?? deriveStageContextValue(width, height, "none"),
    [ctx, width, height]
  );
}
var StageLayout = ({
  children,
  backgroundColor,
  padding = 0,
  align = "center",
  safeArea,
  platform,
  applySafeInsets = false,
  showSafeGuides = false,
  style
}) => {
  const theme = useVideoTheme();
  const { width, height, isStatic } = useSafeVideoConfig();
  const resolvedSafeArea = resolvePlatformSafeArea(platform, safeArea);
  const stageValue = useMemo3(
    () => deriveStageContextValue(width, height, resolvedSafeArea),
    [width, height, resolvedSafeArea]
  );
  const safeInsets = stageValue.safeInsets;
  const resolvedPadding = applySafeInsets ? {
    paddingTop: padding + safeInsets.top,
    paddingRight: padding + safeInsets.right,
    paddingBottom: padding + safeInsets.bottom,
    paddingLeft: padding + safeInsets.left
  } : { padding };
  const layoutStyle = {
    backgroundColor: backgroundColor ?? theme.colors.background,
    color: theme.colors.textPrimary,
    fontFamily: theme.typography.fontFamily,
    justifyContent: align === "center" ? "center" : "flex-start",
    alignItems: align === "center" ? "center" : "flex-start",
    ...resolvedPadding,
    ...style
  };
  const guideOverlay = showSafeGuides && resolvedSafeArea !== "none" ? /* @__PURE__ */ jsx3(
    "div",
    {
      "aria-hidden": "true",
      "data-stage-safe-guides": resolvedSafeArea,
      style: {
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: STAGE_Z_LAYERS.atmosphere + 10
      },
      children: /* @__PURE__ */ jsx3(
        "div",
        {
          style: {
            position: "absolute",
            top: safeInsets.top,
            right: safeInsets.right,
            bottom: safeInsets.bottom,
            left: safeInsets.left,
            border: `2px dashed ${toRgba(theme.colors.accent, 0.72)}`,
            borderRadius: theme.layout.radiusSm,
            backgroundColor: "transparent",
            boxSizing: "border-box"
          },
          children: /* @__PURE__ */ jsxs(
            "span",
            {
              style: {
                position: "absolute",
                top: 8,
                left: 10,
                padding: "3px 8px",
                borderRadius: theme.layout.radiusSm,
                backgroundColor: toRgba(theme.colors.background, 0.86),
                border: `1px solid ${toRgba(theme.colors.accent, 0.5)}`,
                color: theme.colors.accent,
                fontFamily: theme.typography.monoFamily,
                fontSize: Math.max(12, Math.round(theme.typography.captionSize * 0.85)),
                fontWeight: 600
              },
              children: [
                safeArea,
                " \xB7 ",
                stageValue.orientation,
                " (",
                stageValue.width,
                "\xD7",
                stageValue.height,
                ")"
              ]
            }
          )
        }
      )
    }
  ) : null;
  const content = /* @__PURE__ */ jsxs(StageContext.Provider, { value: stageValue, children: [
    children,
    guideOverlay
  ] });
  if (isStatic) {
    return /* @__PURE__ */ jsx3(
      "div",
      {
        style: {
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          boxSizing: "border-box",
          ...layoutStyle
        },
        children: content
      }
    );
  }
  return /* @__PURE__ */ jsx3(AbsoluteFill, { style: layoutStyle, children: content });
};

// src/libs/core/stage/SafeAreaBox.tsx
import { jsx as jsx4 } from "react/jsx-runtime";
var mapFlexAlign = (val) => {
  if (val === "start") return "flex-start";
  if (val === "end") return "flex-end";
  return val;
};
var mapFlexJustify = (val) => {
  if (val === "start") return "flex-start";
  if (val === "end") return "flex-end";
  return val;
};
var SafeAreaBox = ({
  children,
  safeArea,
  extraPadding = 0,
  align = "stretch",
  justify = "center",
  style
}) => {
  const stage = useStageContext();
  const insets = safeArea !== void 0 ? computeStageSafeInsets(stage.width, stage.height, safeArea) : stage.safeInsets;
  return /* @__PURE__ */ jsx4(
    "div",
    {
      "data-safe-area-box": safeArea ?? stage.safeArea,
      style: {
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        paddingTop: insets.top + extraPadding,
        paddingRight: insets.right + extraPadding,
        paddingBottom: insets.bottom + extraPadding,
        paddingLeft: insets.left + extraPadding,
        position: "relative",
        zIndex: stage.zLayers.content,
        ...style
      },
      children: /* @__PURE__ */ jsx4(
        "div",
        {
          "data-safe-area-content": "",
          style: {
            position: "relative",
            width: "100%",
            height: "100%",
            flex: 1,
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: mapFlexAlign(align),
            justifyContent: mapFlexJustify(justify)
          },
          children
        }
      )
    }
  );
};
export {
  PLATFORM_PROFILES,
  STAGE_Z_LAYERS,
  SafeAreaBox,
  StageLayout,
  computeStageSafeInsets,
  deriveStageContextValue,
  getPlatformProfile,
  resolvePlatformSafeArea,
  useStageContext
};
//# sourceMappingURL=index.js.map
