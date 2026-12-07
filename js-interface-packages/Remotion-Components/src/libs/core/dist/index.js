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
var ACADEMIC_PAPER_THEME = {
  mode: "light",
  colors: {
    background: "#faf8f5",
    surface: "#ffffff",
    surfaceElevated: "#f3efe6",
    surfaceOverlay: "rgba(255, 255, 255, 0.96)",
    surfaceCode: "#f7f4ec",
    surfaceCodeHeader: "#ede8dc",
    border: "rgba(28, 25, 23, 0.20)",
    borderSubtle: "rgba(28, 25, 23, 0.10)",
    textPrimary: "#1c1917",
    textSecondary: "#44403c",
    textMuted: "#57534e",
    textOnAccent: "#ffffff",
    accent: "#1d4ed8",
    accentSoft: "rgba(29, 78, 216, 0.14)",
    grid: "#e7e2d8",
    axis: "#44403c",
    success: "#047857",
    warning: "#b45309",
    danger: "#b91c1c",
    seriesPalette: ["#1d4ed8", "#047857", "#b45309", "#6d28d9", "#be185d"]
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
    monoFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    titleSize: 92,
    headingSize: 54,
    subtitleSize: 36,
    bodySize: 28,
    labelSize: 22,
    captionSize: 18,
    codeSize: 22,
    lineHeightRatio: 1.5,
    mathScale: 1.02
  },
  layout: {
    radiusSm: 4,
    radiusMd: 6,
    radiusLg: 10,
    strokeThin: 1.5,
    strokeBase: 2.2,
    strokeBold: 3.5,
    panelPadding: 28
  },
  motion: {
    defaultDamping: 22,
    defaultStiffness: 120,
    exitSpeedMultiplier: 0.72,
    springs: {
      spatial: { durationSec: 0.52, bounce: 0 },
      effects: { durationSec: 0.38, bounce: 0 },
      snappy: { durationSec: 0.34, bounce: 0 },
      gentle: { durationSec: 0.7, bounce: 0 },
      bouncy: { durationSec: 0.52, bounce: 0.14 },
      editorial: { durationSec: 0.58, bounce: -0.15 }
    }
  },
  effects: {
    spotlightBackdrop: "rgba(28, 25, 23, 0.52)",
    spotlightRing: "rgba(29, 78, 216, 0.85)",
    glassBg: "rgba(255, 255, 255, 0.84)",
    glassBorder: "rgba(28, 25, 23, 0.14)",
    glassBlurPx: 10,
    sheenColor: "rgba(255, 255, 255, 0.48)",
    highlightMarker: "rgba(250, 204, 21, 0.45)",
    highlightStroke: "#b45309",
    glowStrength: 0.25,
    grainOpacity: 0.025,
    auroraPalette: ["#1d4ed8", "#047857", "#b45309"],
    glassFallbackBg: "rgba(255, 255, 255, 0.98)",
    glassRimTopLeft: "rgba(255, 255, 255, 0.98)",
    glassRimBottomRight: "rgba(28, 25, 23, 0.12)",
    elevationShadows: {
      sm: "0 1px 2px rgba(28, 25, 23, 0.05), 0 3px 8px rgba(28, 25, 23, 0.05)",
      md: "0 1px 2px rgba(28, 25, 23, 0.07), 0 10px 24px rgba(28, 25, 23, 0.08)",
      lg: "0 2px 6px rgba(28, 25, 23, 0.08), 0 18px 36px rgba(28, 25, 23, 0.11)",
      floating: "0 4px 10px rgba(28, 25, 23, 0.09), 0 24px 48px rgba(28, 25, 23, 0.14)"
    },
    calloutLineColor: "#1c1917",
    calloutHaloColor: "rgba(250, 248, 245, 0.95)",
    vignetteColor: "rgba(68, 64, 60, 0.12)",
    prismColors: ["#1d4ed8", "#b45309"]
  }
};
var HIGH_CONTRAST_THEME = {
  mode: "dark",
  colors: {
    background: "#05080f",
    surface: "#0d1424",
    surfaceElevated: "#141e33",
    surfaceOverlay: "rgba(5, 8, 15, 0.96)",
    surfaceCode: "#05080f",
    surfaceCodeHeader: "#141e33",
    border: "rgba(248, 250, 252, 0.48)",
    borderSubtle: "rgba(248, 250, 252, 0.26)",
    textPrimary: "#ffffff",
    textSecondary: "#f1f5f9",
    textMuted: "#cbd5e1",
    textOnAccent: "#05080f",
    accent: "#22d3ee",
    accentSoft: "rgba(34, 211, 238, 0.28)",
    grid: "#1e293b",
    axis: "#f8fafc",
    success: "#4ade80",
    warning: "#facc15",
    danger: "#fb7185",
    seriesPalette: ["#22d3ee", "#facc15", "#4ade80", "#fb7185", "#c084fc"]
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
    monoFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    titleSize: 96,
    headingSize: 56,
    subtitleSize: 38,
    bodySize: 30,
    labelSize: 24,
    captionSize: 20,
    codeSize: 24,
    lineHeightRatio: 1.5,
    mathScale: 1.05
  },
  layout: {
    radiusSm: 6,
    radiusMd: 10,
    radiusLg: 14,
    strokeThin: 2,
    strokeBase: 3,
    strokeBold: 4.5,
    panelPadding: 32
  },
  motion: {
    defaultDamping: 22,
    defaultStiffness: 135,
    exitSpeedMultiplier: 0.65,
    springs: {
      spatial: { durationSec: 0.36, bounce: 0.04 },
      effects: { durationSec: 0.26, bounce: 0 },
      snappy: { durationSec: 0.26, bounce: 0.06 },
      gentle: { durationSec: 0.52, bounce: 0 },
      bouncy: { durationSec: 0.42, bounce: 0.18 },
      editorial: { durationSec: 0.45, bounce: -0.1 }
    }
  },
  effects: {
    spotlightBackdrop: "rgba(2, 6, 23, 0.86)",
    spotlightRing: "rgba(34, 211, 238, 0.95)",
    glassBg: "rgba(13, 20, 36, 0.88)",
    glassBorder: "rgba(255, 255, 255, 0.36)",
    glassBlurPx: 10,
    sheenColor: "rgba(255, 255, 255, 0.24)",
    highlightMarker: "rgba(250, 204, 21, 0.42)",
    highlightStroke: "#facc15",
    glowStrength: 0.9,
    grainOpacity: 0.015,
    auroraPalette: ["#22d3ee", "#4ade80", "#facc15"],
    glassFallbackBg: "rgba(13, 20, 36, 0.98)",
    glassRimTopLeft: "rgba(255, 255, 255, 0.55)",
    glassRimBottomRight: "rgba(5, 8, 15, 0.85)",
    elevationShadows: {
      sm: "0 0 0 1px rgba(255, 255, 255, 0.22), 0 6px 14px rgba(0, 0, 0, 0.72)",
      md: "0 0 0 1px rgba(255, 255, 255, 0.28), 0 18px 36px rgba(0, 0, 0, 0.80)",
      lg: "0 0 0 1px rgba(255, 255, 255, 0.34), 0 28px 56px rgba(0, 0, 0, 0.88)",
      floating: "0 0 0 1.5px rgba(255, 255, 255, 0.42), 0 36px 72px rgba(0, 0, 0, 0.92)"
    },
    calloutLineColor: "#f8fafc",
    calloutHaloColor: "rgba(5, 8, 15, 0.96)",
    vignetteColor: "rgba(0, 0, 0, 0.55)",
    prismColors: ["#22d3ee", "#facc15"]
  }
};
var DEFAULT_THEME = DARK_THEME;

