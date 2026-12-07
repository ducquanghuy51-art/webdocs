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
var StaticFrameContext = createContext(null);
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
  const parent = useContext2(StaticFrameContext);
  const hasLocalTransform = offsetFrames !== void 0 || playbackRate !== void 0 || loopFrames !== void 0;
  const value = useMemo(() => {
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
  return /* @__PURE__ */ jsx(StaticFrameContext.Provider, { value, children });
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

// src/libs/core/timeline/useMotionProgress.ts
import { spring } from "remotion";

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

// src/libs/core/motion/transitions/Fade.tsx
import { jsx as jsx4 } from "react/jsx-runtime";
var clamp013 = (v) => Math.max(0, Math.min(1, v));
var Fade = ({
  children,
  inFrames,
  inSec,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  delayFrames,
  delaySec,
  fromOpacity = 0,
  toOpacity = 1,
  easing = "emphasizedDecelerate",
  exitEasing = "emphasizedAccelerate",
  blurPx = 0,
  exit = "none",
  staticBehavior,
  style
}) => {
  const capabilities = useRenderCapabilities();
  const hasExplicitIn = typeof inFrames === "number" || typeof inSec === "number";
  const { progress } = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: hasExplicitIn ? inFrames : 15,
    durationSec: inSec,
    easing,
    outFrames,
    outSec,
    totalFrames,
    totalSec,
    exit,
    exitEasing,
    staticBehavior
  });
  const clamped = clamp013(progress);
  const opacity = fromOpacity + (toOpacity - fromOpacity) * clamped;
  const shouldBlur = blurPx > 0 && !capabilities.reducedMotion && capabilities.quality !== "fast";
  const currentBlur = shouldBlur ? Math.max(0, blurPx * (1 - clamped)) : 0;
  return /* @__PURE__ */ jsx4(
    "div",
    {
      style: {
        ...style,
        opacity,
        filter: currentBlur > 0.05 ? `blur(${currentBlur.toFixed(2)}px)` : style?.filter
      },
      children
    }
  );
};

// src/libs/core/motion/transitions/SpringSlide.tsx
import { jsx as jsx5 } from "react/jsx-runtime";
var clamp014 = (v) => Math.max(0, Math.min(1, v));
var SpringSlide = ({
  children,
  fromX = 0,
  fromY = 24,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  damping,
  stiffness,
  mass = 1,
  overshootClamping = false,
  easing = "spring",
  springPreset,
  bounce,
  fromOpacity,
  arcHeight = 0,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  exit = "none",
  exitX,
  exitY,
  exitEasing = "emphasizedAccelerate",
  staticBehavior,
  style
}) => {
  const capabilities = useRenderCapabilities();
  const { progress, inProgress, outProgress, phase } = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames,
    durationSec,
    easing,
    springPreset,
    bounce,
    damping,
    stiffness,
    mass,
    overshootClamping,
    outFrames,
    outSec,
    totalFrames,
    totalSec,
    exit,
    exitEasing,
    staticBehavior
  });
  if (capabilities.reducedMotion) {
    return /* @__PURE__ */ jsx5(
      "div",
      {
        style: {
          ...style,
          opacity: fromOpacity !== void 0 ? fromOpacity + (1 - fromOpacity) * clamp014(progress) : style?.opacity,
          transform: "translate3d(0.00px, 0.00px, 0)"
        },
        children
      }
    );
  }
  let translateX = 0;
  let translateY = 0;
  if (phase === "exiting" || phase === "exited") {
    const targetExitX = exitX ?? fromX;
    const targetExitY = exitY ?? fromY;
    translateX = targetExitX * outProgress;
    translateY = targetExitY * outProgress;
    if (arcHeight !== 0) {
      const arcU = clamp014(outProgress);
      translateY += arcHeight * 4 * arcU * (1 - arcU);
    }
  } else {
    translateX = fromX * (1 - inProgress);
    translateY = fromY * (1 - inProgress);
    if (arcHeight !== 0) {
      const arcU = clamp014(inProgress);
      translateY += arcHeight * 4 * arcU * (1 - arcU);
    }
  }
  const computedOpacity = fromOpacity !== void 0 ? fromOpacity + (1 - fromOpacity) * clamp014(progress) : style?.opacity;
  return /* @__PURE__ */ jsx5(
    "div",
    {
      style: {
        ...style,
        opacity: computedOpacity,
        transform: `translate3d(${translateX.toFixed(2)}px, ${translateY.toFixed(2)}px, 0)`
      },
      children
    }
  );
};

// src/libs/core/motion/transitions/ClipWipe.tsx
import { jsx as jsx6 } from "react/jsx-runtime";
var clamp015 = (v) => Math.max(0, Math.min(1, v));
var ClipWipe = ({
  children,
  direction = "ltr",
  durationFrames,
  durationSec,
  delayFrames,
  delaySec,
  easing = "editorialOut",
  featherPx = 0,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  exit = "none",
  exitEasing = "emphasizedAccelerate",
  staticBehavior,
  style
}) => {
  const hasExplicitDuration = typeof durationFrames === "number" || typeof durationSec === "number";
  const { progress } = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: hasExplicitDuration ? durationFrames : 30,
    durationSec,
    easing,
    outFrames,
    outSec,
    totalFrames,
    totalSec,
    exit,
    exitEasing,
    staticBehavior
  });
  const p = clamp015(progress);
  const hiddenPct = ((1 - p) * 100).toFixed(2);
  let clipPath = "inset(0% 0% 0% 0%)";
  if (direction === "ltr") {
    clipPath = `inset(0% ${hiddenPct}% 0% 0%)`;
  } else if (direction === "rtl") {
    clipPath = `inset(0% 0% 0% ${hiddenPct}%)`;
  } else if (direction === "ttb") {
    clipPath = `inset(0% 0% ${hiddenPct}% 0%)`;
  } else if (direction === "btt") {
    clipPath = `inset(${hiddenPct}% 0% 0% 0%)`;
  } else if (direction === "center-x") {
    const half = ((1 - p) * 50).toFixed(2);
    clipPath = `inset(0% ${half}% 0% ${half}%)`;
  } else if (direction === "center-y") {
    const half = ((1 - p) * 50).toFixed(2);
    clipPath = `inset(${half}% 0% ${half}% 0%)`;
  } else if (direction === "circle") {
    const radiusPct = (p * 75).toFixed(2);
    clipPath = `circle(${radiusPct}% at 50% 50%)`;
  } else if (direction === "diagonal") {
    const topEdge = Math.min(100, p * 200).toFixed(2);
    const bottomEdge = Math.max(0, p * 200 - 100).toFixed(2);
    clipPath = `polygon(0% 0%, ${topEdge}% 0%, ${bottomEdge}% 100%, 0% 100%)`;
  }
  let maskImage;
  if (featherPx > 0 && p > 5e-3 && p < 0.995 && (direction === "ltr" || direction === "rtl" || direction === "ttb" || direction === "btt")) {
    const pct = (p * 100).toFixed(2);
    const dirMap = {
      ltr: "to right",
      rtl: "to left",
      ttb: "to bottom",
      btt: "to top"
    };
    maskImage = `linear-gradient(${dirMap[direction]}, #000 max(0%, calc(${pct}% - ${featherPx}px)), transparent ${pct}%)`;
  }
  return /* @__PURE__ */ jsx6(
    "div",
    {
      style: {
        ...style,
        clipPath,
        WebkitMaskImage: maskImage ?? style?.WebkitMaskImage,
        maskImage: maskImage ?? style?.maskImage
      },
      children
    }
  );
};

// src/libs/core/motion/transitions/ScalePop.tsx
import { jsx as jsx7 } from "react/jsx-runtime";
var ScalePop = ({
  children,
  fromScale = 0.84,
  toScale = 1,
  fromOpacity = 0,
  origin = "center center",
  easing = "spring",
  springPreset,
  bounce,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  damping,
  stiffness,
  mass = 1,
  overshootClamping = false,
  squashStretch = 0,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  exit = "none",
  exitEasing = "emphasizedAccelerate",
  staticBehavior,
  disabled = false,
  style
}) => {
  const capabilities = useRenderCapabilities();
  const { progress, velocity, phase } = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames,
    durationSec,
    easing,
    springPreset,
    bounce,
    damping,
    stiffness,
    mass,
    overshootClamping,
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
    return /* @__PURE__ */ jsx7("div", { style, children });
  }
  const clampedOpacityProgress = Math.max(0, Math.min(1, progress));
  const currentScale = fromScale + (toScale - fromScale) * progress;
  const currentOpacity = fromOpacity + (1 - fromOpacity) * clampedOpacityProgress;
  let transform = `scale(${currentScale.toFixed(4)}) translate3d(0, 0, 0)`;
  if (squashStretch > 0 && !capabilities.reducedMotion && (phase === "entering" || phase === "exiting")) {
    const velNorm = Math.tanh(velocity * 0.25);
    const alpha = Math.min(0.28, Math.max(0, squashStretch));
    const stretch = 1 + alpha * Math.abs(velNorm);
    const sx = currentScale * stretch;
    const sy = currentScale / stretch;
    transform = `scale(${sx.toFixed(4)}, ${sy.toFixed(4)}) translate3d(0, 0, 0)`;
  }
  return /* @__PURE__ */ jsx7(
    "div",
    {
      style: {
        ...style,
        opacity: currentOpacity,
        transform,
        transformOrigin: origin
      },
      children
    }
  );
};

