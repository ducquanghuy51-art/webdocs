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
export {
  ACADEMIC_PAPER_THEME,
  DARK_THEME,
  DEFAULT_THEME,
  HIGH_CONTRAST_THEME,
  LIGHT_THEME,
  binNumericValues,
  buildSpringCoilPath,
  clipLineToBox,
  clipPolygonHalfPlane,
  computeHistogramBins,
  computeLinearRegression,
  computePolylineLength,
  computeQuadraticRegression,
  computeQuartiles,
  evaluateQuadraticBezierArc,
  formatPiLatex,
  generatePolygonVertices,
  getContrastRatio,
  getRelativeLuminance,
  isBrightColor,
  lerpRgbColor,
  mapDomainToSvg,
  niceTickValues,
  parseHexRgb,
  parseRgbColor,
  piTickValues,
  pickReadableTextColor,
  projectCavalier3D,
  projectOrbit3D,
  sampleArcLengthQuadraticBezier,
  sampleCurveSegments,
  sampleSpectralCurve,
  solveOdeRK4,
  toRgba,
  traceStreamline2D,
  useSvgId
};
//# sourceMappingURL=index.js.map