// src/libs/core/kernel/geometry.ts
var mapDomainToSvg = (value, domain, range) => {
  const [dMin, dMax] = domain;
  const [rMin, rMax] = range;
  const span = dMax - dMin;
  if (span === 0) {
    return rMin;
  }
  const ratio = (value - dMin) / span;
  return rMin + ratio * (rMax - rMin);
};
var computePolylineLength = (points) => {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    const dx = points[i].x - points[i - 1].x;
    const dy = points[i].y - points[i - 1].y;
    total += Math.hypot(dx, dy);
  }
  return total;
};
var niceTickValues = (domain, targetCount = 7, customStep) => {
  const [rawMin, rawMax] = domain;
  const min = Math.min(rawMin, rawMax);
  const max = Math.max(rawMin, rawMax);
  const span = max - min;
  if (span <= 0 || !Number.isFinite(span)) {
    return [];
  }
  let step = customStep;
  if (!step || step <= 0) {
    const rough = span / Math.max(2, targetCount);
    const mag = Math.pow(10, Math.floor(Math.log10(rough)));
    const norm = rough / mag;
    if (norm <= 1.5) {
      step = 1 * mag;
    } else if (norm <= 3.5) {
      step = 2 * mag;
    } else if (norm <= 7.5) {
      step = 5 * mag;
    } else {
      step = 10 * mag;
    }
  }
  const ticks = [];
  const firstIdx = Math.ceil(min / step - 1e-9);
  const lastIdx = Math.floor(max / step + 1e-9);
  const maxIterations = 200;
  for (let i = firstIdx; i <= lastIdx && ticks.length < maxIterations; i++) {
    const raw = i * step;
    const rounded = Number(raw.toPrecision(10));
    if (Math.abs(rounded) > step * 1e-6) {
      ticks.push(rounded);
    }
  }
  return ticks;
};
var gcd = (a, b) => {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
};
var formatPiLatex = (value, denominator = 2) => {
  const k = Math.round(value / Math.PI * denominator);
  if (k === 0) {
    return "0";
  }
  const divisor = gcd(k, denominator);
  const num = k / divisor;
  const den = denominator / divisor;
  const sign = num < 0 ? "-" : "";
  const absNum = Math.abs(num);
  if (den === 1) {
    return absNum === 1 ? `${sign}\\pi` : `${sign}${absNum}\\pi`;
  }
  const numPart = absNum === 1 ? "\\pi" : `${absNum}\\pi`;
  return `${sign}\\frac{${numPart}}{${den}}`;
};
var piTickValues = (domain, stepInPi = 0.5) => {
  const [rawMin, rawMax] = domain;
  const min = Math.min(rawMin, rawMax);
  const max = Math.max(rawMin, rawMax);
  const step = Math.PI * stepInPi;
  if (step <= 0 || max <= min) {
    return [];
  }
  const denominator = Math.max(1, Math.round(1 / stepInPi));
  const firstIdx = Math.ceil(min / step - 1e-9);
  const lastIdx = Math.floor(max / step + 1e-9);
  const result = [];
  for (let i = firstIdx; i <= lastIdx && result.length < 100; i++) {
    if (i === 0) {
      continue;
    }
    const val = i * step;
    result.push({
      value: val,
      latex: formatPiLatex(val, denominator)
    });
  }
  return result;
};
var sampleCurveSegments = (fn, fromX, toX, samples, yDomain, toSvgX, toSvgY, options) => {
  const safeSamples = Math.max(2, samples);
  const [yMin, yMax] = yDomain;
  const ySpan = Math.max(1e-6, Math.abs(yMax - yMin));
  const jumpThreshold = options?.jumpThreshold ?? ySpan * 0.85;
  const asymptotes = options?.asymptotes ?? [];
  const stepX = Math.abs(toX - fromX) / safeSamples;
  const asymptoteEps = stepX * 0.65;
  const segments = [];
  let current = [];
  let prevX = null;
  let prevY = null;
  const flush = () => {
    if (current.length >= 2) {
      segments.push(current);
    }
    current = [];
  };
  for (let i = 0; i <= safeSamples; i++) {
    const x = fromX + (toX - fromX) * i / safeSamples;
    const nearAsymptote = asymptotes.some((a) => Math.abs(x - a) < asymptoteEps);
    const crossedAsymptote = prevX !== null && asymptotes.some((a) => prevX < a && x > a || prevX > a && x < a);
    if (nearAsymptote || crossedAsymptote) {
      flush();
      prevX = x;
      prevY = null;
      continue;
    }
    const y = fn(x);
    if (!Number.isFinite(y)) {
      flush();
      prevX = x;
      prevY = null;
      continue;
    }
    const clampPad = ySpan * 2;
    const isWildlyOut = y < Math.min(yMin, yMax) - clampPad || y > Math.max(yMin, yMax) + clampPad;
    if (isWildlyOut) {
      flush();
      prevX = x;
      prevY = null;
      continue;
    }
    if (prevY !== null && Math.abs(y - prevY) > jumpThreshold) {
      flush();
    }
    current.push({ x: toSvgX(x), y: toSvgY(y) });
    prevX = x;
    prevY = y;
  }
  flush();
  return segments;
};
var clipLineToBox = (p1, p2, box, isRay = false) => {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  if (Math.hypot(dx, dy) < 1e-9) {
    return null;
  }
  let tMin = isRay ? 0 : -Infinity;
  let tMax = Infinity;
  const updateBounds = (p, q) => {
    if (Math.abs(p) < 1e-12) {
      return q >= 0;
    }
    const r = q / p;
    if (p < 0) {
      if (r > tMax) return false;
      if (r > tMin) tMin = r;
    } else {
      if (r < tMin) return false;
      if (r < tMax) tMax = r;
    }
    return true;
  };
  if (!updateBounds(-dx, p1.x - box.left) || !updateBounds(dx, box.right - p1.x) || !updateBounds(-dy, p1.y - box.top) || !updateBounds(dy, box.bottom - p1.y)) {
    return null;
  }
  if (tMin > tMax || !Number.isFinite(tMin) || !Number.isFinite(tMax)) {
    return null;
  }
  return [
    { x: p1.x + tMin * dx, y: p1.y + tMin * dy },
    { x: p1.x + tMax * dx, y: p1.y + tMax * dy }
  ];
};
var clipPolygonHalfPlane = (polygon, a, b, c) => {
  if (polygon.length === 0) {
    return [];
  }
  const evalFn = (p) => a * p.x + b * p.y - c;
  const out = [];
  for (let i = 0; i < polygon.length; i++) {
    const curr = polygon[i];
    const prev = polygon[(i + polygon.length - 1) % polygon.length];
    const currVal = evalFn(curr);
    const prevVal = evalFn(prev);
    const currInside = currVal <= 1e-9;
    const prevInside = prevVal <= 1e-9;
    if (currInside !== prevInside) {
      const denom = prevVal - currVal;
      const t = Math.abs(denom) > 1e-12 ? prevVal / denom : 0;
      out.push({
        x: prev.x + t * (curr.x - prev.x),
        y: prev.y + t * (curr.y - prev.y)
      });
    }
    if (currInside) {
      out.push(curr);
    }
  }
  const deduped = [];
  for (const pt of out) {
    const last = deduped[deduped.length - 1];
    if (!last || Math.hypot(pt.x - last.x, pt.y - last.y) > 1e-6) {
      deduped.push(pt);
    }
  }
  if (deduped.length > 1) {
    const first = deduped[0];
    const last = deduped[deduped.length - 1];
    if (Math.hypot(first.x - last.x, first.y - last.y) <= 1e-6) {
      deduped.pop();
    }
  }
  return deduped;
};
var projectCavalier3D = (p, options) => {
  const angleRad = (options?.angleDeg ?? 135) * Math.PI / 180;
  const k = options?.foreshortening ?? 0.55;
  const scale = options?.scale ?? 90;
  const origin = options?.origin ?? { x: 440, y: 420 };
  const dx = p.y + p.x * k * Math.cos(angleRad);
  const dy = -p.z + p.x * k * Math.sin(angleRad);
  return {
    x: origin.x + dx * scale,
    y: origin.y + dy * scale,
    depth: p.x
  };
};
var projectOrbit3D = (p, options) => {
  const yaw = (options?.yawDeg ?? 32) * Math.PI / 180;
  const pitch = (options?.pitchDeg ?? 22) * Math.PI / 180;
  const scale = options?.scale ?? 90;
  const origin = options?.origin ?? { x: 440, y: 420 };
  const u = -p.x * Math.sin(yaw) + p.y * Math.cos(yaw);
  const d0 = p.x * Math.cos(yaw) + p.y * Math.sin(yaw);
  const v = p.z * Math.cos(pitch) - d0 * Math.sin(pitch);
  const depth = p.z * Math.sin(pitch) + d0 * Math.cos(pitch);
  const focal = options?.focalLength;
  const persp = focal && focal > 0 ? focal / Math.max(1, focal - depth) : 1;
  return {
    x: origin.x + u * persp * scale,
    y: origin.y - v * persp * scale,
    depth
  };
};
var buildSpringCoilPath = (from, to, coils = 10, radius = 18, lead = 18) => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const totalLen = Math.hypot(dx, dy);
  if (totalLen < 1e-3) {
    return `M ${from.x.toFixed(2)} ${from.y.toFixed(2)}`;
  }
  const ux = dx / totalLen;
  const uy = dy / totalLen;
  const nx = -uy;
  const ny = ux;
  const safeCoils = Math.max(2, Math.round(coils));
  const safeLead = Math.min(lead, totalLen * 0.25);
  const span = Math.max(4, totalLen - safeLead * 2);
  const step = span / (safeCoils * 2);
  const pts = [
    `M ${from.x.toFixed(2)} ${from.y.toFixed(2)}`,
    `L ${(from.x + ux * safeLead).toFixed(2)} ${(from.y + uy * safeLead).toFixed(2)}`
  ];
  for (let i = 1; i < safeCoils * 2; i++) {
    const along = safeLead + i * step;
    const offset = i % 2 === 1 ? -radius : radius;
    const px = from.x + ux * along + nx * offset;
    const py = from.y + uy * along + ny * offset;
    pts.push(`L ${px.toFixed(2)} ${py.toFixed(2)}`);
  }
  pts.push(
    `L ${(from.x + ux * (totalLen - safeLead)).toFixed(2)} ${(from.y + uy * (totalLen - safeLead)).toFixed(2)}`,
    `L ${to.x.toFixed(2)} ${to.y.toFixed(2)}`
  );
  return pts.join(" ");
};
var traceStreamline2D = (fieldFn, seed, stepSize = 0.08, maxSteps = 160, bounds, stopPoints, stopRadius = 0.16) => {
  const path = [{ x: seed.x, y: seed.y }];
  let cx = seed.x;
  let cy = seed.y;
  const inBounds = (x, y) => {
    if (!bounds) return true;
    return x >= bounds.minX && x <= bounds.maxX && y >= bounds.minY && y <= bounds.maxY;
  };
  for (let i = 0; i < maxSteps; i++) {
    const v1 = fieldFn(cx, cy);
    const m1 = Math.hypot(v1.x, v1.y);
    if (!Number.isFinite(m1) || m1 < 1e-8) {
      break;
    }
    const u1x = v1.x / m1;
    const u1y = v1.y / m1;
    const mx = cx + 0.5 * stepSize * u1x;
    const my = cy + 0.5 * stepSize * u1y;
    const v2 = fieldFn(mx, my);
    const m2 = Math.hypot(v2.x, v2.y);
    if (!Number.isFinite(m2) || m2 < 1e-8) {
      break;
    }
    const u2x = v2.x / m2;
    const u2y = v2.y / m2;
    const nx = cx + stepSize * u2x;
    const ny = cy + stepSize * u2y;
    if (!inBounds(nx, ny)) {
      if (bounds) {
        path.push({
          x: Math.max(bounds.minX, Math.min(bounds.maxX, nx)),
          y: Math.max(bounds.minY, Math.min(bounds.maxY, ny))
        });
      }
      break;
    }
    path.push({ x: nx, y: ny });
    cx = nx;
    cy = ny;
    if (stopPoints && i >= 1) {
      const hitStop = stopPoints.some((sp) => Math.hypot(cx - sp.x, cy - sp.y) <= stopRadius);
      if (hitStop) {
        break;
      }
    }
  }
  return path;
};
var solveOdeRK4 = (derivative, y0, t0, tEnd, steps = 120) => {
  const safeSteps = Math.max(1, Math.round(steps));
  const h = (tEnd - t0) / safeSteps;
  const dim = y0.length;
  let t = t0;
  let y = [...y0];
  const samples = [{ t, y: [...y] }];
  for (let i = 0; i < safeSteps; i++) {
    const k1 = derivative(t, y);
    const y2 = new Array(dim);
    for (let d = 0; d < dim; d++) y2[d] = y[d] + 0.5 * h * (k1[d] ?? 0);
    const k2 = derivative(t + 0.5 * h, y2);
    const y3 = new Array(dim);
    for (let d = 0; d < dim; d++) y3[d] = y[d] + 0.5 * h * (k2[d] ?? 0);
    const k3 = derivative(t + 0.5 * h, y3);
    const y4 = new Array(dim);
    for (let d = 0; d < dim; d++) y4[d] = y[d] + h * (k3[d] ?? 0);
    const k4 = derivative(t + h, y4);
    const nextY = new Array(dim);
    for (let d = 0; d < dim; d++) {
      nextY[d] = y[d] + h / 6 * ((k1[d] ?? 0) + 2 * (k2[d] ?? 0) + 2 * (k3[d] ?? 0) + (k4[d] ?? 0));
    }
    t = t0 + (i + 1) * h;
    y = nextY;
    samples.push({ t, y: [...y] });
  }
  return samples;
};
var generatePolygonVertices = (cx, cy, sides, radius, rotationDeg = -90) => {
  const safeSides = Math.max(3, Math.round(sides));
  const rotRad = rotationDeg * Math.PI / 180;
  const vertices = [];
  for (let i = 0; i < safeSides; i++) {
    const theta = rotRad + 2 * Math.PI * i / safeSides;
    vertices.push({
      x: cx + radius * Math.cos(theta),
      y: cy + radius * Math.sin(theta)
    });
  }
  return vertices;
};
var sampleSpectralCurve = (peaks, domain, samples = 140, profile = "gaussian") => {
  const safeSamples = Math.max(4, Math.round(samples));
  const [xMin, xMax] = domain;
  const pts = [];
  for (let i = 0; i <= safeSamples; i++) {
    const x = xMin + (xMax - xMin) * i / safeSamples;
    let y = 0;
    for (const pk of peaks) {
      const w = Math.max(1e-4, pk.width);
      const dx = x - pk.center;
      if (profile === "lorentzian") {
        const halfW = w * 0.5;
        y += pk.intensity / (1 + Math.pow(dx / halfW, 2));
      } else {
        y += pk.intensity * Math.exp(-0.5 * Math.pow(dx / w, 2));
      }
    }
    pts.push({ x, y });
  }
  return pts;
};
var computeHistogramBins = (bins) => {
  const sorted = [...bins].sort((a, b) => a.from - b.from);
  const totalCount = sorted.reduce((acc, b) => acc + Math.max(0, b.count), 0);
  let runningCount = 0;
  return sorted.map((b) => {
    const count = Math.max(0, b.count);
    const width = Math.max(1e-9, b.to - b.from);
    runningCount += count;
    return {
      from: b.from,
      to: b.to,
      width,
      midpoint: (b.from + b.to) / 2,
      count,
      relativeFrequency: totalCount > 0 ? count / totalCount : 0,
      density: count / width,
      cumulativeCount: runningCount,
      cumulativeFrequency: totalCount > 0 ? runningCount / totalCount : 0,
      label: b.label,
      color: b.color
    };
  });
};
var binNumericValues = (values, options) => {
  const finite = values.filter((v) => Number.isFinite(v));
  if (finite.length === 0) {
    return [];
  }
  const minVal = options?.min ?? Math.min(...finite);
  const maxVal = options?.max ?? Math.max(...finite);
  const span = Math.max(1e-6, maxVal - minVal);
  const step = options?.step && options.step > 0 ? options.step : span / Math.max(1, Math.round(options?.binCount ?? Math.ceil(Math.sqrt(finite.length))));
  const binCount = Math.max(1, Math.ceil((maxVal - minVal) / step));
  const counts = new Array(binCount).fill(0);
  for (const v of finite) {
    if (v < minVal || v > maxVal) {
      continue;
    }
    const rawIdx = Math.floor((v - minVal) / step);
    const idx = Math.min(binCount - 1, Math.max(0, rawIdx));
    counts[idx] += 1;
  }
  return counts.map((count, i) => ({
    from: Number((minVal + i * step).toPrecision(10)),
    to: Number((minVal + (i + 1) * step).toPrecision(10)),
    count
  }));
};
var medianOfSorted = (sorted) => {
  const n = sorted.length;
  if (n === 0) return 0;
  const mid = Math.floor(n / 2);
  return n % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
};
var computeQuartiles = (values) => {
  const sorted = values.filter((v) => Number.isFinite(v)).sort((a, b) => a - b);
  const n = sorted.length;
  if (n === 0) {
    return {
      min: 0,
      q1: 0,
      median: 0,
      q3: 0,
      max: 0,
      iqr: 0,
      mean: 0,
      rawMin: 0,
      rawMax: 0,
      outliers: [],
      n: 0
    };
  }
  if (n === 1) {
    const v = sorted[0];
    return {
      min: v,
      q1: v,
      median: v,
      q3: v,
      max: v,
      iqr: 0,
      mean: v,
      rawMin: v,
      rawMax: v,
      outliers: [],
      n: 1
    };
  }
  const median = medianOfSorted(sorted);
  const half = Math.floor(n / 2);
  const lower = sorted.slice(0, half);
  const upper = sorted.slice(n % 2 === 1 ? half + 1 : half);
  const q1 = medianOfSorted(lower);
  const q3 = medianOfSorted(upper);
  const iqr = q3 - q1;
  const lowFence = q1 - 1.5 * iqr;
  const highFence = q3 + 1.5 * iqr;
  const outliers = sorted.filter((v) => v < lowFence || v > highFence);
  const inliers = sorted.filter((v) => v >= lowFence && v <= highFence);
  const mean = sorted.reduce((acc, v) => acc + v, 0) / n;
  return {
    min: inliers.length > 0 ? inliers[0] : sorted[0],
    q1,
    median,
    q3,
    max: inliers.length > 0 ? inliers[inliers.length - 1] : sorted[n - 1],
    iqr,
    mean,
    rawMin: sorted[0],
    rawMax: sorted[n - 1],
    outliers,
    n
  };
};
var computeLinearRegression = (points) => {
  const pts = points.filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
  const n = pts.length;
  if (n === 0) {
    return { slope: 0, intercept: 0, r: 0, r2: 0, rmse: 0 };
  }
  if (n === 1) {
    return { slope: 0, intercept: pts[0].y, r: 0, r2: 1, rmse: 0 };
  }
  const meanX = pts.reduce((acc, p) => acc + p.x, 0) / n;
  const meanY = pts.reduce((acc, p) => acc + p.y, 0) / n;
  let sxx = 0;
  let syy = 0;
  let sxy = 0;
  for (const p of pts) {
    const dx = p.x - meanX;
    const dy = p.y - meanY;
    sxx += dx * dx;
    syy += dy * dy;
    sxy += dx * dy;
  }
  const slope = Math.abs(sxx) > 1e-12 ? sxy / sxx : 0;
  const intercept = meanY - slope * meanX;
  let sse = 0;
  for (const p of pts) {
    const err = p.y - (slope * p.x + intercept);
    sse += err * err;
  }
  const r = Math.abs(sxx) > 1e-12 && Math.abs(syy) > 1e-12 ? Math.max(-1, Math.min(1, sxy / Math.sqrt(sxx * syy))) : 0;
  const r2 = Math.abs(syy) > 1e-12 ? Math.max(0, Math.min(1, 1 - sse / syy)) : 1;
  const rmse = Math.sqrt(sse / Math.max(1, n - 2));
  return { slope, intercept, r, r2, rmse };
};
var computeQuadraticRegression = (points) => {
  const pts = points.filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
  const n = pts.length;
  if (n < 3) {
    const lin = computeLinearRegression(pts);
    return { a: 0, b: lin.slope, c: lin.intercept, r2: lin.r2, rmse: lin.rmse };
  }
  let sx = 0;
  let sx2 = 0;
  let sx3 = 0;
  let sx4 = 0;
  let sy = 0;
  let sxy = 0;
  let sx2y = 0;
  for (const p of pts) {
    const x = p.x;
    const x2 = x * x;
    sx += x;
    sx2 += x2;
    sx3 += x2 * x;
    sx4 += x2 * x2;
    sy += p.y;
    sxy += x * p.y;
    sx2y += x2 * p.y;
  }
  const mat = [
    [sx4, sx3, sx2, sx2y],
    [sx3, sx2, sx, sxy],
    [sx2, sx, n, sy]
  ];
  for (let col = 0; col < 3; col++) {
    let pivotRow = col;
    for (let r = col + 1; r < 3; r++) {
      if (Math.abs(mat[r][col]) > Math.abs(mat[pivotRow][col])) {
        pivotRow = r;
      }
    }
    if (pivotRow !== col) {
      const tmp = mat[col];
      mat[col] = mat[pivotRow];
      mat[pivotRow] = tmp;
    }
    const pivot = mat[col][col];
    if (Math.abs(pivot) < 1e-12) {
      const lin = computeLinearRegression(pts);
      return { a: 0, b: lin.slope, c: lin.intercept, r2: lin.r2, rmse: lin.rmse };
    }
    for (let j = col; j < 4; j++) {
      mat[col][j] /= pivot;
    }
    for (let r = 0; r < 3; r++) {
      if (r === col) continue;
      const factor = mat[r][col];
      for (let j = col; j < 4; j++) {
        mat[r][j] -= factor * mat[col][j];
      }
    }
  }
  const a = mat[0][3];
  const b = mat[1][3];
  const c = mat[2][3];
  const meanY = sy / n;
  let sse = 0;
  let syy = 0;
  for (const p of pts) {
    const pred = a * p.x * p.x + b * p.x + c;
    sse += (p.y - pred) * (p.y - pred);
    syy += (p.y - meanY) * (p.y - meanY);
  }
  const r2 = Math.abs(syy) > 1e-12 ? Math.max(0, Math.min(1, 1 - sse / syy)) : 1;
  const rmse = Math.sqrt(sse / Math.max(1, n - 3));
  return { a, b, c, r2, rmse };
};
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
var evaluateQuadraticBezierArc = (p0, p1, p2, arcProgress, samples = 32) => sampleArcLengthQuadraticBezier(p0, p1, p2, samples).sampleAt(arcProgress);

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
var isBrightColor = (colorStr) => {
  const rgb = parseRgbColor(colorStr);
  if (!rgb) {
    return false;
  }
  const lum = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
  return lum > 0.6;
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

// src/libs/core/kernel/useSvgId.ts
import { useId } from "react";
function useSvgId(prefix = "svg") {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const cleanPrefix = prefix.replace(/[^a-zA-Z0-9_-]/g, "");
  return cleanPrefix ? `${cleanPrefix}-${rawId}` : rawId;
}

// src/libs/core/runtime/ThemeContext.tsx
import { createContext, useContext, useMemo } from "react";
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
import { jsx as jsx3 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsx3(StaticFrameContext.Provider, { value, children });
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
function useSafeTime(fallbackFrame) {
  const frame = useSafeFrame(fallbackFrame);
  const { fps, durationInFrames, isStatic, hasExplicitFrame } = useSafeVideoConfig();
  const safeFps = fps > 0 && Number.isFinite(fps) ? fps : DEFAULT_STATIC_VIDEO_CONFIG.fps;
  return {
    frame,
    seconds: frame / safeFps,
    fps: safeFps,
    durationFrames: durationInFrames,
    durationSec: durationInFrames / safeFps,
    isStatic,
    hasExplicitFrame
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

// src/libs/core/stage/StageLayout.tsx
import { createContext as createContext6, useContext as useContext7, useMemo as useMemo5 } from "react";
import { AbsoluteFill } from "remotion";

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
var StageContext = createContext6(null);
function useStageContext() {
  const ctx = useContext7(StageContext);
  const { width, height } = useSafeVideoConfig();
  return useMemo5(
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
  const stageValue = useMemo5(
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
  const guideOverlay = showSafeGuides && resolvedSafeArea !== "none" ? /* @__PURE__ */ jsx6(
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
      children: /* @__PURE__ */ jsx6(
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
    return /* @__PURE__ */ jsx6(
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
  return /* @__PURE__ */ jsx6(AbsoluteFill, { style: layoutStyle, children: content });
};

// src/libs/core/stage/SafeAreaBox.tsx
import { jsx as jsx7 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsx7(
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
      children: /* @__PURE__ */ jsx7(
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

// src/libs/core/surfaces/ShimmerSheen.tsx
import { jsx as jsx8, jsxs as jsxs2 } from "react/jsx-runtime";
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
  const sheenOverlay = sweepProgress >= 0 && sweepOpacity > 2e-3 ? /* @__PURE__ */ jsx8(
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
    return /* @__PURE__ */ jsx8(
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
  return /* @__PURE__ */ jsxs2(
    "div",
    {
      style: {
        position: "relative",
        overflow: "hidden",
        borderRadius,
        ...style
      },
      children: [
        /* @__PURE__ */ jsx8("div", { style: { position: "relative", zIndex: 1 }, children }),
        sheenOverlay
      ]
    }
  );
};

// src/libs/core/surfaces/GlassSurface.tsx
import { jsx as jsx9, jsxs as jsxs3 } from "react/jsx-runtime";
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
    return /* @__PURE__ */ jsx9(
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
  return /* @__PURE__ */ jsxs3(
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
        showFrostNoise && /* @__PURE__ */ jsxs3(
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
              /* @__PURE__ */ jsx9("defs", { children: /* @__PURE__ */ jsx9("filter", { id: frostFilterId, x: "0%", y: "0%", width: "100%", height: "100%", children: /* @__PURE__ */ jsx9(
                "feTurbulence",
                {
                  type: "fractalNoise",
                  baseFrequency: "0.85",
                  numOctaves: 2,
                  seed: 7,
                  stitchTiles: "stitch"
                }
              ) }) }),
              /* @__PURE__ */ jsx9("rect", { width: "100%", height: "100%", filter: `url(#${frostFilterId})` })
            ]
          }
        ),
        sheen && /* @__PURE__ */ jsx9(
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
        /* @__PURE__ */ jsx9(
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

// src/libs/core/surfaces/TiltCard3D.tsx
import { jsx as jsx10, jsxs as jsxs4 } from "react/jsx-runtime";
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
    return /* @__PURE__ */ jsx10(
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
  const sheenOverlay = showSheen ? /* @__PURE__ */ jsx10(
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
  return /* @__PURE__ */ jsx10(
    "div",
    {
      style: {
        perspective: `${perspective}px`,
        transformStyle: "preserve-3d",
        ...style
      },
      children: glass ? /* @__PURE__ */ jsxs4(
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
            /* @__PURE__ */ jsx10("div", { style: { position: "relative", zIndex: 1, padding }, children })
          ]
        }
      ) : /* @__PURE__ */ jsxs4(
        "div",
        {
          style: {
            padding,
            boxShadow: elevation === "flat" ? void 0 : theme.effects.elevationShadows[elevation],
            ...transformStyle
          },
          children: [
            sheenOverlay,
            /* @__PURE__ */ jsx10("div", { style: { position: "relative", zIndex: 1 }, children })
          ]
        }
      )
    }
  );
};

// src/libs/core/typography/Latex.tsx
import { useMemo as useMemo6 } from "react";
import { jsx as jsx11 } from "react/jsx-runtime";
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
  const processedLatex = useMemo6(() => {
    const colored = colorMap ? colorizeLatex(latex, colorMap, theme) : latex;
    if (mathStyle === "display" && !displayMode) {
      return `\\displaystyle ${colored}`;
    }
    return colored;
  }, [latex, colorMap, theme, mathStyle, displayMode]);
  const rendered = useMemo6(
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
    return /* @__PURE__ */ jsx11(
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
  return /* @__PURE__ */ jsx11(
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
  const processedLatex = useMemo6(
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
      return /* @__PURE__ */ jsx11(
        "g",
        {
          role: "img",
          "aria-label": accessibleLabel,
          "data-math-backend": activeBackend.id,
          opacity,
          transform: rotation !== 0 ? `rotate(${rotation} ${x} ${y})` : void 0,
          style: { color: resolvedColor, pointerEvents: "none" },
          children: /* @__PURE__ */ jsx11(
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
  const content = /* @__PURE__ */ jsx11(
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
      children: /* @__PURE__ */ jsx11(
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
          children: /* @__PURE__ */ jsx11(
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
    return /* @__PURE__ */ jsx11("g", { transform: `rotate(${rotation} ${x} ${y})`, children: content }, filterId);
  }
  return content;
};

// src/libs/core/typography/EquationSweep.tsx
import { jsx as jsx12, jsxs as jsxs5 } from "react/jsx-runtime";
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
    return /* @__PURE__ */ jsxs5(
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
  return /* @__PURE__ */ jsxs5(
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

// src/libs/core/typography/KineticText.tsx
import { useMemo as useMemo7 } from "react";
import { random } from "remotion";
import { jsx as jsx13, jsxs as jsxs6 } from "react/jsx-runtime";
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
  const { normalized, segments, animatedCount } = useMemo7(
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
    return /* @__PURE__ */ jsx13("div", { "aria-label": normalized, style, children: normalized });
  }
  if (capabilities.reducedMotion) {
    return /* @__PURE__ */ jsx13(
      "div",
      {
        "aria-label": normalized,
        style: {
          ...style,
          opacity: clamp014(reducedMotionHook.progress)
        },
        children: /* @__PURE__ */ jsx13("span", { "aria-hidden": "true", style: { whiteSpace: "pre-wrap" }, children: normalized })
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
  return /* @__PURE__ */ jsx13("div", { "aria-label": normalized, style: containerStyle, children: /* @__PURE__ */ jsxs6(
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
              return /* @__PURE__ */ jsx13("br", {}, `br-${idx}`);
            }
            return /* @__PURE__ */ jsx13("span", { style: { whiteSpace: "pre" }, children: seg.text }, `ws-${idx}`);
          }
          const tokenDelay = getTokenDelay(seg.animIndex);
          const p = evaluateTokenProgress(tokenDelay);
          const clampedP = clamp014(p);
          if (preset === "typewriter") {
            return /* @__PURE__ */ jsx13(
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
            return /* @__PURE__ */ jsx13(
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
                children: /* @__PURE__ */ jsx13(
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
            return /* @__PURE__ */ jsx13(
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
            return /* @__PURE__ */ jsx13(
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
          return /* @__PURE__ */ jsx13(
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
        preset === "typewriter" && showCursor && /* @__PURE__ */ jsx13(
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
import { jsx as jsx14, jsxs as jsxs7 } from "react/jsx-runtime";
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
    return /* @__PURE__ */ jsx14("span", { style: baseStyle, children: /* @__PURE__ */ jsx14(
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
    return /* @__PURE__ */ jsxs7("span", { style: baseStyle, children: [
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
  return /* @__PURE__ */ jsx14(
    "span",
    {
      "aria-label": `${prefix}${targetFormatted}${suffix}`,
      style: baseStyle,
      children: /* @__PURE__ */ jsxs7(
        "span",
        {
          "aria-hidden": "true",
          style: {
            display: "inline-flex",
            alignItems: "baseline",
            fontVariantNumeric: "tabular-nums"
          },
          children: [
            prefix && /* @__PURE__ */ jsx14("span", { children: prefix }),
            chars.map((ch, charIdx) => {
              if (ch < "0" || ch > "9") {
                return /* @__PURE__ */ jsx14("span", { style: { display: "inline-block" }, children: ch }, `sep-${charIdx}`);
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
              return /* @__PURE__ */ jsx14(
                "span",
                {
                  style: {
                    display: "inline-block",
                    height: `${cellHeightEm}em`,
                    lineHeight: `${cellHeightEm}em`,
                    overflow: "hidden",
                    verticalAlign: "bottom"
                  },
                  children: /* @__PURE__ */ jsx14(
                    "span",
                    {
                      style: {
                        display: "flex",
                        flexDirection: "column",
                        transform: `translate3d(0.00px, ${(-wrappedStep * cellHeightEm).toFixed(4)}em, 0)`
                      },
                      children: DIGITS.map((d) => /* @__PURE__ */ jsx14(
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
            suffix && /* @__PURE__ */ jsx14("span", { children: suffix })
          ]
        }
      )
    }
  );
};

// src/libs/core/motion/transitions/Fade.tsx
import { jsx as jsx15 } from "react/jsx-runtime";
var clamp016 = (v) => Math.max(0, Math.min(1, v));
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
  const clamped = clamp016(progress);
  const opacity = fromOpacity + (toOpacity - fromOpacity) * clamped;
  const shouldBlur = blurPx > 0 && !capabilities.reducedMotion && capabilities.quality !== "fast";
  const currentBlur = shouldBlur ? Math.max(0, blurPx * (1 - clamped)) : 0;
  return /* @__PURE__ */ jsx15(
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
import { jsx as jsx16 } from "react/jsx-runtime";
var clamp017 = (v) => Math.max(0, Math.min(1, v));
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
    return /* @__PURE__ */ jsx16(
      "div",
      {
        style: {
          ...style,
          opacity: fromOpacity !== void 0 ? fromOpacity + (1 - fromOpacity) * clamp017(progress) : style?.opacity,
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
      const arcU = clamp017(outProgress);
      translateY += arcHeight * 4 * arcU * (1 - arcU);
    }
  } else {
    translateX = fromX * (1 - inProgress);
    translateY = fromY * (1 - inProgress);
    if (arcHeight !== 0) {
      const arcU = clamp017(inProgress);
      translateY += arcHeight * 4 * arcU * (1 - arcU);
    }
  }
  const computedOpacity = fromOpacity !== void 0 ? fromOpacity + (1 - fromOpacity) * clamp017(progress) : style?.opacity;
  return /* @__PURE__ */ jsx16(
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
import { jsx as jsx17 } from "react/jsx-runtime";
var clamp018 = (v) => Math.max(0, Math.min(1, v));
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
  const p = clamp018(progress);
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
  return /* @__PURE__ */ jsx17(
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
import { jsx as jsx18 } from "react/jsx-runtime";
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
    return /* @__PURE__ */ jsx18("div", { style, children });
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
  return /* @__PURE__ */ jsx18(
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
import React9 from "react";
import { random as random2 } from "remotion";

// src/libs/core/motion/transitions/MaskedRise.tsx
import { jsx as jsx19 } from "react/jsx-runtime";
var clamp019 = (v) => Math.max(0, Math.min(1, v));
var formatPaddingCss2 = (value) => {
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
    return /* @__PURE__ */ jsx19("div", { style, children });
  }
  const padCss = formatPaddingCss2(overflowPadding);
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
    return /* @__PURE__ */ jsx19("div", { style: outerMaskStyle, children: /* @__PURE__ */ jsx19(
      "div",
      {
        style: {
          opacity: clamp019(progress),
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
  return /* @__PURE__ */ jsx19("div", { style: outerMaskStyle, children: /* @__PURE__ */ jsx19(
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
import { jsx as jsx20 } from "react/jsx-runtime";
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
    return random2(`${resolvedSeed}-${index}`) * Math.max(1, count - 1);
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
  const items = React9.Children.toArray(children);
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
  return /* @__PURE__ */ jsx20("div", { style: containerStyle, children: items.map((child, index) => {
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
    const key = React9.isValidElement(child) && child.key !== null ? child.key : `stagger-item-${index}`;
    if (disabled) {
      return /* @__PURE__ */ jsx20("div", { style: itemStyle, children: child }, key);
    }
    if (effect === "scale-pop") {
      return /* @__PURE__ */ jsx20(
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
      return /* @__PURE__ */ jsx20(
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
      return /* @__PURE__ */ jsx20(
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
      return /* @__PURE__ */ jsx20(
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
      return /* @__PURE__ */ jsx20(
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
    return /* @__PURE__ */ jsx20(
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
import { jsx as jsx21 } from "react/jsx-runtime";
var clamp0110 = (v) => Math.max(0, Math.min(1, v));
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
    return /* @__PURE__ */ jsx21("div", { style, children });
  }
  const resolvedQuality = quality ?? capabilities.quality;
  const clamped = clamp0110(progress);
  if (capabilities.reducedMotion) {
    return /* @__PURE__ */ jsx21(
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
  return /* @__PURE__ */ jsx21(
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
import { useMemo as useMemo8 } from "react";
import { Fragment, jsx as jsx22, jsxs as jsxs8 } from "react/jsx-runtime";
var clamp0111 = (v) => Math.max(0, Math.min(1, v));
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
  const resolvedControl = useMemo8(() => {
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
  const sampler = useMemo8(
    () => sampleArcLengthQuadraticBezier(from, resolvedControl, to, 48),
    [from, resolvedControl, to]
  );
  if (disabled) {
    return /* @__PURE__ */ jsx22(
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
  const computedOpacity = (fromOpacity + (1 - fromOpacity) * clamp0111(inProgress)) * clamp0111(exitOpacity);
  if (capabilities.reducedMotion) {
    return /* @__PURE__ */ jsx22(
      "div",
      {
        style: {
          position: "absolute",
          left: 0,
          top: 0,
          ...style,
          opacity: clamp0111(progress),
          transform: `translate3d(${to.x.toFixed(2)}px, ${to.y.toFixed(2)}px, 0) translate(-50%, -50%)`
        },
        children
      }
    );
  }
  const sample = sampler.sampleAt(clamp0111(inProgress));
  const angleDeg = autoOrient ? sample.tangentAngleDeg + orientOffsetDeg : 0;
  const rotateSuffix = autoOrient ? ` rotate(${angleDeg.toFixed(2)}deg)` : "";
  const ghostOverlay = showGhostPath ? /* @__PURE__ */ jsx22(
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
      children: /* @__PURE__ */ jsx22(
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
  return /* @__PURE__ */ jsxs8(Fragment, { children: [
    ghostOverlay,
    /* @__PURE__ */ jsx22(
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
import { jsx as jsx23, jsxs as jsxs9 } from "react/jsx-runtime";
var clamp0112 = (v) => Math.max(0, Math.min(1, v));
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
    return /* @__PURE__ */ jsx23("div", { style, children: front });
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
      crossP = applyEasing(clamp0112((frame - resolvedDelay) / fadeWindow), "linear");
    }
    if (!hasBackFace) {
      return /* @__PURE__ */ jsx23("div", { style: { ...style, opacity: crossP }, children: front });
    }
    return /* @__PURE__ */ jsxs9("div", { style: { position: "relative", ...style }, children: [
      /* @__PURE__ */ jsx23("div", { style: { opacity: 1 - crossP }, children: front }),
      /* @__PURE__ */ jsx23(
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
    return /* @__PURE__ */ jsx23(
      "div",
      {
        style: {
          perspective: `${perspectivePx}px`,
          ...style
        },
        children: /* @__PURE__ */ jsx23(
          "div",
          {
            style: {
              width: "100%",
              height: "100%",
              opacity: clamp0112(progress),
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
  return /* @__PURE__ */ jsx23(
    "div",
    {
      style: {
        perspective: `${perspectivePx}px`,
        ...style
      },
      children: /* @__PURE__ */ jsxs9(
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
            /* @__PURE__ */ jsx23(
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
            /* @__PURE__ */ jsx23(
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
import { Fragment as Fragment2, jsx as jsx24, jsxs as jsxs10 } from "react/jsx-runtime";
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
    return /* @__PURE__ */ jsx24("div", { style: { position: "relative", ...style }, children });
  }
  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const clampedProgress = Math.max(0, Math.min(1, progress));
  const [colorA, colorB] = prismColors ?? theme.effects.prismColors;
  const blendMode = theme.mode === "dark" ? "screen" : "multiply";
  if (capabilities.reducedMotion) {
    return /* @__PURE__ */ jsx24(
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
  return /* @__PURE__ */ jsxs10(
    "div",
    {
      "data-prism-split": showChannels ? "active" : "settled",
      style: {
        position: "relative",
        ...style
      },
      children: [
        showChannels && /* @__PURE__ */ jsxs10(Fragment2, { children: [
          /* @__PURE__ */ jsx24(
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
          /* @__PURE__ */ jsx24(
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
        /* @__PURE__ */ jsx24(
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

// src/libs/core/motion/EmphasisImpulse.tsx
import { jsx as jsx25 } from "react/jsx-runtime";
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
    return /* @__PURE__ */ jsx25("div", { style, children });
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
    return /* @__PURE__ */ jsx25(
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
  return /* @__PURE__ */ jsx25(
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
import { jsx as jsx26 } from "react/jsx-runtime";
var clamp0113 = (v) => Math.max(0, Math.min(1, v));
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
    return /* @__PURE__ */ jsx26("g", { style, children });
  }
  const clampedOpacity = fromOpacity + (1 - fromOpacity) * clamp0113(progress);
  if (capabilities.reducedMotion) {
    return /* @__PURE__ */ jsx26("g", { opacity: clampedOpacity, style, children });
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
  return /* @__PURE__ */ jsx26(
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
import React11 from "react";
import { Fragment as Fragment3, jsx as jsx27 } from "react/jsx-runtime";
var clamp0114 = (v) => Math.max(0, Math.min(1, v));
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
      return /* @__PURE__ */ jsx27(Fragment3, { children: children({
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
  const p = clamp0114(progress);
  let strokeDrawP = p;
  let fillP = p <= 2e-3 ? 0 : 1;
  if (fillFadeRatio > 0) {
    const ratio = Math.max(0.05, Math.min(0.85, fillFadeRatio));
    const strokeEnd = 1 - ratio;
    strokeDrawP = clamp0114(p / strokeEnd);
    fillP = clamp0114((p - strokeEnd) / ratio);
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
    return /* @__PURE__ */ jsx27(Fragment3, { children: children(strokeProps) });
  }
  return React11.cloneElement(children, {
    pathLength: strokeProps.pathLength,
    strokeDasharray: strokeProps.strokeDasharray,
    strokeDashoffset: strokeProps.strokeDashoffset,
    strokeOpacity: strokeProps.strokeOpacity,
    ...fillFadeRatio > 0 || targetFillOpacity !== void 0 || p <= 2e-3 ? { fillOpacity: strokeProps.fillOpacity } : null
  });
};

// src/libs/core/motion/orchestration/MorphContainer.tsx
import { useMemo as useMemo9 } from "react";
import { jsx as jsx28 } from "react/jsx-runtime";
var lerp = (a, b, t) => a + (b - a) * t;
var clamp0115 = (v) => Math.max(0, Math.min(1, v));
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
  const normalizedStates = useMemo9(() => {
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
    const rawU = clamp0115(elapsedInSeg / activeWindow);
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
    const clampedColorU = clamp0115(easedU);
    return {
      x: lerp(fromS.x, toS.x, easedU),
      y: lerp(fromS.y, toS.y, easedU),
      width: Math.max(0, lerp(fromS.width, toS.width, easedU)),
      height: Math.max(0, lerp(fromS.height, toS.height, easedU)),
      borderRadius: Math.max(0, lerp(fromS.borderRadius, toS.borderRadius, easedU)),
      rotationDeg: lerp(fromS.rotationDeg, toS.rotationDeg, easedU),
      scale: Math.max(1e-4, lerp(fromS.scale, toS.scale, easedU)),
      opacity: clamp0115(lerp(fromS.opacity, toS.opacity, clampedColorU)),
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
  return /* @__PURE__ */ jsx28(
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
import React13, { createContext as createContext7, useContext as useContext8 } from "react";
import { Fragment as Fragment4, jsx as jsx29 } from "react/jsx-runtime";
var MotionBeatContext = createContext7(null);
var useMotionBeat = () => useContext8(MotionBeatContext);
var MotionBeat = ({ children, style }) => {
  if (style) {
    return /* @__PURE__ */ jsx29("div", { style, children });
  }
  return /* @__PURE__ */ jsx29(Fragment4, { children });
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
  const rawChildren = React13.Children.toArray(children);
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
    const isBeatElement = React13.isValidElement(child) && child.type === MotionBeat;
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
    const key = React13.isValidElement(child) && child.key !== null ? child.key : `motion-beat-${index}`;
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
    const wrappedBeat = /* @__PURE__ */ jsx29(
      MotionBeatContext.Provider,
      {
        value: {
          beatIndex: index,
          startFrame: beat.startFrame,
          durationFrames: beat.durationFrames,
          totalChoreographyFrames: maxEndFrame
        },
        children: /* @__PURE__ */ jsx29(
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
      return /* @__PURE__ */ jsx29(React13.Fragment, { children: wrappedBeat }, beat.key);
    }
    return /* @__PURE__ */ jsx29(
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
    return /* @__PURE__ */ jsx29(Fragment4, { children: content });
  }
  return /* @__PURE__ */ jsx29("div", { style: containerStyle, children: content });
};

// src/libs/core/effects/attention/SpotlightMask.tsx
import { interpolate } from "remotion";
import { jsx as jsx30, jsxs as jsxs11 } from "react/jsx-runtime";
var clamp0116 = (v) => Math.max(0, Math.min(1, v));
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
    fadeOpacity = clamp0116(fadeIn * fadeOut);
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
  const clampedIntensity = clamp0116(intensity);
  const labeledBoxes = activeBoxes.filter((b) => Boolean(b.label));
  return /* @__PURE__ */ jsxs11(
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
        /* @__PURE__ */ jsxs11(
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
              /* @__PURE__ */ jsxs11("defs", { children: [
                useFilterBlur && /* @__PURE__ */ jsx30("filter", { id: blurId, x: "-30%", y: "-30%", width: "160%", height: "160%", children: /* @__PURE__ */ jsx30("feGaussianBlur", { stdDeviation: effectiveBlurStdDev }) }),
                useGradientFeather && activeBoxes.map((box, idx) => {
                  const r = Math.max(box.width, box.height) / 2;
                  const outerR = Math.max(1, r + featherPx * 0.65);
                  const innerR = Math.max(0, r - featherPx * 0.5);
                  const innerPct = `${(innerR / outerR * 100).toFixed(2)}%`;
                  return /* @__PURE__ */ jsxs11(
                    "radialGradient",
                    {
                      id: `${gradBaseId}-${idx}`,
                      cx: "50%",
                      cy: "50%",
                      r: "50%",
                      children: [
                        /* @__PURE__ */ jsx30("stop", { offset: "0%", stopColor: "black", stopOpacity: 1 }),
                        /* @__PURE__ */ jsx30("stop", { offset: innerPct, stopColor: "black", stopOpacity: 1 }),
                        /* @__PURE__ */ jsx30("stop", { offset: "100%", stopColor: "black", stopOpacity: 0 })
                      ]
                    },
                    `grad-${idx}`
                  );
                }),
                /* @__PURE__ */ jsxs11("mask", { id: maskId, children: [
                  /* @__PURE__ */ jsx30(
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
                      return /* @__PURE__ */ jsx30(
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
                    return /* @__PURE__ */ jsx30(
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
              /* @__PURE__ */ jsx30(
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
                return box.shape === "circle" ? /* @__PURE__ */ jsx30(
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
                ) : /* @__PURE__ */ jsx30(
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
          return /* @__PURE__ */ jsxs11(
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
                label.text && /* @__PURE__ */ jsx30("span", { children: label.text }),
                label.latex && /* @__PURE__ */ jsx30(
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
import { random as random3 } from "remotion";
import { Fragment as Fragment5, jsx as jsx31, jsxs as jsxs12 } from "react/jsx-runtime";
var clamp0117 = (v) => Math.max(0, Math.min(1, v));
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
    return /* @__PURE__ */ jsx31("span", { style: { display: "inline-flex", alignItems: "center", ...style }, children });
  }
  const clampedProgress = clamp0117(progress);
  const clampedIntensity = clamp0117(intensity);
  const roughness = clamp0117(organicRoughness);
  const j1 = (random3(`${resolvedSeed}-1`) - 0.5) * 8 * roughness;
  const j2 = (random3(`${resolvedSeed}-2`) - 0.5) * 8 * roughness;
  const j3 = (random3(`${resolvedSeed}-3`) - 0.5) * 6 * roughness;
  const j4 = (random3(`${resolvedSeed}-4`) - 0.5) * 6 * roughness;
  if (variant === "marker") {
    const markerBg = color ?? theme.effects?.highlightMarker ?? "rgba(251, 191, 36, 0.34)";
    const hiddenRightPct = ((1 - clampedProgress) * 100).toFixed(2);
    const tiltDeg = (-1.1 + j3 * 0.15).toFixed(2);
    return /* @__PURE__ */ jsxs12(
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
          /* @__PURE__ */ jsx31(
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
          /* @__PURE__ */ jsx31("span", { style: { position: "relative", zIndex: 1 }, children })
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
  const p1 = isDualStroke ? clamp0117(clampedProgress / (variant === "cross" ? 0.55 : 0.65)) : clampedProgress;
  const p2 = isDualStroke ? clamp0117(
    (clampedProgress - (variant === "cross" ? 0.42 : 0.35)) / (variant === "cross" ? 0.58 : 0.65)
  ) : clampedProgress;
  return /* @__PURE__ */ jsxs12(
    "span",
    {
      style: {
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        ...style
      },
      children: [
        /* @__PURE__ */ jsx31("span", { style: { position: "relative", zIndex: 1 }, children }),
        /* @__PURE__ */ jsxs12(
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
              variant === "underline" && /* @__PURE__ */ jsx31(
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
              variant === "double-underline" && /* @__PURE__ */ jsxs12(Fragment5, { children: [
                /* @__PURE__ */ jsx31(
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
                /* @__PURE__ */ jsx31(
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
              variant === "circle" && /* @__PURE__ */ jsx31(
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
              variant === "bracket" && /* @__PURE__ */ jsxs12(Fragment5, { children: [
                /* @__PURE__ */ jsx31(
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
                /* @__PURE__ */ jsx31(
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
              variant === "strikethrough" && /* @__PURE__ */ jsx31(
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
              variant === "cross" && /* @__PURE__ */ jsxs12(Fragment5, { children: [
                /* @__PURE__ */ jsx31(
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
                /* @__PURE__ */ jsx31(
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
              variant === "box" && /* @__PURE__ */ jsx31(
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
              variant === "underline-wave" && /* @__PURE__ */ jsx31(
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
import { jsx as jsx32, jsxs as jsxs13 } from "react/jsx-runtime";
var clamp0118 = (v) => Math.max(0, Math.min(1, v));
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
  const clampedIntensity = clamp0118(intensity);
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
  return /* @__PURE__ */ jsxs13("g", { pointerEvents: "none", style, children: [
    ringIndices.map((idx) => {
      let u = 0;
      if (freezeOscillation) {
        u = (0.22 + idx / ringCount) % 1;
      } else if (mode === "loop") {
        u = (localFrame / safePeriod + idx / ringCount) % 1;
      } else {
        const stagger = idx * 0.18;
        const totalRatio = localFrame / safeDuration;
        u = clamp0118((totalRatio - stagger) / Math.max(0.25, 1 - stagger));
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
        return /* @__PURE__ */ jsx32(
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
      return /* @__PURE__ */ jsx32(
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
    shape === "crosshair" && /* @__PURE__ */ jsxs13(
      "g",
      {
        stroke: resolvedColor,
        strokeWidth: Math.max(1.5, strokeWidth * 0.75),
        strokeLinecap: "round",
        strokeOpacity: 0.85 * clampedIntensity,
        children: [
          /* @__PURE__ */ jsx32("line", { x1: cx - maxRadius * 0.9, y1: cy, x2: cx - minRadius * 0.9, y2: cy }),
          /* @__PURE__ */ jsx32("line", { x1: cx + minRadius * 0.9, y1: cy, x2: cx + maxRadius * 0.9, y2: cy }),
          /* @__PURE__ */ jsx32("line", { x1: cx, y1: cy - maxRadius * 0.9, x2: cx, y2: cy - minRadius * 0.9 }),
          /* @__PURE__ */ jsx32("line", { x1: cx, y1: cy + minRadius * 0.9, x2: cx, y2: cy + maxRadius * 0.9 })
        ]
      }
    ),
    fillCenterDot && shape !== "rect" && shape !== "pill" && /* @__PURE__ */ jsx32(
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
    return /* @__PURE__ */ jsxs13(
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
          /* @__PURE__ */ jsx32(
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
              children: /* @__PURE__ */ jsx32(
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
          /* @__PURE__ */ jsx32("div", { style: { position: "relative", zIndex: 1 }, children })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsx32(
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
      children: /* @__PURE__ */ jsx32(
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

// src/libs/core/effects/attention/LeaderCallout.tsx
import { jsx as jsx33, jsxs as jsxs14 } from "react/jsx-runtime";
var clamp0119 = (v) => Math.max(0, Math.min(1, v));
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
    return /* @__PURE__ */ jsxs14("g", { opacity, children: [
      /* @__PURE__ */ jsx33(
        "circle",
        {
          cx: ax,
          cy: ay,
          r: Math.max(4, strokeWidth * 3.4) * scale,
          fill: color,
          fillOpacity: 0.2
        }
      ),
      /* @__PURE__ */ jsx33(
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
    return /* @__PURE__ */ jsx33(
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
    return /* @__PURE__ */ jsxs14(
      "g",
      {
        stroke: color,
        strokeWidth: Math.max(1.5, strokeWidth * 0.85),
        strokeLinecap: "round",
        opacity,
        children: [
          /* @__PURE__ */ jsx33("line", { x1: ax - r, y1: ay, x2: ax - r * 0.35, y2: ay }),
          /* @__PURE__ */ jsx33("line", { x1: ax + r * 0.35, y1: ay, x2: ax + r, y2: ay }),
          /* @__PURE__ */ jsx33("line", { x1: ax, y1: ay - r, x2: ax, y2: ay - r * 0.35 }),
          /* @__PURE__ */ jsx33("line", { x1: ax, y1: ay + r * 0.35, x2: ax, y2: ay + r }),
          /* @__PURE__ */ jsx33("circle", { cx: ax, cy: ay, r: Math.max(2, strokeWidth * 0.9), fill: color, stroke: "none" })
        ]
      }
    );
  }
  const dx = ax - nextPoint.x;
  const dy = ay - nextPoint.y;
  const angleDeg = Math.atan2(dy, dx) * 180 / Math.PI;
  const size = Math.max(8, strokeWidth * 4.2) * scale;
  return /* @__PURE__ */ jsx33(
    "g",
    {
      transform: `translate(${ax.toFixed(2)}, ${ay.toFixed(2)}) rotate(${angleDeg.toFixed(2)})`,
      opacity,
      children: /* @__PURE__ */ jsx33(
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
  const clampedIntensity = clamp0119(intensity);
  const clampedProgress = clamp0119(progress);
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
  const markerProgress = capabilities.reducedMotion ? clampedProgress : clamp0119(clampedProgress / 0.28);
  const lineProgress = capabilities.reducedMotion ? clampedProgress : clamp0119((clampedProgress - 0.08) / lead);
  const badgeProgress = capabilities.reducedMotion ? clampedProgress : clamp0119((clampedProgress - lead * 0.78) / Math.max(0.2, 1 - lead * 0.78));
  const badgeX = route.isRightward ? route.endX + 8 : route.endX - badgeWidth - 8;
  const badgeY = route.endY - badgeHeight / 2;
  const badgeSlideY = capabilities.reducedMotion ? 0 : (1 - badgeProgress) * 8;
  const cardBg = badgeVariant === "minimal" ? "none" : badgeVariant === "glass" ? theme.effects?.glassBg ?? theme.colors.surface : theme.colors.surfaceElevated;
  const cardBorder = badgeVariant === "minimal" ? "none" : resolvedColor;
  return /* @__PURE__ */ jsxs14("g", { style, children: [
    halo && /* @__PURE__ */ jsx33(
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
    /* @__PURE__ */ jsx33(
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
    /* @__PURE__ */ jsx33(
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
    badgeProgress > 2e-3 && /* @__PURE__ */ jsxs14(
      "g",
      {
        transform: `translate(0, ${badgeSlideY.toFixed(2)})`,
        opacity: badgeProgress * clampedIntensity,
        children: [
          badgeVariant !== "minimal" && /* @__PURE__ */ jsx33(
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
          latex ? /* @__PURE__ */ jsx33(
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
          ) : title || subtitle ? /* @__PURE__ */ jsxs14("g", { children: [
            title && /* @__PURE__ */ jsx33(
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
            subtitle && /* @__PURE__ */ jsx33(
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
  const clampedProgress = clamp0119(progress);
  const clampedIntensity = clamp0119(intensity);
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
  const markerProgress = capabilities.reducedMotion ? clampedProgress : clamp0119(clampedProgress / 0.28);
  const lineProgress = capabilities.reducedMotion ? clampedProgress : clamp0119((clampedProgress - 0.08) / lead);
  const badgeProgress = capabilities.reducedMotion ? clampedProgress : clamp0119((clampedProgress - lead * 0.78) / Math.max(0.2, 1 - lead * 0.78));
  const useGlass = badgeVariant === "glass";
  const glassBg = resolvedQuality === "fast" ? theme.effects?.glassFallbackBg ?? theme.colors.surface : theme.effects?.glassBg ?? theme.colors.surface;
  const blurPx = theme.effects?.glassBlurPx ?? 12;
  const badgeBg = badgeVariant === "minimal" ? "transparent" : useGlass ? glassBg : theme.colors.surfaceElevated;
  const textColor = badgeVariant === "minimal" ? theme.colors.textPrimary : pickReadableTextColor(badgeBg);
  const leftPct = route.endX / Math.max(1, canvasW) * 100;
  const topPct = route.endY / Math.max(1, canvasH) * 100;
  const slidePx = capabilities.reducedMotion ? 0 : (1 - badgeProgress) * 10;
  return /* @__PURE__ */ jsxs14(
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
        /* @__PURE__ */ jsxs14(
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
              halo && /* @__PURE__ */ jsx33(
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
              /* @__PURE__ */ jsx33(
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
              /* @__PURE__ */ jsx33(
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
        badgeProgress > 2e-3 && /* @__PURE__ */ jsxs14(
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
              title && /* @__PURE__ */ jsx33(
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
              latex && /* @__PURE__ */ jsx33(
                Latex,
                {
                  latex,
                  fontSize: Math.max(20, theme.typography.labelSize + 2),
                  color: textColor
                }
              ),
              subtitle && /* @__PURE__ */ jsx33(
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
  return /* @__PURE__ */ jsx33(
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
        return /* @__PURE__ */ jsx33(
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

// src/libs/core/effects/backdrops/AuroraMeshBackdrop.tsx
import { random as random4 } from "remotion";
import { jsx as jsx34, jsxs as jsxs15 } from "react/jsx-runtime";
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
    const baseX = variant === "spotlight-wash" ? 30 + idx * 40 : 20 + random4(`${resolvedSeed}-bx-${idx}`) * 60;
    const baseY = variant === "spotlight-wash" ? 14 + idx * 10 : 20 + random4(`${resolvedSeed}-by-${idx}`) * 60;
    const ampX = variant === "spotlight-wash" ? 6 + idx * 4 : 12 + random4(`${resolvedSeed}-ax-${idx}`) * 16;
    const ampY = variant === "spotlight-wash" ? 4 + idx * 3 : 10 + random4(`${resolvedSeed}-ay-${idx}`) * 14;
    const phaseX = random4(`${resolvedSeed}-px-${idx}`) * Math.PI * 2;
    const phaseY = random4(`${resolvedSeed}-py-${idx}`) * Math.PI * 2;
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
  return /* @__PURE__ */ jsxs15(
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
          return /* @__PURE__ */ jsx34(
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
        safeQuiet > 0.01 && /* @__PURE__ */ jsx34(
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
var clamp2 = (v, min, max) => !Number.isFinite(v) ? min : Math.max(min, Math.min(max, v));
var smoothstep01 = (t) => {
  const x = clamp2(t, 0, 1);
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
  const safeStrength = clamp2(strength, 0, 0.95);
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
  return clamp2(fx * fy, 0, 1);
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
  const u = Math.abs(denom) < 1e-6 ? 0.5 : clamp2((threshold - v1) / denom, 0, 1);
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
      opacity: clamp2(quiet, 0.08, 1)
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
  const vanishX = safeW * clamp2(vanishXRatio, 0.1, 0.9);
  const horizonY = safeH * clamp2(horizonYRatio, 0.15, 0.78);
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
import { Fragment as Fragment6, jsx as jsx35, jsxs as jsxs16 } from "react/jsx-runtime";
function renderPatternMarker(shape, cx, cy, radius, fillOrStroke) {
  if (shape === "dot") {
    return /* @__PURE__ */ jsx35("circle", { cx, cy, r: radius, fill: fillOrStroke });
  }
  if (shape === "diamond") {
    const r = radius * 1.45;
    return /* @__PURE__ */ jsx35(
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
    return /* @__PURE__ */ jsx35(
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
  return /* @__PURE__ */ jsx35(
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
  const renderEdgeAndQuietMaskDefs = safeEdgeFade > 0.5 || safeQuiet > 0.01 ? /* @__PURE__ */ jsxs16(Fragment6, { children: [
    /* @__PURE__ */ jsxs16("radialGradient", { id: vignetteGradId, cx: "50%", cy: "50%", r: "70%", children: [
      /* @__PURE__ */ jsx35(
        "stop",
        {
          offset: "0%",
          stopColor: theme.colors.textPrimary,
          stopOpacity: Math.max(0.08, 1 - safeQuiet)
        }
      ),
      /* @__PURE__ */ jsx35(
        "stop",
        {
          offset: `${Math.max(45, 100 - safeEdgeFade * 1.4).toFixed(1)}%`,
          stopColor: theme.colors.textPrimary,
          stopOpacity: 1
        }
      ),
      /* @__PURE__ */ jsx35(
        "stop",
        {
          offset: "100%",
          stopColor: theme.colors.textPrimary,
          stopOpacity: safeEdgeFade > 0.5 ? 0 : 1
        }
      )
    ] }),
    /* @__PURE__ */ jsx35("mask", { id: vignetteMaskId, maskContentUnits: "userSpaceOnUse", children: /* @__PURE__ */ jsx35(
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
    return /* @__PURE__ */ jsxs16(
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
          /* @__PURE__ */ jsxs16("defs", { children: [
            /* @__PURE__ */ jsx35(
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
          /* @__PURE__ */ jsx35(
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
    return /* @__PURE__ */ jsxs16(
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
          /* @__PURE__ */ jsxs16("defs", { children: [
            /* @__PURE__ */ jsx35(
              "pattern",
              {
                id: maskBasePatId,
                width: safeSpacing,
                height: safeSpacing,
                patternUnits: "userSpaceOnUse",
                children: renderPatternMarker(shape, half, half, dotRadius, resolvedBaseColor)
              }
            ),
            /* @__PURE__ */ jsx35(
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
            isRadar ? /* @__PURE__ */ jsxs16("linearGradient", { id: waveGradId, x1: "0%", y1: "0%", x2: "100%", y2: "0%", children: [
              /* @__PURE__ */ jsx35("stop", { offset: `${(waveStopInner * 100).toFixed(1)}%`, stopColor: maskDark, stopOpacity: 0 }),
              /* @__PURE__ */ jsx35("stop", { offset: `${(waveStopPeak * 100).toFixed(1)}%`, stopColor: maskLight, stopOpacity: 0.95 }),
              /* @__PURE__ */ jsx35("stop", { offset: `${(waveStopOuter * 100).toFixed(1)}%`, stopColor: maskDark, stopOpacity: 0 })
            ] }) : /* @__PURE__ */ jsxs16(
              "radialGradient",
              {
                id: waveGradId,
                gradientUnits: "userSpaceOnUse",
                cx: originX,
                cy: originY,
                r: radialOuterR,
                children: [
                  /* @__PURE__ */ jsx35("stop", { offset: `${(waveStopInner * 100).toFixed(1)}%`, stopColor: maskDark, stopOpacity: 0 }),
                  /* @__PURE__ */ jsx35("stop", { offset: `${(waveStopPeak * 100).toFixed(1)}%`, stopColor: maskLight, stopOpacity: 0.95 }),
                  /* @__PURE__ */ jsx35("stop", { offset: `${(waveStopOuter * 100).toFixed(1)}%`, stopColor: maskDark, stopOpacity: 0 })
                ]
              }
            ),
            /* @__PURE__ */ jsx35("mask", { id: waveMaskId, maskContentUnits: "userSpaceOnUse", children: /* @__PURE__ */ jsx35(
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
          /* @__PURE__ */ jsxs16("g", { mask: wrapMaskAttr, children: [
            /* @__PURE__ */ jsx35(
              "rect",
              {
                x: 0,
                y: 0,
                width: canvasWidth,
                height: canvasHeight,
                fill: `url(#${maskBasePatId})`
              }
            ),
            /* @__PURE__ */ jsx35(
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
          /* @__PURE__ */ jsx35(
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
          /* @__PURE__ */ jsx35(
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
  return /* @__PURE__ */ jsx35(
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
import { random as random5 } from "remotion";
import { jsx as jsx36 } from "react/jsx-runtime";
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
    const r0 = random5(`${resolvedSeed}-x-${idx}`);
    const r1 = random5(`${resolvedSeed}-y-${idx}`);
    const r2 = random5(`${resolvedSeed}-vx-${idx}`);
    const r3 = random5(`${resolvedSeed}-vy-${idx}`);
    const r4 = random5(`${resolvedSeed}-sz-${idx}`);
    const r5 = random5(`${resolvedSeed}-ph-${idx}`);
    const r6 = random5(`${resolvedSeed}-op-${idx}`);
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
  return /* @__PURE__ */ jsx36(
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
          return /* @__PURE__ */ jsx36(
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
          return /* @__PURE__ */ jsx36(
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
          return /* @__PURE__ */ jsx36(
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
          return /* @__PURE__ */ jsx36(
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
        return /* @__PURE__ */ jsx36(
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
import { jsx as jsx37, jsxs as jsxs17 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs17(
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
        /* @__PURE__ */ jsxs17("defs", { children: [
          /* @__PURE__ */ jsxs17("filter", { id: filterId, x: "0%", y: "0%", width: "100%", height: "100%", children: [
            /* @__PURE__ */ jsx37(
              "feTurbulence",
              {
                type: "fractalNoise",
                baseFrequency: resolvedBaseFreq,
                numOctaves: resolvedOctaves,
                seed: grainSeed,
                stitchTiles: "stitch"
              }
            ),
            /* @__PURE__ */ jsx37("feColorMatrix", { type: "saturate", values: "0" })
          ] }),
          useTiledPattern && /* @__PURE__ */ jsx37(
            "pattern",
            {
              id: tilePatternId,
              width: safeTileSize,
              height: safeTileSize,
              patternUnits: "userSpaceOnUse",
              children: /* @__PURE__ */ jsx37(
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
        useTiledPattern ? /* @__PURE__ */ jsx37(
          "rect",
          {
            x: 0,
            y: 0,
            width: canvasWidth,
            height: canvasHeight,
            fill: `url(#${tilePatternId})`
          }
        ) : /* @__PURE__ */ jsx37(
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
import { Fragment as Fragment7, jsx as jsx38, jsxs as jsxs18 } from "react/jsx-runtime";
var clamp3 = (v, min, max) => !Number.isFinite(v) ? min : Math.max(min, Math.min(max, v));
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
  const clampedIntensity = clamp3(intensity, 0, 1);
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
  const densityScale = clamp3(stage.scaleFrom1080p || 1, 0.75, 1.25);
  const safeMajor = Math.max(48, majorStepPx * densityScale);
  const safeSubs = Math.max(2, Math.min(10, Math.round(subdivisions)));
  const minorStep = safeMajor / safeSubs;
  const safeRadialFade = clamp3(radialFade, 0, 1);
  const fadeMaskUrl = safeRadialFade > 0.02 ? `url(#${fadeMaskId})` : void 0;
  const renderFadeDefs = safeRadialFade > 0.02 ? /* @__PURE__ */ jsxs18(Fragment7, { children: [
    /* @__PURE__ */ jsxs18("radialGradient", { id: fadeGradId, cx: "50%", cy: "50%", r: "68%", children: [
      /* @__PURE__ */ jsx38(
        "stop",
        {
          offset: "0%",
          stopColor: theme.colors.textPrimary,
          stopOpacity: 1
        }
      ),
      /* @__PURE__ */ jsx38(
        "stop",
        {
          offset: `${(100 - safeRadialFade * 42).toFixed(1)}%`,
          stopColor: theme.colors.textPrimary,
          stopOpacity: 0.88
        }
      ),
      /* @__PURE__ */ jsx38(
        "stop",
        {
          offset: "100%",
          stopColor: theme.colors.textPrimary,
          stopOpacity: Math.max(0.05, 1 - safeRadialFade)
        }
      )
    ] }),
    /* @__PURE__ */ jsx38("mask", { id: fadeMaskId, maskContentUnits: "userSpaceOnUse", children: /* @__PURE__ */ jsx38(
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
    return /* @__PURE__ */ jsxs18(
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
          /* @__PURE__ */ jsxs18("defs", { children: [
            /* @__PURE__ */ jsx38(
              "pattern",
              {
                id: minorPatternId,
                width: minorStep,
                height: minorStep,
                patternUnits: "userSpaceOnUse",
                patternTransform,
                children: /* @__PURE__ */ jsx38(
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
            /* @__PURE__ */ jsxs18(
              "pattern",
              {
                id: majorPatternId,
                width: safeMajor,
                height: safeMajor,
                patternUnits: "userSpaceOnUse",
                patternTransform,
                children: [
                  /* @__PURE__ */ jsx38(
                    "path",
                    {
                      d: `M ${safeMajor.toFixed(2)} 0 L 0 0 0 ${safeMajor.toFixed(2)}`,
                      fill: "none",
                      stroke: majorStroke,
                      strokeWidth: 1.25
                    }
                  ),
                  showCrosshairs && resolvedQuality !== "fast" && /* @__PURE__ */ jsx38(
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
          /* @__PURE__ */ jsxs18("g", { mask: fadeMaskUrl, children: [
            resolvedQuality !== "fast" && /* @__PURE__ */ jsx38(
              "rect",
              {
                x: 0,
                y: 0,
                width: canvasWidth,
                height: canvasHeight,
                fill: `url(#${minorPatternId})`
              }
            ),
            /* @__PURE__ */ jsx38(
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
    const cx = clamp3(resolvedOrigin2.x, 0, 100) / 100 * canvasWidth;
    const cy = clamp3(resolvedOrigin2.y, 0, 100) / 100 * canvasHeight;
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
    return /* @__PURE__ */ jsxs18(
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
          /* @__PURE__ */ jsxs18("defs", { children: [
            /* @__PURE__ */ jsxs18(
              "radialGradient",
              {
                id: radarGradId,
                gradientUnits: "userSpaceOnUse",
                cx,
                cy,
                r: sweepR,
                children: [
                  /* @__PURE__ */ jsx38("stop", { offset: "0%", stopColor: resolvedAccent, stopOpacity: 0.22 * clampedIntensity }),
                  /* @__PURE__ */ jsx38("stop", { offset: "65%", stopColor: resolvedAccent, stopOpacity: 0.08 * clampedIntensity }),
                  /* @__PURE__ */ jsx38("stop", { offset: "100%", stopColor: resolvedAccent, stopOpacity: 0 })
                ]
              }
            ),
            renderFadeDefs
          ] }),
          /* @__PURE__ */ jsxs18("g", { mask: fadeMaskUrl, children: [
            Array.from({ length: ringCount }, (_, idx) => {
              const r = (idx + 1) * safeMajor;
              const isMajor = (idx + 1) % 2 === 0;
              return /* @__PURE__ */ jsx38(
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
              return /* @__PURE__ */ jsx38(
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
            showCrosshairs && /* @__PURE__ */ jsx38(
              "path",
              {
                d: `M ${(cx - 12).toFixed(1)} ${cy.toFixed(1)} H ${(cx + 12).toFixed(1)} M ${cx.toFixed(1)} ${(cy - 12).toFixed(1)} V ${(cy + 12).toFixed(1)}`,
                fill: "none",
                stroke: crosshairStroke,
                strokeWidth: 1.5
              }
            ),
            !freezeMotion && /* @__PURE__ */ jsxs18("g", { children: [
              /* @__PURE__ */ jsx38("path", { d: sweepPathD, fill: `url(#${radarGradId})` }),
              /* @__PURE__ */ jsx38(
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
  const vanishXRatio = clamp3(resolvedOrigin.x, 10, 90) / 100;
  const horizonYRatio = clamp3(resolvedOrigin.y, 15, 78) / 100;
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
  return /* @__PURE__ */ jsxs18(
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
        /* @__PURE__ */ jsxs18("defs", { children: [
          /* @__PURE__ */ jsxs18("linearGradient", { id: horizonGradId, x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
            /* @__PURE__ */ jsx38("stop", { offset: "0%", stopColor: resolvedAccent, stopOpacity: glowAlpha }),
            /* @__PURE__ */ jsx38("stop", { offset: "35%", stopColor: resolvedAccent, stopOpacity: glowAlpha * 0.22 }),
            /* @__PURE__ */ jsx38("stop", { offset: "100%", stopColor: resolvedAccent, stopOpacity: 0 })
          ] }),
          renderFadeDefs
        ] }),
        /* @__PURE__ */ jsxs18("g", { mask: fadeMaskUrl, children: [
          /* @__PURE__ */ jsx38(
            "rect",
            {
              x: 0,
              y: grid.horizonY,
              width: canvasWidth,
              height: Math.max(1, canvasHeight - grid.horizonY),
              fill: `url(#${horizonGradId})`
            }
          ),
          grid.radialLines.map((ln, idx) => /* @__PURE__ */ jsx38(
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
          grid.horizontalLines.map((hl, idx) => /* @__PURE__ */ jsx38(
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
          /* @__PURE__ */ jsx38(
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
          showCrosshairs && /* @__PURE__ */ jsx38(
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
import { Fragment as Fragment8, jsx as jsx39, jsxs as jsxs19 } from "react/jsx-runtime";
var clamp4 = (v, min, max) => !Number.isFinite(v) ? min : Math.max(min, Math.min(max, v));
function samplePaletteColor(palette, t) {
  if (palette.length === 0) {
    return "rgb(56, 189, 248)";
  }
  if (palette.length === 1) {
    return palette[0];
  }
  const clamped = clamp4(t, 0, 1);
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
  const clampedIntensity = clamp4(intensity, 0, 1);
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
  const safeFreq = clamp4(frequency, 0.25, 4);
  const safeQuiet = clamp4(quietCenter, 0, 0.9);
  const maskAttr = safeQuiet > 0.01 ? `url(#${quietMaskId})` : void 0;
  const renderQuietMaskDefs = safeQuiet > 0.01 ? /* @__PURE__ */ jsxs19(Fragment8, { children: [
    /* @__PURE__ */ jsxs19("radialGradient", { id: quietGradId, cx: "50%", cy: "50%", r: "58%", children: [
      /* @__PURE__ */ jsx39(
        "stop",
        {
          offset: "0%",
          stopColor: theme.colors.textPrimary,
          stopOpacity: Math.max(0.06, 1 - safeQuiet)
        }
      ),
      /* @__PURE__ */ jsx39(
        "stop",
        {
          offset: "55%",
          stopColor: theme.colors.textPrimary,
          stopOpacity: Math.max(0.25, 1 - safeQuiet * 0.4)
        }
      ),
      /* @__PURE__ */ jsx39(
        "stop",
        {
          offset: "100%",
          stopColor: theme.colors.textPrimary,
          stopOpacity: 1
        }
      )
    ] }),
    /* @__PURE__ */ jsx39("mask", { id: quietMaskId, maskContentUnits: "userSpaceOnUse", children: /* @__PURE__ */ jsx39(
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
    return /* @__PURE__ */ jsxs19(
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
          /* @__PURE__ */ jsxs19("defs", { children: [
            filledBands && resolvedQuality !== "fast" && bands.map((b) => /* @__PURE__ */ jsxs19(
              "linearGradient",
              {
                id: b.gradId,
                x1: "0%",
                y1: "0%",
                x2: "0%",
                y2: "100%",
                children: [
                  /* @__PURE__ */ jsx39(
                    "stop",
                    {
                      offset: "0%",
                      stopColor: b.bandColor,
                      stopOpacity: resolvedStrokeAlpha * 0.42
                    }
                  ),
                  /* @__PURE__ */ jsx39(
                    "stop",
                    {
                      offset: "48%",
                      stopColor: b.bandColor,
                      stopOpacity: resolvedStrokeAlpha * 0.12
                    }
                  ),
                  /* @__PURE__ */ jsx39("stop", { offset: "100%", stopColor: b.bandColor, stopOpacity: 0 })
                ]
              },
              b.gradId
            )),
            renderQuietMaskDefs
          ] }),
          /* @__PURE__ */ jsx39("g", { mask: maskAttr, children: bands.map((b) => /* @__PURE__ */ jsxs19("g", { children: [
            filledBands && resolvedQuality !== "fast" && /* @__PURE__ */ jsx39("path", { d: b.skirtPathD, fill: `url(#${b.gradId})` }),
            /* @__PURE__ */ jsx39(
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
  const topoAmplitude = amplitude !== void 0 ? clamp4(amplitude, 0.25, 2.5) : 1;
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
  return /* @__PURE__ */ jsxs19(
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
        /* @__PURE__ */ jsx39("defs", { children: renderQuietMaskDefs }),
        /* @__PURE__ */ jsx39("g", { mask: maskAttr, children: isolines.map((band) => {
          const t = resolvedLevels > 1 ? band.levelIndex / (resolvedLevels - 1) : 0.5;
          const bandColor = samplePaletteColor(palette, t);
          const isIndexContour = band.levelIndex % 2 === 0;
          return /* @__PURE__ */ jsx39(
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
import { jsx as jsx40, jsxs as jsxs20 } from "react/jsx-runtime";
var clamp5 = (v, min, max) => !Number.isFinite(v) ? min : Math.max(min, Math.min(max, v));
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
  const clampedIntensity = clamp5(intensity, 0, 1);
  if (clampedIntensity <= 1e-3) {
    return null;
  }
  const freezeMotion = capabilities.reducedMotion || isStatic && !hasExplicitFrame;
  const safePeriod = Math.max(1, resolvedPeriod);
  const localFrame = Math.max(0, frame - resolvedDelay) * speed;
  const loopPhase = freezeMotion ? 0.12 : (localFrame % safePeriod + safePeriod) % safePeriod / safePeriod;
  const theta = loopPhase * Math.PI * 2;
  const areaRatio = clamp5(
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
  const safeQuiet = clamp5(quietCenter, 0, 0.85);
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
    return /* @__PURE__ */ jsxs20(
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
          safeQuiet > 0.01 && /* @__PURE__ */ jsxs20("defs", { children: [
            /* @__PURE__ */ jsxs20("radialGradient", { id: quietGradId, cx: "50%", cy: "50%", r: "56%", children: [
              /* @__PURE__ */ jsx40(
                "stop",
                {
                  offset: "0%",
                  stopColor: theme.colors.textPrimary,
                  stopOpacity: Math.max(0.08, 1 - safeQuiet)
                }
              ),
              /* @__PURE__ */ jsx40(
                "stop",
                {
                  offset: "58%",
                  stopColor: theme.colors.textPrimary,
                  stopOpacity: Math.max(0.32, 1 - safeQuiet * 0.35)
                }
              ),
              /* @__PURE__ */ jsx40(
                "stop",
                {
                  offset: "100%",
                  stopColor: theme.colors.textPrimary,
                  stopOpacity: 1
                }
              )
            ] }),
            /* @__PURE__ */ jsx40("mask", { id: quietMaskId, maskContentUnits: "userSpaceOnUse", children: /* @__PURE__ */ jsx40(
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
          /* @__PURE__ */ jsx40("g", { mask: maskAttr, children: streams.map((stream, idx) => {
            const dashTravel = -((loopPhase + stream.phaseOffset) * 260);
            return /* @__PURE__ */ jsxs20("g", { children: [
              /* @__PURE__ */ jsx40(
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
              pulseActive && idx % 2 === 0 && /* @__PURE__ */ jsx40(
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
  return /* @__PURE__ */ jsxs20(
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
          return /* @__PURE__ */ jsx40(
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
          return /* @__PURE__ */ jsxs20("g", { children: [
            isHub && pulseActive && /* @__PURE__ */ jsx40(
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
            /* @__PURE__ */ jsx40(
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
import { jsx as jsx41 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsx41(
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
import { Fragment as Fragment9, jsx as jsx42, jsxs as jsxs21 } from "react/jsx-runtime";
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
    return children ? /* @__PURE__ */ jsx42(Fragment9, { children }) : null;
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
        return /* @__PURE__ */ jsxs21(Fragment9, { children: [
          /* @__PURE__ */ jsx42(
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
          /* @__PURE__ */ jsx42(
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
        return /* @__PURE__ */ jsxs21(Fragment9, { children: [
          /* @__PURE__ */ jsx42(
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
          withGrain && /* @__PURE__ */ jsx42(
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
        return /* @__PURE__ */ jsxs21(Fragment9, { children: [
          /* @__PURE__ */ jsx42(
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
          /* @__PURE__ */ jsx42(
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
          /* @__PURE__ */ jsx42(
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
        return /* @__PURE__ */ jsxs21(Fragment9, { children: [
          /* @__PURE__ */ jsx42(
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
          /* @__PURE__ */ jsx42(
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
        return /* @__PURE__ */ jsxs21(Fragment9, { children: [
          /* @__PURE__ */ jsx42(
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
          /* @__PURE__ */ jsx42(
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
        return /* @__PURE__ */ jsxs21(Fragment9, { children: [
          /* @__PURE__ */ jsx42(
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
          /* @__PURE__ */ jsx42(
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
          /* @__PURE__ */ jsx42(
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
        return /* @__PURE__ */ jsxs21(Fragment9, { children: [
          /* @__PURE__ */ jsx42(
            AuroraMeshBackdrop,
            {
              ...sharedTiming,
              variant: "ribbons",
              palette: customPalette,
              quietCenter: quietStrength,
              zIndex: 1
            }
          ),
          /* @__PURE__ */ jsx42(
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
  const backdropStack = /* @__PURE__ */ jsxs21(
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
        quietStrength > 0.01 && /* @__PURE__ */ jsx42(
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
        shouldRenderGlobalGrain && /* @__PURE__ */ jsx42(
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
        withVignette && /* @__PURE__ */ jsx42(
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
  return /* @__PURE__ */ jsxs21(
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
        /* @__PURE__ */ jsx42(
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
import { createContext as createContext8, useContext as useContext9 } from "react";
import { jsx as jsx43 } from "react/jsx-runtime";
var DEFAULT_CAMERA_CONTEXT = {
  isActive: false,
  panOffsetX: 0,
  panOffsetY: 0,
  zoom: 1,
  rotationDeg: 0,
  shakeX: 0,
  shakeY: 0
};
var CameraContext = createContext8(DEFAULT_CAMERA_CONTEXT);
var useCameraContext = () => useContext9(CameraContext);
var CameraContextProvider = ({
  value,
  children
}) => /* @__PURE__ */ jsx43(CameraContext.Provider, { value, children });

// src/libs/core/effects/camera/DepthParallaxStack.tsx
import { createContext as createContext9, useContext as useContext10, useMemo as useMemo10 } from "react";
import { jsx as jsx44 } from "react/jsx-runtime";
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
var DepthParallaxContext = createContext9(DEFAULT_PARALLAX_CONTEXT);
var useDepthParallaxContext = () => useContext10(DepthParallaxContext);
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
  const contextValue = useMemo10(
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
  return /* @__PURE__ */ jsx44(DepthParallaxContext.Provider, { value: contextValue, children: /* @__PURE__ */ jsx44(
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
  return /* @__PURE__ */ jsx44(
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
import { useMemo as useMemo11 } from "react";
import { random as random6 } from "remotion";
import { jsx as jsx45 } from "react/jsx-runtime";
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
  const sortedKeyframes = useMemo11(() => {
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
          phaseX: random6(`${eventSeed}:px`) * Math.PI * 2,
          phaseY: random6(`${eventSeed}:py`) * Math.PI * 2
        });
        shakeX += offset.x;
        shakeY += offset.y;
      });
    }
  }
  const cameraContextValue = useMemo11(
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
  return /* @__PURE__ */ jsx45(CameraContextProvider, { value: cameraContextValue, children: /* @__PURE__ */ jsx45(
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
      children: /* @__PURE__ */ jsx45(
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

// src/libs/core/effects/temporal/MotionBlurTrail.tsx
import { jsx as jsx46, jsxs as jsxs22 } from "react/jsx-runtime";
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
    return /* @__PURE__ */ jsx46("div", { "data-trail-ghosts": "0", style: { position: "relative", ...style }, children });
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
    return /* @__PURE__ */ jsx46(
      "div",
      {
        "data-trail-ghosts": "0",
        "data-trail-tint": tintMode,
        style: { position: "relative", ...style },
        children: /* @__PURE__ */ jsx46("div", { style: { position: "relative", zIndex: 1 }, children })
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
  return /* @__PURE__ */ jsxs22(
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
          return /* @__PURE__ */ jsx46(
            StaticFrameProvider,
            {
              frame: ghostFrame,
              fps: videoConfig.fps,
              width: videoConfig.width,
              height: videoConfig.height,
              durationInFrames: videoConfig.durationInFrames,
              children: /* @__PURE__ */ jsx46(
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
        /* @__PURE__ */ jsx46("div", { style: { position: "relative", zIndex: 1 }, children })
      ]
    }
  );
};
export {
  ACADEMIC_PAPER_THEME,
  AnimatedNumber,
  ArcMotion,
  AtmosphericVignette,
  AuroraMeshBackdrop,
  BackdropStage,
  BlueprintGridBackdrop,
  BlurFocusReveal,
  CameraContext,
  CameraContextProvider,
  CameraRig,
  ClipWipe,
  ConstellationBackdrop,
  ContourWaveBackdrop,
  DARK_THEME,
  DEFAULT_KATEX_FONT_SPECS,
  DEFAULT_STATIC_FRAME,
  DEFAULT_STATIC_VIDEO_CONFIG,
  DEFAULT_THEME,
  DepthParallaxStack,
  DotGridBackdrop,
  EASING_PRESETS,
  EmphasisImpulse,
  EquationSweep,
  Fade,
  FilmGrainOverlay,
  FlipCard3D,
  GlassSurface,
  HIGH_CONTRAST_THEME,
  HighlighterSweep,
  KATEX_DOM_BACKEND,
  KineticText,
  LIGHT_THEME,
  Latex,
  LeaderCallout,
  LeaderCalloutGroup,
  MaskedRise,
  MathBackendProvider,
  MorphContainer,
  MotionBeat,
  MotionBlurTrail,
  MotionChoreography,
  PLATFORM_PROFILES,
  ParallaxLayer,
  ParticleField,
  PrismSplitReveal,
  PulseWave,
  RATE_FUNCTIONS,
  RenderCapabilitiesProvider,
  STAGE_Z_LAYERS,
  SafeAreaBox,
  ScalePop,
  SeedProvider,
  ShimmerSheen,
  SpotlightMask,
  SpringSlide,
  StageLayout,
  StaggerGroup,
  StaticFrameProvider,
  StrokeDraw,
  SvgLatex,
  SvgLeaderCallout,
  SvgMotionGroup,
  SvgPulseWave,
  TiltCard3D,
  VideoThemeProvider,
  applyEasing,
  applyRateFunction,
  backdropSmoothstep,
  binNumericValues,
  buildConstellationNetwork,
  buildSpringCoilPath,
  clipLineToBox,
  clipPolygonHalfPlane,
  colorizeLatex,
  computeCameraViewportTransform,
  computeDofBlurPx,
  computeEdgeFadeOpacity,
  computeElbowCalloutPath,
  computeFresnelSheenParams,
  computeHistogramBins,
  computeLinearRegression,
  computeParallaxLayerTransform,
  computePolylineLength,
  computeQuadraticRegression,
  computeQuartiles,
  computeQuietZoneAttenuation,
  computeStageSafeInsets,
  computeSubTimelineFrame,
  cubicBezier,
  deriveStageContextValue,
  evaluateAnalyticalSpring,
  evaluateCameraShake,
  evaluateQuadraticBezierArc,
  evaluateToroidalHarmonicField,
  extractPrimaryFontFamily,
  formatPiLatex,
  generatePolygonVertices,
  getContrastRatio,
  getPlatformProfile,
  getRelativeLuminance,
  getThemeFontSpecs,
  isBrightColor,
  lerpRgbColor,
  mapDomainToSvg,
  measureLatexHeightPx,
  measureLatexWidthPx,
  niceTickValues,
  parseHexRgb,
  parseRgbColor,
  piTickValues,
  pickReadableTextColor,
  projectCavalier3D,
  projectHorizonFloorGrid,
  projectOrbit3D,
  relaxVerticalCalloutPositions,
  resolveAutoCalloutLabelPoint,
  resolvePerceptualSpring,
  resolvePlatformSafeArea,
  resolveTimingFrames,
  sampleArcLengthQuadraticBezier,
  sampleContourIsolines,
  sampleCurveSegments,
  sampleHarmonicRibbonPath,
  sampleSpectralCurve,
  seededBackdropUnit,
  segmentKineticText,
  smoothstep01,
  solveOdeRK4,
  toRgba,
  traceAmbientFlowStreams,
  traceStreamline2D,
  useCameraContext,
  useDepthParallaxContext,
  useDeterministicSeed,
  useMathBackend,
  useMotionBeat,
  useMotionProgress,
  useRenderCapabilities,
  useSafeFrame,
  useSafeTime,
  useSafeVideoConfig,
  useStageContext,
  useSvgId,
  useVideoTheme,
  useWaitForCoreFonts,
  waitForCoreFonts
};
//# sourceMappingURL=index.js.map