// src/libs/core/motion/orchestration/StaggerGroup.tsx
import React5 from "react";
import { random } from "remotion";

// src/libs/core/runtime/SeedContext.tsx
import { createContext as createContext4, useContext as useContext5, useMemo as useMemo4 } from "react";

// src/libs/core/kernel/useSvgId.ts
import { useId } from "react";
function useSvgId(prefix = "svg") {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const cleanPrefix = prefix.replace(/[^a-zA-Z0-9_-]/g, "");
  return cleanPrefix ? `${cleanPrefix}-${rawId}` : rawId;
}

// src/libs/core/runtime/SeedContext.tsx
import { jsx as jsx8 } from "react/jsx-runtime";
var SeedContext = createContext4(null);
function useDeterministicSeed(explicitSeed, scopePrefix = "fx") {
  const ctx = useContext5(SeedContext);
  const instanceToken = useSvgId(scopePrefix);
  if (explicitSeed !== void 0) {
    return ctx ? `${ctx.seed}:${explicitSeed}` : explicitSeed;
  }
  return ctx ? `${ctx.seed}:${instanceToken}` : instanceToken;
}

// src/libs/core/motion/transitions/MaskedRise.tsx
import { jsx as jsx9 } from "react/jsx-runtime";
var clamp016 = (v) => Math.max(0, Math.min(1, v));
var formatPaddingCss = (value) => {
  if (value === void 0) return "0.16em";
  if (typeof value === "number") return `${value}px`;
  return value;
};
var MaskedRise = ({
  children,
  direction = "up",
  distancePct = 108,
  tiltDeg = 0,
  overflowPadding = "0.16em",
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  easing = "editorialOut",
  exitEasing = "emphasizedAccelerate",
  springPreset,
  bounce,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  exit = "none",
  staticBehavior,
  disabled = false,
  style
}) => {
  const capabilities = useRenderCapabilities();
  const hasExplicitDuration = typeof durationFrames === "number" || typeof durationSec === "number";
  const { progress, inProgress, outProgress, phase } = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: hasExplicitDuration ? durationFrames : 20,
    durationSec,
    easing,
    springPreset,
    bounce,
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
    return /* @__PURE__ */ jsx9("div", { style, children });
  }
  const padCss = formatPaddingCss(overflowPadding);
  const hasPad = padCss !== "0" && padCss !== "0px" && padCss !== "0em";
  const outerMaskStyle = {
    overflow: "hidden",
    ...hasPad ? {
      padding: padCss,
      margin: `calc((${padCss}) * -1)`
    } : null,
    ...style
  };
  if (capabilities.reducedMotion) {
    return /* @__PURE__ */ jsx9("div", { style: outerMaskStyle, children: /* @__PURE__ */ jsx9(
      "div",
      {
        style: {
          opacity: clamp016(progress),
          transform: "translate3d(0.00px, 0.00px, 0)"
        },
        children
      }
    ) });
  }
  const isExiting = phase === "exiting" || phase === "exited";
  const signedTravelPct = isExiting ? outProgress * distancePct : (1 - inProgress) * distancePct;
  let txPct = 0;
  let tyPct = 0;
  if (direction === "up") {
    tyPct = signedTravelPct;
  } else if (direction === "down") {
    tyPct = -signedTravelPct;
  } else if (direction === "left") {
    txPct = signedTravelPct;
  } else {
    txPct = -signedTravelPct;
  }
  const activeTilt = isExiting ? -tiltDeg * outProgress : tiltDeg * (1 - inProgress);
  const transform = Math.abs(activeTilt) > 5e-3 ? `translate3d(${txPct.toFixed(2)}%, ${tyPct.toFixed(2)}%, 0) rotate(${activeTilt.toFixed(2)}deg)` : `translate3d(${txPct.toFixed(2)}%, ${tyPct.toFixed(2)}%, 0)`;
  return /* @__PURE__ */ jsx9("div", { style: outerMaskStyle, children: /* @__PURE__ */ jsx9(
    "div",
    {
      style: {
        transform,
        transformOrigin: "left bottom",
        opacity: phase === "before" || phase === "exited" ? 0 : 1
      },
      children
    }
  ) });
};

