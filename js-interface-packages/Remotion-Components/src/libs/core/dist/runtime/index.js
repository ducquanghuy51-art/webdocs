// src/libs/core/runtime/ThemeContext.tsx
import { createContext, useContext, useMemo } from "react";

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
import { jsx } from "react/jsx-runtime";
var ThemeContext = createContext(DEFAULT_THEME);
var VideoThemeProvider = ({
  theme,
  children
}) => {
  const parentTheme = useContext(ThemeContext);
  const mergedTheme = useMemo(() => {
    if (!theme) {
      return parentTheme;
    }
    return {
      mode: theme.mode ?? parentTheme.mode,
      colors: {
        ...parentTheme.colors,
        ...theme.colors
      },
      typography: {
        ...parentTheme.typography,
        ...theme.typography,
        mathScale: theme.typography?.mathScale ?? parentTheme.typography.mathScale ?? 1
      },
      layout: {
        ...parentTheme.layout,
        ...theme.layout
      },
      motion: {
        ...parentTheme.motion,
        ...theme.motion,
        springs: {
          spatial: {
            ...parentTheme.motion.springs.spatial,
            ...theme.motion?.springs?.spatial
          },
          effects: {
            ...parentTheme.motion.springs.effects,
            ...theme.motion?.springs?.effects
          },
          snappy: {
            ...parentTheme.motion.springs.snappy,
            ...theme.motion?.springs?.snappy
          },
          gentle: {
            ...parentTheme.motion.springs.gentle,
            ...theme.motion?.springs?.gentle
          },
          bouncy: {
            ...parentTheme.motion.springs.bouncy,
            ...theme.motion?.springs?.bouncy
          },
          editorial: {
            ...parentTheme.motion.springs.editorial,
            ...theme.motion?.springs?.editorial
          }
        }
      },
      effects: {
        ...parentTheme.effects,
        ...theme.effects,
        elevationShadows: {
          ...parentTheme.effects.elevationShadows,
          ...theme.effects?.elevationShadows
        }
      }
    };
  }, [parentTheme, theme]);
  return /* @__PURE__ */ jsx(ThemeContext.Provider, { value: mergedTheme, children });
};
var useVideoTheme = () => {
  return useContext(ThemeContext);
};

// src/libs/core/runtime/SeedContext.tsx
import { createContext as createContext2, useContext as useContext2, useMemo as useMemo2 } from "react";

// src/libs/core/kernel/useSvgId.ts
import { useId } from "react";
function useSvgId(prefix = "svg") {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const cleanPrefix = prefix.replace(/[^a-zA-Z0-9_-]/g, "");
  return cleanPrefix ? `${cleanPrefix}-${rawId}` : rawId;
}

// src/libs/core/runtime/SeedContext.tsx
import { jsx as jsx2 } from "react/jsx-runtime";
var SeedContext = createContext2(null);
var SeedProvider = ({ seed, children }) => {
  const parent = useContext2(SeedContext);
  const value = useMemo2(
    () => ({
      seed: parent ? `${parent.seed}:${seed}` : seed
    }),
    [parent, seed]
  );
  return /* @__PURE__ */ jsx2(SeedContext.Provider, { value, children });
};
function useDeterministicSeed(explicitSeed, scopePrefix = "fx") {
  const ctx = useContext2(SeedContext);
  const instanceToken = useSvgId(scopePrefix);
  if (explicitSeed !== void 0) {
    return ctx ? `${ctx.seed}:${explicitSeed}` : explicitSeed;
  }
  return ctx ? `${ctx.seed}:${instanceToken}` : instanceToken;
}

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

// src/libs/core/timeline/TimelineContext.tsx
import { jsx as jsx3 } from "react/jsx-runtime";
var DEFAULT_STATIC_FRAME = 120;
var DEFAULT_STATIC_VIDEO_CONFIG = {
  defaultFrame: DEFAULT_STATIC_FRAME,
  fps: 30,
  width: 1920,
  height: 1080,
  durationInFrames: 180
};
var StaticFrameContext = createContext3(null);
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
import { jsx as jsx4 } from "react/jsx-runtime";
var RenderCapabilitiesContext = createContext4(null);
var RenderCapabilitiesProvider = ({ children, quality, reducedMotion, staticBehavior, environment }) => {
  const parent = useContext5(RenderCapabilitiesContext);
  const value = useMemo4(
    () => ({
      quality: quality ?? parent?.quality ?? "balanced",
      reducedMotion: reducedMotion ?? parent?.reducedMotion ?? false,
      staticBehavior: staticBehavior ?? parent?.staticBehavior ?? "final",
      environment: environment ?? parent?.environment
    }),
    [parent, quality, reducedMotion, staticBehavior, environment]
  );
  return /* @__PURE__ */ jsx4(RenderCapabilitiesContext.Provider, { value, children });
};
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

