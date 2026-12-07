// src/libs/core/runtime/RenderCapabilitiesContext.tsx
import { createContext as createContext2, useContext as useContext3, useMemo as useMemo2 } from "react";

// src/libs/core/timeline/TimelineContext.tsx
import { createContext, useContext as useContext2, useMemo } from "react";

// src/libs/core/timeline/remotionBridge.ts
import { useContext } from "react";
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
  const canUseRemotionHooks = useContext(Internals.CanUseRemotionHooks);
  const timelineState = useContext(Internals.TimelineContext);
  const sequenceContext = useContext(Internals.SequenceContext);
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
import { jsx } from "react/jsx-runtime";
var DEFAULT_STATIC_FRAME = 120;
var DEFAULT_STATIC_VIDEO_CONFIG = {
  defaultFrame: DEFAULT_STATIC_FRAME,
  fps: 30,
  width: 1920,
  height: 1080,
  durationInFrames: 180
};
var StaticFrameContext = createContext(null);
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
  const staticCtx = useContext2(StaticFrameContext);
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
  const staticCtx = useContext2(StaticFrameContext);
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
import { jsx as jsx2 } from "react/jsx-runtime";
var RenderCapabilitiesContext = createContext2(null);
function useRenderCapabilities() {
  const ctx = useContext3(RenderCapabilitiesContext);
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

// src/libs/core/runtime/ThemeContext.tsx
import { createContext as createContext3, useContext as useContext4, useMemo as useMemo3 } from "react";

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
import { jsx as jsx3 } from "react/jsx-runtime";
var ThemeContext = createContext3(DEFAULT_THEME);
var useVideoTheme = () => {
  return useContext4(ThemeContext);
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

// src/libs/core/kernel/useSvgId.ts
import { useId } from "react";
function useSvgId(prefix = "svg") {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const cleanPrefix = prefix.replace(/[^a-zA-Z0-9_-]/g, "");
  return cleanPrefix ? `${cleanPrefix}-${rawId}` : rawId;
}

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
import { spring } from "remotion";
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

// src/libs/core/surfaces/ShimmerSheen.tsx
import { jsx as jsx4, jsxs } from "react/jsx-runtime";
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
  const sheenOverlay = sweepProgress >= 0 && sweepOpacity > 2e-3 ? /* @__PURE__ */ jsx4(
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
    return /* @__PURE__ */ jsx4(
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
  return /* @__PURE__ */ jsxs(
    "div",
    {
      style: {
        position: "relative",
        overflow: "hidden",
        borderRadius,
        ...style
      },
      children: [
        /* @__PURE__ */ jsx4("div", { style: { position: "relative", zIndex: 1 }, children }),
        sheenOverlay
      ]
    }
  );
};

// src/libs/core/surfaces/GlassSurface.tsx
import { jsx as jsx5, jsxs as jsxs2 } from "react/jsx-runtime";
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
    return /* @__PURE__ */ jsx5(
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
  return /* @__PURE__ */ jsxs2(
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
        showFrostNoise && /* @__PURE__ */ jsxs2(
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
              /* @__PURE__ */ jsx5("defs", { children: /* @__PURE__ */ jsx5("filter", { id: frostFilterId, x: "0%", y: "0%", width: "100%", height: "100%", children: /* @__PURE__ */ jsx5(
                "feTurbulence",
                {
                  type: "fractalNoise",
                  baseFrequency: "0.85",
                  numOctaves: 2,
                  seed: 7,
                  stitchTiles: "stitch"
                }
              ) }) }),
              /* @__PURE__ */ jsx5("rect", { width: "100%", height: "100%", filter: `url(#${frostFilterId})` })
            ]
          }
        ),
        sheen && /* @__PURE__ */ jsx5(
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
        /* @__PURE__ */ jsx5(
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

// src/libs/core/effects/opticsMath.ts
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

// src/libs/core/surfaces/TiltCard3D.tsx
import { jsx as jsx6, jsxs as jsxs3 } from "react/jsx-runtime";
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
    return /* @__PURE__ */ jsx6(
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
  const sheenOverlay = showSheen ? /* @__PURE__ */ jsx6(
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
  return /* @__PURE__ */ jsx6(
    "div",
    {
      style: {
        perspective: `${perspective}px`,
        transformStyle: "preserve-3d",
        ...style
      },
      children: glass ? /* @__PURE__ */ jsxs3(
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
            /* @__PURE__ */ jsx6("div", { style: { position: "relative", zIndex: 1, padding }, children })
          ]
        }
      ) : /* @__PURE__ */ jsxs3(
        "div",
        {
          style: {
            padding,
            boxShadow: elevation === "flat" ? void 0 : theme.effects.elevationShadows[elevation],
            ...transformStyle
          },
          children: [
            sheenOverlay,
            /* @__PURE__ */ jsx6("div", { style: { position: "relative", zIndex: 1 }, children })
          ]
        }
      )
    }
  );
};
export {
  GlassSurface,
  ShimmerSheen,
  TiltCard3D
};
//# sourceMappingURL=index.js.map