// src/libs/core/motion/orchestration/StaggerGroup.tsx
import { jsx as jsx10 } from "react/jsx-runtime";
var applyDistributionCurve = (u, distribution) => {
  const t = Math.max(0, Math.min(1, u));
  if (distribution === "easeOut") {
    return 1 - (1 - t) * (1 - t);
  }
  if (distribution === "easeIn") {
    return t * t;
  }
  return t;
};
var computeRawRank = (index, count, order, columns, gridOrigin, resolvedSeed) => {
  if (order === "reverse") {
    return count - 1 - index;
  }
  if (order === "center-out") {
    const center = (count - 1) / 2;
    return Math.abs(index - center);
  }
  if (order === "edges-in") {
    const center = (count - 1) / 2;
    const maxDist = center;
    return Math.max(0, maxDist - Math.abs(index - center));
  }
  if (order === "grid-radial") {
    const cols = Math.max(1, columns);
    const rows = Math.max(1, Math.ceil(count / cols));
    const r = Math.floor(index / cols);
    const c = index % cols;
    let r0 = (rows - 1) / 2;
    let c0 = (cols - 1) / 2;
    if (gridOrigin === "top-left") {
      r0 = 0;
      c0 = 0;
    } else if (Array.isArray(gridOrigin)) {
      r0 = gridOrigin[0];
      c0 = gridOrigin[1];
    }
    return Math.hypot(r - r0, c - c0);
  }
  if (order === "seeded-random") {
    return random(`${resolvedSeed}-${index}`) * Math.max(1, count - 1);
  }
  return index;
};
var StaggerGroup = ({
  children,
  staggerFrames,
  staggerSec,
  initialDelayFrames,
  initialDelaySec,
  durationFrames,
  durationSec,
  totalStaggerFrames,
  totalStaggerSec,
  lagRatio,
  distribution = "linear",
  effect = "fade-slide",
  order = "forward",
  gridOrigin = "center",
  seed,
  fromX = 0,
  fromY = 20,
  fromOpacity = 0,
  blurPx = 10,
  layout = "column",
  columns = 2,
  gap = 16,
  springPreset,
  bounce,
  damping,
  stiffness,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  staticBehavior,
  disabled = false,
  style,
  itemStyle
}) => {
  const { fps } = useSafeVideoConfig();
  const capabilities = useRenderCapabilities();
  const resolvedSeed = useDeterministicSeed(seed, "stagger-group");
  const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;
  const resolvedStagger = resolveTimingFrames({
    frames: staggerFrames,
    seconds: staggerSec,
    fps,
    fallbackFrames: 8
  });
  const resolvedInitialDelay = resolveTimingFrames({
    frames: initialDelayFrames,
    seconds: initialDelaySec,
    fps,
    fallbackFrames: 0
  });
  const hasExplicitDuration = typeof durationFrames === "number" || typeof durationSec === "number";
  const explicitDuration = resolveTimingFrames({
    frames: durationFrames,
    seconds: durationSec,
    fps,
    fallbackFrames: 20
  });
  const hasTotalStagger = typeof totalStaggerFrames === "number" || typeof totalStaggerSec === "number";
  const resolvedTotalStagger = hasTotalStagger ? resolveTimingFrames({
    frames: totalStaggerFrames,
    seconds: totalStaggerSec,
    fps,
    fallbackFrames: 30
  }) : 0;
  const items = React5.Children.toArray(children);
  const count = items.length;
  const rawRanks = items.map(
    (_, index) => capabilities.reducedMotion ? 0 : computeRawRank(index, count, order, columns, gridOrigin, resolvedSeed)
  );
  const minRank = rawRanks.length > 0 ? Math.min(...rawRanks) : 0;
  const maxRank = rawRanks.length > 0 ? Math.max(...rawRanks) : 0;
  const rankSpan = maxRank - minRank;
  let resolvedDuration = explicitDuration;
  let boundedDelaySpan = 0;
  if (hasTotalStagger && count > 0) {
    if (count === 1 || capabilities.reducedMotion) {
      resolvedDuration = hasExplicitDuration ? explicitDuration : Math.max(1, resolvedTotalStagger);
      boundedDelaySpan = 0;
    } else if (lagRatio !== void 0 || !hasExplicitDuration) {
      const effectiveLag = Math.max(0.01, Math.min(1, lagRatio ?? 0.25));
      resolvedDuration = Math.max(
        1,
        Math.round(resolvedTotalStagger / (1 + effectiveLag * (count - 1)))
      );
      boundedDelaySpan = Math.max(0, resolvedTotalStagger - resolvedDuration);
    } else {
      resolvedDuration = explicitDuration;
      boundedDelaySpan = Math.max(0, resolvedTotalStagger - resolvedDuration);
    }
  }
  const containerStyle = layout === "grid" ? {
    display: "grid",
    gridTemplateColumns: `repeat(${Math.max(1, columns)}, minmax(0, 1fr))`,
    gap,
    ...style
  } : {
    display: "flex",
    flexDirection: layout === "row" ? "row" : "column",
    gap,
    ...style
  };
  return /* @__PURE__ */ jsx10("div", { style: containerStyle, children: items.map((child, index) => {
    const shiftedRank = rawRanks[index] - minRank;
    const normalizedRank = rankSpan > 0 ? shiftedRank / rankSpan : 0;
    const distributedU = applyDistributionCurve(normalizedRank, distribution);
    let itemDelay;
    if (capabilities.reducedMotion) {
      itemDelay = resolvedInitialDelay;
    } else if (hasTotalStagger) {
      itemDelay = Math.round(
        resolvedInitialDelay + distributedU * boundedDelaySpan
      );
    } else if (distribution === "linear") {
      itemDelay = Math.round(
        resolvedInitialDelay + rawRanks[index] * resolvedStagger
      );
    } else {
      itemDelay = Math.round(
        resolvedInitialDelay + distributedU * (maxRank * resolvedStagger)
      );
    }
    const key = React5.isValidElement(child) && child.key !== null ? child.key : `stagger-item-${index}`;
    if (disabled) {
      return /* @__PURE__ */ jsx10("div", { style: itemStyle, children: child }, key);
    }
    if (effect === "scale-pop") {
      return /* @__PURE__ */ jsx10(
        ScalePop,
        {
          delayFrames: itemDelay,
          durationFrames: resolvedDuration,
          springPreset,
          bounce,
          damping,
          stiffness,
          outFrames,
          outSec,
          totalFrames,
          totalSec,
          staticBehavior: resolvedStatic,
          style: itemStyle,
          children: child
        },
        key
      );
    }
    if (effect === "fade") {
      return /* @__PURE__ */ jsx10(
        Fade,
        {
          delayFrames: itemDelay,
          inFrames: resolvedDuration,
          fromOpacity,
          outFrames,
          outSec,
          totalFrames,
          totalSec,
          staticBehavior: resolvedStatic,
          style: itemStyle,
          children: child
        },
        key
      );
    }
    if (effect === "blur-fade") {
      return /* @__PURE__ */ jsx10(
        Fade,
        {
          delayFrames: itemDelay,
          inFrames: resolvedDuration,
          fromOpacity,
          blurPx,
          outFrames,
          outSec,
          totalFrames,
          totalSec,
          staticBehavior: resolvedStatic,
          style: itemStyle,
          children: child
        },
        key
      );
    }
    if (effect === "clip-ltr") {
      return /* @__PURE__ */ jsx10(
        ClipWipe,
        {
          direction: "ltr",
          delayFrames: itemDelay,
          durationFrames: resolvedDuration,
          outFrames,
          outSec,
          totalFrames,
          totalSec,
          staticBehavior: resolvedStatic,
          style: itemStyle,
          children: child
        },
        key
      );
    }
    if (effect === "masked-rise") {
      return /* @__PURE__ */ jsx10(
        MaskedRise,
        {
          delayFrames: itemDelay,
          durationFrames: resolvedDuration,
          outFrames,
          outSec,
          totalFrames,
          totalSec,
          staticBehavior: resolvedStatic,
          style: itemStyle,
          children: child
        },
        key
      );
    }
    return /* @__PURE__ */ jsx10(
      SpringSlide,
      {
        fromX,
        fromY,
        fromOpacity,
        delayFrames: itemDelay,
        durationFrames: resolvedDuration,
        springPreset,
        bounce,
        damping,
        stiffness,
        outFrames,
        outSec,
        totalFrames,
        totalSec,
        staticBehavior: resolvedStatic,
        style: itemStyle,
        children: child
      },
      key
    );
  }) });
};