// src/libs/core/runtime/MathBackendContext.tsx
import katex from "katex";
import { createContext as createContext5, useContext as useContext6 } from "react";
import { jsx as jsx5 } from "react/jsx-runtime";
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
var MathBackendProvider = ({
  backend,
  children
}) => {
  return /* @__PURE__ */ jsx5(MathBackendContext.Provider, { value: backend, children });
};
function useMathBackend() {
  return useContext6(MathBackendContext);
}

// src/libs/core/runtime/fonts.ts
import { useEffect, useState } from "react";
import { continueRender, delayRender } from "remotion";
var VIETNAMESE_SAMPLE = "\xC1\xC2\u0102\u0110\xCA\xD4\u01A0\u01AF\xE1\xE2\u0103\u0111\xEA\xF4\u01A1\u01B00123456789";
var MATH_SAMPLE = "\u222B\u2211\u03C0\u221Ex\xB2+y\xB2=z\xB2";
var DEFAULT_KATEX_FONT_SPECS = [
  { family: "KaTeX_Main", weight: 400, style: "normal", sampleText: MATH_SAMPLE },
  { family: "KaTeX_Main", weight: 700, style: "normal", sampleText: MATH_SAMPLE },
  { family: "KaTeX_Math", weight: 400, style: "italic", sampleText: "xyz\u03B1\u03B2\u03B3" },
  { family: "KaTeX_Size1", weight: 400, style: "normal", sampleText: "()[]{}" },
  { family: "KaTeX_Size2", weight: 400, style: "normal", sampleText: "\u222B\u2211" }
];
var GENERIC_FONT_FAMILIES = /* @__PURE__ */ new Set([
  "serif",
  "sans-serif",
  "monospace",
  "cursive",
  "fantasy",
  "system-ui",
  "ui-sans-serif",
  "ui-serif",
  "ui-monospace",
  "-apple-system",
  "blinkmacsystemfont",
  "segoe ui"
]);
function extractPrimaryFontFamily(fontStack) {
  const parts = fontStack.split(",");
  for (const raw of parts) {
    const cleaned = raw.trim().replace(/^['"]|['"]$/g, "").trim();
    if (!cleaned) {
      continue;
    }
    if (!GENERIC_FONT_FAMILIES.has(cleaned.toLowerCase())) {
      return cleaned;
    }
  }
  return null;
}
function getThemeFontSpecs(theme = DEFAULT_THEME, includeKatex = true) {
  const specs = [];
  const uiFamily = extractPrimaryFontFamily(theme.typography.fontFamily);
  const monoFamily = extractPrimaryFontFamily(theme.typography.monoFamily);
  if (uiFamily) {
    for (const weight of [400, 500, 600, 700]) {
      specs.push({
        family: uiFamily,
        weight,
        style: "normal",
        sampleText: VIETNAMESE_SAMPLE
      });
    }
  }
  if (monoFamily && monoFamily !== uiFamily) {
    for (const weight of [400, 600]) {
      specs.push({
        family: monoFamily,
        weight,
        style: "normal",
        sampleText: "const x = 42;"
      });
    }
  }
  if (includeKatex) {
    specs.push(...DEFAULT_KATEX_FONT_SPECS);
  }
  return specs;
}
function formatCssFontDescriptor(spec) {
  const style = spec.style ?? "normal";
  const weight = spec.weight ?? 400;
  const quotedFamily = spec.family.includes(" ") ? `"${spec.family}"` : spec.family;
  return `${style} ${weight} 16px ${quotedFamily}`;
}
async function waitForCoreFonts(options = {}) {
  const {
    theme = DEFAULT_THEME,
    extraFonts = [],
    includeKatex = true,
    timeoutMs = 5e3,
    fontSet: explicitFontSet
  } = options;
  const fontSet = explicitFontSet !== void 0 ? explicitFontSet : typeof document !== "undefined" && "fonts" in document && document.fonts ? document.fonts : null;
  if (!fontSet) {
    return {
      ready: true,
      environment: "ssr",
      loaded: [],
      missing: [],
      timedOut: false
    };
  }
  const normalizedExtras = extraFonts.map(
    (entry) => typeof entry === "string" ? { family: entry, weight: 400, style: "normal", sampleText: VIETNAMESE_SAMPLE } : entry
  );
  const specs = [...getThemeFontSpecs(theme, includeKatex), ...normalizedExtras];
  let timedOut = false;
  const loadWork = (async () => {
    await Promise.allSettled(
      specs.map(
        (spec) => fontSet.load(formatCssFontDescriptor(spec), spec.sampleText)
      )
    );
    await fontSet.ready;
  })();
  if (timeoutMs > 0 && Number.isFinite(timeoutMs)) {
    let timerId;
    const timeoutPromise = new Promise((resolve) => {
      timerId = setTimeout(() => {
        timedOut = true;
        resolve();
      }, timeoutMs);
    });
    await Promise.race([loadWork, timeoutPromise]);
    if (timerId !== void 0) {
      clearTimeout(timerId);
    }
  } else {
    await loadWork;
  }
  const loadedSet = /* @__PURE__ */ new Set();
  const missingSet = /* @__PURE__ */ new Set();
  for (const spec of specs) {
    const descriptor = formatCssFontDescriptor(spec);
    let isLoaded = false;
    try {
      isLoaded = fontSet.check(descriptor, spec.sampleText);
    } catch {
      isLoaded = false;
    }
    if (isLoaded) {
      loadedSet.add(spec.family);
    } else {
      missingSet.add(spec.family);
    }
  }
  for (const family of loadedSet) {
    missingSet.delete(family);
  }
  return {
    ready: !timedOut && missingSet.size === 0,
    environment: "browser",
    loaded: Array.from(loadedSet),
    missing: Array.from(missingSet),
    timedOut
  };
}
function useWaitForCoreFonts(options = {}) {
  const activeTheme = useVideoTheme();
  const { isStatic } = useSafeVideoConfig();
  const {
    theme = activeTheme,
    extraFonts,
    includeKatex = true,
    timeoutMs = 5e3,
    fontSet,
    delayRemotionRender = true,
    renderLabel = "Waiting for @lib/core UI & KaTeX fonts"
  } = options;
  const isBrowser = typeof document !== "undefined";
  const [result, setResult] = useState(() => ({
    ready: !isBrowser,
    environment: isBrowser ? "browser" : "ssr",
    loaded: [],
    missing: [],
    timedOut: false
  }));
  useEffect(() => {
    if (typeof document === "undefined" && fontSet === void 0) {
      return;
    }
    let cancelled = false;
    let handle = null;
    if (delayRemotionRender && !isStatic) {
      try {
        handle = delayRender(renderLabel);
      } catch {
        handle = null;
      }
    }
    waitForCoreFonts({
      theme,
      extraFonts,
      includeKatex,
      timeoutMs,
      fontSet
    }).then((res) => {
      if (!cancelled) {
        setResult(res);
      }
      if (handle !== null) {
        try {
          continueRender(handle);
        } catch {
        }
      }
    });
    return () => {
      cancelled = true;
      if (handle !== null) {
        try {
          continueRender(handle);
        } catch {
        }
      }
    };
  }, [theme, extraFonts, includeKatex, timeoutMs, fontSet, delayRemotionRender, isStatic, renderLabel]);
  return result;
}
export {
  DEFAULT_KATEX_FONT_SPECS,
  KATEX_DOM_BACKEND,
  MathBackendProvider,
  RenderCapabilitiesProvider,
  SeedProvider,
  VideoThemeProvider,
  extractPrimaryFontFamily,
  getThemeFontSpecs,
  useDeterministicSeed,
  useMathBackend,
  useRenderCapabilities,
  useVideoTheme,
  useWaitForCoreFonts,
  waitForCoreFonts
};
//# sourceMappingURL=index.js.map