// src/libs/core/motion/transitions/BlurFocusReveal.tsx
import { jsx as jsx11 } from "react/jsx-runtime";
var clamp017 = (v) => Math.max(0, Math.min(1, v));
var BlurFocusReveal = ({
  children,
  fromBlurPx = 12,
  fromScale = 0.96,
  fromY = 8,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  easing = "editorialOut",
  exitEasing = "emphasizedAccelerate",
  springPreset,
  bounce,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  exit = "none",
  quality,
  staticBehavior,
  disabled = false,
  style
}) => {
  const capabilities = useRenderCapabilities();
  const hasExplicitDuration = typeof durationFrames === "number" || typeof durationSec === "number";
  const { progress, inProgress, outProgress, phase } = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: hasExplicitDuration ? durationFrames : 22,
    durationSec,
    easing,
    springPreset,
    bounce,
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
    return /* @__PURE__ */ jsx11("div", { style, children });
  }
  const resolvedQuality = quality ?? capabilities.quality;
  const clamped = clamp017(progress);
  if (capabilities.reducedMotion) {
    return /* @__PURE__ */ jsx11(
      "div",
      {
        style: {
          ...style,
          opacity: clamped,
          transform: "translate3d(0.00px, 0.00px, 0)"
        },
        children
      }
    );
  }
  const isExiting = phase === "exiting" || phase === "exited";
  const currentScale = fromScale + (1 - fromScale) * progress;
  const currentY = isExiting ? -fromY * 0.65 * outProgress : fromY * (1 - inProgress);
  const useBlur = resolvedQuality !== "fast" && fromBlurPx > 0;
  const blurPx = useBlur ? Math.max(0, fromBlurPx * (1 - clamped)) : 0;
  return /* @__PURE__ */ jsx11(
    "div",
    {
      style: {
        ...style,
        opacity: clamped,
        transform: `translate3d(0.00px, ${currentY.toFixed(2)}px, 0) scale(${currentScale.toFixed(4)})`,
        filter: blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)` : style?.filter
      },
      children
    }
  );
};

// src/libs/core/motion/transitions/ArcMotion.tsx
import { useMemo as useMemo5 } from "react";

// src/libs/core/kernel/geometry.ts
var evalQuadraticBezier = (p0, p1, p2, u) => {
  const mu = 1 - u;
  return {
    x: mu * mu * p0.x + 2 * mu * u * p1.x + u * u * p2.x,
    y: mu * mu * p0.y + 2 * mu * u * p1.y + u * u * p2.y
  };
};
var evalQuadraticBezierDerivative = (p0, p1, p2, u) => ({
  x: 2 * (1 - u) * (p1.x - p0.x) + 2 * u * (p2.x - p1.x),
  y: 2 * (1 - u) * (p1.y - p0.y) + 2 * u * (p2.y - p1.y)
});
var sampleArcLengthQuadraticBezier = (p0, p1, p2, samples = 32) => {
  const steps = Math.max(4, Math.round(samples));
  const points = [];
  const cumLengths = [0];
  let prev = evalQuadraticBezier(p0, p1, p2, 0);
  points.push(prev);
  let totalLength = 0;
  for (let i = 1; i <= steps; i++) {
    const u = i / steps;
    const pt = evalQuadraticBezier(p0, p1, p2, u);
    totalLength += Math.hypot(pt.x - prev.x, pt.y - prev.y);
    cumLengths.push(totalLength);
    points.push(pt);
    prev = pt;
  }
  const sampleAt = (rawProgress) => {
    const arcProgress = Number.isFinite(rawProgress) ? Math.max(0, Math.min(1, rawProgress)) : 0;
    if (totalLength <= 1e-9) {
      return {
        x: p0.x,
        y: p0.y,
        tangentRad: 0,
        tangentAngleDeg: 0,
        u: arcProgress
      };
    }
    const targetLen = arcProgress * totalLength;
    let lo = 0;
    let hi = steps;
    while (lo < hi - 1) {
      const mid = lo + hi >> 1;
      if (cumLengths[mid] <= targetLen) {
        lo = mid;
      } else {
        hi = mid;
      }
    }
    const segStart = cumLengths[lo];
    const segEnd = cumLengths[hi];
    const segSpan = Math.max(1e-9, segEnd - segStart);
    const segFrac = (targetLen - segStart) / segSpan;
    const u = (lo + segFrac) / steps;
    const pos = evalQuadraticBezier(p0, p1, p2, u);
    const deriv = evalQuadraticBezierDerivative(p0, p1, p2, u);
    const tangentRad = Math.atan2(deriv.y, deriv.x);
    return {
      x: pos.x,
      y: pos.y,
      tangentRad,
      tangentAngleDeg: tangentRad * 180 / Math.PI,
      u
    };
  };
  return { totalLength, points, sampleAt };
};

// src/libs/core/motion/transitions/ArcMotion.tsx
import { Fragment, jsx as jsx12, jsxs } from "react/jsx-runtime";
var clamp018 = (v) => Math.max(0, Math.min(1, v));
var ArcMotion = ({
  children,
  from,
  to,
  curvature = 0.28,
  controlPoint,
  autoOrient = false,
  orientOffsetDeg = 0,
  showGhostPath = false,
  ghostPathColor,
  ghostStrokeWidth = 2,
  fromOpacity = 1,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  easing = "editorialOut",
  exitEasing = "emphasizedAccelerate",
  springPreset,
  bounce,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  exit = "none",
  staticBehavior,
  disabled = false,
  style
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const hasExplicitDuration = typeof durationFrames === "number" || typeof durationSec === "number";
  const { progress, inProgress, outProgress, phase } = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: hasExplicitDuration ? durationFrames : 28,
    durationSec,
    easing,
    springPreset,
    bounce,
    outFrames,
    outSec,
    totalFrames,
    totalSec,
    exit,
    exitEasing,
    staticBehavior,
    disabled
  });
  const resolvedControl = useMemo5(() => {
    if (controlPoint) {
      return controlPoint;
    }
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dist = Math.hypot(dx, dy);
    const mx = (from.x + to.x) * 0.5;
    const my = (from.y + to.y) * 0.5;
    if (dist < 1e-6) {
      return { x: mx, y: my };
    }
    const nx = dy / dist;
    const ny = -dx / dist;
    return {
      x: mx + nx * curvature * dist,
      y: my + ny * curvature * dist
    };
  }, [controlPoint, curvature, from.x, from.y, to.x, to.y]);
  const sampler = useMemo5(
    () => sampleArcLengthQuadraticBezier(from, resolvedControl, to, 48),
    [from, resolvedControl, to]
  );
  if (disabled) {
    return /* @__PURE__ */ jsx12(
      "div",
      {
        style: {
          position: "absolute",
          left: 0,
          top: 0,
          ...style,
          transform: `translate3d(${to.x.toFixed(2)}px, ${to.y.toFixed(2)}px, 0) translate(-50%, -50%)`
        },
        children
      }
    );
  }
  const exitOpacity = phase === "exiting" || phase === "exited" ? 1 - outProgress : 1;
  const computedOpacity = (fromOpacity + (1 - fromOpacity) * clamp018(inProgress)) * clamp018(exitOpacity);
  if (capabilities.reducedMotion) {
    return /* @__PURE__ */ jsx12(
      "div",
      {
        style: {
          position: "absolute",
          left: 0,
          top: 0,
          ...style,
          opacity: clamp018(progress),
          transform: `translate3d(${to.x.toFixed(2)}px, ${to.y.toFixed(2)}px, 0) translate(-50%, -50%)`
        },
        children
      }
    );
  }
  const sample = sampler.sampleAt(clamp018(inProgress));
  const angleDeg = autoOrient ? sample.tangentAngleDeg + orientOffsetDeg : 0;
  const rotateSuffix = autoOrient ? ` rotate(${angleDeg.toFixed(2)}deg)` : "";
  const ghostOverlay = showGhostPath ? /* @__PURE__ */ jsx12(
    "svg",
    {
      "aria-hidden": "true",
      style: {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        overflow: "visible",
        pointerEvents: "none"
      },
      children: /* @__PURE__ */ jsx12(
        "path",
        {
          d: `M ${from.x.toFixed(2)} ${from.y.toFixed(2)} Q ${resolvedControl.x.toFixed(2)} ${resolvedControl.y.toFixed(2)} ${to.x.toFixed(2)} ${to.y.toFixed(2)}`,
          fill: "none",
          stroke: ghostPathColor ?? theme.colors.border,
          strokeWidth: ghostStrokeWidth,
          strokeDasharray: "8 8",
          strokeOpacity: 0.75
        }
      )
    }
  ) : null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    ghostOverlay,
    /* @__PURE__ */ jsx12(
      "div",
      {
        style: {
          position: "absolute",
          left: 0,
          top: 0,
          ...style,
          opacity: computedOpacity,
          transform: `translate3d(${sample.x.toFixed(2)}px, ${sample.y.toFixed(2)}px, 0) translate(-50%, -50%)${rotateSuffix}`
        },
        children
      }
    )
  ] });
};

// src/libs/core/motion/transitions/FlipCard3D.tsx
import { jsx as jsx13, jsxs as jsxs2 } from "react/jsx-runtime";
var clamp019 = (v) => Math.max(0, Math.min(1, v));
var FlipCard3D = ({
  front,
  back,
  axis = "y",
  direction = 1,
  fromAngleDeg = -78,
  perspectivePx = 1200,
  dynamicShading = true,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  springPreset,
  bounce,
  easing = "editorialOut",
  staticBehavior,
  disabled = false,
  style
}) => {
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const { fps, isStatic, hasExplicitFrame } = useSafeVideoConfig();
  const hasExplicitDuration = typeof durationFrames === "number" || typeof durationSec === "number";
  const { progress } = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: hasExplicitDuration ? durationFrames : 24,
    durationSec,
    easing,
    springPreset,
    bounce,
    staticBehavior,
    disabled
  });
  if (disabled) {
    return /* @__PURE__ */ jsx13("div", { style, children: front });
  }
  const hasBackFace = back !== void 0;
  if (capabilities.reducedMotion) {
    const resolvedDelay = resolveTimingFrames({
      frames: delayFrames,
      seconds: delaySec,
      fps,
      fallbackFrames: 0
    });
    const maxFadeFrames = Math.max(1, Math.round(0.2 * fps));
    const resolvedDuration = resolveTimingFrames({
      frames: durationFrames,
      seconds: durationSec,
      fps,
      fallbackFrames: maxFadeFrames
    });
    const fadeWindow = Math.max(1, Math.min(maxFadeFrames, resolvedDuration));
    let crossP = 1;
    if (isStatic && !hasExplicitFrame) {
      const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;
      crossP = resolvedStatic === "final" ? 1 : 0;
    } else if (frame < resolvedDelay) {
      crossP = 0;
    } else {
      crossP = applyEasing(clamp019((frame - resolvedDelay) / fadeWindow), "linear");
    }
    if (!hasBackFace) {
      return /* @__PURE__ */ jsx13("div", { style: { ...style, opacity: crossP }, children: front });
    }
    return /* @__PURE__ */ jsxs2("div", { style: { position: "relative", ...style }, children: [
      /* @__PURE__ */ jsx13("div", { style: { opacity: 1 - crossP }, children: front }),
      /* @__PURE__ */ jsx13(
        "div",
        {
          style: {
            position: "absolute",
            inset: 0,
            opacity: crossP
          },
          children: back
        }
      )
    ] });
  }
  const rotateFn = axis === "x" ? "rotateX" : "rotateY";
  if (!hasBackFace) {
    const angle2 = (1 - progress) * fromAngleDeg * direction;
    const rad2 = angle2 * Math.PI / 180;
    const brightness2 = dynamicShading ? Math.max(0.75, 1 - 0.16 * Math.abs(Math.sin(rad2))) : 1;
    return /* @__PURE__ */ jsx13(
      "div",
      {
        style: {
          perspective: `${perspectivePx}px`,
          ...style
        },
        children: /* @__PURE__ */ jsx13(
          "div",
          {
            style: {
              width: "100%",
              height: "100%",
              opacity: clamp019(progress),
              transformStyle: "preserve-3d",
              transform: `${rotateFn}(${angle2.toFixed(2)}deg)`,
              filter: dynamicShading ? `brightness(${brightness2.toFixed(3)})` : void 0
            },
            children: front
          }
        )
      }
    );
  }
  const angle = progress * 180 * direction;
  const rad = angle * Math.PI / 180;
  const brightness = dynamicShading ? Math.max(0.75, 1 - 0.16 * Math.abs(Math.sin(rad))) : 1;
  return /* @__PURE__ */ jsx13(
    "div",
    {
      style: {
        perspective: `${perspectivePx}px`,
        ...style
      },
      children: /* @__PURE__ */ jsxs2(
        "div",
        {
          style: {
            position: "relative",
            width: "100%",
            height: "100%",
            transformStyle: "preserve-3d",
            transform: `${rotateFn}(${angle.toFixed(2)}deg)`,
            filter: dynamicShading ? `brightness(${brightness.toFixed(3)})` : void 0
          },
          children: [
            /* @__PURE__ */ jsx13(
              "div",
              {
                style: {
                  width: "100%",
                  height: "100%",
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden"
                },
                children: front
              }
            ),
            /* @__PURE__ */ jsx13(
              "div",
              {
                style: {
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: `${rotateFn}(180deg)`
                },
                children: back
              }
            )
          ]
        }
      )
    }
  );
};

// src/libs/core/motion/transitions/PrismSplitReveal.tsx
import { Fragment as Fragment2, jsx as jsx14, jsxs as jsxs3 } from "react/jsx-runtime";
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
    return /* @__PURE__ */ jsx14("div", { style: { position: "relative", ...style }, children });
  }
  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const clampedProgress = Math.max(0, Math.min(1, progress));
  const [colorA, colorB] = prismColors ?? theme.effects.prismColors;
  const blendMode = theme.mode === "dark" ? "screen" : "multiply";
  if (capabilities.reducedMotion) {
    return /* @__PURE__ */ jsx14(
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
  return /* @__PURE__ */ jsxs3(
    "div",
    {
      "data-prism-split": showChannels ? "active" : "settled",
      style: {
        position: "relative",
        ...style
      },
      children: [
        showChannels && /* @__PURE__ */ jsxs3(Fragment2, { children: [
          /* @__PURE__ */ jsx14(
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
          /* @__PURE__ */ jsx14(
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
        /* @__PURE__ */ jsx14(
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

// src/libs/core/motion/EmphasisImpulse.tsx
import { jsx as jsx15 } from "react/jsx-runtime";
var clamp = (v, min, max) => Math.max(min, Math.min(max, v));
var EmphasisImpulse = ({
  children,
  type = "pop",
  atFrame,
  atSec,
  durationFrames,
  durationSec,
  intensity = 1,
  repeatEveryFrames,
  repeatEverySec,
  origin = "center center",
  staticBehavior,
  disabled = false,
  style
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const { fps, isStatic, hasExplicitFrame } = useSafeVideoConfig();
  if (disabled) {
    return /* @__PURE__ */ jsx15("div", { style, children });
  }
  const resolvedAt = resolveTimingFrames({
    frames: atFrame,
    seconds: atSec,
    fps,
    fallbackFrames: 0
  });
  const resolvedDuration = Math.max(
    1,
    resolveTimingFrames({
      frames: durationFrames,
      seconds: durationSec,
      fps,
      fallbackFrames: type === "float-ambient" ? 60 : 24
    })
  );
  const hasRepeat = typeof repeatEveryFrames === "number" || typeof repeatEverySec === "number";
  const resolvedRepeat = hasRepeat ? resolveTimingFrames({
    frames: repeatEveryFrames,
    seconds: repeatEverySec,
    fps,
    fallbackFrames: 0
  }) : 0;
  const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;
  const amp = clamp(Number.isFinite(intensity) ? intensity : 1, 0, 2);
  let u = 0;
  let isActive = false;
  if (isStatic && !hasExplicitFrame) {
    isActive = resolvedStatic === "final" && type === "float-ambient";
    u = 0;
  } else if (frame >= resolvedAt) {
    const elapsed = frame - resolvedAt;
    if (type === "float-ambient") {
      u = elapsed / resolvedDuration % 1;
      isActive = true;
    } else if (resolvedRepeat > 0) {
      const cycleElapsed = elapsed % resolvedRepeat;
      if (cycleElapsed > 0 && cycleElapsed < resolvedDuration) {
        u = cycleElapsed / resolvedDuration;
        isActive = true;
      }
    } else if (elapsed > 0 && elapsed < resolvedDuration) {
      u = elapsed / resolvedDuration;
      isActive = true;
    }
  }
  if (capabilities.reducedMotion) {
    const highlightStrength = isActive ? type === "float-ambient" ? 0.35 * amp : RATE_FUNCTIONS.thereAndBack(u) * amp : 0;
    return /* @__PURE__ */ jsx15(
      "div",
      {
        style: {
          ...style,
          transform: "translate3d(0.00px, 0.00px, 0)",
          filter: highlightStrength > 0.02 ? `brightness(${(1 + 0.14 * highlightStrength).toFixed(3)})` : style?.filter,
          boxShadow: highlightStrength > 0.02 ? `0 0 0 ${(2.5 * highlightStrength).toFixed(2)}px ${toRgba(theme.colors.accent, 0.45 * Math.min(1, highlightStrength))}` : style?.boxShadow
        },
        children
      }
    );
  }
  let tx = 0;
  let ty = 0;
  let rotDeg = 0;
  let sx = 1;
  let sy = 1;
  if (isActive && amp > 0) {
    if (type === "pop") {
      const s = 1 + 0.12 * amp * RATE_FUNCTIONS.thereAndBack(u);
      sx = s;
      sy = s;
    } else if (type === "shake-x") {
      const env = Math.sin(Math.PI * u);
      tx = 12 * amp * Math.sin(2 * Math.PI * 3.5 * u) * env;
    } else if (type === "nod-y") {
      const env = Math.sin(Math.PI * u);
      ty = 10 * amp * Math.sin(2 * Math.PI * 2 * u) * env;
    } else if (type === "wiggle") {
      rotDeg = 5.5 * amp * RATE_FUNCTIONS.wiggle(u);
      const s = 1 + 0.04 * amp * Math.sin(Math.PI * u);
      sx = s;
      sy = s;
    } else if (type === "jello-squash") {
      const deform = 0.14 * amp * Math.sin(2 * Math.PI * 2.5 * u) * Math.sin(Math.PI * u);
      sx = Math.max(0.72, 1 + deform);
      sy = 1 / sx;
    } else if (type === "heartbeat") {
      const beat1 = Math.exp(-Math.pow((u - 0.24) / 0.11, 2));
      const beat2 = 0.72 * Math.exp(-Math.pow((u - 0.54) / 0.11, 2));
      const s = 1 + 0.14 * amp * (beat1 + beat2) * Math.sin(Math.PI * u);
      sx = s;
      sy = s;
    } else if (type === "float-ambient") {
      ty = -6 * amp * Math.sin(2 * Math.PI * u);
      rotDeg = 0.8 * amp * Math.cos(2 * Math.PI * u);
    }
  }
  const transformParts = [
    `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`
  ];
  if (Math.abs(rotDeg) > 5e-3) {
    transformParts.push(`rotate(${rotDeg.toFixed(2)}deg)`);
  }
  if (Math.abs(sx - 1) > 5e-4 || Math.abs(sy - 1) > 5e-4) {
    transformParts.push(
      Math.abs(sx - sy) < 5e-4 ? `scale(${sx.toFixed(4)})` : `scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`
    );
  }
  return /* @__PURE__ */ jsx15(
    "div",
    {
      style: {
        ...style,
        transformOrigin: origin,
        transform: transformParts.join(" ")
      },
      children
    }
  );
};

// src/libs/core/motion/svg/SvgMotionGroup.tsx
import { jsx as jsx16 } from "react/jsx-runtime";
var clamp0110 = (v) => Math.max(0, Math.min(1, v));
var SvgMotionGroup = ({
  children,
  origin = [0, 0],
  fromX = 0,
  fromY = 0,
  fromScale = 1,
  toScale = 1,
  fromRotateDeg = 0,
  fromOpacity = 0,
  squashStretch = 0,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  easing = "spring",
  exitEasing = "emphasizedAccelerate",
  springPreset,
  bounce,
  damping,
  stiffness,
  mass = 1,
  overshootClamping = false,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  exit = "none",
  exitX,
  exitY,
  staticBehavior,
  disabled = false,
  style
}) => {
  const capabilities = useRenderCapabilities();
  const { progress, inProgress, outProgress, velocity, phase } = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames,
    durationSec,
    easing,
    springPreset,
    bounce,
    damping,
    stiffness,
    mass,
    overshootClamping,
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
    return /* @__PURE__ */ jsx16("g", { style, children });
  }
  const clampedOpacity = fromOpacity + (1 - fromOpacity) * clamp0110(progress);
  if (capabilities.reducedMotion) {
    return /* @__PURE__ */ jsx16("g", { opacity: clampedOpacity, style, children });
  }
  const isExiting = phase === "exiting" || phase === "exited";
  const tx = isExiting ? (exitX ?? fromX) * outProgress : fromX * (1 - inProgress);
  const ty = isExiting ? (exitY ?? fromY) * outProgress : fromY * (1 - inProgress);
  const rotDeg = isExiting ? fromRotateDeg * outProgress : fromRotateDeg * (1 - inProgress);
  const baseScale = Math.max(1e-4, fromScale + (toScale - fromScale) * progress);
  let sx = baseScale;
  let sy = baseScale;
  if (squashStretch > 0 && (phase === "entering" || phase === "exiting")) {
    const velNorm = Math.tanh(velocity * 0.25);
    const alpha = Math.min(0.28, Math.max(0, squashStretch));
    const stretch = 1 + alpha * Math.abs(velNorm);
    sx = baseScale * stretch;
    sy = baseScale / stretch;
  }
  const [ox, oy] = origin;
  const hasOrigin = Math.abs(ox) > 1e-4 || Math.abs(oy) > 1e-4;
  const scaleCmd = Math.abs(sx - sy) < 1e-4 ? `scale(${sx.toFixed(4)})` : `scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
  const transformParts = [
    `translate(${(tx + ox).toFixed(3)}, ${(ty + oy).toFixed(3)})`
  ];
  if (Math.abs(rotDeg) > 5e-3) {
    transformParts.push(`rotate(${rotDeg.toFixed(3)})`);
  }
  if (Math.abs(sx - 1) > 1e-4 || Math.abs(sy - 1) > 1e-4) {
    transformParts.push(scaleCmd);
  }
  if (hasOrigin) {
    transformParts.push(`translate(${(-ox).toFixed(3)}, ${(-oy).toFixed(3)})`);
  }
  return /* @__PURE__ */ jsx16(
    "g",
    {
      opacity: clampedOpacity,
      transform: transformParts.join(" "),
      style,
      children
    }
  );
};

// src/libs/core/motion/svg/StrokeDraw.tsx
import React7 from "react";
import { Fragment as Fragment3, jsx as jsx17 } from "react/jsx-runtime";
var clamp0111 = (v) => Math.max(0, Math.min(1, v));
var StrokeDraw = ({
  children,
  direction = "forward",
  fillFadeRatio = 0,
  targetFillOpacity,
  targetStrokeOpacity,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  easing = "editorialOut",
  exitEasing = "emphasizedAccelerate",
  springPreset,
  bounce,
  outFrames,
  outSec,
  totalFrames,
  totalSec,
  exit = "none",
  staticBehavior,
  disabled = false
}) => {
  const hasExplicitDuration = typeof durationFrames === "number" || typeof durationSec === "number";
  const { progress } = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: hasExplicitDuration ? durationFrames : 30,
    durationSec,
    easing,
    springPreset,
    bounce,
    outFrames,
    outSec,
    totalFrames,
    totalSec,
    exit,
    exitEasing,
    staticBehavior,
    disabled
  });
  const childProps = typeof children === "function" ? void 0 : children.props;
  const baseStrokeOpacity = targetStrokeOpacity ?? (typeof childProps?.strokeOpacity === "number" ? childProps.strokeOpacity : 1);
  const baseFillOpacity = targetFillOpacity ?? (typeof childProps?.fillOpacity === "number" ? childProps.fillOpacity : 1);
  if (disabled) {
    if (typeof children === "function") {
      return /* @__PURE__ */ jsx17(Fragment3, { children: children({
        pathLength: 1,
        strokeDasharray: "1 1",
        strokeDashoffset: 0,
        strokeOpacity: baseStrokeOpacity,
        fillOpacity: baseFillOpacity,
        progress: 1
      }) });
    }
    return children;
  }
  const p = clamp0111(progress);
  let strokeDrawP = p;
  let fillP = p <= 2e-3 ? 0 : 1;
  if (fillFadeRatio > 0) {
    const ratio = Math.max(0.05, Math.min(0.85, fillFadeRatio));
    const strokeEnd = 1 - ratio;
    strokeDrawP = clamp0111(p / strokeEnd);
    fillP = clamp0111((p - strokeEnd) / ratio);
  }
  const strokeOpacity = strokeDrawP <= 2e-3 ? 0 : baseStrokeOpacity;
  const fillOpacity = fillFadeRatio > 0 || targetFillOpacity !== void 0 ? baseFillOpacity * fillP : p <= 2e-3 ? 0 : baseFillOpacity;
  let strokeDasharray = "1 1";
  let strokeDashoffset = 1 - strokeDrawP;
  if (direction === "reverse") {
    strokeDasharray = "1 1";
    strokeDashoffset = -(1 - strokeDrawP);
  } else if (direction === "center-out") {
    strokeDasharray = `${strokeDrawP.toFixed(4)} 2`;
    strokeDashoffset = strokeDrawP * 0.5 - 0.5;
  }
  const strokeProps = {
    pathLength: 1,
    strokeDasharray,
    strokeDashoffset: Number(strokeDashoffset.toFixed(4)),
    strokeOpacity: Number(strokeOpacity.toFixed(4)),
    fillOpacity: Number(fillOpacity.toFixed(4)),
    progress: p
  };
  if (typeof children === "function") {
    return /* @__PURE__ */ jsx17(Fragment3, { children: children(strokeProps) });
  }
  return React7.cloneElement(children, {
    pathLength: strokeProps.pathLength,
    strokeDasharray: strokeProps.strokeDasharray,
    strokeDashoffset: strokeProps.strokeDashoffset,
    strokeOpacity: strokeProps.strokeOpacity,
    ...fillFadeRatio > 0 || targetFillOpacity !== void 0 || p <= 2e-3 ? { fillOpacity: strokeProps.fillOpacity } : null
  });
};

// src/libs/core/typography/KineticText.tsx
import { useMemo as useMemo6 } from "react";
import { random as random2 } from "remotion";
import { jsx as jsx18, jsxs as jsxs4 } from "react/jsx-runtime";
var clamp0112 = (v) => Math.max(0, Math.min(1, v));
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
var formatPaddingCss2 = (value) => {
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
  const { normalized, segments, animatedCount } = useMemo6(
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
    return /* @__PURE__ */ jsx18("div", { "aria-label": normalized, style, children: normalized });
  }
  if (capabilities.reducedMotion) {
    return /* @__PURE__ */ jsx18(
      "div",
      {
        "aria-label": normalized,
        style: {
          ...style,
          opacity: clamp0112(reducedMotionHook.progress)
        },
        children: /* @__PURE__ */ jsx18("span", { "aria-hidden": "true", style: { whiteSpace: "pre-wrap" }, children: normalized })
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
    const raw = clamp0112(localF / tokenDuration);
    if (preset === "typewriter") {
      return raw >= 0.5 ? 1 : 0;
    }
    const resolvedEasing = easing ?? (preset === "spring-pop" ? "easeOutBack" : preset === "wave-rise" ? "easeOutExpo" : "editorialOut");
    if (resolvedEasing === "spring") {
      return applyEasing(raw, "easeOutBack");
    }
    return applyEasing(raw, resolvedEasing);
  };
  const padCss = formatPaddingCss2(overflowPadding);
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
  void random2;
  return /* @__PURE__ */ jsx18("div", { "aria-label": normalized, style: containerStyle, children: /* @__PURE__ */ jsxs4(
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
              return /* @__PURE__ */ jsx18("br", {}, `br-${idx}`);
            }
            return /* @__PURE__ */ jsx18("span", { style: { whiteSpace: "pre" }, children: seg.text }, `ws-${idx}`);
          }
          const tokenDelay = getTokenDelay(seg.animIndex);
          const p = evaluateTokenProgress(tokenDelay);
          const clampedP = clamp0112(p);
          if (preset === "typewriter") {
            return /* @__PURE__ */ jsx18(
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
            return /* @__PURE__ */ jsx18(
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
                children: /* @__PURE__ */ jsx18(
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
            return /* @__PURE__ */ jsx18(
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
            return /* @__PURE__ */ jsx18(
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
          return /* @__PURE__ */ jsx18(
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
        preset === "typewriter" && showCursor && /* @__PURE__ */ jsx18(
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

// src/libs/core/typography/Latex.tsx
import { useMemo as useMemo7 } from "react";

// src/libs/core/runtime/MathBackendContext.tsx
import katex from "katex";
import { createContext as createContext5, useContext as useContext6 } from "react";
import { jsx as jsx19 } from "react/jsx-runtime";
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
var MathBackendContext = createContext5(KATEX_DOM_BACKEND);
function useMathBackend() {
  return useContext6(MathBackendContext);
}

// src/libs/core/typography/Latex.tsx
import { jsx as jsx20 } from "react/jsx-runtime";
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
  const processedLatex = useMemo7(() => {
    const colored = colorMap ? colorizeLatex(latex, colorMap, theme) : latex;
    if (mathStyle === "display" && !displayMode) {
      return `\\displaystyle ${colored}`;
    }
    return colored;
  }, [latex, colorMap, theme, mathStyle, displayMode]);
  const rendered = useMemo7(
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
    return /* @__PURE__ */ jsx20(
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
  return /* @__PURE__ */ jsx20(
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

// src/libs/core/typography/AnimatedNumber.tsx
import { jsx as jsx21, jsxs as jsxs5 } from "react/jsx-runtime";
var clamp0113 = (v) => Math.max(0, Math.min(1, v));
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
    return /* @__PURE__ */ jsx21("span", { style: baseStyle, children: /* @__PURE__ */ jsx21(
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
    return /* @__PURE__ */ jsxs5("span", { style: baseStyle, children: [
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
  return /* @__PURE__ */ jsx21(
    "span",
    {
      "aria-label": `${prefix}${targetFormatted}${suffix}`,
      style: baseStyle,
      children: /* @__PURE__ */ jsxs5(
        "span",
        {
          "aria-hidden": "true",
          style: {
            display: "inline-flex",
            alignItems: "baseline",
            fontVariantNumeric: "tabular-nums"
          },
          children: [
            prefix && /* @__PURE__ */ jsx21("span", { children: prefix }),
            chars.map((ch, charIdx) => {
              if (ch < "0" || ch > "9") {
                return /* @__PURE__ */ jsx21("span", { style: { display: "inline-block" }, children: ch }, `sep-${charIdx}`);
              }
              const currentDigitIdx = digitIndex;
              digitIndex += 1;
              const targetDigit = Number(ch);
              const alignedFromOffset = fromDigits.length - (digitCount - currentDigitIdx);
              const startDigit = alignedFromOffset >= 0 && alignedFromOffset < fromDigits.length ? Number(fromDigits[alignedFromOffset]) : 0;
              const placeFromRight = digitCount - 1 - currentDigitIdx;
              const maxLag = Math.min(0.45, Math.max(0, (digitCount - 1) * 0.06));
              const lagOffset = digitCount > 1 ? placeFromRight / (digitCount - 1) * maxLag : 0;
              const localU = settledStatic ? 1 : clamp0113(
                (rawProgress - lagOffset) / Math.max(0.2, 1 - maxLag)
              );
              const easedU = 1 - Math.pow(1 - localU, 3);
              const rollTarget = targetDigit >= startDigit ? targetDigit : targetDigit + 10;
              const displayStep = settledStatic ? targetDigit : startDigit + (rollTarget - startDigit) * easedU;
              const wrappedStep = (displayStep % 10 + 10) % 10;
              const cellHeightEm = 1.2;
              return /* @__PURE__ */ jsx21(
                "span",
                {
                  style: {
                    display: "inline-block",
                    height: `${cellHeightEm}em`,
                    lineHeight: `${cellHeightEm}em`,
                    overflow: "hidden",
                    verticalAlign: "bottom"
                  },
                  children: /* @__PURE__ */ jsx21(
                    "span",
                    {
                      style: {
                        display: "flex",
                        flexDirection: "column",
                        transform: `translate3d(0.00px, ${(-wrappedStep * cellHeightEm).toFixed(4)}em, 0)`
                      },
                      children: DIGITS.map((d) => /* @__PURE__ */ jsx21(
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
            suffix && /* @__PURE__ */ jsx21("span", { children: suffix })
          ]
        }
      )
    }
  );
};

// src/libs/core/motion/orchestration/MorphContainer.tsx
import { useMemo as useMemo8 } from "react";
import { jsx as jsx22 } from "react/jsx-runtime";
var lerp = (a, b, t) => a + (b - a) * t;
var clamp0114 = (v) => Math.max(0, Math.min(1, v));
var MorphContainer = ({
  states,
  transitionFrames,
  transitionSec,
  easing = "editorialOut",
  springPreset,
  bounce,
  children,
  staticBehavior,
  disabled = false,
  style
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const { fps, isStatic, hasExplicitFrame } = useSafeVideoConfig();
  const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;
  const normalizedStates = useMemo8(() => {
    const mapped = states.map((s, idx) => ({
      frame: resolveTimingFrames({
        frames: s.atFrame,
        seconds: s.atSec,
        fps,
        fallbackFrames: idx * 30
      }),
      x: s.x,
      y: s.y,
      width: Math.max(0, s.width),
      height: Math.max(0, s.height),
      borderRadius: s.borderRadius ?? theme.layout.radiusLg,
      rotationDeg: s.rotationDeg ?? 0,
      scale: s.scale ?? 1,
      opacity: s.opacity ?? 1,
      backgroundColor: s.backgroundColor ?? theme.colors.surface,
      borderColor: s.borderColor ?? theme.colors.border,
      borderWidth: s.borderWidth ?? 1,
      easing: s.easing
    }));
    return mapped.sort((a, b) => a.frame - b.frame);
  }, [
    states,
    fps,
    theme.layout.radiusLg,
    theme.colors.surface,
    theme.colors.border
  ]);
  if (normalizedStates.length === 0) {
    return null;
  }
  const hasTransitionWindow = typeof transitionFrames === "number" || typeof transitionSec === "number";
  const resolvedTransition = hasTransitionWindow ? Math.max(
    1,
    resolveTimingFrames({
      frames: transitionFrames,
      seconds: transitionSec,
      fps,
      fallbackFrames: 24
    })
  ) : void 0;
  const computeCurrent = () => {
    const lastIdx = normalizedStates.length - 1;
    const toResult = (s, stateIndex, segmentProgress) => ({
      x: s.x,
      y: s.y,
      width: s.width,
      height: s.height,
      borderRadius: s.borderRadius,
      rotationDeg: s.rotationDeg,
      scale: s.scale,
      opacity: s.opacity,
      backgroundColor: s.backgroundColor,
      borderColor: s.borderColor,
      borderWidth: s.borderWidth,
      stateIndex,
      segmentProgress
    });
    if (disabled || normalizedStates.length === 1) {
      return toResult(normalizedStates[0], 0, 1);
    }
    if (isStatic && !hasExplicitFrame) {
      const targetIdx = resolvedStatic === "final" ? lastIdx : 0;
      return toResult(normalizedStates[targetIdx], targetIdx, 1);
    }
    if (frame <= normalizedStates[0].frame) {
      return toResult(normalizedStates[0], 0, 0);
    }
    if (frame >= normalizedStates[lastIdx].frame) {
      return toResult(normalizedStates[lastIdx], lastIdx, 1);
    }
    let segIdx = 0;
    for (let i = 0; i < lastIdx; i++) {
      if (frame >= normalizedStates[i].frame && frame <= normalizedStates[i + 1].frame) {
        segIdx = i;
        break;
      }
    }
    const fromS = normalizedStates[segIdx];
    const toS = normalizedStates[segIdx + 1];
    if (capabilities.reducedMotion) {
      return toResult(toS, segIdx + 1, 1);
    }
    const segSpan = Math.max(1, toS.frame - fromS.frame);
    const activeWindow = resolvedTransition !== void 0 ? Math.min(segSpan, resolvedTransition) : segSpan;
    const elapsedInSeg = frame - fromS.frame;
    const rawU = clamp0114(elapsedInSeg / activeWindow);
    let easedU;
    if (springPreset !== void 0 || bounce !== void 0) {
      const presetCfg = springPreset ? theme.motion.springs[springPreset] : theme.motion.springs.spatial;
      const springParams = resolvePerceptualSpring({
        durationSec: activeWindow / Math.max(1, fps),
        bounce: bounce ?? presetCfg.bounce
      });
      easedU = rawU >= 1 ? 1 : evaluateAnalyticalSpring(elapsedInSeg / Math.max(1, fps), springParams).value;
    } else {
      const segEasing = toS.easing ?? easing;
      easedU = applyEasing(rawU, segEasing);
    }
    const clampedColorU = clamp0114(easedU);
    return {
      x: lerp(fromS.x, toS.x, easedU),
      y: lerp(fromS.y, toS.y, easedU),
      width: Math.max(0, lerp(fromS.width, toS.width, easedU)),
      height: Math.max(0, lerp(fromS.height, toS.height, easedU)),
      borderRadius: Math.max(0, lerp(fromS.borderRadius, toS.borderRadius, easedU)),
      rotationDeg: lerp(fromS.rotationDeg, toS.rotationDeg, easedU),
      scale: Math.max(1e-4, lerp(fromS.scale, toS.scale, easedU)),
      opacity: clamp0114(lerp(fromS.opacity, toS.opacity, clampedColorU)),
      backgroundColor: lerpRgbColor(
        fromS.backgroundColor,
        toS.backgroundColor,
        clampedColorU
      ),
      borderColor: lerpRgbColor(
        fromS.borderColor,
        toS.borderColor,
        clampedColorU
      ),
      borderWidth: Math.max(0, lerp(fromS.borderWidth, toS.borderWidth, clampedColorU)),
      stateIndex: segIdx,
      segmentProgress: rawU
    };
  };
  const current = computeCurrent();
  const rotateSuffix = Math.abs(current.rotationDeg) > 5e-3 ? ` rotate(${current.rotationDeg.toFixed(2)}deg)` : "";
  const scaleSuffix = Math.abs(current.scale - 1) > 5e-4 ? ` scale(${current.scale.toFixed(4)})` : "";
  return /* @__PURE__ */ jsx22(
    "div",
    {
      style: {
        position: "absolute",
        left: 0,
        top: 0,
        width: current.width,
        height: current.height,
        borderRadius: current.borderRadius,
        backgroundColor: current.backgroundColor,
        border: `${current.borderWidth.toFixed(2)}px solid ${current.borderColor}`,
        opacity: current.opacity,
        boxSizing: "border-box",
        overflow: "hidden",
        transform: `translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0)${scaleSuffix}${rotateSuffix}`,
        transformOrigin: "center center",
        ...style
      },
      children: typeof children === "function" ? children(current) : children
    }
  );
};

// src/libs/core/motion/orchestration/MotionChoreography.tsx
import React12, { createContext as createContext6, useContext as useContext7 } from "react";
import { Fragment as Fragment4, jsx as jsx23 } from "react/jsx-runtime";
var MotionBeatContext = createContext6(null);
var useMotionBeat = () => useContext7(MotionBeatContext);
var MotionBeat = ({ children, style }) => {
  if (style) {
    return /* @__PURE__ */ jsx23("div", { style, children });
  }
  return /* @__PURE__ */ jsx23(Fragment4, { children });
};
var MotionChoreography = ({
  children,
  delayFrames,
  delaySec,
  defaultOverlapRatio = 0,
  defaultGapFrames,
  defaultGapSec,
  layout = "column",
  gap = 20,
  beforeStart = "hidden",
  staticBehavior,
  style
}) => {
  const capabilities = useRenderCapabilities();
  const parentFrame = useSafeFrame();
  const { fps, isStatic, hasExplicitFrame } = useSafeVideoConfig();
  const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;
  const rawChildren = React12.Children.toArray(children);
  const initialStart = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const baseGap = resolveTimingFrames({
    frames: defaultGapFrames,
    seconds: defaultGapSec,
    fps,
    fallbackFrames: 0
  });
  const clampedDefaultOverlap = Math.max(0, Math.min(0.95, defaultOverlapRatio));
  const schedule = [];
  let cursor = initialStart;
  let maxEndFrame = initialStart;
  rawChildren.forEach((child, index) => {
    const isBeatElement = React12.isValidElement(child) && child.type === MotionBeat;
    const beatProps = isBeatElement ? child.props : {};
    const innerContent = isBeatElement ? beatProps.children : child;
    const beatDuration = Math.max(
      1,
      resolveTimingFrames({
        frames: beatProps.durationFrames,
        seconds: beatProps.durationSec,
        fps,
        fallbackFrames: 24
      })
    );
    const hasExplicitStart = typeof beatProps.startFrame === "number" || typeof beatProps.startSec === "number";
    const startFrame = hasExplicitStart ? resolveTimingFrames({
      frames: beatProps.startFrame,
      seconds: beatProps.startSec,
      fps,
      fallbackFrames: cursor
    }) : cursor;
    const overlap = Math.max(
      0,
      Math.min(0.95, beatProps.overlapRatio ?? clampedDefaultOverlap)
    );
    const hasBeatGap = typeof beatProps.gapFrames === "number" || typeof beatProps.gapSec === "number";
    const beatGap = hasBeatGap ? resolveTimingFrames({
      frames: beatProps.gapFrames,
      seconds: beatProps.gapSec,
      fps,
      fallbackFrames: 0
    }) : baseGap;
    const advance = Math.max(0, Math.round(beatDuration * (1 - overlap)) + beatGap);
    cursor = startFrame + advance;
    maxEndFrame = Math.max(maxEndFrame, startFrame + beatDuration);
    const key = React12.isValidElement(child) && child.key !== null ? child.key : `motion-beat-${index}`;
    schedule.push({
      element: innerContent,
      beatProps,
      key,
      startFrame,
      durationFrames: beatDuration
    });
  });
  const isUnpinnedStatic = isStatic && !hasExplicitFrame;
  const containerStyle = layout === "contents" ? style : layout === "stack" ? {
    position: "relative",
    width: "100%",
    height: "100%",
    ...style
  } : {
    display: "flex",
    flexDirection: layout === "row" ? "row" : "column",
    gap,
    ...style
  };
  const content = schedule.map((beat, index) => {
    const isBefore = !isUnpinnedStatic && parentFrame < beat.startFrame;
    const stayVisible = beat.beatProps.visibleBeforeStart === true || beforeStart === "visible";
    if (isBefore && beforeStart === "unmount" && !beat.beatProps.visibleBeforeStart) {
      return null;
    }
    if (isUnpinnedStatic && resolvedStatic === "rest" && index > 0 && beforeStart === "unmount") {
      return null;
    }
    const wrapperStyle = layout === "stack" ? {
      position: "absolute",
      inset: 0,
      ...isBefore && !stayVisible ? { opacity: 0, visibility: "hidden", pointerEvents: "none" } : null,
      ...beat.beatProps.style
    } : isBefore && !stayVisible ? {
      opacity: 0,
      visibility: "hidden",
      pointerEvents: "none",
      ...beat.beatProps.style
    } : beat.beatProps.style;
    const wrappedBeat = /* @__PURE__ */ jsx23(
      MotionBeatContext.Provider,
      {
        value: {
          beatIndex: index,
          startFrame: beat.startFrame,
          durationFrames: beat.durationFrames,
          totalChoreographyFrames: maxEndFrame
        },
        children: /* @__PURE__ */ jsx23(
          StaticFrameProvider,
          {
            offsetFrames: beat.startFrame,
            playbackRate: beat.beatProps.playbackRate,
            loopFrames: beat.beatProps.loopFrames,
            children: beat.element
          }
        )
      }
    );
    if (layout === "contents" && !wrapperStyle) {
      return /* @__PURE__ */ jsx23(React12.Fragment, { children: wrappedBeat }, beat.key);
    }
    return /* @__PURE__ */ jsx23(
      "div",
      {
        "data-motion-beat-index": index,
        "data-motion-beat-start": beat.startFrame,
        style: wrapperStyle,
        children: wrappedBeat
      },
      beat.key
    );
  });
  if (layout === "contents" && !style) {
    return /* @__PURE__ */ jsx23(Fragment4, { children: content });
  }
  return /* @__PURE__ */ jsx23("div", { style: containerStyle, children: content });
};
export {
  AnimatedNumber,
  ArcMotion,
  BlurFocusReveal,
  ClipWipe,
  EmphasisImpulse,
  Fade,
  FlipCard3D,
  KineticText,
  MaskedRise,
  MorphContainer,
  MotionBeat,
  MotionChoreography,
  PrismSplitReveal,
  ScalePop,
  SpringSlide,
  StaggerGroup,
  StrokeDraw,
  SvgMotionGroup,
  segmentKineticText,
  useMotionBeat
};
//# sourceMappingURL=index.js.map
