// src/libs/math/CoordinateContext.tsx
import { createContext, useContext } from "react";

// src/libs/math/fastcalcTypes.ts
function normalizeScalarFn(input) {
  if (typeof input === "function") {
    return input;
  }
  return (x) => input.evaluate(x);
}
function getScalarFnDomain(input) {
  if (!input || typeof input === "function") {
    return void 0;
  }
  return input.domain;
}
function normalizeParametricFn(input) {
  if (typeof input === "function") {
    return (t) => {
      const [x, y] = input(t);
      return [x, y];
    };
  }
  return (t) => {
    const [x, y] = input.evaluate(t);
    return [x, y];
  };
}
function getParametricRange(input) {
  if (!input || typeof input === "function") {
    return void 0;
  }
  return input.tDomain ?? input.range;
}
function normalizePoint2D(pt) {
  if (Array.isArray(pt)) {
    return [pt[0], pt[1]];
  }
  const obj = pt;
  return [obj.x, obj.y];
}
function normalizeVerticalAsymptotes(input) {
  if (!input) {
    return void 0;
  }
  if (Array.isArray(input)) {
    return [...input];
  }
  const obj = input;
  return obj.vertical ? [...obj.vertical] : [];
}

// src/libs/math/CoordinateContext.tsx
function isScalarFnLike(t) {
  return typeof t === "function" || typeof t === "object" && t !== null && typeof t.evaluate === "function" && !("parametric" in t);
}
function isPoint2DLike(t) {
  if (Array.isArray(t) && t.length >= 2 && typeof t[0] === "number" && typeof t[1] === "number") {
    return true;
  }
  return typeof t === "object" && t !== null && typeof t.x === "number" && typeof t.y === "number";
}
function computeMathDomains(targets, options = {}) {
  const list = Array.isArray(targets) && !isPoint2DLike(targets) ? targets : [targets];
  const samples = Math.max(16, options.samples ?? 120);
  const maxAbsY = options.maxAbsY ?? 50;
  const paddingRatio = options.paddingRatio ?? 0.12;
  const globalAsymptotes = normalizeVerticalAsymptotes(options.asymptotes) ?? [];
  const xs = [];
  const ys = [];
  const allYs = [];
  if (options.includeOrigin) {
    xs.push(0);
    ys.push(0);
  }
  let inferredMinX = options.xDomain ? options.xDomain[0] : Infinity;
  let inferredMaxX = options.xDomain ? options.xDomain[1] : -Infinity;
  for (const item of list) {
    if (isPoint2DLike(item)) {
      const [px, py] = normalizePoint2D(item);
      if (Number.isFinite(px) && Number.isFinite(py)) {
        xs.push(px);
        ys.push(py);
        inferredMinX = Math.min(inferredMinX, px);
        inferredMaxX = Math.max(inferredMaxX, px);
      }
    } else if (typeof item === "object" && item !== null && "vertices" in item) {
      for (const v of item.vertices) {
        const [px, py] = normalizePoint2D(v);
        if (Number.isFinite(px) && Number.isFinite(py)) {
          xs.push(px);
          ys.push(py);
          inferredMinX = Math.min(inferredMinX, px);
          inferredMaxX = Math.max(inferredMaxX, px);
        }
      }
    } else if (typeof item === "object" && item !== null && "points" in item) {
      for (const p of item.points) {
        const [px, py] = normalizePoint2D(p);
        if (Number.isFinite(px) && Number.isFinite(py)) {
          xs.push(px);
          ys.push(py);
          inferredMinX = Math.min(inferredMinX, px);
          inferredMaxX = Math.max(inferredMaxX, px);
        }
      }
    } else if (typeof item === "object" && item !== null && "fn" in item) {
      const d = getScalarFnDomain(item.fn);
      const a = item.fromX ?? d?.[0];
      const b = item.toX ?? d?.[1];
      if (a !== void 0 && Number.isFinite(a)) inferredMinX = Math.min(inferredMinX, a);
      if (b !== void 0 && Number.isFinite(b)) inferredMaxX = Math.max(inferredMaxX, b);
    } else if (isScalarFnLike(item)) {
      const d = getScalarFnDomain(item);
      if (d && Number.isFinite(d[0]) && Number.isFinite(d[1])) {
        inferredMinX = Math.min(inferredMinX, d[0]);
        inferredMaxX = Math.max(inferredMaxX, d[1]);
      }
    }
  }
  const baseMinX = options.xDomain ? options.xDomain[0] : Number.isFinite(inferredMinX) ? inferredMinX : -5;
  const baseMaxX = options.xDomain ? options.xDomain[1] : Number.isFinite(inferredMaxX) ? inferredMaxX : 5;
  const safeSpanX = Math.max(1e-6, baseMaxX - baseMinX);
  const excl = options.asymptoteExclusion ?? safeSpanX * 0.03;
  for (const item of list) {
    if (typeof item === "object" && item !== null && "parametric" in item) {
      const pFn = normalizeParametricFn(item.parametric);
      const range = item.tDomain ?? getParametricRange(item.parametric) ?? [0, 1];
      const [t0, t1] = range;
      for (let i = 0; i <= samples; i++) {
        const t = t0 + (t1 - t0) * i / samples;
        const [px, py] = pFn(t);
        if (Number.isFinite(px) && Number.isFinite(py)) {
          xs.push(px);
          allYs.push(py);
          if (Math.abs(py) <= maxAbsY) ys.push(py);
        }
      }
    } else if (isScalarFnLike(item) || typeof item === "object" && item !== null && "fn" in item) {
      const targetFn = isScalarFnLike(item) ? item : item.fn;
      const fn = normalizeScalarFn(targetFn);
      const d = getScalarFnDomain(targetFn);
      const fromX = !isScalarFnLike(item) && item.fromX !== void 0 ? item.fromX : options.xDomain ? options.xDomain[0] : d?.[0] ?? baseMinX;
      const toX = !isScalarFnLike(item) && item.toX !== void 0 ? item.toX : options.xDomain ? options.xDomain[1] : d?.[1] ?? baseMaxX;
      const itemAsym = !isScalarFnLike(item) && item.asymptotes ? normalizeVerticalAsymptotes(item.asymptotes) ?? [] : globalAsymptotes;
      xs.push(fromX, toX);
      for (let i = 0; i <= samples; i++) {
        const x = fromX + (toX - fromX) * i / samples;
        if (itemAsym.some((a) => Math.abs(x - a) < excl)) {
          continue;
        }
        const y = fn(x);
        if (Number.isFinite(y)) {
          allYs.push(y);
          if (Math.abs(y) <= maxAbsY) {
            ys.push(y);
          }
        }
      }
    }
  }
  const finalYs = ys.length > 0 ? ys : allYs;
  const xMinRaw = xs.length > 0 ? Math.min(...xs) : baseMinX;
  const xMaxRaw = xs.length > 0 ? Math.max(...xs) : baseMaxX;
  const yMinRaw = finalYs.length > 0 ? Math.min(...finalYs) : -5;
  const yMaxRaw = finalYs.length > 0 ? Math.max(...finalYs) : 5;
  const padRange = (minV, maxV) => {
    if (minV === maxV) {
      return [minV - 1, maxV + 1];
    }
    const pad = (maxV - minV) * paddingRatio;
    return [minV - pad, maxV + pad];
  };
  const xDomain = options.xDomain ? [options.xDomain[0], options.xDomain[1]] : padRange(xMinRaw, xMaxRaw);
  const yDomain = padRange(yMinRaw, yMaxRaw);
  return { xDomain, yDomain };
}
var CoordinateContext = createContext(null);
var useCoordinateSystem = () => {
  const ctx = useContext(CoordinateContext);
  if (!ctx) {
    throw new Error("useCoordinateSystem must be used inside <CoordinatePlane>.");
  }
  return ctx;
};

// src/libs/math/CoordinatePlane.tsx
import { useMemo } from "react";
import {
  mapDomainToSvg,
  niceTickValues,
  piTickValues,
  SvgLatex,
  useSvgId,
  useVideoTheme
} from "@lib/core";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
var formatNumberTick = (v) => {
  const rounded = Number(v.toPrecision(10));
  return String(rounded);
};
var resolveTicks = (domain, explicitTicks, step, format) => {
  if (explicitTicks) {
    return explicitTicks.map((value) => ({
      value,
      latex: typeof format === "function" ? format(value) : format === "pi" ? String(value) : formatNumberTick(value)
    }));
  }
  if (format === "pi") {
    return piTickValues(domain, step ?? 0.5);
  }
  const values = niceTickValues(domain, 7, step);
  return values.map((value) => ({
    value,
    latex: typeof format === "function" ? format(value) : formatNumberTick(value)
  }));
};
var CoordinatePlane = ({
  children,
  xDomain: xDomainProp,
  yDomain: yDomainProp,
  targets,
  domainOptions,
  width = 920,
  height = 680,
  padding,
  aspectRatio = "auto",
  showGrid = true,
  showMinorGrid = false,
  showArrows = true,
  originLabel = "O",
  clipPlot = true,
  xTicks,
  yTicks,
  xStep,
  yStep,
  xTickFormat = "number",
  yTickFormat = "number",
  xLabel = "x",
  yLabel = "y",
  axisColor,
  gridColor,
  ariaLabel = "Coordinate plane",
  style
}) => {
  const theme = useVideoTheme();
  const plotClipId = useSvgId("coord-plot-clip");
  const resolvedAxisColor = axisColor ?? theme.colors.axis;
  const resolvedGridColor = gridColor ?? theme.colors.grid;
  const padLeft = padding?.left ?? 88;
  const padRight = padding?.right ?? 64;
  const padTop = padding?.top ?? 54;
  const padBottom = padding?.bottom ?? 72;
  const { xDomain, yDomain } = useMemo(() => {
    if (xDomainProp && yDomainProp) {
      return { xDomain: xDomainProp, yDomain: yDomainProp };
    }
    const auto = targets ? computeMathDomains(targets, {
      ...domainOptions,
      ...xDomainProp ? { xDomain: xDomainProp } : {}
    }) : {
      xDomain: xDomainProp ?? [-5, 5],
      yDomain: yDomainProp ?? [-5, 5]
    };
    return {
      xDomain: xDomainProp ?? auto.xDomain,
      yDomain: yDomainProp ?? auto.yDomain
    };
  }, [xDomainProp, yDomainProp, targets, domainOptions]);
  const plotBounds = useMemo(() => {
    const availW = Math.max(40, width - padLeft - padRight);
    const availH = Math.max(40, height - padTop - padBottom);
    if (aspectRatio === "equal") {
      const xSpan = Math.max(1e-6, Math.abs(xDomain[1] - xDomain[0]));
      const ySpan = Math.max(1e-6, Math.abs(yDomain[1] - yDomain[0]));
      const pxPerUnit = Math.min(availW / xSpan, availH / ySpan);
      const usedW = xSpan * pxPerUnit;
      const usedH = ySpan * pxPerUnit;
      const offsetX = padLeft + (availW - usedW) / 2;
      const offsetY = padTop + (availH - usedH) / 2;
      return {
        left: offsetX,
        right: offsetX + usedW,
        top: offsetY,
        bottom: offsetY + usedH
      };
    }
    return {
      left: padLeft,
      right: width - padRight,
      top: padTop,
      bottom: height - padBottom
    };
  }, [padLeft, padRight, padTop, padBottom, width, height, aspectRatio, xDomain, yDomain]);
  const contextValue = useMemo(() => {
    const toSvgX2 = (x) => mapDomainToSvg(x, xDomain, [plotBounds.left, plotBounds.right]);
    const toSvgY2 = (y) => mapDomainToSvg(y, yDomain, [plotBounds.bottom, plotBounds.top]);
    return {
      xDomain,
      yDomain,
      viewBoxWidth: width,
      viewBoxHeight: height,
      aspectRatio,
      plotClipId,
      plotBounds,
      toSvgX: toSvgX2,
      toSvgY: toSvgY2
    };
  }, [xDomain, yDomain, width, height, aspectRatio, plotClipId, plotBounds]);
  const { toSvgX, toSvgY } = contextValue;
  const resolvedXTicks = useMemo(
    () => resolveTicks(xDomain, xTicks, xStep, xTickFormat),
    [xDomain, xTicks, xStep, xTickFormat]
  );
  const resolvedYTicks = useMemo(
    () => resolveTicks(yDomain, yTicks, yStep, yTickFormat),
    [yDomain, yTicks, yStep, yTickFormat]
  );
  const minorXPositions = useMemo(() => {
    if (!showMinorGrid || resolvedXTicks.length < 2) {
      return [];
    }
    const pts = [];
    for (let i = 1; i < resolvedXTicks.length; i++) {
      pts.push((resolvedXTicks[i - 1].value + resolvedXTicks[i].value) / 2);
    }
    return pts;
  }, [showMinorGrid, resolvedXTicks]);
  const minorYPositions = useMemo(() => {
    if (!showMinorGrid || resolvedYTicks.length < 2) {
      return [];
    }
    const pts = [];
    for (let i = 1; i < resolvedYTicks.length; i++) {
      pts.push((resolvedYTicks[i - 1].value + resolvedYTicks[i].value) / 2);
    }
    return pts;
  }, [showMinorGrid, resolvedYTicks]);
  const originSvgX = Math.min(plotBounds.right, Math.max(plotBounds.left, toSvgX(0)));
  const originSvgY = Math.min(plotBounds.bottom, Math.max(plotBounds.top, toSvgY(0)));
  const hasOrigin = xDomain[0] <= 0 && xDomain[1] >= 0 && yDomain[0] <= 0 && yDomain[1] >= 0;
  const plotW = Math.max(0, plotBounds.right - plotBounds.left);
  const plotH = Math.max(0, plotBounds.bottom - plotBounds.top);
  const arrowLen = 12;
  const arrowHalf = 5.5;
  return /* @__PURE__ */ jsx(CoordinateContext.Provider, { value: contextValue, children: /* @__PURE__ */ jsxs(
    "svg",
    {
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      "aria-label": ariaLabel,
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        fontFamily: theme.typography.fontFamily,
        ...style
      },
      children: [
        /* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsx("clipPath", { id: plotClipId, children: /* @__PURE__ */ jsx("rect", { x: plotBounds.left, y: plotBounds.top, width: plotW, height: plotH }) }) }),
        showGrid && showMinorGrid && minorXPositions.map((mx) => /* @__PURE__ */ jsx(
          "line",
          {
            x1: toSvgX(mx),
            y1: plotBounds.top,
            x2: toSvgX(mx),
            y2: plotBounds.bottom,
            stroke: resolvedGridColor,
            strokeWidth: 1,
            opacity: 0.55
          },
          `mgx-${mx}`
        )),
        showGrid && showMinorGrid && minorYPositions.map((my) => /* @__PURE__ */ jsx(
          "line",
          {
            x1: plotBounds.left,
            y1: toSvgY(my),
            x2: plotBounds.right,
            y2: toSvgY(my),
            stroke: resolvedGridColor,
            strokeWidth: 1,
            opacity: 0.55
          },
          `mgy-${my}`
        )),
        showGrid && resolvedXTicks.map((tx) => /* @__PURE__ */ jsx(
          "line",
          {
            x1: toSvgX(tx.value),
            y1: plotBounds.top,
            x2: toSvgX(tx.value),
            y2: plotBounds.bottom,
            stroke: resolvedGridColor,
            strokeWidth: 1.75
          },
          `gx-${tx.value}`
        )),
        showGrid && resolvedYTicks.map((ty) => /* @__PURE__ */ jsx(
          "line",
          {
            x1: plotBounds.left,
            y1: toSvgY(ty.value),
            x2: plotBounds.right,
            y2: toSvgY(ty.value),
            stroke: resolvedGridColor,
            strokeWidth: 1.75
          },
          `gy-${ty.value}`
        )),
        clipPlot ? /* @__PURE__ */ jsx("g", { clipPath: `url(#${plotClipId})`, children }) : children,
        /* @__PURE__ */ jsx(
          "line",
          {
            x1: plotBounds.left,
            y1: originSvgY,
            x2: plotBounds.right,
            y2: originSvgY,
            stroke: resolvedAxisColor,
            strokeWidth: 2.75
          }
        ),
        /* @__PURE__ */ jsx(
          "line",
          {
            x1: originSvgX,
            y1: plotBounds.bottom,
            x2: originSvgX,
            y2: plotBounds.top,
            stroke: resolvedAxisColor,
            strokeWidth: 2.75
          }
        ),
        showArrows && /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(
            "polygon",
            {
              points: `${plotBounds.right + 4},${originSvgY} ${plotBounds.right - arrowLen + 2},${originSvgY - arrowHalf} ${plotBounds.right - arrowLen + 2},${originSvgY + arrowHalf}`,
              fill: resolvedAxisColor
            }
          ),
          /* @__PURE__ */ jsx(
            "polygon",
            {
              points: `${originSvgX},${plotBounds.top - 4} ${originSvgX - arrowHalf},${plotBounds.top + arrowLen - 2} ${originSvgX + arrowHalf},${plotBounds.top + arrowLen - 2}`,
              fill: resolvedAxisColor
            }
          )
        ] }),
        resolvedXTicks.map((tx) => /* @__PURE__ */ jsxs("g", { children: [
          /* @__PURE__ */ jsx(
            "line",
            {
              x1: toSvgX(tx.value),
              y1: originSvgY - 6,
              x2: toSvgX(tx.value),
              y2: originSvgY + 6,
              stroke: resolvedAxisColor,
              strokeWidth: 2
            }
          ),
          /* @__PURE__ */ jsx(
            SvgLatex,
            {
              latex: tx.latex,
              x: toSvgX(tx.value),
              y: originSvgY + 26,
              fontSize: 21,
              color: resolvedAxisColor,
              anchor: "center",
              boxWidth: 72,
              boxHeight: 36,
              halo: showGrid
            }
          )
        ] }, `tx-${tx.value}`)),
        resolvedYTicks.map((ty) => /* @__PURE__ */ jsxs("g", { children: [
          /* @__PURE__ */ jsx(
            "line",
            {
              x1: originSvgX - 6,
              y1: toSvgY(ty.value),
              x2: originSvgX + 6,
              y2: toSvgY(ty.value),
              stroke: resolvedAxisColor,
              strokeWidth: 2
            }
          ),
          /* @__PURE__ */ jsx(
            SvgLatex,
            {
              latex: ty.latex,
              x: originSvgX - 16,
              y: toSvgY(ty.value),
              fontSize: 21,
              color: resolvedAxisColor,
              anchor: "end",
              boxWidth: 72,
              boxHeight: 36,
              halo: showGrid
            }
          )
        ] }, `ty-${ty.value}`)),
        hasOrigin && originLabel !== false && /* @__PURE__ */ jsx(
          SvgLatex,
          {
            latex: originLabel,
            x: originSvgX - 14,
            y: originSvgY + 24,
            fontSize: 22,
            color: resolvedAxisColor,
            anchor: "end",
            boxWidth: 48,
            boxHeight: 36,
            halo: showGrid
          }
        ),
        /* @__PURE__ */ jsx(
          SvgLatex,
          {
            latex: xLabel,
            x: plotBounds.right + 16,
            y: originSvgY,
            fontSize: 24,
            color: theme.colors.textMuted,
            anchor: "start",
            boxWidth: 80,
            boxHeight: 40
          }
        ),
        /* @__PURE__ */ jsx(
          SvgLatex,
          {
            latex: yLabel,
            x: originSvgX,
            y: plotBounds.top - 26,
            fontSize: 24,
            color: theme.colors.textMuted,
            anchor: "center",
            boxWidth: 80,
            boxHeight: 40
          }
        )
      ]
    }
  ) });
};

// src/libs/math/AnimatedCurve.tsx
import { useMemo as useMemo2 } from "react";
import { interpolate } from "remotion";
import {
  computePolylineLength,
  sampleCurveSegments,
  SvgLatex as SvgLatex2,
  useSafeFrame,
  useVideoTheme as useVideoTheme2
} from "@lib/core";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
var buildTrimmedPath = (points, visibleLength) => {
  if (points.length < 2 || visibleLength <= 0) {
    return "";
  }
  const out = [`M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`];
  let acc = 0;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const segLen = Math.hypot(curr.x - prev.x, curr.y - prev.y);
    if (acc + segLen <= visibleLength) {
      out.push(`L ${curr.x.toFixed(2)} ${curr.y.toFixed(2)}`);
      acc += segLen;
    } else {
      const remain = Math.max(0, visibleLength - acc);
      const ratio = segLen > 0 ? remain / segLen : 0;
      const ix = prev.x + (curr.x - prev.x) * ratio;
      const iy = prev.y + (curr.y - prev.y) * ratio;
      out.push(`L ${ix.toFixed(2)} ${iy.toFixed(2)}`);
      break;
    }
  }
  return out.join(" ");
};
var AnimatedCurve = ({
  fn,
  parametric,
  fromX,
  toX,
  tDomain = [0, 1],
  samples = 120,
  asymptotes,
  discontinuityThreshold,
  stroke,
  strokeWidth = 5,
  dashed = false,
  strokeDasharray,
  delayFrames = 0,
  durationFrames = 32,
  label,
  labelOffset = { x: 14, y: -18 }
}) => {
  const theme = useVideoTheme2();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const frame = useSafeFrame();
  const { xDomain, yDomain, plotBounds, toSvgX, toSvgY } = useCoordinateSystem();
  const fnDomain = getScalarFnDomain(fn);
  const paramRange = getParametricRange(parametric);
  const resolvedTDomain = tDomain ?? (paramRange ? [paramRange[0], paramRange[1]] : [0, 1]);
  const startX = fromX ?? fnDomain?.[0] ?? xDomain[0];
  const endX = toX ?? fnDomain?.[1] ?? xDomain[1];
  const resolvedFn = useMemo2(() => fn ? normalizeScalarFn(fn) : void 0, [fn]);
  const resolvedParametric = useMemo2(
    () => parametric ? normalizeParametricFn(parametric) : void 0,
    [parametric]
  );
  const resolvedAsymptotes = useMemo2(
    () => normalizeVerticalAsymptotes(asymptotes),
    [asymptotes]
  );
  const { segments, totalLength, labelAnchor } = useMemo2(() => {
    let rawSegments = [];
    const safeSamples = Math.max(2, samples);
    if (resolvedParametric) {
      const [t0, t1] = resolvedTDomain;
      const pts = [];
      for (let i = 0; i <= safeSamples; i++) {
        const t = t0 + (t1 - t0) * i / safeSamples;
        const [x, y] = resolvedParametric(t);
        if (Number.isFinite(x) && Number.isFinite(y)) {
          pts.push({ x: toSvgX(x), y: toSvgY(y) });
        }
      }
      if (pts.length >= 2) {
        rawSegments = [pts];
      }
    } else if (resolvedFn) {
      rawSegments = sampleCurveSegments(
        resolvedFn,
        startX,
        endX,
        safeSamples,
        yDomain,
        toSvgX,
        toSvgY,
        {
          asymptotes: resolvedAsymptotes,
          jumpThreshold: discontinuityThreshold
        }
      );
    }
    let runningLength = 0;
    const builtSegments = rawSegments.map((pts) => {
      const segLen = computePolylineLength(pts);
      const pathData = pts.map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`).join(" ");
      const info = {
        points: pts,
        pathData,
        length: segLen,
        startLength: runningLength
      };
      runningLength += segLen;
      return info;
    });
    let anchorPt = null;
    for (let s = builtSegments.length - 1; s >= 0 && !anchorPt; s--) {
      const pts = builtSegments[s].points;
      for (let p = pts.length - 1; p >= 0; p--) {
        const pt = pts[p];
        if (pt.x >= plotBounds.left && pt.x <= plotBounds.right && pt.y >= plotBounds.top && pt.y <= plotBounds.bottom) {
          anchorPt = pt;
          break;
        }
      }
    }
    if (!anchorPt && builtSegments.length > 0) {
      const lastSeg = builtSegments[builtSegments.length - 1].points;
      anchorPt = lastSeg[lastSeg.length - 1] ?? null;
    }
    return {
      segments: builtSegments,
      totalLength: runningLength,
      labelAnchor: anchorPt
    };
  }, [
    fn,
    parametric,
    startX,
    endX,
    tDomain,
    samples,
    asymptotes,
    discontinuityThreshold,
    yDomain,
    plotBounds,
    toSvgX,
    toSvgY
  ]);
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const drawnLength = totalLength * progress;
  return /* @__PURE__ */ jsxs2("g", { children: [
    segments.map((seg, idx) => {
      const segEnd = seg.startLength + seg.length;
      const localVisible = Math.max(0, Math.min(seg.length, drawnLength - seg.startLength));
      if (localVisible <= 0 && !dashed) {
        return /* @__PURE__ */ jsx2(
          "path",
          {
            d: seg.pathData,
            fill: "none",
            stroke: resolvedStroke,
            strokeWidth,
            strokeLinecap: "round",
            strokeDasharray: seg.length,
            strokeDashoffset: seg.length
          },
          idx
        );
      }
      if (dashed) {
        const trimmed = drawnLength >= segEnd ? seg.pathData : buildTrimmedPath(seg.points, localVisible);
        if (!trimmed) {
          return null;
        }
        return /* @__PURE__ */ jsx2(
          "path",
          {
            d: trimmed,
            fill: "none",
            stroke: resolvedStroke,
            strokeWidth,
            strokeLinecap: "round",
            strokeDasharray: strokeDasharray ?? "10 8"
          },
          idx
        );
      }
      return /* @__PURE__ */ jsx2(
        "path",
        {
          d: seg.pathData,
          fill: "none",
          stroke: resolvedStroke,
          strokeWidth,
          strokeLinecap: "round",
          strokeDasharray: seg.length,
          strokeDashoffset: Math.max(0, seg.length - localVisible)
        },
        idx
      );
    }),
    label && labelAnchor && /* @__PURE__ */ jsx2(
      SvgLatex2,
      {
        latex: label,
        x: labelAnchor.x + labelOffset.x,
        y: labelAnchor.y + labelOffset.y,
        fontSize: 25,
        color: theme.colors.textPrimary,
        anchor: "start",
        opacity: progress,
        halo: true
      }
    )
  ] });
};

// src/libs/math/ShadedArea.tsx
import { useMemo as useMemo3 } from "react";
import { interpolate as interpolate2 } from "remotion";
import { useSafeFrame as useSafeFrame2, useSvgId as useSvgId2, useVideoTheme as useVideoTheme3 } from "@lib/core";
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
var ShadedArea = ({
  fn,
  lowerFn,
  fromX,
  toX,
  samples = 60,
  fill,
  boundaryColor,
  showBoundary = true,
  pattern = "solid",
  hatchAngle = 45,
  hatchSpacing = 12,
  delayFrames = 0,
  durationFrames = 36
}) => {
  const theme = useVideoTheme3();
  const resolvedFill = fill ?? theme.colors.accentSoft;
  const resolvedBoundary = boundaryColor ?? theme.colors.accent;
  const frame = useSafeFrame2();
  const clipId = useSvgId2("shaded-area");
  const patternId = useSvgId2("shaded-pattern");
  const { viewBoxHeight, toSvgX, toSvgY } = useCoordinateSystem();
  const minX = Math.min(fromX, toX);
  const maxX = Math.max(fromX, toX);
  const resolvedFn = useMemo3(() => normalizeScalarFn(fn), [fn]);
  const resolvedLowerFn = useMemo3(
    () => lowerFn ? normalizeScalarFn(lowerFn) : () => 0,
    [lowerFn]
  );
  const areaPath = useMemo3(() => {
    const safeSamples = Math.max(2, samples);
    const upperPts = [];
    const lowerPts = [];
    for (let i = 0; i <= safeSamples; i++) {
      const x = minX + (maxX - minX) * i / safeSamples;
      const sx = toSvgX(x).toFixed(2);
      const yUpper = resolvedFn(x);
      const syUpper = toSvgY(Number.isFinite(yUpper) ? yUpper : 0).toFixed(2);
      upperPts.push(`${i === 0 ? "M" : "L"} ${sx} ${syUpper}`);
    }
    for (let i = safeSamples; i >= 0; i--) {
      const x = minX + (maxX - minX) * i / safeSamples;
      const sx = toSvgX(x).toFixed(2);
      const yLower = resolvedLowerFn(x);
      const syLower = toSvgY(Number.isFinite(yLower) ? yLower : 0).toFixed(2);
      lowerPts.push(`L ${sx} ${syLower}`);
    }
    return [...upperPts, ...lowerPts, "Z"].join(" ");
  }, [resolvedFn, resolvedLowerFn, minX, maxX, samples, toSvgX, toSvgY]);
  const localFrame = frame - delayFrames;
  const wipeProgress = durationFrames > 0 ? interpolate2(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const startSvgX = Math.min(toSvgX(minX), toSvgX(maxX));
  const fullSpan = Math.abs(toSvgX(maxX) - toSvgX(minX));
  const wipeWidth = wipeProgress * fullSpan;
  const boundaryTopY = toSvgY(resolvedFn(toX));
  const boundaryBottomY = toSvgY(resolvedLowerFn(toX));
  const pathFill = pattern === "solid" ? resolvedFill : `url(#${patternId})`;
  return /* @__PURE__ */ jsxs3("g", { children: [
    /* @__PURE__ */ jsxs3("defs", { children: [
      /* @__PURE__ */ jsx3("clipPath", { id: clipId, children: /* @__PURE__ */ jsx3("rect", { x: startSvgX, y: 0, width: wipeWidth, height: viewBoxHeight }) }),
      pattern !== "solid" && /* @__PURE__ */ jsxs3(
        "pattern",
        {
          id: patternId,
          width: hatchSpacing,
          height: hatchSpacing,
          patternUnits: "userSpaceOnUse",
          patternTransform: `rotate(${hatchAngle})`,
          children: [
            /* @__PURE__ */ jsx3(
              "line",
              {
                x1: 0,
                y1: 0,
                x2: 0,
                y2: hatchSpacing,
                stroke: resolvedBoundary,
                strokeWidth: 2,
                strokeOpacity: 0.55
              }
            ),
            pattern === "crosshatch" && /* @__PURE__ */ jsx3(
              "line",
              {
                x1: 0,
                y1: 0,
                x2: hatchSpacing,
                y2: 0,
                stroke: resolvedBoundary,
                strokeWidth: 2,
                strokeOpacity: 0.55
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsx3("path", { d: areaPath, fill: pathFill, clipPath: `url(#${clipId})` }),
    showBoundary && wipeProgress > 0 && /* @__PURE__ */ jsx3(
      "line",
      {
        x1: toSvgX(toX),
        y1: boundaryTopY,
        x2: toSvgX(toX),
        y2: boundaryBottomY,
        stroke: resolvedBoundary,
        strokeWidth: 2,
        strokeDasharray: "8 6",
        opacity: wipeProgress
      }
    )
  ] });
};

// src/libs/math/VectorArrow.tsx
import { spring } from "remotion";
import { SvgLatex as SvgLatex3, useSafeFrame as useSafeFrame3, useSafeVideoConfig, useVideoTheme as useVideoTheme4 } from "@lib/core";
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
var VectorArrow = ({
  from,
  to,
  color,
  strokeWidth = 4,
  headSize = 14,
  dashed = false,
  label,
  labelOffset = 28,
  halo = true,
  delayFrames = 0
}) => {
  const theme = useVideoTheme4();
  const resolvedColor = color ?? theme.colors.warning;
  const frame = useSafeFrame3();
  const { fps } = useSafeVideoConfig();
  const { toSvgX, toSvgY } = useCoordinateSystem();
  const localFrame = Math.max(0, frame - delayFrames);
  const progress = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 130 }
  });
  const x1 = toSvgX(from[0]);
  const y1 = toSvgY(from[1]);
  const targetX = toSvgX(to[0]);
  const targetY = toSvgY(to[1]);
  const x2 = x1 + (targetX - x1) * progress;
  const y2 = y1 + (targetY - y1) * progress;
  const angle = Math.atan2(targetY - y1, targetX - x1);
  const tipLeftX = x2 - headSize * Math.cos(angle - Math.PI / 6);
  const tipLeftY = y2 - headSize * Math.sin(angle - Math.PI / 6);
  const tipRightX = x2 - headSize * Math.cos(angle + Math.PI / 6);
  const tipRightY = y2 - headSize * Math.sin(angle + Math.PI / 6);
  const nx = -Math.sin(angle);
  const ny = Math.cos(angle);
  const midX = (x1 + x2) / 2 + nx * labelOffset;
  const midY = (y1 + y2) / 2 + ny * labelOffset;
  return /* @__PURE__ */ jsxs4("g", { opacity: progress > 0.02 ? 1 : 0, children: [
    /* @__PURE__ */ jsx4(
      "line",
      {
        x1,
        y1,
        x2,
        y2,
        stroke: resolvedColor,
        strokeWidth,
        strokeLinecap: "round",
        strokeDasharray: dashed ? "9 7" : void 0
      }
    ),
    /* @__PURE__ */ jsx4(
      "polygon",
      {
        points: `${x2},${y2} ${tipLeftX},${tipLeftY} ${tipRightX},${tipRightY}`,
        fill: resolvedColor
      }
    ),
    label && /* @__PURE__ */ jsx4(
      SvgLatex3,
      {
        latex: label,
        x: midX,
        y: midY,
        fontSize: 24,
        color: resolvedColor,
        anchor: "center",
        opacity: progress,
        halo
      }
    )
  ] });
};

// src/libs/math/PointMarker.tsx
import { interpolate as interpolate3, spring as spring2 } from "remotion";
import { SvgLatex as SvgLatex4, useSafeFrame as useSafeFrame4, useSafeVideoConfig as useSafeVideoConfig2, useVideoTheme as useVideoTheme5 } from "@lib/core";
import { Fragment as Fragment2, jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";
var getLabelOffset = (pos, dist) => {
  switch (pos) {
    case "top":
      return { dx: 0, dy: -dist, anchor: "center" };
    case "bottom":
      return { dx: 0, dy: dist + 4, anchor: "center" };
    case "left":
      return { dx: -dist, dy: 0, anchor: "end" };
    case "right":
      return { dx: dist, dy: 0, anchor: "start" };
    case "top-left":
      return { dx: -dist * 0.85, dy: -dist * 0.85, anchor: "end" };
    case "bottom-left":
      return { dx: -dist * 0.85, dy: dist * 0.85, anchor: "end" };
    case "bottom-right":
      return { dx: dist * 0.85, dy: dist * 0.85, anchor: "start" };
    case "top-right":
    default:
      return { dx: dist * 0.85, dy: -dist * 0.85, anchor: "start" };
  }
};
var PointMarker = ({
  x,
  y,
  at,
  label,
  labelPosition = "top-right",
  labelOffset = 22,
  color,
  radius = 7,
  filled = true,
  projectToAxes = false,
  xTickLabel,
  yTickLabel,
  delayFrames = 0,
  durationFrames = 24
}) => {
  const theme = useVideoTheme5();
  const resolvedColor = color ?? theme.colors.warning;
  const frame = useSafeFrame4();
  const { fps } = useSafeVideoConfig2();
  const { plotBounds, toSvgX, toSvgY } = useCoordinateSystem();
  const localFrame = Math.max(0, frame - delayFrames);
  const pop = spring2({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 160 }
  });
  const projProgress = durationFrames > 0 ? interpolate3(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : frame >= delayFrames ? 1 : 0;
  const [resolvedX, resolvedY] = at !== void 0 ? normalizePoint2D(at) : [x ?? 0, y ?? 0];
  const sx = toSvgX(resolvedX);
  const sy = toSvgY(resolvedY);
  const originSvgX = Math.min(plotBounds.right, Math.max(plotBounds.left, toSvgX(0)));
  const originSvgY = Math.min(plotBounds.bottom, Math.max(plotBounds.top, toSvgY(0)));
  const { dx, dy, anchor } = getLabelOffset(labelPosition, labelOffset);
  const projToXEndY = sy + (originSvgY - sy) * projProgress;
  const projToYEndX = sx + (originSvgX - sx) * projProgress;
  return /* @__PURE__ */ jsxs5("g", { opacity: frame >= delayFrames ? 1 : 0, children: [
    projectToAxes && projProgress > 0.01 && /* @__PURE__ */ jsxs5(Fragment2, { children: [
      /* @__PURE__ */ jsx5(
        "line",
        {
          x1: sx,
          y1: sy,
          x2: sx,
          y2: projToXEndY,
          stroke: resolvedColor,
          strokeWidth: 2,
          strokeDasharray: "7 6",
          opacity: 0.8
        }
      ),
      /* @__PURE__ */ jsx5(
        "line",
        {
          x1: sx,
          y1: sy,
          x2: projToYEndX,
          y2: sy,
          stroke: resolvedColor,
          strokeWidth: 2,
          strokeDasharray: "7 6",
          opacity: 0.8
        }
      ),
      xTickLabel && /* @__PURE__ */ jsx5(
        SvgLatex4,
        {
          latex: xTickLabel,
          x: sx,
          y: originSvgY + (sy <= originSvgY ? 22 : -22),
          fontSize: 20,
          color: resolvedColor,
          anchor: "center",
          opacity: projProgress,
          halo: true
        }
      ),
      yTickLabel && /* @__PURE__ */ jsx5(
        SvgLatex4,
        {
          latex: yTickLabel,
          x: originSvgX + (sx >= originSvgX ? -14 : 14),
          y: sy,
          fontSize: 20,
          color: resolvedColor,
          anchor: sx >= originSvgX ? "end" : "start",
          opacity: projProgress,
          halo: true
        }
      )
    ] }),
    /* @__PURE__ */ jsx5(
      "circle",
      {
        cx: sx,
        cy: sy,
        r: radius * pop,
        fill: filled ? resolvedColor : theme.colors.background,
        stroke: resolvedColor,
        strokeWidth: filled ? 2.5 : 3.5
      }
    ),
    label && /* @__PURE__ */ jsx5(
      SvgLatex4,
      {
        latex: label,
        x: sx + dx,
        y: sy + dy,
        fontSize: 23,
        color: resolvedColor,
        anchor,
        opacity: pop,
        halo: true
      }
    )
  ] });
};

// src/libs/math/AsymptoteLine.tsx
import { interpolate as interpolate4 } from "remotion";
import { clipLineToBox, SvgLatex as SvgLatex5, useSafeFrame as useSafeFrame5, useVideoTheme as useVideoTheme6 } from "@lib/core";
import { jsx as jsx6, jsxs as jsxs6 } from "react/jsx-runtime";
var AsymptoteLine = ({
  type,
  value = 0,
  slope = 1,
  intercept = 0,
  label,
  labelPosition = "end",
  color,
  strokeWidth = 2.5,
  strokeDasharray = "10 7",
  delayFrames = 0,
  durationFrames = 26
}) => {
  const theme = useVideoTheme6();
  const resolvedColor = color ?? theme.colors.danger;
  const frame = useSafeFrame5();
  const { xDomain, plotBounds, toSvgX, toSvgY } = useCoordinateSystem();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate4(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  if (progress <= 0.01) {
    return null;
  }
  let startPt = { x: plotBounds.left, y: plotBounds.top };
  let endPt = { x: plotBounds.right, y: plotBounds.bottom };
  if (type === "vertical") {
    const sx = toSvgX(value);
    startPt = { x: sx, y: plotBounds.bottom };
    endPt = { x: sx, y: plotBounds.top };
  } else if (type === "horizontal") {
    const sy = toSvgY(value);
    startPt = { x: plotBounds.left, y: sy };
    endPt = { x: plotBounds.right, y: sy };
  } else {
    const p1 = { x: toSvgX(xDomain[0]), y: toSvgY(slope * xDomain[0] + intercept) };
    const p2 = { x: toSvgX(xDomain[1]), y: toSvgY(slope * xDomain[1] + intercept) };
    const clipped = clipLineToBox(p1, p2, plotBounds);
    if (!clipped) {
      return null;
    }
    [startPt, endPt] = clipped;
  }
  const curX = startPt.x + (endPt.x - startPt.x) * progress;
  const curY = startPt.y + (endPt.y - startPt.y) * progress;
  const tLabel = labelPosition === "start" ? 0.14 : labelPosition === "middle" ? 0.5 : 0.84;
  const lx = startPt.x + (endPt.x - startPt.x) * tLabel;
  const ly = startPt.y + (endPt.y - startPt.y) * tLabel;
  const labelOffsetX = type === "vertical" ? 14 : 0;
  const labelOffsetY = type === "vertical" ? 0 : -18;
  const anchor = type === "vertical" ? "start" : "center";
  return /* @__PURE__ */ jsxs6("g", { children: [
    /* @__PURE__ */ jsx6(
      "line",
      {
        x1: startPt.x,
        y1: startPt.y,
        x2: curX,
        y2: curY,
        stroke: resolvedColor,
        strokeWidth,
        strokeDasharray,
        strokeLinecap: "round"
      }
    ),
    label && /* @__PURE__ */ jsx6(
      SvgLatex5,
      {
        latex: label,
        x: lx + labelOffsetX,
        y: ly + labelOffsetY,
        fontSize: 22,
        color: resolvedColor,
        anchor,
        opacity: progress,
        halo: true
      }
    )
  ] });
};

// src/libs/math/TangentLine.tsx
import { interpolate as interpolate5 } from "remotion";
import { SvgLatex as SvgLatex6, useSafeFrame as useSafeFrame6, useVideoTheme as useVideoTheme7 } from "@lib/core";
import { jsx as jsx7, jsxs as jsxs7 } from "react/jsx-runtime";
var numericalDerivative = (fn, x) => {
  const h = 1e-4;
  return (fn(x + h) - fn(x - h)) / (2 * h);
};
var TangentLine = ({
  fn,
  derivativeFn,
  x0,
  span = 1.8,
  color,
  strokeWidth = 3.5,
  showPoint = true,
  showSlopeTriangle = false,
  slopeTriangleDx = 0.75,
  label,
  delayFrames = 0,
  durationFrames = 42
}) => {
  const theme = useVideoTheme7();
  const resolvedColor = color ?? theme.colors.warning;
  const frame = useSafeFrame6();
  const { toSvgX, toSvgY } = useCoordinateSystem();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate5(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  if (progress <= 0.01) {
    return null;
  }
  const isDynamicX0 = typeof x0 === "function";
  const currentX0 = isDynamicX0 ? x0(progress) : x0;
  const resolvedFn = normalizeScalarFn(fn);
  const y0 = resolvedFn(currentX0);
  if (!Number.isFinite(y0)) {
    return null;
  }
  const slope = derivativeFn ? normalizeScalarFn(derivativeFn)(currentX0) : numericalDerivative(resolvedFn, currentX0);
  if (!Number.isFinite(slope)) {
    return null;
  }
  const halfDx = span / Math.hypot(1, slope);
  const drawScale = isDynamicX0 ? 1 : progress;
  const effDx = halfDx * drawScale;
  const xA = currentX0 - effDx;
  const yA = y0 - slope * effDx;
  const xB = currentX0 + effDx;
  const yB = y0 + slope * effDx;
  const sx0 = toSvgX(currentX0);
  const sy0 = toSvgY(y0);
  const sxA = toSvgX(xA);
  const syA = toSvgY(yA);
  const sxB = toSvgX(xB);
  const syB = toSvgY(yB);
  const triCornerX = toSvgX(currentX0 + slopeTriangleDx);
  const triCornerY = toSvgY(y0);
  const triTopY = toSvgY(y0 + slope * slopeTriangleDx);
  return /* @__PURE__ */ jsxs7("g", { children: [
    showSlopeTriangle && /* @__PURE__ */ jsxs7("g", { opacity: 0.85, children: [
      /* @__PURE__ */ jsx7(
        "line",
        {
          x1: sx0,
          y1: sy0,
          x2: triCornerX,
          y2: triCornerY,
          stroke: resolvedColor,
          strokeWidth: 2,
          strokeDasharray: "6 5"
        }
      ),
      /* @__PURE__ */ jsx7(
        "line",
        {
          x1: triCornerX,
          y1: triCornerY,
          x2: triCornerX,
          y2: triTopY,
          stroke: resolvedColor,
          strokeWidth: 2,
          strokeDasharray: "6 5"
        }
      )
    ] }),
    /* @__PURE__ */ jsx7(
      "line",
      {
        x1: sxA,
        y1: syA,
        x2: sxB,
        y2: syB,
        stroke: resolvedColor,
        strokeWidth,
        strokeLinecap: "round"
      }
    ),
    showPoint && /* @__PURE__ */ jsx7(
      "circle",
      {
        cx: sx0,
        cy: sy0,
        r: 6.5,
        fill: resolvedColor,
        stroke: theme.colors.background,
        strokeWidth: 2
      }
    ),
    label && /* @__PURE__ */ jsx7(
      SvgLatex6,
      {
        latex: label,
        x: sxB + 10,
        y: syB - 14,
        fontSize: 22,
        color: resolvedColor,
        anchor: "start",
        opacity: progress,
        halo: true
      }
    )
  ] });
};

// src/libs/math/HalfPlaneRegion.tsx
import { useMemo as useMemo4 } from "react";
import { interpolate as interpolate6 } from "remotion";
import {
  clipLineToBox as clipLineToBox2,
  clipPolygonHalfPlane,
  SvgLatex as SvgLatex7,
  useSafeFrame as useSafeFrame7,
  useSvgId as useSvgId3,
  useVideoTheme as useVideoTheme8
} from "@lib/core";
import { jsx as jsx8, jsxs as jsxs8 } from "react/jsx-runtime";
var HalfPlaneRegion = ({
  a,
  b,
  c,
  operator,
  shadeTarget = "excluded",
  pattern = "hatch",
  hatchAngle = 45,
  hatchSpacing = 14,
  color,
  showBoundary = true,
  label,
  delayFrames = 0,
  durationFrames = 28
}) => {
  const theme = useVideoTheme8();
  const frame = useSafeFrame7();
  const hatchId = useSvgId3("halfplane-hatch");
  const { xDomain, yDomain, plotBounds, toSvgX, toSvgY } = useCoordinateSystem();
  const isExcluded = shadeTarget === "excluded";
  const resolvedColor = color ?? (isExcluded ? theme.colors.danger : theme.colors.accent);
  const isStrict = operator === "<" || operator === ">";
  const { polygonPath, boundarySegment } = useMemo4(() => {
    const domainBox = [
      { x: xDomain[0], y: yDomain[0] },
      { x: xDomain[1], y: yDomain[0] },
      { x: xDomain[1], y: yDomain[1] },
      { x: xDomain[0], y: yDomain[1] }
    ];
    const isLess = operator === "<=" || operator === "<";
    let ka = isLess ? a : -a;
    let kb = isLess ? b : -b;
    let kc = isLess ? c : -c;
    if (isExcluded) {
      ka = -ka;
      kb = -kb;
      kc = -kc;
    }
    const clippedPoly = clipPolygonHalfPlane(domainBox, ka, kb, kc);
    const polyPath = clippedPoly.length >= 3 ? clippedPoly.map(
      (pt, idx) => `${idx === 0 ? "M" : "L"} ${toSvgX(pt.x).toFixed(2)} ${toSvgY(pt.y).toFixed(2)}`
    ).join(" ") + " Z" : "";
    let seg = null;
    if (Math.abs(b) > 1e-9) {
      const p1 = { x: toSvgX(xDomain[0]), y: toSvgY((c - a * xDomain[0]) / b) };
      const p2 = { x: toSvgX(xDomain[1]), y: toSvgY((c - a * xDomain[1]) / b) };
      seg = clipLineToBox2(p1, p2, plotBounds);
    } else if (Math.abs(a) > 1e-9) {
      const xVal = c / a;
      const p1 = { x: toSvgX(xVal), y: toSvgY(yDomain[0]) };
      const p2 = { x: toSvgX(xVal), y: toSvgY(yDomain[1]) };
      seg = clipLineToBox2(p1, p2, plotBounds);
    }
    return {
      polygonPath: polyPath,
      boundarySegment: seg
    };
  }, [a, b, c, operator, isExcluded, xDomain, yDomain, plotBounds, toSvgX, toSvgY]);
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate6(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  if (progress <= 0.01) {
    return null;
  }
  return /* @__PURE__ */ jsxs8("g", { children: [
    /* @__PURE__ */ jsx8("defs", { children: /* @__PURE__ */ jsx8(
      "pattern",
      {
        id: hatchId,
        width: hatchSpacing,
        height: hatchSpacing,
        patternUnits: "userSpaceOnUse",
        patternTransform: `rotate(${hatchAngle})`,
        children: /* @__PURE__ */ jsx8(
          "line",
          {
            x1: 0,
            y1: 0,
            x2: 0,
            y2: hatchSpacing,
            stroke: resolvedColor,
            strokeWidth: 2,
            strokeOpacity: 0.45
          }
        )
      }
    ) }),
    polygonPath && /* @__PURE__ */ jsx8(
      "path",
      {
        d: polygonPath,
        fill: pattern === "solid" ? resolvedColor : `url(#${hatchId})`,
        fillOpacity: pattern === "solid" ? 0.22 * progress : progress
      }
    ),
    showBoundary && boundarySegment && /* @__PURE__ */ jsx8(
      "line",
      {
        x1: boundarySegment[0].x,
        y1: boundarySegment[0].y,
        x2: boundarySegment[0].x + (boundarySegment[1].x - boundarySegment[0].x) * progress,
        y2: boundarySegment[0].y + (boundarySegment[1].y - boundarySegment[0].y) * progress,
        stroke: isExcluded ? theme.colors.axis : resolvedColor,
        strokeWidth: 3,
        strokeDasharray: isStrict ? "9 7" : void 0,
        strokeLinecap: "round"
      }
    ),
    label && boundarySegment && /* @__PURE__ */ jsx8(
      SvgLatex7,
      {
        latex: label,
        x: (boundarySegment[0].x + boundarySegment[1].x) / 2,
        y: (boundarySegment[0].y + boundarySegment[1].y) / 2 - 20,
        fontSize: 22,
        color: theme.colors.textPrimary,
        opacity: progress,
        halo: true
      }
    )
  ] });
};

// src/libs/math/FormulaReveal.tsx
import { Fade, Latex, SpringSlide, useVideoTheme as useVideoTheme9 } from "@lib/core";
import { jsx as jsx9, jsxs as jsxs9 } from "react/jsx-runtime";
var FormulaReveal = ({
  latex,
  displayMode = true,
  caption,
  delayFrames = 0,
  captionDelayFrames,
  accentColor,
  boxed = false,
  boxPadding = "20px 32px",
  fontSize,
  style
}) => {
  const theme = useVideoTheme9();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const resolvedCaptionDelay = captionDelayFrames ?? delayFrames;
  const resolvedFontSize = fontSize ?? Math.round(theme.typography.headingSize * 1.07);
  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 20,
    fontFamily: theme.typography.fontFamily
  };
  const captionStyle = {
    fontSize: Math.round(theme.typography.bodySize * 1.143),
    fontWeight: 500,
    color: theme.colors.textMuted,
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8
  };
  const boxStyle = boxed ? {
    padding: boxPadding,
    borderRadius: 14,
    border: `2px solid ${resolvedAccent}`,
    backgroundColor: theme.colors.surface
  } : {};
  return /* @__PURE__ */ jsxs9("div", { style: { ...containerStyle, ...style }, children: [
    caption && /* @__PURE__ */ jsx9(Fade, { delayFrames: resolvedCaptionDelay, inFrames: 16, children: /* @__PURE__ */ jsx9("div", { style: captionStyle, children: caption }) }),
    /* @__PURE__ */ jsx9(Fade, { delayFrames, inFrames: 18, children: /* @__PURE__ */ jsx9(SpringSlide, { delayFrames, fromY: 20, damping: 18, stiffness: 120, children: /* @__PURE__ */ jsx9("div", { style: boxStyle, children: /* @__PURE__ */ jsx9(
      Latex,
      {
        latex,
        displayMode,
        fontSize: resolvedFontSize,
        color: resolvedAccent
      }
    ) }) }) })
  ] });
};

// src/libs/math/VariationTable.tsx
import { interpolate as interpolate7 } from "remotion";
import { measureLatexHeightPx, measureLatexWidthPx, SvgLatex as SvgLatex8, useSafeFrame as useSafeFrame8, useSvgId as useSvgId4, useVideoTheme as useVideoTheme10 } from "@lib/core";
import { Fragment as Fragment3, jsx as jsx10, jsxs as jsxs10 } from "react/jsx-runtime";
var clamp01 = (v) => Math.max(0, Math.min(1, v));
var phaseProgress = (localFrame, startPhase, stepFrames) => {
  if (stepFrames <= 0) {
    return localFrame >= 0 ? 1 : 0;
  }
  return interpolate7(localFrame, [startPhase * stepFrames, (startPhase + 1) * stepFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
};
var VariationTable = ({
  variableLabel = "x",
  derivativeLabel = "y'",
  functionLabel = "y",
  nodes,
  intervals,
  width = 980,
  headerColWidth = 96,
  rowHeights = [64, 64, 168],
  highlightColumn,
  colorSigns = true,
  revealMode = "sequential",
  delayFrames = 0,
  stepFrames = 16,
  style
}) => {
  const theme = useVideoTheme10();
  const frame = useSafeFrame8();
  const hatchId = useSvgId4("bbt-forbidden");
  const [h1Prop, h2Prop, h3Prop] = rowHeights;
  const maxHeaderLabelW = Math.max(
    measureLatexWidthPx(variableLabel, 26, "display"),
    measureLatexWidthPx(derivativeLabel, 26, "display"),
    measureLatexWidthPx(functionLabel, 26, "display")
  );
  const effHeaderColWidth = Math.max(headerColWidth, Math.ceil(maxHeaderLabelW + 28));
  const dataLeft = effHeaderColWidth;
  const availDataWidth = Math.max(120, width - dataLeft);
  const nodeCount = Math.max(1, nodes.length);
  const computeConstraintMetrics = (scale) => {
    const fsMain = Math.round(25 * scale * 10) / 10;
    const fsSplit = Math.round(23 * scale * 10) / 10;
    const gap = Math.max(8, 12 * scale);
    const minArrow = Math.max(28, 36 * scale);
    const splitOffset = 14;
    const nodeMetrics = nodes.map((node) => {
      const hasSplit = Boolean(node.yLeft || node.yRight);
      const wX = measureLatexWidthPx(node.x, fsMain, "display");
      const wY = !hasSplit && node.yValue ? measureLatexWidthPx(node.yValue, fsMain, "display") : 0;
      const wL = node.yLeft ? measureLatexWidthPx(node.yLeft, fsSplit, "display") : 0;
      const wR = node.yRight ? measureLatexWidthPx(node.yRight, fsSplit, "display") : 0;
      const leftOverhang = Math.max(wX / 2, node.yLeft ? splitOffset + wL : wY / 2, 16);
      const rightOverhang = Math.max(wX / 2, node.yRight ? splitOffset + wR : wY / 2, 16);
      return {
        wX,
        wY,
        wL,
        wR,
        leftOverhang,
        rightOverhang,
        mainBoxW: Math.max(48, Math.ceil(Math.max(wX, wY) + 12)),
        leftBoxW: Math.max(48, Math.ceil(wL + 10)),
        rightBoxW: Math.max(48, Math.ceil(wR + 10))
      };
    });
    const minGaps = [];
    for (let i = 0; i < nodeCount - 1; i++) {
      const iv = intervals[i];
      const rOver = nodeMetrics[i].rightOverhang;
      const lOver = nodeMetrics[i + 1].leftOverhang;
      if (iv?.shadeForbidden) {
        minGaps.push(rOver + 16 + lOver);
      } else {
        minGaps.push(rOver + gap + minArrow + gap + lOver);
      }
    }
    const edgeMargin = Math.max(12, 16 * scale);
    const leftEdge = (nodeMetrics[0]?.leftOverhang ?? 16) + edgeMargin;
    const rightEdge = (nodeMetrics[nodeCount - 1]?.rightOverhang ?? 16) + edgeMargin;
    const reqWidth = leftEdge + minGaps.reduce((acc, v) => acc + v, 0) + rightEdge;
    return {
      fsMain,
      fsSplit,
      gap,
      minArrow,
      splitOffset,
      nodeMetrics,
      minGaps,
      leftEdge,
      rightEdge,
      reqWidth
    };
  };
  let layout = computeConstraintMetrics(1);
  if (layout.reqWidth > availDataWidth) {
    const targetScale = Math.max(0.76, availDataWidth / layout.reqWidth);
    layout = computeConstraintMetrics(targetScale);
  }
  const maxRow1Height = nodes.reduce(
    (maxH, node) => Math.max(maxH, measureLatexHeightPx(node.x, layout.fsMain, "display")),
    0
  );
  const h1 = Math.max(h1Prop, Math.ceil(maxRow1Height + 22));
  const h2 = h2Prop;
  let maxTopHalf = 16;
  let maxBottomHalf = 16;
  nodes.forEach((node) => {
    const hasSplit = Boolean(node.yLeft || node.yRight);
    if (!hasSplit && node.yValue) {
      const half = measureLatexHeightPx(node.yValue, layout.fsMain, "display") / 2;
      if (node.yPosition === "top") maxTopHalf = Math.max(maxTopHalf, half);
      else if (node.yPosition === "bottom") maxBottomHalf = Math.max(maxBottomHalf, half);
    }
    if (node.yLeft) {
      const half = measureLatexHeightPx(node.yLeft, layout.fsSplit, "display") / 2;
      const pos = node.yLeftPosition ?? node.yPosition ?? "top";
      if (pos === "top") maxTopHalf = Math.max(maxTopHalf, half);
      else if (pos === "bottom") maxBottomHalf = Math.max(maxBottomHalf, half);
    }
    if (node.yRight) {
      const half = measureLatexHeightPx(node.yRight, layout.fsSplit, "display") / 2;
      const pos = node.yRightPosition ?? node.yPosition ?? "bottom";
      if (pos === "top") maxTopHalf = Math.max(maxTopHalf, half);
      else if (pos === "bottom") maxBottomHalf = Math.max(maxBottomHalf, half);
    }
  });
  const topPad = Math.max(38, Math.ceil(maxTopHalf + 18));
  const bottomPad = Math.max(38, Math.ceil(maxBottomHalf + 18));
  const h3 = Math.max(h3Prop, topPad + bottomPad + 72);
  const totalHeight = h1 + h2 + h3;
  const r1Top = 0;
  const r2Top = h1;
  const r3Top = h1 + h2;
  const r3Bottom = totalHeight;
  const r1Mid = r1Top + h1 / 2;
  const r2Mid = r2Top + h2 / 2;
  const yAnchors = {
    top: r3Top + topPad,
    middle: r3Top + h3 / 2,
    bottom: r3Bottom - bottomPad
  };
  const effectiveDataWidth = Math.max(availDataWidth, Math.ceil(layout.reqWidth));
  const effectiveWidth = dataLeft + effectiveDataWidth;
  const nodeXs = (() => {
    if (nodeCount <= 1) {
      return [dataLeft + effectiveDataWidth / 2];
    }
    const extra = Math.max(0, effectiveDataWidth - layout.reqWidth);
    const intervalCount = Math.max(1, nodeCount - 1);
    const perGapExtra = extra / intervalCount;
    const xs = [dataLeft + layout.leftEdge];
    for (let i = 0; i < layout.minGaps.length; i++) {
      xs.push(xs[i] + layout.minGaps[i] + perGapExtra);
    }
    return xs;
  })();
  const localFrame = frame - delayFrames;
  const isSeq = revealMode === "sequential";
  const frameProgress = isSeq ? phaseProgress(localFrame, 0, stepFrames) : phaseProgress(localFrame, 0, Math.max(10, stepFrames));
  const xProgress = isSeq ? phaseProgress(localFrame, 1, stepFrames) : frameProgress;
  const markProgress = isSeq ? phaseProgress(localFrame, 2, stepFrames) : frameProgress;
  const signProgress = isSeq ? phaseProgress(localFrame, 3, stepFrames) : frameProgress;
  const borderStroke = theme.colors.axis;
  const bgFill = theme.colors.surface;
  const inferStartPos = (node, trend) => {
    if (node.yRightPosition) {
      return node.yRightPosition;
    }
    if (node.yPosition) {
      return node.yPosition;
    }
    if (trend === "up") {
      return "bottom";
    }
    if (trend === "down") {
      return "top";
    }
    return "middle";
  };
  const inferEndPos = (node, trend) => {
    if (node.yLeftPosition) {
      return node.yLeftPosition;
    }
    if (node.yPosition) {
      return node.yPosition;
    }
    if (trend === "up") {
      return "top";
    }
    if (trend === "down") {
      return "bottom";
    }
    return "middle";
  };
  return /* @__PURE__ */ jsxs10(
    "svg",
    {
      width,
      height: totalHeight,
      viewBox: `0 0 ${effectiveWidth} ${totalHeight}`,
      "aria-label": "Variation table",
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        fontFamily: theme.typography.fontFamily,
        ...style
      },
      children: [
        /* @__PURE__ */ jsx10("defs", { children: /* @__PURE__ */ jsx10(
          "pattern",
          {
            id: hatchId,
            width: 12,
            height: 12,
            patternUnits: "userSpaceOnUse",
            patternTransform: "rotate(45)",
            children: /* @__PURE__ */ jsx10(
              "line",
              {
                x1: 0,
                y1: 0,
                x2: 0,
                y2: 12,
                stroke: theme.colors.textMuted,
                strokeWidth: 2,
                strokeOpacity: 0.35
              }
            )
          }
        ) }),
        /* @__PURE__ */ jsxs10("g", { opacity: frameProgress, children: [
          /* @__PURE__ */ jsx10(
            "rect",
            {
              x: 1,
              y: 1,
              width: effectiveWidth - 2,
              height: totalHeight - 2,
              rx: 8,
              fill: bgFill,
              stroke: borderStroke,
              strokeWidth: 2
            }
          ),
          highlightColumn !== void 0 && highlightColumn >= 0 && highlightColumn < nodeXs.length && (() => {
            const hx = nodeXs[highlightColumn];
            const leftGap = highlightColumn > 0 ? hx - nodeXs[highlightColumn - 1] : 90;
            const rightGap = highlightColumn + 1 < nodeXs.length ? nodeXs[highlightColumn + 1] - hx : 90;
            const hlWidth = Math.max(44, Math.min(80, Math.min(leftGap, rightGap) * 0.65));
            return /* @__PURE__ */ jsx10(
              "rect",
              {
                x: Math.max(dataLeft + 1, hx - hlWidth / 2),
                y: 2,
                width: hlWidth,
                height: totalHeight - 4,
                fill: theme.colors.accentSoft,
                opacity: 0.7
              }
            );
          })(),
          /* @__PURE__ */ jsx10("line", { x1: effHeaderColWidth, y1: 1, x2: effHeaderColWidth, y2: totalHeight - 1, stroke: borderStroke, strokeWidth: 2 }),
          /* @__PURE__ */ jsx10("line", { x1: 1, y1: r2Top, x2: effectiveWidth - 1, y2: r2Top, stroke: borderStroke, strokeWidth: 2 }),
          /* @__PURE__ */ jsx10("line", { x1: 1, y1: r3Top, x2: effectiveWidth - 1, y2: r3Top, stroke: borderStroke, strokeWidth: 2 }),
          /* @__PURE__ */ jsx10(SvgLatex8, { latex: variableLabel, x: effHeaderColWidth / 2, y: r1Mid, fontSize: 26, color: theme.colors.textPrimary, boxWidth: effHeaderColWidth - 16, boxHeight: 44, nowrap: true, mathStyle: "display" }),
          /* @__PURE__ */ jsx10(SvgLatex8, { latex: derivativeLabel, x: effHeaderColWidth / 2, y: r2Mid, fontSize: 26, color: theme.colors.textPrimary, boxWidth: effHeaderColWidth - 16, boxHeight: 44, nowrap: true, mathStyle: "display" }),
          /* @__PURE__ */ jsx10(SvgLatex8, { latex: functionLabel, x: effHeaderColWidth / 2, y: r3Top + h3 / 2, fontSize: 26, color: theme.colors.textPrimary, boxWidth: effHeaderColWidth - 16, boxHeight: 44, nowrap: true, mathStyle: "display" })
        ] }),
        intervals.map((iv, i) => {
          if (!iv.shadeForbidden || i + 1 >= nodeXs.length) {
            return null;
          }
          const leftX = nodeXs[i] + 5;
          const rightX = nodeXs[i + 1] - 5;
          const spanW = Math.max(0, rightX - leftX);
          return /* @__PURE__ */ jsx10(
            "rect",
            {
              x: leftX,
              y: r2Top + 2,
              width: spanW,
              height: h2 + h3 - 4,
              fill: `url(#${hatchId})`,
              opacity: signProgress
            },
            `forbid-${i}`
          );
        }),
        nodes.map((node, i) => {
          const nodeStagger = isSeq ? clamp01((xProgress * nodeCount - i * 0.55) / 0.65) : xProgress;
          return /* @__PURE__ */ jsx10(
            SvgLatex8,
            {
              latex: node.x,
              x: nodeXs[i],
              y: r1Mid,
              fontSize: layout.fsMain,
              color: theme.colors.textPrimary,
              opacity: nodeStagger,
              boxWidth: layout.nodeMetrics[i]?.mainBoxW ?? 110,
              boxHeight: Math.max(52, Math.ceil(measureLatexHeightPx(node.x, layout.fsMain, "display") + 6)),
              nowrap: true,
              mathStyle: "display"
            },
            `x-${i}`
          );
        }),
        nodes.map((node, i) => {
          const mark = node.derivativeMark ?? "none";
          const hasYDoubleBar = node.yDoubleBar ?? mark === "double-bar";
          if (mark === "none" && !hasYDoubleBar) {
            return null;
          }
          const x = nodeXs[i];
          return /* @__PURE__ */ jsxs10("g", { opacity: markProgress, children: [
            mark === "0" && /* @__PURE__ */ jsx10(
              SvgLatex8,
              {
                latex: "0",
                x,
                y: r2Mid,
                fontSize: 24,
                color: theme.colors.textPrimary,
                boxWidth: 48,
                boxHeight: 40
              }
            ),
            mark === "double-bar" && /* @__PURE__ */ jsxs10(Fragment3, { children: [
              /* @__PURE__ */ jsx10("line", { x1: x - 4, y1: r2Top + 4, x2: x - 4, y2: hasYDoubleBar ? r3Bottom - 4 : r3Top - 4, stroke: theme.colors.axis, strokeWidth: 2.2 }),
              /* @__PURE__ */ jsx10("line", { x1: x + 4, y1: r2Top + 4, x2: x + 4, y2: hasYDoubleBar ? r3Bottom - 4 : r3Top - 4, stroke: theme.colors.axis, strokeWidth: 2.2 })
            ] }),
            mark !== "double-bar" && hasYDoubleBar && /* @__PURE__ */ jsxs10(Fragment3, { children: [
              /* @__PURE__ */ jsx10("line", { x1: x - 4, y1: r3Top + 4, x2: x - 4, y2: r3Bottom - 4, stroke: theme.colors.axis, strokeWidth: 2.2 }),
              /* @__PURE__ */ jsx10("line", { x1: x + 4, y1: r3Top + 4, x2: x + 4, y2: r3Bottom - 4, stroke: theme.colors.axis, strokeWidth: 2.2 })
            ] })
          ] }, `mark-${i}`);
        }),
        intervals.map((iv, i) => {
          if (iv.sign === "none" || iv.shadeForbidden || i + 1 >= nodeXs.length) {
            return null;
          }
          const midX = (nodeXs[i] + nodeXs[i + 1]) / 2;
          const signColor = colorSigns ? iv.sign === "+" ? theme.colors.success : theme.colors.danger : theme.colors.textPrimary;
          const p = isSeq ? clamp01((signProgress * intervals.length - i * 0.5) / 0.65) : signProgress;
          return /* @__PURE__ */ jsx10(
            SvgLatex8,
            {
              latex: iv.sign,
              x: midX,
              y: r2Mid,
              fontSize: 28,
              color: signColor,
              opacity: p,
              boxWidth: 48,
              boxHeight: 40
            },
            `sign-${i}`
          );
        }),
        nodes.map((node, i) => {
          const yValProgress = isSeq ? phaseProgress(localFrame, 4 + i * 0.65, stepFrames) : frameProgress;
          const x = nodeXs[i];
          const hasSplitLimits = Boolean(node.yLeft || node.yRight);
          const posMain = node.yPosition ?? "middle";
          const posLeft = node.yLeftPosition ?? node.yPosition ?? "top";
          const posRight = node.yRightPosition ?? node.yPosition ?? "bottom";
          return /* @__PURE__ */ jsxs10("g", { opacity: yValProgress, children: [
            !hasSplitLimits && node.yValue && /* @__PURE__ */ jsx10(
              SvgLatex8,
              {
                latex: node.yValue,
                x,
                y: yAnchors[posMain],
                fontSize: layout.fsMain,
                color: highlightColumn === i ? theme.colors.accent : theme.colors.textPrimary,
                boxWidth: layout.nodeMetrics[i]?.mainBoxW ?? 110,
                boxHeight: Math.max(52, Math.ceil(measureLatexHeightPx(node.yValue, layout.fsMain, "display") + 6)),
                halo: bgFill,
                nowrap: true,
                mathStyle: "display"
              }
            ),
            node.yLeft && /* @__PURE__ */ jsx10(
              SvgLatex8,
              {
                latex: node.yLeft,
                x: x - layout.splitOffset,
                y: yAnchors[posLeft],
                fontSize: layout.fsSplit,
                color: theme.colors.textPrimary,
                anchor: "end",
                boxWidth: layout.nodeMetrics[i]?.leftBoxW ?? 80,
                boxHeight: Math.max(48, Math.ceil(measureLatexHeightPx(node.yLeft, layout.fsSplit, "display") + 6)),
                halo: bgFill,
                nowrap: true,
                mathStyle: "display"
              }
            ),
            node.yRight && /* @__PURE__ */ jsx10(
              SvgLatex8,
              {
                latex: node.yRight,
                x: x + layout.splitOffset,
                y: yAnchors[posRight],
                fontSize: layout.fsSplit,
                color: theme.colors.textPrimary,
                anchor: "start",
                boxWidth: layout.nodeMetrics[i]?.rightBoxW ?? 80,
                boxHeight: Math.max(48, Math.ceil(measureLatexHeightPx(node.yRight, layout.fsSplit, "display") + 6)),
                halo: bgFill,
                nowrap: true,
                mathStyle: "display"
              }
            )
          ] }, `yval-${i}`);
        }),
        intervals.map((iv, i) => {
          if (iv.shadeForbidden || i + 1 >= nodeXs.length) {
            return null;
          }
          const leftNode = nodes[i];
          const rightNode = nodes[i + 1];
          const sx = nodeXs[i] + (layout.nodeMetrics[i]?.rightOverhang ?? 24) + layout.gap;
          const ex = nodeXs[i + 1] - (layout.nodeMetrics[i + 1]?.leftOverhang ?? 24) - layout.gap;
          if (ex <= sx + 10) {
            return null;
          }
          const startPos = inferStartPos(leftNode, iv.trend);
          const endPos = inferEndPos(rightNode, iv.trend);
          const sy = yAnchors[startPos];
          const ey = yAnchors[endPos];
          const arrowProgress = isSeq ? phaseProgress(localFrame, 4.2 + i * 0.75, stepFrames) : frameProgress;
          if (arrowProgress <= 0.01) {
            return null;
          }
          const curX = sx + (ex - sx) * arrowProgress;
          const curY = sy + (ey - sy) * arrowProgress;
          const angle = Math.atan2(ey - sy, ex - sx);
          const headSize = 12;
          const tipLeftX = curX - headSize * Math.cos(angle - Math.PI / 6);
          const tipLeftY = curY - headSize * Math.sin(angle - Math.PI / 6);
          const tipRightX = curX - headSize * Math.cos(angle + Math.PI / 6);
          const tipRightY = curY - headSize * Math.sin(angle + Math.PI / 6);
          const arrowColor = iv.trend === "up" ? theme.colors.accent : iv.trend === "down" ? theme.colors.warning : theme.colors.textSecondary;
          return /* @__PURE__ */ jsxs10("g", { opacity: Math.min(1, arrowProgress * 2), children: [
            /* @__PURE__ */ jsx10(
              "line",
              {
                x1: sx,
                y1: sy,
                x2: curX,
                y2: curY,
                stroke: arrowColor,
                strokeWidth: 3.2,
                strokeLinecap: "round"
              }
            ),
            /* @__PURE__ */ jsx10(
              "polygon",
              {
                points: `${curX},${curY} ${tipLeftX},${tipLeftY} ${tipRightX},${tipRightY}`,
                fill: arrowColor
              }
            )
          ] }, `arrow-${i}`);
        })
      ]
    }
  );
};

// src/libs/math/SignTable.tsx
import { interpolate as interpolate8 } from "remotion";
import { measureLatexHeightPx as measureLatexHeightPx2, measureLatexWidthPx as measureLatexWidthPx2, SvgLatex as SvgLatex9, useSafeFrame as useSafeFrame9, useSvgId as useSvgId5, useVideoTheme as useVideoTheme11 } from "@lib/core";
import { jsx as jsx11, jsxs as jsxs11 } from "react/jsx-runtime";
var resolveMarkAt = (marks, nodeIdx, nodeCount) => {
  if (marks.length === nodeCount) {
    return marks[nodeIdx] ?? "none";
  }
  if (marks.length === Math.max(0, nodeCount - 2)) {
    if (nodeIdx === 0 || nodeIdx === nodeCount - 1) {
      return "none";
    }
    return marks[nodeIdx - 1] ?? "none";
  }
  return marks[nodeIdx] ?? "none";
};
var SignTable = ({
  variableLabel = "x",
  xValues,
  rows,
  highlightRow,
  highlightSigns,
  width = 980,
  headerColWidth = 170,
  rowHeight = 64,
  colorSigns = true,
  delayFrames = 0,
  staggerFrames,
  rowStaggerFrames = 14,
  style
}) => {
  const theme = useVideoTheme11();
  const frame = useSafeFrame9();
  const hatchId = useSvgId5("sign-forbidden");
  const resolvedStagger = staggerFrames ?? rowStaggerFrames;
  const nodeCount = Math.max(1, xValues.length);
  const computeHorizontalLayout = (scale) => {
    const fsMain = Math.round(24 * scale * 10) / 10;
    const fsLabel = Math.round(23 * scale * 10) / 10;
    const gap = Math.max(8, 12 * scale);
    const signWidth = Math.max(18, 24 * scale);
    const maxLabelW = Math.max(
      measureLatexWidthPx2(variableLabel, Math.round(25 * scale * 10) / 10, "display"),
      ...rows.map((r) => measureLatexWidthPx2(r.label, fsLabel, "display"))
    );
    const effHeaderColW = Math.max(headerColWidth, Math.ceil(maxLabelW + 36));
    const availDataW = Math.max(160, width - effHeaderColW);
    const xWidths = xValues.map((v) => measureLatexWidthPx2(v, fsMain, "display"));
    const halfWidths = xWidths.map((w) => Math.max(w / 2, 16));
    const minGaps = [];
    for (let i = 0; i < nodeCount - 1; i++) {
      minGaps.push(halfWidths[i] + gap + signWidth + gap + halfWidths[i + 1]);
    }
    const edgeMargin = Math.max(12, 16 * scale);
    const leftEdge = (halfWidths[0] ?? 16) + edgeMargin;
    const rightEdge = (halfWidths[nodeCount - 1] ?? 16) + edgeMargin;
    const reqWidth = leftEdge + minGaps.reduce((acc, v) => acc + v, 0) + rightEdge;
    return {
      fsMain,
      fsLabel,
      effHeaderColW,
      availDataW,
      xWidths,
      minGaps,
      leftEdge,
      reqWidth
    };
  };
  let hLayout = computeHorizontalLayout(1);
  if (hLayout.reqWidth > hLayout.availDataW) {
    const targetScale = Math.max(0.76, hLayout.availDataW / hLayout.reqWidth);
    hLayout = computeHorizontalLayout(targetScale);
  }
  const effHeaderColWidth = hLayout.effHeaderColW;
  const effectiveDataWidth = Math.max(hLayout.availDataW, Math.ceil(hLayout.reqWidth));
  const effectiveWidth = effHeaderColWidth + effectiveDataWidth;
  const nodeXs = (() => {
    if (nodeCount <= 1) {
      return [effHeaderColWidth + effectiveDataWidth / 2];
    }
    const extra = Math.max(0, effectiveDataWidth - hLayout.reqWidth);
    const perGapExtra = extra / Math.max(1, nodeCount - 1);
    const xs = [effHeaderColWidth + hLayout.leftEdge];
    for (let i = 0; i < hLayout.minGaps.length; i++) {
      xs.push(xs[i] + hLayout.minGaps[i] + perGapExtra);
    }
    return xs;
  })();
  const headerRowHeight = Math.max(
    rowHeight,
    Math.ceil(
      xValues.reduce(
        (m, v) => Math.max(m, measureLatexHeightPx2(v, hLayout.fsMain, "display")),
        measureLatexHeightPx2(variableLabel, hLayout.fsMain, "display")
      ) + 22
    )
  );
  const factorRowHeights = rows.map(
    (r) => Math.max(rowHeight, Math.ceil(measureLatexHeightPx2(r.label, hLayout.fsLabel, "display") + 22))
  );
  const rowTops = [headerRowHeight];
  for (let r = 0; r < factorRowHeights.length; r++) {
    rowTops.push(rowTops[r] + factorRowHeights[r]);
  }
  const totalHeight = rowTops[rowTops.length - 1];
  const headerOpacity = interpolate8(frame - delayFrames, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const resolvedHighlightRow = highlightRow !== void 0 ? highlightRow : highlightSigns ? rows.length - 1 : -1;
  return /* @__PURE__ */ jsxs11(
    "svg",
    {
      width,
      height: totalHeight,
      viewBox: `0 0 ${effectiveWidth} ${totalHeight}`,
      "aria-label": "Sign table",
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        fontFamily: theme.typography.fontFamily,
        ...style
      },
      children: [
        /* @__PURE__ */ jsx11("defs", { children: /* @__PURE__ */ jsx11(
          "pattern",
          {
            id: hatchId,
            width: 10,
            height: 10,
            patternUnits: "userSpaceOnUse",
            patternTransform: "rotate(45)",
            children: /* @__PURE__ */ jsx11(
              "line",
              {
                x1: 0,
                y1: 0,
                x2: 0,
                y2: 10,
                stroke: theme.colors.textMuted,
                strokeWidth: 2,
                strokeOpacity: 0.35
              }
            )
          }
        ) }),
        /* @__PURE__ */ jsxs11("g", { opacity: headerOpacity, children: [
          /* @__PURE__ */ jsx11(
            "rect",
            {
              x: 1,
              y: 1,
              width: effectiveWidth - 2,
              height: totalHeight - 2,
              rx: 8,
              fill: theme.colors.surface,
              stroke: theme.colors.axis,
              strokeWidth: 2
            }
          ),
          /* @__PURE__ */ jsx11(
            SvgLatex9,
            {
              latex: variableLabel,
              x: effHeaderColWidth / 2,
              y: headerRowHeight / 2,
              fontSize: hLayout.fsMain,
              color: theme.colors.textPrimary,
              boxWidth: effHeaderColWidth - 16,
              boxHeight: Math.max(44, headerRowHeight - 12),
              nowrap: true,
              mathStyle: "display"
            }
          ),
          xValues.map((val, i) => /* @__PURE__ */ jsx11(
            SvgLatex9,
            {
              latex: val,
              x: nodeXs[i],
              y: headerRowHeight / 2,
              fontSize: hLayout.fsMain,
              color: theme.colors.textPrimary,
              boxWidth: Math.max(48, Math.ceil((hLayout.xWidths[i] ?? 40) + 12)),
              boxHeight: Math.max(44, headerRowHeight - 12),
              nowrap: true,
              mathStyle: "display"
            },
            `sx-${i}`
          ))
        ] }),
        rows.map((row, rowIdx) => {
          const rowTop = rowTops[rowIdx];
          const curRowHeight = factorRowHeights[rowIdx];
          const rowMid = rowTop + curRowHeight / 2;
          const rowLocal = frame - (delayFrames + (rowIdx + 1) * resolvedStagger);
          const rowProgress = interpolate8(rowLocal, [0, 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          });
          const isHighlightedRow = rowIdx === resolvedHighlightRow;
          return /* @__PURE__ */ jsxs11("g", { opacity: rowProgress, children: [
            isHighlightedRow && /* @__PURE__ */ jsx11(
              "rect",
              {
                x: 2,
                y: rowTop,
                width: effectiveWidth - 4,
                height: curRowHeight - 1,
                fill: theme.colors.surfaceElevated
              }
            ),
            isHighlightedRow && highlightSigns && row.signs.map((s, ivIdx) => {
              if (s !== highlightSigns || ivIdx + 1 >= nodeXs.length) {
                return null;
              }
              const x1 = nodeXs[ivIdx];
              const x2 = nodeXs[ivIdx + 1];
              return /* @__PURE__ */ jsx11(
                "rect",
                {
                  x: x1,
                  y: rowTop + 2,
                  width: x2 - x1,
                  height: curRowHeight - 4,
                  fill: theme.colors.accentSoft
                },
                `sol-${ivIdx}`
              );
            }),
            /* @__PURE__ */ jsx11(
              "line",
              {
                x1: 1,
                y1: rowTop,
                x2: effectiveWidth - 1,
                y2: rowTop,
                stroke: theme.colors.axis,
                strokeWidth: isHighlightedRow ? 2.4 : 1.5
              }
            ),
            /* @__PURE__ */ jsx11(
              SvgLatex9,
              {
                latex: row.label,
                x: effHeaderColWidth / 2,
                y: rowMid,
                fontSize: hLayout.fsLabel,
                color: isHighlightedRow ? theme.colors.accent : theme.colors.textPrimary,
                boxWidth: effHeaderColWidth - 16,
                boxHeight: Math.max(44, curRowHeight - 12),
                nowrap: true,
                mathStyle: "display"
              }
            ),
            xValues.map((_, i) => {
              const mark = resolveMarkAt(row.marks, i, nodeCount);
              const x = nodeXs[i];
              if (mark === "0") {
                return /* @__PURE__ */ jsx11(
                  SvgLatex9,
                  {
                    latex: "0",
                    x,
                    y: rowMid,
                    fontSize: 23,
                    color: theme.colors.textPrimary,
                    boxWidth: 40,
                    boxHeight: 36
                  },
                  `m-${i}`
                );
              }
              if (mark === "double-bar") {
                return /* @__PURE__ */ jsxs11("g", { children: [
                  /* @__PURE__ */ jsx11("line", { x1: x - 3.5, y1: rowTop + 4, x2: x - 3.5, y2: rowTop + curRowHeight - 4, stroke: theme.colors.axis, strokeWidth: 2 }),
                  /* @__PURE__ */ jsx11("line", { x1: x + 3.5, y1: rowTop + 4, x2: x + 3.5, y2: rowTop + curRowHeight - 4, stroke: theme.colors.axis, strokeWidth: 2 })
                ] }, `m-${i}`);
              }
              if (mark === "|") {
                return /* @__PURE__ */ jsx11(
                  "line",
                  {
                    x1: x,
                    y1: rowTop + 4,
                    x2: x,
                    y2: rowTop + curRowHeight - 4,
                    stroke: theme.colors.axis,
                    strokeWidth: 1.5,
                    opacity: 0.75
                  },
                  `m-${i}`
                );
              }
              return null;
            }),
            row.signs.map((s, ivIdx) => {
              if (ivIdx + 1 >= nodeXs.length || s === "none") {
                return null;
              }
              const x1 = nodeXs[ivIdx];
              const x2 = nodeXs[ivIdx + 1];
              if (s === "forbidden") {
                return /* @__PURE__ */ jsx11(
                  "rect",
                  {
                    x: x1 + 5,
                    y: rowTop + 2,
                    width: Math.max(0, x2 - x1 - 10),
                    height: curRowHeight - 4,
                    fill: `url(#${hatchId})`
                  },
                  `s-${ivIdx}`
                );
              }
              const signColor = colorSigns ? s === "+" ? theme.colors.success : theme.colors.danger : theme.colors.textPrimary;
              return /* @__PURE__ */ jsx11(
                SvgLatex9,
                {
                  latex: s,
                  x: (x1 + x2) / 2,
                  y: rowMid,
                  fontSize: 26,
                  color: signColor,
                  boxWidth: 48,
                  boxHeight: 40
                },
                `s-${ivIdx}`
              );
            })
          ] }, `row-${rowIdx}`);
        }),
        /* @__PURE__ */ jsx11(
          "line",
          {
            x1: effHeaderColWidth,
            y1: 1,
            x2: effHeaderColWidth,
            y2: totalHeight - 1,
            stroke: theme.colors.axis,
            strokeWidth: 2,
            opacity: headerOpacity
          }
        )
      ]
    }
  );
};

// src/libs/math/NumberLine.tsx
import { interpolate as interpolate9 } from "remotion";
import { mapDomainToSvg as mapDomainToSvg2, SvgLatex as SvgLatex10, useSafeFrame as useSafeFrame10, useSvgId as useSvgId6, useVideoTheme as useVideoTheme12 } from "@lib/core";
import { Fragment as Fragment4, jsx as jsx12, jsxs as jsxs12 } from "react/jsx-runtime";
var isClosedBracket = (b) => {
  return b === "[" || b === "]" || b === "closed";
};
var renderVnBracketPath = (x, y, side, closed, color) => {
  const halfH = 17;
  const arm = 8;
  if (closed) {
    const dir = side === "left" ? 1 : -1;
    const d2 = `M ${x + dir * arm} ${y - halfH} L ${x} ${y - halfH} L ${x} ${y + halfH} L ${x + dir * arm} ${y + halfH}`;
    return /* @__PURE__ */ jsx12("path", { d: d2, fill: "none", stroke: color, strokeWidth: 3.5, strokeLinecap: "round", strokeLinejoin: "round" });
  }
  const curveCtrl = side === "left" ? -10 : 10;
  const endOffset = side === "left" ? 5 : -5;
  const d = `M ${x + endOffset} ${y - halfH} Q ${x + curveCtrl} ${y} ${x + endOffset} ${y + halfH}`;
  return /* @__PURE__ */ jsx12("path", { d, fill: "none", stroke: color, strokeWidth: 3.5, strokeLinecap: "round" });
};
var NumberLine = ({
  domain: domainProp,
  ticks: ticksProp,
  intervals: intervalsProp,
  intervalSet,
  bracketStyle = "vn",
  axisLabel,
  width = 960,
  height = 200,
  delayFrames = 0,
  staggerFrames = 14,
  style
}) => {
  const theme = useVideoTheme12();
  const frame = useSafeFrame10();
  const hatchId = useSvgId6("numline-exclude");
  const intervals = intervalsProp ?? (intervalSet ? intervalSet.intervals.map((iv) => ({
    from: iv.start === -Infinity ? "-inf" : iv.start,
    to: iv.end === Infinity ? "+inf" : iv.end,
    leftBracket: iv.leftClosed !== void 0 ? iv.leftClosed ? "[" : "(" : iv.startOpen ? "(" : "[",
    rightBracket: iv.rightClosed !== void 0 ? iv.rightClosed ? "]" : ")" : iv.endOpen ? ")" : "]"
  })) : []);
  const finitePoints = Array.from(
    new Set(
      intervals.flatMap((iv) => [iv.from, iv.to]).filter((v) => typeof v === "number" && Number.isFinite(v))
    )
  ).sort((a, b) => a - b);
  const ticks = ticksProp ?? finitePoints.map((v) => ({
    value: v,
    latex: String(Object.is(Number(v.toFixed(3)), -0) ? 0 : Number(v.toFixed(3)))
  }));
  const domain = domainProp ?? (finitePoints.length >= 2 ? [
    finitePoints[0] - Math.max(1, (finitePoints[finitePoints.length - 1] - finitePoints[0]) * 0.25),
    finitePoints[finitePoints.length - 1] + Math.max(1, (finitePoints[finitePoints.length - 1] - finitePoints[0]) * 0.25)
  ] : finitePoints.length === 1 ? [finitePoints[0] - 4, finitePoints[0] + 4] : [-5, 5]);
  const padLeft = 56;
  const padRight = 72;
  const axisLeft = padLeft;
  const axisRight = width - padRight;
  const axisY = Math.round(height * 0.52);
  const toSvgX = (val) => mapDomainToSvg2(val, domain, [axisLeft, axisRight]);
  const baseProgress = interpolate9(frame - delayFrames, [0, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const currentAxisEnd = axisLeft + (axisRight - axisLeft) * baseProgress;
  const arrowLen = 12;
  const arrowHalf = 5.5;
  return /* @__PURE__ */ jsxs12(
    "svg",
    {
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      "aria-label": "Number line",
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        fontFamily: theme.typography.fontFamily,
        ...style
      },
      children: [
        /* @__PURE__ */ jsx12("defs", { children: /* @__PURE__ */ jsx12(
          "pattern",
          {
            id: hatchId,
            width: 12,
            height: 12,
            patternUnits: "userSpaceOnUse",
            patternTransform: "rotate(28)",
            children: /* @__PURE__ */ jsx12(
              "line",
              {
                x1: 0,
                y1: 0,
                x2: 0,
                y2: 12,
                stroke: theme.colors.danger,
                strokeWidth: 2.5,
                strokeOpacity: 0.65
              }
            )
          }
        ) }),
        /* @__PURE__ */ jsx12(
          "line",
          {
            x1: axisLeft,
            y1: axisY,
            x2: currentAxisEnd,
            y2: axisY,
            stroke: theme.colors.axis,
            strokeWidth: 3,
            strokeLinecap: "round"
          }
        ),
        baseProgress > 0.85 && /* @__PURE__ */ jsx12(
          "polygon",
          {
            points: `${axisRight + 5},${axisY} ${axisRight - arrowLen + 2},${axisY - arrowHalf} ${axisRight - arrowLen + 2},${axisY + arrowHalf}`,
            fill: theme.colors.axis,
            opacity: interpolate9(baseProgress, [0.85, 1], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp"
            })
          }
        ),
        axisLabel && /* @__PURE__ */ jsx12(
          SvgLatex10,
          {
            latex: axisLabel,
            x: axisRight + 22,
            y: axisY,
            fontSize: 24,
            color: theme.colors.textMuted,
            anchor: "start",
            opacity: baseProgress,
            boxWidth: 64,
            boxHeight: 36
          }
        ),
        intervals.map((iv, idx) => {
          const ivLocal = frame - (delayFrames + 8 + idx * staggerFrames);
          const p = interpolate9(ivLocal, [0, 18], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          });
          if (p <= 0.01) {
            return null;
          }
          const x1 = iv.from === "-inf" ? axisLeft : toSvgX(iv.from);
          const x2 = iv.to === "+inf" ? axisRight - 8 : toSvgX(iv.to);
          const spanStart = Math.min(x1, x2);
          const spanEnd = Math.max(x1, x2);
          const curEnd = spanStart + (spanEnd - spanStart) * p;
          const color = iv.color ?? theme.colors.accent;
          const isExclude = iv.mode === "exclude";
          const leftClosed = isClosedBracket(iv.leftBracket ?? "(");
          const rightClosed = isClosedBracket(iv.rightBracket ?? ")");
          return /* @__PURE__ */ jsxs12("g", { opacity: Math.min(1, p * 2), children: [
            isExclude ? /* @__PURE__ */ jsx12(
              "rect",
              {
                x: spanStart,
                y: axisY - 12,
                width: Math.max(0, curEnd - spanStart),
                height: 24,
                fill: `url(#${hatchId})`
              }
            ) : /* @__PURE__ */ jsxs12(Fragment4, { children: [
              /* @__PURE__ */ jsx12(
                "rect",
                {
                  x: spanStart,
                  y: axisY - 8,
                  width: Math.max(0, curEnd - spanStart),
                  height: 16,
                  rx: 4,
                  fill: color,
                  opacity: 0.22
                }
              ),
              /* @__PURE__ */ jsx12(
                "line",
                {
                  x1: spanStart,
                  y1: axisY,
                  x2: curEnd,
                  y2: axisY,
                  stroke: color,
                  strokeWidth: 6,
                  strokeLinecap: "round"
                }
              )
            ] }),
            iv.from !== "-inf" && (bracketStyle === "vn" ? renderVnBracketPath(x1, axisY, "left", leftClosed, isExclude ? theme.colors.axis : color) : /* @__PURE__ */ jsx12(
              "circle",
              {
                cx: x1,
                cy: axisY,
                r: 7,
                fill: leftClosed ? color : theme.colors.background,
                stroke: color,
                strokeWidth: 3
              }
            )),
            iv.to !== "+inf" && p > 0.9 && (bracketStyle === "vn" ? renderVnBracketPath(x2, axisY, "right", rightClosed, isExclude ? theme.colors.axis : color) : /* @__PURE__ */ jsx12(
              "circle",
              {
                cx: x2,
                cy: axisY,
                r: 7,
                fill: rightClosed ? color : theme.colors.background,
                stroke: color,
                strokeWidth: 3
              }
            )),
            iv.label && /* @__PURE__ */ jsx12(
              SvgLatex10,
              {
                latex: iv.label,
                x: (spanStart + spanEnd) / 2,
                y: axisY - 40,
                fontSize: 22,
                color: isExclude ? theme.colors.danger : color,
                opacity: p,
                boxWidth: 160,
                boxHeight: 40
              }
            )
          ] }, `iv-${idx}`);
        }),
        ticks.map((tick, idx) => {
          const tx = toSvgX(tick.value);
          return /* @__PURE__ */ jsxs12("g", { opacity: baseProgress, children: [
            /* @__PURE__ */ jsx12(
              "line",
              {
                x1: tx,
                y1: axisY - 9,
                x2: tx,
                y2: axisY + 9,
                stroke: theme.colors.axis,
                strokeWidth: 2.5
              }
            ),
            /* @__PURE__ */ jsx12(
              SvgLatex10,
              {
                latex: tick.latex,
                x: tx,
                y: axisY + 38,
                fontSize: 23,
                color: theme.colors.textPrimary,
                anchor: "center",
                boxWidth: 90,
                boxHeight: 40,
                halo: true
              }
            )
          ] }, `nt-${idx}`);
        })
      ]
    }
  );
};

// src/libs/math/StepDerivation.tsx
import React6 from "react";
import { interpolate as interpolate10, spring as spring3 } from "remotion";
import { Latex as Latex2, useSafeFrame as useSafeFrame11, useSafeVideoConfig as useSafeVideoConfig3, useVideoTheme as useVideoTheme13 } from "@lib/core";
import { jsx as jsx13, jsxs as jsxs13 } from "react/jsx-runtime";
var StepDerivation = ({
  steps,
  alignRelations = true,
  focusMode = "active-bright",
  inactiveOpacity = 0.45,
  fontSize = 32,
  staggerFrames,
  stepStaggerFrames = 24,
  width = "100%",
  style
}) => {
  const theme = useVideoTheme13();
  const frame = useSafeFrame11();
  const { fps } = useSafeVideoConfig3();
  const resolvedStagger = staggerFrames ?? stepStaggerFrames;
  const resolvedDelays = steps.map((step, idx) => step.delayFrames ?? idx * resolvedStagger);
  let activeIdx = -1;
  for (let i = 0; i < resolvedDelays.length; i++) {
    if (frame >= resolvedDelays[i]) {
      activeIdx = i;
    }
  }
  const containerStyle = {
    width,
    display: "flex",
    flexDirection: "column",
    gap: 14,
    fontFamily: theme.typography.fontFamily,
    ...style
  };
  return /* @__PURE__ */ jsx13("div", { style: containerStyle, children: /* @__PURE__ */ jsx13(
    "div",
    {
      style: {
        display: alignRelations ? "grid" : "flex",
        flexDirection: alignRelations ? void 0 : "column",
        gridTemplateColumns: alignRelations ? "auto auto minmax(0, auto) minmax(0, 1fr)" : void 0,
        rowGap: 16,
        columnGap: 14,
        alignItems: "center"
      },
      children: steps.map((step, idx) => {
        const stepDelay = resolvedDelays[idx];
        const localFrame = frame - stepDelay;
        const enterOpacity = interpolate10(localFrame, [0, 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp"
        });
        const slideProgress = spring3({
          frame: Math.max(0, localFrame),
          fps,
          config: { damping: 20, stiffness: 130 }
        });
        const translateY = (1 - slideProgress) * 14;
        const isActiveOrResult = focusMode === "all" || idx === activeIdx || step.accent === "result";
        const focusMultiplier = localFrame < 0 ? 0 : isActiveOrResult ? 1 : inactiveOpacity;
        const finalOpacity = enterOpacity * focusMultiplier;
        const isHighlight = step.accent === "highlight";
        const isResult = step.accent === "result";
        const mathColor = isResult ? theme.colors.accent : isHighlight ? theme.colors.warning : theme.colors.textPrimary;
        const resultPillStyle = isResult ? {
          padding: "8px 16px",
          borderRadius: 10,
          border: `2px solid ${theme.colors.accent}`,
          backgroundColor: theme.colors.surface
        } : isHighlight ? {
          padding: "6px 12px",
          borderRadius: 8,
          backgroundColor: theme.colors.accentSoft
        } : {};
        const rowTransform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
        const noteElement = (step.note || step.noteMath) && /* @__PURE__ */ jsxs13(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 8,
              paddingLeft: 14,
              borderLeft: `2px solid ${isActiveOrResult ? theme.colors.accent : theme.colors.border}`,
              fontSize: Math.max(18, Math.round(fontSize * 0.62)),
              fontWeight: 500,
              color: isActiveOrResult ? theme.colors.textSecondary : theme.colors.textMuted,
              lineHeight: 1.35,
              opacity: finalOpacity,
              transform: rowTransform
            },
            children: [
              step.note && /* @__PURE__ */ jsx13("span", { children: step.note }),
              step.noteMath && /* @__PURE__ */ jsx13(
                Latex2,
                {
                  latex: step.noteMath,
                  fontSize: Math.max(18, Math.round(fontSize * 0.62)),
                  color: theme.colors.accent
                }
              )
            ]
          }
        );
        if (!alignRelations) {
          const combinedLatex = [step.left, step.relation, step.right].filter(Boolean).join(" ");
          return /* @__PURE__ */ jsxs13(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 20,
                opacity: finalOpacity,
                transform: rowTransform
              },
              children: [
                /* @__PURE__ */ jsx13("div", { style: resultPillStyle, children: /* @__PURE__ */ jsx13(Latex2, { latex: combinedLatex, fontSize, color: mathColor }) }),
                noteElement
              ]
            },
            step.id
          );
        }
        return /* @__PURE__ */ jsxs13(React6.Fragment, { children: [
          /* @__PURE__ */ jsx13(
            "div",
            {
              style: {
                justifySelf: "end",
                opacity: finalOpacity,
                transform: rowTransform
              },
              children: step.left ? /* @__PURE__ */ jsx13(Latex2, { latex: step.left, fontSize, color: mathColor }) : null
            }
          ),
          /* @__PURE__ */ jsx13(
            "div",
            {
              style: {
                justifySelf: "center",
                opacity: finalOpacity,
                transform: rowTransform
              },
              children: step.relation ? /* @__PURE__ */ jsx13(Latex2, { latex: step.relation, fontSize, color: mathColor }) : null
            }
          ),
          /* @__PURE__ */ jsx13(
            "div",
            {
              style: {
                justifySelf: "start",
                opacity: finalOpacity,
                transform: rowTransform,
                ...resultPillStyle
              },
              children: /* @__PURE__ */ jsx13(Latex2, { latex: step.right, fontSize, color: mathColor })
            }
          ),
          noteElement ?? /* @__PURE__ */ jsx13("div", {})
        ] }, step.id);
      })
    }
  ) });
};

// src/libs/math/GeometryContext.tsx
import { createContext as createContext2, useContext as useContext2 } from "react";
function normalizeGeoPoint(pt) {
  if (Array.isArray(pt)) {
    return [pt[0], pt[1]];
  }
  const obj = pt;
  return [obj.x, obj.y];
}
function computeGeoDomains(entities, options = {}) {
  const paddingRatio = options.paddingRatio ?? 0.15;
  const minSpan = options.minSpan ?? 2;
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  const expandPoint = (x, y) => {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  };
  const visit = (item) => {
    if (item == null) return;
    if (Array.isArray(item)) {
      if (item.length >= 2 && typeof item[0] === "number" && typeof item[1] === "number") {
        expandPoint(item[0], item[1]);
      } else {
        for (const sub of item) {
          visit(sub);
        }
      }
      return;
    }
    if (typeof item === "object") {
      if ("center" in item && "radius" in item && typeof item.radius === "number") {
        const [cx2, cy2] = normalizeGeoPoint(item.center);
        const r = Math.abs(item.radius);
        expandPoint(cx2 - r, cy2 - r);
        expandPoint(cx2 + r, cy2 + r);
        return;
      }
      if ("center" in item && "a" in item && typeof item.a === "number") {
        const [cx2, cy2] = normalizeGeoPoint(item.center);
        const rx = Math.abs(item.a);
        const ry = Math.abs(item.b ?? item.a);
        expandPoint(cx2 - rx, cy2 - ry);
        expandPoint(cx2 + rx, cy2 + ry);
        return;
      }
      if ("vertices" in item && Array.isArray(item.vertices)) {
        for (const v of item.vertices) {
          const [vx, vy] = normalizeGeoPoint(v);
          expandPoint(vx, vy);
        }
        return;
      }
      if ("p1" in item && "p2" in item) {
        const [x1, y1] = normalizeGeoPoint(item.p1);
        const [x2, y2] = normalizeGeoPoint(item.p2);
        expandPoint(x1, y1);
        expandPoint(x2, y2);
        return;
      }
      if ("dx" in item && "dy" in item && typeof item.dx === "number" && typeof item.dy === "number") {
        const [ox, oy] = item.origin ? normalizeGeoPoint(item.origin) : [0, 0];
        expandPoint(ox, oy);
        expandPoint(ox + item.dx, oy + item.dy);
        return;
      }
      if ("x" in item && "y" in item) {
        expandPoint(item.x, item.y);
      }
    }
  };
  for (const entity of entities) {
    visit(entity);
  }
  if (!Number.isFinite(minX) || !Number.isFinite(minY)) {
    return { xDomain: [-5, 5], yDomain: [-4, 4] };
  }
  const rawSpanX = maxX - minX;
  const rawSpanY = maxY - minY;
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const spanX = Math.max(minSpan, rawSpanX);
  const spanY = Math.max(minSpan, rawSpanY);
  const padX = spanX * paddingRatio;
  const padY = spanY * paddingRatio;
  return {
    xDomain: [cx - spanX / 2 - padX, cx + spanX / 2 + padX],
    yDomain: [cy - spanY / 2 - padY, cy + spanY / 2 + padY]
  };
}
var GeometryContext = createContext2(null);
var useGeometryCanvas = () => {
  const ctx = useContext2(GeometryContext);
  if (!ctx) {
    throw new Error("useGeometryCanvas must be used inside <GeometryCanvas>.");
  }
  return ctx;
};

// src/libs/math/GeometryCanvas.tsx
import { useMemo as useMemo5 } from "react";
import { mapDomainToSvg as mapDomainToSvg3, niceTickValues as niceTickValues2, SvgLatex as SvgLatex11, useSvgId as useSvgId7, useVideoTheme as useVideoTheme14 } from "@lib/core";
import { jsx as jsx14, jsxs as jsxs14 } from "react/jsx-runtime";
var GeometryCanvas = ({
  children,
  xDomain,
  yDomain,
  entities,
  paddingRatio = 0.15,
  width = 860,
  height = 700,
  padding,
  showGrid = false,
  showAxes = false,
  clipPlot = false,
  ariaLabel = "Euclidean geometry canvas",
  style
}) => {
  const theme = useVideoTheme14();
  const clipId = useSvgId7("geo-clip");
  const padLeft = padding?.left ?? 48;
  const padRight = padding?.right ?? 48;
  const padTop = padding?.top ?? 48;
  const padBottom = padding?.bottom ?? 48;
  const { resolvedXDomain, resolvedYDomain } = useMemo5(() => {
    if (xDomain && yDomain) {
      return { resolvedXDomain: xDomain, resolvedYDomain: yDomain };
    }
    const auto = computeGeoDomains(entities ?? [], { paddingRatio });
    return {
      resolvedXDomain: xDomain ?? auto.xDomain,
      resolvedYDomain: yDomain ?? auto.yDomain
    };
  }, [xDomain, yDomain, entities, paddingRatio]);
  const { plotBounds, pxPerUnit } = useMemo5(() => {
    const availW = Math.max(40, width - padLeft - padRight);
    const availH = Math.max(40, height - padTop - padBottom);
    const xSpan = Math.max(1e-6, Math.abs(resolvedXDomain[1] - resolvedXDomain[0]));
    const ySpan = Math.max(1e-6, Math.abs(resolvedYDomain[1] - resolvedYDomain[0]));
    const unitScale = Math.min(availW / xSpan, availH / ySpan);
    const usedW = xSpan * unitScale;
    const usedH = ySpan * unitScale;
    const ox = padLeft + (availW - usedW) / 2;
    const oy = padTop + (availH - usedH) / 2;
    return {
      pxPerUnit: unitScale,
      plotBounds: {
        left: ox,
        right: ox + usedW,
        top: oy,
        bottom: oy + usedH
      }
    };
  }, [width, height, padLeft, padRight, padTop, padBottom, resolvedXDomain, resolvedYDomain]);
  const contextValue = useMemo5(() => {
    const toSvgX2 = (x) => mapDomainToSvg3(x, resolvedXDomain, [plotBounds.left, plotBounds.right]);
    const toSvgY2 = (y) => mapDomainToSvg3(y, resolvedYDomain, [plotBounds.bottom, plotBounds.top]);
    return {
      xDomain: resolvedXDomain,
      yDomain: resolvedYDomain,
      viewBoxWidth: width,
      viewBoxHeight: height,
      pxPerUnit,
      plotBounds,
      toSvgX: toSvgX2,
      toSvgY: toSvgY2
    };
  }, [resolvedXDomain, resolvedYDomain, width, height, pxPerUnit, plotBounds]);
  const { toSvgX, toSvgY } = contextValue;
  const xTicks = useMemo5(() => showGrid ? niceTickValues2(resolvedXDomain, 7) : [], [showGrid, resolvedXDomain]);
  const yTicks = useMemo5(() => showGrid ? niceTickValues2(resolvedYDomain, 7) : [], [showGrid, resolvedYDomain]);
  const originSvgX = Math.min(plotBounds.right, Math.max(plotBounds.left, toSvgX(0)));
  const originSvgY = Math.min(plotBounds.bottom, Math.max(plotBounds.top, toSvgY(0)));
  return /* @__PURE__ */ jsx14(GeometryContext.Provider, { value: contextValue, children: /* @__PURE__ */ jsxs14(
    "svg",
    {
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      "aria-label": ariaLabel,
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        fontFamily: theme.typography.fontFamily,
        ...style
      },
      children: [
        /* @__PURE__ */ jsx14("defs", { children: /* @__PURE__ */ jsx14("clipPath", { id: clipId, children: /* @__PURE__ */ jsx14(
          "rect",
          {
            x: plotBounds.left,
            y: plotBounds.top,
            width: Math.max(0, plotBounds.right - plotBounds.left),
            height: Math.max(0, plotBounds.bottom - plotBounds.top)
          }
        ) }) }),
        showGrid && xTicks.map((tx) => /* @__PURE__ */ jsx14(
          "line",
          {
            x1: toSvgX(tx),
            y1: plotBounds.top,
            x2: toSvgX(tx),
            y2: plotBounds.bottom,
            stroke: theme.colors.grid,
            strokeWidth: 1.5
          },
          `ggx-${tx}`
        )),
        showGrid && yTicks.map((ty) => /* @__PURE__ */ jsx14(
          "line",
          {
            x1: plotBounds.left,
            y1: toSvgY(ty),
            x2: plotBounds.right,
            y2: toSvgY(ty),
            stroke: theme.colors.grid,
            strokeWidth: 1.5
          },
          `ggy-${ty}`
        )),
        showAxes && /* @__PURE__ */ jsxs14("g", { opacity: 0.65, children: [
          /* @__PURE__ */ jsx14(
            "line",
            {
              x1: plotBounds.left,
              y1: originSvgY,
              x2: plotBounds.right,
              y2: originSvgY,
              stroke: theme.colors.axis,
              strokeWidth: 2
            }
          ),
          /* @__PURE__ */ jsx14(
            "line",
            {
              x1: originSvgX,
              y1: plotBounds.bottom,
              x2: originSvgX,
              y2: plotBounds.top,
              stroke: theme.colors.axis,
              strokeWidth: 2
            }
          ),
          /* @__PURE__ */ jsx14(SvgLatex11, { latex: "x", x: plotBounds.right + 12, y: originSvgY, fontSize: 20, color: theme.colors.textMuted, anchor: "start" }),
          /* @__PURE__ */ jsx14(SvgLatex11, { latex: "y", x: originSvgX, y: plotBounds.top - 18, fontSize: 20, color: theme.colors.textMuted, anchor: "center" })
        ] }),
        clipPlot ? /* @__PURE__ */ jsx14("g", { clipPath: `url(#${clipId})`, children }) : children
      ]
    }
  ) });
};

// src/libs/math/GeoPoint.tsx
import { spring as spring4 } from "remotion";
import { SvgLatex as SvgLatex12, useSafeFrame as useSafeFrame12, useSafeVideoConfig as useSafeVideoConfig4, useVideoTheme as useVideoTheme15 } from "@lib/core";
import { jsx as jsx15, jsxs as jsxs15 } from "react/jsx-runtime";
var GeoPoint = ({
  at,
  label,
  labelAngleDeg = 45,
  labelDistance = 26,
  color,
  radius = 6,
  filled = true,
  delayFrames = 0
}) => {
  const theme = useVideoTheme15();
  const resolvedColor = color ?? theme.colors.textPrimary;
  const frame = useSafeFrame12();
  const { fps } = useSafeVideoConfig4();
  const { toSvgX, toSvgY } = useGeometryCanvas();
  const localFrame = Math.max(0, frame - delayFrames);
  const pop = spring4({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 160 }
  });
  if (frame < delayFrames) {
    return null;
  }
  const [px, py] = normalizeGeoPoint(at);
  const sx = toSvgX(px);
  const sy = toSvgY(py);
  const rad = labelAngleDeg * Math.PI / 180;
  const lx = sx + Math.cos(rad) * labelDistance;
  const ly = sy - Math.sin(rad) * labelDistance;
  return /* @__PURE__ */ jsxs15("g", { children: [
    /* @__PURE__ */ jsx15(
      "circle",
      {
        cx: sx,
        cy: sy,
        r: radius * pop,
        fill: filled ? resolvedColor : theme.colors.background,
        stroke: resolvedColor,
        strokeWidth: 2.5
      }
    ),
    label && /* @__PURE__ */ jsx15(
      SvgLatex12,
      {
        latex: label,
        x: lx,
        y: ly,
        fontSize: 24,
        color: resolvedColor,
        anchor: "center",
        opacity: pop,
        halo: true
      }
    )
  ] });
};

// src/libs/math/GeoSegment.tsx
import { interpolate as interpolate11 } from "remotion";
import { SvgLatex as SvgLatex13, useSafeFrame as useSafeFrame13, useVideoTheme as useVideoTheme16 } from "@lib/core";
import { jsx as jsx16, jsxs as jsxs16 } from "react/jsx-runtime";
var GeoSegment = ({
  from,
  to,
  line,
  dashed = false,
  strokeDasharray = "9 7",
  equalMarks,
  color,
  strokeWidth = 3.2,
  label,
  labelOffset = 22,
  delayFrames = 0,
  durationFrames = 24
}) => {
  const theme = useVideoTheme16();
  const resolvedColor = color ?? theme.colors.textPrimary;
  const frame = useSafeFrame13();
  const { toSvgX, toSvgY } = useGeometryCanvas();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate11(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const resolvedFrom = from ?? line?.p1;
  const resolvedTo = to ?? line?.p2;
  if (progress <= 0.01 || !resolvedFrom || !resolvedTo) {
    return null;
  }
  const [fx, fy] = normalizeGeoPoint(resolvedFrom);
  const [txRaw, tyRaw] = normalizeGeoPoint(resolvedTo);
  const x1 = toSvgX(fx);
  const y1 = toSvgY(fy);
  const x2 = toSvgX(txRaw);
  const y2 = toSvgY(tyRaw);
  const cx = x1 + (x2 - x1) * progress;
  const cy = y1 + (y2 - y1) * progress;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const tx = dx / len;
  const ty = dy / len;
  const nx = -ty;
  const ny = tx;
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;
  const renderEqualTicks = () => {
    if (!equalMarks || progress < 0.75) {
      return null;
    }
    const tickOp = interpolate11(progress, [0.75, 1], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp"
    });
    const halfTick = 7;
    const spacing = 7;
    const offsets = [];
    for (let i = 0; i < equalMarks; i++) {
      offsets.push((i - (equalMarks - 1) / 2) * spacing);
    }
    return /* @__PURE__ */ jsx16("g", { opacity: tickOp, children: offsets.map((off, idx) => {
      const px = midX + tx * off;
      const py = midY + ty * off;
      return /* @__PURE__ */ jsx16(
        "line",
        {
          x1: px - nx * halfTick,
          y1: py - ny * halfTick,
          x2: px + nx * halfTick,
          y2: py + ny * halfTick,
          stroke: resolvedColor,
          strokeWidth: 2.5,
          strokeLinecap: "round"
        },
        idx
      );
    }) });
  };
  return /* @__PURE__ */ jsxs16("g", { children: [
    /* @__PURE__ */ jsx16(
      "line",
      {
        x1,
        y1,
        x2: cx,
        y2: cy,
        stroke: resolvedColor,
        strokeWidth,
        strokeLinecap: "round",
        strokeDasharray: dashed ? strokeDasharray : void 0
      }
    ),
    renderEqualTicks(),
    label && /* @__PURE__ */ jsx16(
      SvgLatex13,
      {
        latex: label,
        x: midX + nx * labelOffset,
        y: midY + ny * labelOffset,
        fontSize: 22,
        color: resolvedColor,
        opacity: progress,
        halo: true
      }
    )
  ] });
};

// src/libs/math/GeoLine.tsx
import { interpolate as interpolate12 } from "remotion";
import { clipLineToBox as clipLineToBox3, SvgLatex as SvgLatex14, useSafeFrame as useSafeFrame14, useVideoTheme as useVideoTheme17 } from "@lib/core";
import { jsx as jsx17, jsxs as jsxs17 } from "react/jsx-runtime";
var GeoLine = ({
  through,
  line,
  mode = "line",
  dashed = false,
  strokeDasharray = "9 7",
  color,
  strokeWidth = 2.5,
  label,
  delayFrames = 0,
  durationFrames = 24
}) => {
  const theme = useVideoTheme17();
  const resolvedColor = color ?? theme.colors.accent;
  const frame = useSafeFrame14();
  const { plotBounds, toSvgX, toSvgY } = useGeometryCanvas();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate12(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const ptA = through?.[0] ?? line?.p1;
  const ptB = through?.[1] ?? line?.p2;
  if (progress <= 0.01 || !ptA || !ptB) {
    return null;
  }
  const [ax, ay] = normalizeGeoPoint(ptA);
  const [bx, by] = normalizeGeoPoint(ptB);
  const p1 = { x: toSvgX(ax), y: toSvgY(ay) };
  const p2 = { x: toSvgX(bx), y: toSvgY(by) };
  const clipped = line?.segment ? [p1, p2] : clipLineToBox3(p1, p2, plotBounds, mode === "ray");
  if (!clipped) {
    return null;
  }
  const [start, end] = clipped;
  const curX = start.x + (end.x - start.x) * progress;
  const curY = start.y + (end.y - start.y) * progress;
  return /* @__PURE__ */ jsxs17("g", { children: [
    /* @__PURE__ */ jsx17(
      "line",
      {
        x1: start.x,
        y1: start.y,
        x2: curX,
        y2: curY,
        stroke: resolvedColor,
        strokeWidth,
        strokeDasharray: dashed ? strokeDasharray : void 0,
        strokeLinecap: "round"
      }
    ),
    label && /* @__PURE__ */ jsx17(
      SvgLatex14,
      {
        latex: label,
        x: start.x + (end.x - start.x) * 0.85,
        y: start.y + (end.y - start.y) * 0.85 - 18,
        fontSize: 22,
        color: resolvedColor,
        opacity: progress,
        halo: true
      }
    )
  ] });
};

// src/libs/math/GeoPolygon.tsx
import { useMemo as useMemo6 } from "react";
import { interpolate as interpolate13 } from "remotion";
import { computePolylineLength as computePolylineLength2, useSafeFrame as useSafeFrame15, useVideoTheme as useVideoTheme18 } from "@lib/core";
import { jsx as jsx18, jsxs as jsxs18 } from "react/jsx-runtime";
var GeoPolygon = ({
  points,
  triangle,
  fill,
  showFill = true,
  stroke,
  strokeWidth = 3.2,
  delayFrames = 0,
  durationFrames = 32
}) => {
  const theme = useVideoTheme18();
  const resolvedStroke = stroke ?? theme.colors.textPrimary;
  const resolvedFill = fill ?? theme.colors.accentSoft;
  const frame = useSafeFrame15();
  const { toSvgX, toSvgY } = useGeometryCanvas();
  const resolvedPoints = points ?? triangle?.vertices ?? [];
  const { pathData, perimeter } = useMemo6(() => {
    if (resolvedPoints.length < 2) {
      return { pathData: "", perimeter: 0 };
    }
    const svgPts = resolvedPoints.map((pt) => {
      const [x, y] = normalizeGeoPoint(pt);
      return { x: toSvgX(x), y: toSvgY(y) };
    });
    const closedPts = [...svgPts, svgPts[0]];
    const d = svgPts.map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`).join(" ") + " Z";
    return {
      pathData: d,
      perimeter: computePolylineLength2(closedPts)
    };
  }, [resolvedPoints, toSvgX, toSvgY]);
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate13(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  if (!pathData || progress <= 0.01) {
    return null;
  }
  const fillOpacity = showFill ? interpolate13(progress, [0.55, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : 0;
  return /* @__PURE__ */ jsxs18("g", { children: [
    showFill && /* @__PURE__ */ jsx18("path", { d: pathData, fill: resolvedFill, stroke: "none", opacity: fillOpacity }),
    /* @__PURE__ */ jsx18(
      "path",
      {
        d: pathData,
        fill: "none",
        stroke: resolvedStroke,
        strokeWidth,
        strokeLinejoin: "round",
        strokeLinecap: "round",
        strokeDasharray: perimeter,
        strokeDashoffset: perimeter * (1 - progress)
      }
    )
  ] });
};

// src/libs/math/GeoCircle.tsx
import { useMemo as useMemo7 } from "react";
import { interpolate as interpolate14 } from "remotion";
import { computePolylineLength as computePolylineLength3, SvgLatex as SvgLatex15, useSafeFrame as useSafeFrame16, useVideoTheme as useVideoTheme19 } from "@lib/core";
import { jsx as jsx19, jsxs as jsxs19 } from "react/jsx-runtime";
var GeoCircle = ({
  center,
  radius,
  circle,
  startAngleDeg = 0,
  endAngleDeg = 360,
  startAngleRad,
  endAngleRad,
  anticlockwise,
  dashed = false,
  strokeDasharray = "9 7",
  showCenter = false,
  stroke,
  fill = "none",
  strokeWidth = 3,
  label,
  delayFrames = 0,
  durationFrames = 36
}) => {
  const theme = useVideoTheme19();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const frame = useSafeFrame16();
  const { pxPerUnit, toSvgX, toSvgY } = useGeometryCanvas();
  const resolvedCenter = center ?? circle?.center ?? [0, 0];
  const resolvedRadius = radius ?? circle?.radius ?? 1;
  const [centerX, centerY] = normalizeGeoPoint(resolvedCenter);
  const cx = toSvgX(centerX);
  const cy = toSvgY(centerY);
  const rPx = Math.max(1, resolvedRadius * pxPerUnit);
  const effStartRad = startAngleRad ?? circle?.startAngle;
  const effEndRad = endAngleRad ?? circle?.endAngle;
  const effAnti = anticlockwise ?? circle?.anticlockwise;
  let resolvedStartDeg = effStartRad !== void 0 ? effStartRad * 180 / Math.PI : startAngleDeg;
  let resolvedEndDeg = effEndRad !== void 0 ? effEndRad * 180 / Math.PI : endAngleDeg;
  if (effStartRad !== void 0 && effEndRad !== void 0 && effAnti === false && resolvedEndDeg > resolvedStartDeg) {
    resolvedEndDeg -= 360;
  } else if (effStartRad !== void 0 && effEndRad !== void 0 && effAnti === true && resolvedEndDeg < resolvedStartDeg) {
    resolvedEndDeg += 360;
  }
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate14(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const { points, fullPath, arcLength } = useMemo7(() => {
    const steps = 96;
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const deg = resolvedStartDeg + (resolvedEndDeg - resolvedStartDeg) * i / steps;
      const rad = deg * Math.PI / 180;
      pts.push({
        x: cx + rPx * Math.cos(rad),
        y: cy - rPx * Math.sin(rad)
      });
    }
    const d = pts.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");
    return {
      points: pts,
      fullPath: d,
      arcLength: computePolylineLength3(pts)
    };
  }, [cx, cy, rPx, resolvedStartDeg, resolvedEndDeg]);
  if (progress <= 0.01) {
    return null;
  }
  const visibleCount = Math.max(2, Math.floor(points.length * progress));
  const dashedPartialPath = dashed ? points.slice(0, visibleCount).map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ") : fullPath;
  const midDeg = (resolvedStartDeg + resolvedEndDeg) / 2;
  const midRad = midDeg * Math.PI / 180;
  const lx = cx + (rPx + 24) * Math.cos(midRad);
  const ly = cy - (rPx + 24) * Math.sin(midRad);
  return /* @__PURE__ */ jsxs19("g", { children: [
    fill !== "none" && /* @__PURE__ */ jsx19(
      "circle",
      {
        cx,
        cy,
        r: rPx,
        fill,
        opacity: progress
      }
    ),
    dashed ? /* @__PURE__ */ jsx19(
      "path",
      {
        d: dashedPartialPath,
        fill: "none",
        stroke: resolvedStroke,
        strokeWidth,
        strokeDasharray,
        strokeLinecap: "round"
      }
    ) : /* @__PURE__ */ jsx19(
      "path",
      {
        d: fullPath,
        fill: "none",
        stroke: resolvedStroke,
        strokeWidth,
        strokeLinecap: "round",
        strokeDasharray: arcLength,
        strokeDashoffset: arcLength * (1 - progress)
      }
    ),
    showCenter && /* @__PURE__ */ jsx19("circle", { cx, cy, r: 4.5, fill: resolvedStroke, opacity: progress }),
    label && /* @__PURE__ */ jsx19(
      SvgLatex15,
      {
        latex: label,
        x: lx,
        y: ly,
        fontSize: 22,
        color: resolvedStroke,
        opacity: progress,
        halo: true
      }
    )
  ] });
};

// src/libs/math/GeoAngle.tsx
import { interpolate as interpolate15 } from "remotion";
import { SvgLatex as SvgLatex16, useSafeFrame as useSafeFrame17, useVideoTheme as useVideoTheme20 } from "@lib/core";
import { jsx as jsx20, jsxs as jsxs20 } from "react/jsx-runtime";
var GeoAngle = ({
  vertex,
  rayA,
  rayB,
  isRightAngle = false,
  arcs = 1,
  radiusPx = 30,
  fill,
  color,
  label,
  reflex = false,
  delayFrames = 0,
  durationFrames = 18
}) => {
  const theme = useVideoTheme20();
  const resolvedColor = color ?? theme.colors.warning;
  const resolvedFill = fill ?? theme.colors.accentSoft;
  const frame = useSafeFrame17();
  const { toSvgX, toSvgY } = useGeometryCanvas();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate15(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  if (progress <= 0.01) {
    return null;
  }
  const [vCoordX, vCoordY] = normalizeGeoPoint(vertex);
  const [aCoordX, aCoordY] = normalizeGeoPoint(rayA);
  const [bCoordX, bCoordY] = normalizeGeoPoint(rayB);
  const vx = toSvgX(vCoordX);
  const vy = toSvgY(vCoordY);
  const ax = toSvgX(aCoordX);
  const ay = toSvgY(aCoordY);
  const bx = toSvgX(bCoordX);
  const by = toSvgY(bCoordY);
  const dAx = ax - vx;
  const dAy = ay - vy;
  const dBx = bx - vx;
  const dBy = by - vy;
  const lenA = Math.hypot(dAx, dAy) || 1;
  const lenB = Math.hypot(dBx, dBy) || 1;
  const uAx = dAx / lenA;
  const uAy = dAy / lenA;
  const uBx = dBx / lenB;
  const uBy = dBy / lenB;
  if (isRightAngle) {
    const s = radiusPx * 0.68;
    const p1x = vx + uAx * s;
    const p1y = vy + uAy * s;
    const p2x = vx + uBx * s;
    const p2y = vy + uBy * s;
    const pcx = vx + (uAx + uBx) * s;
    const pcy = vy + (uAy + uBy) * s;
    return /* @__PURE__ */ jsxs20("g", { opacity: progress, children: [
      /* @__PURE__ */ jsx20(
        "polygon",
        {
          points: `${vx},${vy} ${p1x},${p1y} ${pcx},${pcy} ${p2x},${p2y}`,
          fill: resolvedFill,
          opacity: 0.55
        }
      ),
      /* @__PURE__ */ jsx20(
        "polyline",
        {
          points: `${p1x},${p1y} ${pcx},${pcy} ${p2x},${p2y}`,
          fill: "none",
          stroke: resolvedColor,
          strokeWidth: 2.5,
          strokeLinejoin: "round"
        }
      )
    ] });
  }
  const angA = Math.atan2(uAy, uAx);
  const angB = Math.atan2(uBy, uBx);
  let delta = angB - angA;
  while (delta <= -Math.PI) delta += 2 * Math.PI;
  while (delta > Math.PI) delta -= 2 * Math.PI;
  if (reflex && Math.abs(delta) < Math.PI) {
    delta = delta >= 0 ? delta - 2 * Math.PI : delta + 2 * Math.PI;
  }
  const buildArcPath = (r, sweepDelta, closedWedge) => {
    const steps = 32;
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const a = angA + sweepDelta * i / steps;
      const px = vx + r * Math.cos(a);
      const py = vy + r * Math.sin(a);
      pts.push(`${i === 0 ? closedWedge ? "L" : "M" : "L"} ${px.toFixed(2)} ${py.toFixed(2)}`);
    }
    if (closedWedge) {
      return `M ${vx.toFixed(2)} ${vy.toFixed(2)} ${pts.join(" ")} Z`;
    }
    return pts.join(" ");
  };
  const curDelta = delta * progress;
  const bisector = angA + delta / 2;
  const labelDist = radiusPx + (arcs - 1) * 6 + 20;
  return /* @__PURE__ */ jsxs20("g", { opacity: Math.min(1, progress * 1.4), children: [
    /* @__PURE__ */ jsx20("path", { d: buildArcPath(radiusPx, curDelta, true), fill: resolvedFill, opacity: 0.45 }),
    Array.from({ length: arcs }).map((_, idx) => {
      const r = radiusPx + idx * 6;
      return /* @__PURE__ */ jsx20(
        "path",
        {
          d: buildArcPath(r, curDelta, false),
          fill: "none",
          stroke: resolvedColor,
          strokeWidth: 2.4,
          strokeLinecap: "round"
        },
        idx
      );
    }),
    label && /* @__PURE__ */ jsx20(
      SvgLatex16,
      {
        latex: label,
        x: vx + labelDist * Math.cos(bisector),
        y: vy + labelDist * Math.sin(bisector),
        fontSize: 21,
        color: resolvedColor,
        opacity: progress,
        halo: true
      }
    )
  ] });
};

// src/libs/math/GeoVector.tsx
import { interpolate as interpolate16 } from "remotion";
import { SvgLatex as SvgLatex17, useSafeFrame as useSafeFrame18, useSvgId as useSvgId8, useVideoTheme as useVideoTheme21 } from "@lib/core";
import { jsx as jsx21, jsxs as jsxs21 } from "react/jsx-runtime";
var GeoVector = ({
  from,
  to,
  vector,
  color,
  strokeWidth = 3,
  dashed = false,
  strokeDasharray = "8 6",
  headSize = 11,
  label,
  labelOffset = 20,
  delayFrames = 0,
  durationFrames = 24
}) => {
  const theme = useVideoTheme21();
  const resolvedColor = color ?? theme.colors.accent;
  const frame = useSafeFrame18();
  const markerId = useSvgId8("geo-vec-arrow");
  const { toSvgX, toSvgY } = useGeometryCanvas();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate16(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  if (progress <= 0.01) {
    return null;
  }
  const originInput = from ?? vector?.origin ?? [0, 0];
  const [ox, oy] = normalizeGeoPoint(originInput);
  let tx = ox;
  let ty = oy;
  if (to !== void 0) {
    [tx, ty] = normalizeGeoPoint(to);
  } else if (vector !== void 0) {
    tx = ox + vector.dx;
    ty = oy + vector.dy;
  } else {
    return null;
  }
  const x1 = toSvgX(ox);
  const y1 = toSvgY(oy);
  const x2 = toSvgX(tx);
  const y2 = toSvgY(ty);
  const curX = x1 + (x2 - x1) * progress;
  const curY = y1 + (y2 - y1) * progress;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;
  return /* @__PURE__ */ jsxs21("g", { children: [
    /* @__PURE__ */ jsx21("defs", { children: /* @__PURE__ */ jsx21(
      "marker",
      {
        id: markerId,
        viewBox: "0 0 10 10",
        refX: "8.5",
        refY: "5",
        markerWidth: headSize,
        markerHeight: headSize,
        orient: "auto-start-reverse",
        markerUnits: "userSpaceOnUse",
        children: /* @__PURE__ */ jsx21("path", { d: "M 0 1.2 L 9.5 5 L 0 8.8 z", fill: resolvedColor })
      }
    ) }),
    /* @__PURE__ */ jsx21(
      "line",
      {
        x1,
        y1,
        x2: curX,
        y2: curY,
        stroke: resolvedColor,
        strokeWidth,
        strokeLinecap: "round",
        strokeDasharray: dashed ? strokeDasharray : void 0,
        markerEnd: `url(#${markerId})`
      }
    ),
    label && /* @__PURE__ */ jsx21(
      SvgLatex17,
      {
        latex: label,
        x: midX + nx * labelOffset,
        y: midY + ny * labelOffset,
        fontSize: 22,
        color: resolvedColor,
        opacity: progress,
        halo: true
      }
    )
  ] });
};

// src/libs/math/UnitCircle.tsx
import { useMemo as useMemo8 } from "react";
import { interpolate as interpolate17 } from "remotion";
import { SvgLatex as SvgLatex18, useSafeFrame as useSafeFrame19, useVideoTheme as useVideoTheme22 } from "@lib/core";
import { Fragment as Fragment5, jsx as jsx22, jsxs as jsxs22 } from "react/jsx-runtime";
var SPECIAL_ANGLES = [
  { rad: Math.PI / 6, latex: "\\frac{\\pi}{6}" },
  { rad: Math.PI / 4, latex: "\\frac{\\pi}{4}" },
  { rad: Math.PI / 3, latex: "\\frac{\\pi}{3}" },
  { rad: Math.PI / 2, latex: "\\frac{\\pi}{2}" },
  { rad: 2 * Math.PI / 3, latex: "\\frac{2\\pi}{3}" },
  { rad: Math.PI, latex: "\\pi" },
  { rad: 3 * Math.PI / 2, latex: "\\frac{3\\pi}{2}" }
];
var UnitCircle = ({
  fromAngle = 0,
  toAngle,
  width = 760,
  height = 700,
  showSpecialAngles = true,
  showProjections = true,
  showTanAxis = false,
  showCotAxis = false,
  angleLabel = "\\alpha",
  pointLabel = "M",
  delayFrames = 0,
  durationFrames = 48,
  style
}) => {
  const theme = useVideoTheme22();
  const frame = useSafeFrame19();
  const cx = width / 2;
  const cy = height / 2;
  const radius = Math.min(width, height) * 0.31;
  const axisExtend = radius * 1.42;
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate17(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const currentAngle = fromAngle + (toAngle - fromAngle) * progress;
  const cosVal = Math.cos(currentAngle);
  const sinVal = Math.sin(currentAngle);
  const mx = cx + radius * cosVal;
  const my = cy - radius * sinVal;
  const sweepArcPath = useMemo8(() => {
    const span = currentAngle - fromAngle;
    if (Math.abs(span) < 1e-4) {
      return "";
    }
    const steps = Math.max(24, Math.ceil(Math.abs(span) / Math.PI * 32));
    const baseArcR = radius * 0.24;
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const a = fromAngle + span * t;
      const spiralR = baseArcR + Math.abs(span * t) / (2 * Math.PI) * 14;
      const px = cx + spiralR * Math.cos(a);
      const py = cy - spiralR * Math.sin(a);
      pts.push(`${i === 0 ? "M" : "L"} ${px.toFixed(2)} ${py.toFixed(2)}`);
    }
    return pts.join(" ");
  }, [cx, cy, radius, fromAngle, currentAngle]);
  const tanFinite = Math.abs(cosVal) > 0.12;
  const tanY = tanFinite ? cy - radius * Math.tan(currentAngle) : cy;
  const tanClampedY = Math.max(cy - axisExtend, Math.min(cy + axisExtend, tanY));
  const cotFinite = Math.abs(sinVal) > 0.12;
  const cotX = cotFinite ? cx + radius * (cosVal / sinVal) : cx;
  const cotClampedX = Math.max(cx - axisExtend, Math.min(cx + axisExtend, cotX));
  const midAngle = (fromAngle + currentAngle) / 2;
  const labelArcR = radius * 0.36;
  return /* @__PURE__ */ jsxs22(
    "svg",
    {
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      "aria-label": "Trigonometric unit circle",
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        fontFamily: theme.typography.fontFamily,
        ...style
      },
      children: [
        /* @__PURE__ */ jsx22(
          "circle",
          {
            cx,
            cy,
            r: radius,
            fill: "none",
            stroke: theme.colors.axis,
            strokeWidth: 2.5
          }
        ),
        /* @__PURE__ */ jsx22(
          "line",
          {
            x1: cx - axisExtend,
            y1: cy,
            x2: cx + axisExtend,
            y2: cy,
            stroke: theme.colors.axis,
            strokeWidth: 2.2
          }
        ),
        /* @__PURE__ */ jsx22(
          "polygon",
          {
            points: `${cx + axisExtend + 5},${cy} ${cx + axisExtend - 8},${cy - 5} ${cx + axisExtend - 8},${cy + 5}`,
            fill: theme.colors.axis
          }
        ),
        /* @__PURE__ */ jsx22(
          "line",
          {
            x1: cx,
            y1: cy + axisExtend,
            x2: cx,
            y2: cy - axisExtend,
            stroke: theme.colors.axis,
            strokeWidth: 2.2
          }
        ),
        /* @__PURE__ */ jsx22(
          "polygon",
          {
            points: `${cx},${cy - axisExtend - 5} ${cx - 5},${cy - axisExtend + 8} ${cx + 5},${cy - axisExtend + 8}`,
            fill: theme.colors.axis
          }
        ),
        /* @__PURE__ */ jsx22(SvgLatex18, { latex: "\\cos", x: cx + axisExtend + 16, y: cy, fontSize: 22, color: theme.colors.textMuted, anchor: "start" }),
        /* @__PURE__ */ jsx22(SvgLatex18, { latex: "\\sin", x: cx, y: cy - axisExtend - 22, fontSize: 22, color: theme.colors.textMuted, anchor: "center" }),
        /* @__PURE__ */ jsx22(SvgLatex18, { latex: "O", x: cx - 16, y: cy + 20, fontSize: 20, color: theme.colors.textMuted, anchor: "end", halo: true }),
        showTanAxis && /* @__PURE__ */ jsxs22("g", { children: [
          /* @__PURE__ */ jsx22(
            "line",
            {
              x1: cx + radius,
              y1: cy + axisExtend * 0.9,
              x2: cx + radius,
              y2: cy - axisExtend * 0.9,
              stroke: theme.colors.success,
              strokeWidth: 2,
              strokeDasharray: "6 5"
            }
          ),
          /* @__PURE__ */ jsx22(SvgLatex18, { latex: "\\tan", x: cx + radius + 14, y: cy - axisExtend * 0.88, fontSize: 20, color: theme.colors.success, anchor: "start", halo: true })
        ] }),
        showCotAxis && /* @__PURE__ */ jsxs22("g", { children: [
          /* @__PURE__ */ jsx22(
            "line",
            {
              x1: cx - axisExtend * 0.9,
              y1: cy - radius,
              x2: cx + axisExtend * 0.9,
              y2: cy - radius,
              stroke: theme.colors.warning,
              strokeWidth: 2,
              strokeDasharray: "6 5"
            }
          ),
          /* @__PURE__ */ jsx22(SvgLatex18, { latex: "\\cot", x: cx + axisExtend * 0.88, y: cy - radius - 20, fontSize: 20, color: theme.colors.warning, anchor: "center", halo: true })
        ] }),
        showSpecialAngles && SPECIAL_ANGLES.map((ang) => {
          const px = cx + radius * Math.cos(ang.rad);
          const py = cy - radius * Math.sin(ang.rad);
          const lx = cx + (radius + 28) * Math.cos(ang.rad);
          const ly = cy - (radius + 28) * Math.sin(ang.rad);
          return /* @__PURE__ */ jsxs22("g", { children: [
            /* @__PURE__ */ jsx22("circle", { cx: px, cy: py, r: 3.5, fill: theme.colors.textMuted }),
            /* @__PURE__ */ jsx22(
              SvgLatex18,
              {
                latex: ang.latex,
                x: lx,
                y: ly,
                fontSize: 18,
                color: theme.colors.textMuted,
                anchor: "center",
                halo: true
              }
            )
          ] }, ang.latex);
        }),
        sweepArcPath && /* @__PURE__ */ jsx22(
          "path",
          {
            d: sweepArcPath,
            fill: "none",
            stroke: theme.colors.accent,
            strokeWidth: 3,
            strokeLinecap: "round"
          }
        ),
        angleLabel && progress > 0.1 && /* @__PURE__ */ jsx22(
          SvgLatex18,
          {
            latex: angleLabel,
            x: cx + labelArcR * Math.cos(midAngle),
            y: cy - labelArcR * Math.sin(midAngle),
            fontSize: 22,
            color: theme.colors.accent,
            halo: true
          }
        ),
        showProjections && /* @__PURE__ */ jsxs22(Fragment5, { children: [
          /* @__PURE__ */ jsx22(
            "line",
            {
              x1: mx,
              y1: my,
              x2: mx,
              y2: cy,
              stroke: theme.colors.warning,
              strokeWidth: 2.2,
              strokeDasharray: "7 6"
            }
          ),
          /* @__PURE__ */ jsx22(
            "line",
            {
              x1: mx,
              y1: my,
              x2: cx,
              y2: my,
              stroke: theme.colors.success,
              strokeWidth: 2.2,
              strokeDasharray: "7 6"
            }
          ),
          /* @__PURE__ */ jsx22("line", { x1: cx, y1: cy, x2: mx, y2: cy, stroke: theme.colors.warning, strokeWidth: 5, strokeLinecap: "round" }),
          /* @__PURE__ */ jsx22("line", { x1: cx, y1: cy, x2: cx, y2: my, stroke: theme.colors.success, strokeWidth: 5, strokeLinecap: "round" }),
          Math.abs(cosVal) > 0.15 && /* @__PURE__ */ jsx22(
            SvgLatex18,
            {
              latex: `\\cos ${angleLabel}`,
              x: mx,
              y: cy + (sinVal >= 0 ? 28 : -28),
              fontSize: 19,
              color: theme.colors.warning,
              halo: true
            }
          ),
          Math.abs(sinVal) > 0.15 && /* @__PURE__ */ jsx22(
            SvgLatex18,
            {
              latex: `\\sin ${angleLabel}`,
              x: cx + (cosVal >= 0 ? -18 : 18),
              y: my,
              fontSize: 19,
              color: theme.colors.success,
              anchor: cosVal >= 0 ? "end" : "start",
              halo: true
            }
          )
        ] }),
        showTanAxis && tanFinite && Math.abs(tanY - cy) <= axisExtend && /* @__PURE__ */ jsxs22(Fragment5, { children: [
          /* @__PURE__ */ jsx22("line", { x1: cx, y1: cy, x2: cx + radius, y2: tanClampedY, stroke: theme.colors.success, strokeWidth: 1.8, strokeDasharray: "5 5" }),
          /* @__PURE__ */ jsx22("circle", { cx: cx + radius, cy: tanClampedY, r: 5, fill: theme.colors.success })
        ] }),
        showCotAxis && cotFinite && Math.abs(cotX - cx) <= axisExtend && /* @__PURE__ */ jsxs22(Fragment5, { children: [
          /* @__PURE__ */ jsx22("line", { x1: cx, y1: cy, x2: cotClampedX, y2: cy - radius, stroke: theme.colors.warning, strokeWidth: 1.8, strokeDasharray: "5 5" }),
          /* @__PURE__ */ jsx22("circle", { cx: cotClampedX, cy: cy - radius, r: 5, fill: theme.colors.warning })
        ] }),
        /* @__PURE__ */ jsx22(
          "line",
          {
            x1: cx,
            y1: cy,
            x2: mx,
            y2: my,
            stroke: theme.colors.accent,
            strokeWidth: 3.5,
            strokeLinecap: "round"
          }
        ),
        /* @__PURE__ */ jsx22(
          "circle",
          {
            cx: mx,
            cy: my,
            r: 7.5,
            fill: theme.colors.accent,
            stroke: theme.colors.background,
            strokeWidth: 2.5
          }
        ),
        /* @__PURE__ */ jsx22(
          SvgLatex18,
          {
            latex: pointLabel,
            x: mx + 24 * Math.cos(currentAngle),
            y: my - 24 * Math.sin(currentAngle),
            fontSize: 24,
            color: theme.colors.accent,
            halo: true
          }
        )
      ]
    }
  );
};

// src/libs/math/ProbabilityTree.tsx
import { useMemo as useMemo9 } from "react";
import { interpolate as interpolate18 } from "remotion";
import { SvgLatex as SvgLatex19, useSafeFrame as useSafeFrame20, useVideoTheme as useVideoTheme23 } from "@lib/core";
import { jsx as jsx23, jsxs as jsxs23 } from "react/jsx-runtime";
var countLeaves = (node) => {
  if (!node.children || node.children.length === 0) {
    return 1;
  }
  return node.children.reduce((acc, child) => acc + countLeaves(child), 0);
};
var getMaxDepth = (nodes, currentDepth = 1) => {
  let maxD = currentDepth;
  for (const n of nodes) {
    if (n.children && n.children.length > 0) {
      maxD = Math.max(maxD, getMaxDepth(n.children, currentDepth + 1));
    }
  }
  return maxD;
};
var hasAnyTerminalLabel = (nodes) => {
  for (const n of nodes) {
    if (n.terminalLabel) return true;
    if (n.children && hasAnyTerminalLabel(n.children)) return true;
  }
  return false;
};
var ProbabilityTree = ({
  rootLabel = "\\Omega",
  branches,
  orientation = "horizontal",
  width = 1120,
  height = 640,
  delayFrames = 0,
  staggerFrames,
  levelStaggerFrames = 20,
  style
}) => {
  const theme = useVideoTheme23();
  const frame = useSafeFrame20();
  const resolvedStagger = staggerFrames ?? levelStaggerFrames;
  const { nodes, edges } = useMemo9(() => {
    const virtualRoot = {
      id: "__root__",
      label: rootLabel,
      children: branches
    };
    const totalLeaves = Math.max(1, countLeaves(virtualRoot));
    const maxDepth = Math.max(1, getMaxDepth(branches, 1));
    const hasTerminals = hasAnyTerminalLabel(branches);
    const padXStart = orientation === "horizontal" ? 76 : 64;
    const padXEnd = orientation === "horizontal" ? hasTerminals ? 260 : 88 : 64;
    const padYStart = orientation === "horizontal" ? 56 : 64;
    const padYEnd = orientation === "horizontal" ? 56 : hasTerminals ? 110 : 64;
    const spanMain = orientation === "horizontal" ? Math.max(120, width - padXStart - padXEnd) : Math.max(120, height - padYStart - padYEnd);
    const spanCross = orientation === "horizontal" ? Math.max(120, height - padYStart - padYEnd) : Math.max(120, width - padXStart - padXEnd);
    const positioned = [];
    let leafCursor = 0;
    const placeNode = (node, depth, parentCoord) => {
      const mainPos = depth / maxDepth * spanMain;
      let crossPos = 0;
      if (!node.children || node.children.length === 0) {
        const slot = totalLeaves === 1 ? 0.5 : leafCursor / (totalLeaves - 1);
        crossPos = slot * spanCross;
        leafCursor++;
      } else {
        const childCoords = node.children.map((ch) => placeNode(ch, depth + 1));
        crossPos = (childCoords[0].x + childCoords[childCoords.length - 1].x) / 2;
        if (orientation === "horizontal") {
          crossPos = (childCoords[0].y + childCoords[childCoords.length - 1].y) / 2;
        } else {
          crossPos = (childCoords[0].x + childCoords[childCoords.length - 1].x) / 2;
        }
      }
      const x = orientation === "horizontal" ? padXStart + mainPos : padXStart + crossPos;
      const y = orientation === "horizontal" ? padYStart + crossPos : padYStart + mainPos;
      positioned.push({
        id: node.id,
        label: node.label,
        edgeLabel: node.edgeLabel,
        terminalLabel: node.terminalLabel,
        highlight: Boolean(node.highlight),
        color: node.color,
        depth,
        x,
        y,
        parentId: parentCoord?.id
      });
      return { x, y };
    };
    const coordMap = /* @__PURE__ */ new Map();
    const computeCoords = (node, depth) => {
      const mainPos = depth / maxDepth * spanMain;
      let crossPos = 0;
      if (!node.children || node.children.length === 0) {
        const slot = totalLeaves === 1 ? 0.5 : leafCursor / (totalLeaves - 1);
        crossPos = slot * spanCross;
        leafCursor++;
      } else {
        const childCoords = node.children.map((ch) => computeCoords(ch, depth + 1));
        if (orientation === "horizontal") {
          crossPos = (childCoords[0].y + childCoords[childCoords.length - 1].y) / 2;
        } else {
          crossPos = (childCoords[0].x + childCoords[childCoords.length - 1].x) / 2;
        }
      }
      const x = orientation === "horizontal" ? padXStart + mainPos : padXStart + crossPos;
      const y = orientation === "horizontal" ? padYStart + crossPos : padYStart + mainPos;
      coordMap.set(node.id, { x, y });
      return { x, y };
    };
    leafCursor = 0;
    positioned.length = 0;
    computeCoords(virtualRoot, 0);
    const outNodes = [];
    const outEdges = [];
    const collect = (node, depth, parentId) => {
      const pt = coordMap.get(node.id);
      const pPt = parentId ? coordMap.get(parentId) : void 0;
      const item = {
        id: node.id,
        label: node.label,
        edgeLabel: node.edgeLabel,
        terminalLabel: node.terminalLabel,
        highlight: Boolean(node.highlight),
        color: node.color,
        depth,
        x: pt.x,
        y: pt.y,
        parentId,
        parentX: pPt?.x,
        parentY: pPt?.y
      };
      outNodes.push(item);
      if (parentId) {
        outEdges.push(item);
      }
      if (node.children) {
        for (const ch of node.children) {
          collect(ch, depth + 1, node.id);
        }
      }
    };
    collect(virtualRoot, 0);
    void placeNode;
    return { nodes: outNodes, edges: outEdges };
  }, [rootLabel, branches, orientation, width, height]);
  return /* @__PURE__ */ jsxs23(
    "svg",
    {
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      "aria-label": "Probability tree",
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        fontFamily: theme.typography.fontFamily,
        ...style
      },
      children: [
        edges.map((edge) => {
          if (edge.parentX === void 0 || edge.parentY === void 0) {
            return null;
          }
          const levelDelay = delayFrames + (edge.depth - 1) * resolvedStagger;
          const p = interpolate18(frame - levelDelay, [0, 18], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          });
          if (p <= 0.01) {
            return null;
          }
          const cx = edge.parentX + (edge.x - edge.parentX) * p;
          const cy = edge.parentY + (edge.y - edge.parentY) * p;
          const strokeColor = edge.color ?? (edge.highlight ? theme.colors.accent : theme.colors.axis);
          const midX = (edge.parentX + edge.x) / 2;
          const midY = (edge.parentY + edge.y) / 2;
          const dx = edge.x - edge.parentX;
          const dy = edge.y - edge.parentY;
          const len = Math.hypot(dx, dy) || 1;
          let nx = -dy / len;
          let ny = dx / len;
          if (ny > 0) {
            nx = -nx;
            ny = -ny;
          }
          return /* @__PURE__ */ jsxs23("g", { children: [
            /* @__PURE__ */ jsx23(
              "line",
              {
                x1: edge.parentX,
                y1: edge.parentY,
                x2: cx,
                y2: cy,
                stroke: strokeColor,
                strokeWidth: edge.highlight ? 4 : 2.5,
                strokeLinecap: "round"
              }
            ),
            edge.edgeLabel && /* @__PURE__ */ jsx23(
              SvgLatex19,
              {
                latex: edge.edgeLabel,
                x: midX + nx * 18,
                y: midY + ny * 18,
                fontSize: 20,
                color: edge.highlight ? theme.colors.accent : theme.colors.textSecondary,
                opacity: p,
                halo: true
              }
            )
          ] }, `edge-${edge.id}`);
        }),
        nodes.map((node) => {
          const nodeDelay = node.depth === 0 ? delayFrames : delayFrames + (node.depth - 1) * resolvedStagger + 8;
          const p = interpolate18(frame - nodeDelay, [0, 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          });
          if (p <= 0.01) {
            return null;
          }
          const accentColor = node.color ?? (node.highlight ? theme.colors.accent : theme.colors.axis);
          const nodeRadius = 24;
          return /* @__PURE__ */ jsxs23("g", { opacity: p, children: [
            /* @__PURE__ */ jsx23(
              "circle",
              {
                cx: node.x,
                cy: node.y,
                r: nodeRadius,
                fill: node.highlight ? theme.colors.surfaceElevated : theme.colors.surface,
                stroke: accentColor,
                strokeWidth: node.highlight ? 3.2 : 2.2
              }
            ),
            /* @__PURE__ */ jsx23(
              SvgLatex19,
              {
                latex: node.label,
                x: node.x,
                y: node.y,
                fontSize: 21,
                color: node.highlight ? theme.colors.accent : theme.colors.textPrimary,
                boxWidth: 48,
                boxHeight: 40
              }
            ),
            node.terminalLabel && /* @__PURE__ */ jsx23(
              SvgLatex19,
              {
                latex: node.terminalLabel,
                x: orientation === "horizontal" ? node.x + nodeRadius + 16 : node.x,
                y: orientation === "horizontal" ? node.y : node.y + nodeRadius + 26,
                fontSize: 21,
                color: node.highlight ? theme.colors.accent : theme.colors.textSecondary,
                anchor: orientation === "horizontal" ? "start" : "center",
                boxWidth: 230,
                boxHeight: 44,
                halo: true
              }
            )
          ] }, `node-${node.id}`);
        })
      ]
    }
  );
};

// src/libs/math/Space3DContext.tsx
import { createContext as createContext3, useContext as useContext3 } from "react";
var Space3DContext = createContext3(null);
var useSpace3D = () => {
  const ctx = useContext3(Space3DContext);
  if (!ctx) {
    throw new Error("useSpace3D must be used inside <Space3DCanvas>.");
  }
  return ctx;
};
var normalizePoint3D = (pt) => {
  if (Array.isArray(pt)) {
    return { x: pt[0], y: pt[1], z: pt[2] };
  }
  const obj = pt;
  return { x: obj.x, y: obj.y, z: obj.z ?? 0 };
};

// src/libs/math/Space3DCanvas.tsx
import { useMemo as useMemo10 } from "react";
import {
  projectCavalier3D,
  projectOrbit3D,
  useVideoTheme as useVideoTheme24
} from "@lib/core";
import { jsx as jsx24 } from "react/jsx-runtime";
var Space3DCanvas = ({
  children,
  projection = "cavalier",
  cavalierAngleDeg = 135,
  cavalierScale = 0.55,
  yawDeg = 32,
  pitchDeg = 22,
  focalLength,
  scale = 92,
  origin,
  width = 880,
  height = 680,
  ariaLabel = "3D spatial geometry canvas",
  style
}) => {
  const theme = useVideoTheme24();
  const resolvedOrigin = useMemo10(
    () => origin ? { x: origin[0], y: origin[1] } : { x: width * 0.48, y: height * 0.68 },
    [origin, width, height]
  );
  const contextValue = useMemo10(() => {
    const project = (p) => {
      if (projection === "orbit") {
        return projectOrbit3D(p, {
          yawDeg,
          pitchDeg,
          focalLength,
          scale,
          origin: resolvedOrigin
        });
      }
      return projectCavalier3D(p, {
        angleDeg: cavalierAngleDeg,
        foreshortening: cavalierScale,
        scale,
        origin: resolvedOrigin
      });
    };
    const isFaceVisible = (vertices) => {
      if (vertices.length < 3) {
        return true;
      }
      const p0 = project(vertices[0]);
      const p1 = project(vertices[1]);
      const p2 = project(vertices[2]);
      const signedArea2 = (p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x);
      return signedArea2 < -1e-4;
    };
    return {
      projection,
      viewBoxWidth: width,
      viewBoxHeight: height,
      origin: resolvedOrigin,
      scale,
      project,
      isFaceVisible
    };
  }, [
    projection,
    cavalierAngleDeg,
    cavalierScale,
    yawDeg,
    pitchDeg,
    focalLength,
    scale,
    resolvedOrigin,
    width,
    height
  ]);
  return /* @__PURE__ */ jsx24(Space3DContext.Provider, { value: contextValue, children: /* @__PURE__ */ jsx24(
    "svg",
    {
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      "aria-label": ariaLabel,
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        fontFamily: theme.typography.fontFamily,
        ...style
      },
      children
    }
  ) });
};

// src/libs/math/Polyhedron3D.tsx
import { useMemo as useMemo11 } from "react";
import { interpolate as interpolate19 } from "remotion";
import { SvgLatex as SvgLatex20, useSafeFrame as useSafeFrame21, useVideoTheme as useVideoTheme25 } from "@lib/core";
import { jsx as jsx25, jsxs as jsxs24 } from "react/jsx-runtime";
var buildPreset = (preset, params) => {
  const a = params?.a ?? 2.8;
  const b = params?.b ?? 3.4;
  const h = params?.h ?? 3.4;
  const apexAt = params?.apexAt ?? "center";
  if (preset === "pyramid-tri") {
    const vertices2 = {
      A: { x: a / 2, y: -b / 2, z: 0 },
      B: { x: a / 2, y: b / 2, z: 0 },
      C: { x: -a / 2, y: 0, z: 0 },
      S: apexAt === "A" ? { x: a / 2, y: -b / 2, z: h } : { x: 0, y: 0, z: h }
    };
    const faces2 = [
      ["A", "C", "B"],
      ["A", "B", "S"],
      ["B", "C", "S"],
      ["C", "A", "S"]
    ];
    return { vertices: vertices2, faces: faces2, defaultLabels: { A: "A", B: "B", C: "C", S: "S" } };
  }
  if (preset === "prism-tri") {
    const vertices2 = {
      A: { x: a / 2, y: -b / 2, z: 0 },
      B: { x: a / 2, y: b / 2, z: 0 },
      C: { x: -a / 2, y: 0, z: 0 },
      A1: { x: a / 2, y: -b / 2, z: h },
      B1: { x: a / 2, y: b / 2, z: h },
      C1: { x: -a / 2, y: 0, z: h }
    };
    const faces2 = [
      ["A", "C", "B"],
      ["A1", "B1", "C1"],
      ["A", "B", "B1", "A1"],
      ["B", "C", "C1", "B1"],
      ["C", "A", "A1", "C1"]
    ];
    return {
      vertices: vertices2,
      faces: faces2,
      defaultLabels: { A: "A", B: "B", C: "C", A1: "A'", B1: "B'", C1: "C'" }
    };
  }
  if (preset === "box") {
    const vertices2 = {
      A: { x: a / 2, y: -b / 2, z: 0 },
      B: { x: a / 2, y: b / 2, z: 0 },
      C: { x: -a / 2, y: b / 2, z: 0 },
      D: { x: -a / 2, y: -b / 2, z: 0 },
      A1: { x: a / 2, y: -b / 2, z: h },
      B1: { x: a / 2, y: b / 2, z: h },
      C1: { x: -a / 2, y: b / 2, z: h },
      D1: { x: -a / 2, y: -b / 2, z: h }
    };
    const faces2 = [
      ["A", "D", "C", "B"],
      ["A1", "B1", "C1", "D1"],
      ["A", "B", "B1", "A1"],
      ["B", "C", "C1", "B1"],
      ["C", "D", "D1", "C1"],
      ["D", "A", "A1", "D1"]
    ];
    return {
      vertices: vertices2,
      faces: faces2,
      defaultLabels: {
        A: "A",
        B: "B",
        C: "C",
        D: "D",
        A1: "A'",
        B1: "B'",
        C1: "C'",
        D1: "D'"
      }
    };
  }
  const vertices = {
    A: { x: a / 2, y: -b / 2, z: 0 },
    B: { x: a / 2, y: b / 2, z: 0 },
    C: { x: -a / 2, y: b / 2, z: 0 },
    D: { x: -a / 2, y: -b / 2, z: 0 },
    S: apexAt === "A" ? { x: a / 2, y: -b / 2, z: h } : { x: 0, y: 0, z: h }
  };
  const faces = [
    ["A", "D", "C", "B"],
    ["A", "B", "S"],
    ["B", "C", "S"],
    ["C", "D", "S"],
    ["D", "A", "S"]
  ];
  return { vertices, faces, defaultLabels: { A: "A", B: "B", C: "C", D: "D", S: "S" } };
};
var Polyhedron3D = ({
  preset = "pyramid-quad",
  params,
  vertices: customVertices,
  faces: customFaces,
  labels: customLabels,
  hiddenEdges,
  showVertices = true,
  showLabels = true,
  faceFill,
  stroke,
  strokeWidth = 3,
  delayFrames = 0,
  durationFrames = 36
}) => {
  const theme = useVideoTheme25();
  const resolvedStroke = stroke ?? theme.colors.textPrimary;
  const resolvedFill = faceFill ?? theme.colors.accentSoft;
  const frame = useSafeFrame21();
  const { project, isFaceVisible } = useSpace3D();
  const { verts, faceList, labelMap } = useMemo11(() => {
    if (customVertices && customFaces) {
      const defLabels = Object.fromEntries(Object.keys(customVertices).map((k) => [k, k]));
      return {
        verts: customVertices,
        faceList: customFaces,
        labelMap: { ...defLabels, ...customLabels }
      };
    }
    const p = buildPreset(preset, params);
    return {
      verts: p.vertices,
      faceList: p.faces,
      labelMap: { ...p.defaultLabels, ...customLabels }
    };
  }, [preset, params, customVertices, customFaces, customLabels]);
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate19(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  if (progress <= 0.01) {
    return null;
  }
  const projectedVerts = {};
  let sumX = 0;
  let sumY = 0;
  const keys = Object.keys(verts);
  for (const k of keys) {
    const p = project(verts[k]);
    projectedVerts[k] = p;
    sumX += p.x;
    sumY += p.y;
  }
  const centroidX = keys.length > 0 ? sumX / keys.length : 0;
  const centroidY = keys.length > 0 ? sumY / keys.length : 0;
  const faceVisible = faceList.map((f) => isFaceVisible(f.map((id) => verts[id])));
  const edgeMap = /* @__PURE__ */ new Map();
  faceList.forEach((face, fIdx) => {
    for (let i = 0; i < face.length; i++) {
      const u = face[i];
      const v = face[(i + 1) % face.length];
      const key = u < v ? `${u}::${v}` : `${v}::${u}`;
      const existing = edgeMap.get(key);
      const visInc = faceVisible[fIdx] ? 1 : 0;
      if (existing) {
        existing.visibleCount += visInc;
        existing.totalFaces += 1;
      } else {
        edgeMap.set(key, {
          a: u < v ? u : v,
          b: u < v ? v : u,
          visibleCount: visInc,
          totalFaces: 1
        });
      }
    }
  });
  const manualHiddenSet = new Set(
    (hiddenEdges ?? []).map(([u, v]) => u < v ? `${u}::${v}` : `${v}::${u}`)
  );
  const edges = Array.from(edgeMap.entries()).map(([key, info]) => {
    const isHidden = manualHiddenSet.size > 0 ? manualHiddenSet.has(key) : info.visibleCount === 0;
    return { ...info, key, isHidden };
  });
  const fillOpacity = interpolate19(progress, [0.4, 1], [0, 0.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  return /* @__PURE__ */ jsxs24("g", { children: [
    faceList.map((face, fIdx) => {
      if (!faceVisible[fIdx]) {
        return null;
      }
      const d = face.map((id, i) => {
        const p = projectedVerts[id];
        return `${i === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
      }).join(" ") + " Z";
      return /* @__PURE__ */ jsx25("path", { d, fill: resolvedFill, opacity: fillOpacity, stroke: "none" }, `face-${fIdx}`);
    }),
    edges.filter((e) => e.isHidden).map((e) => {
      const p1 = projectedVerts[e.a];
      const p2 = projectedVerts[e.b];
      const cx = p1.x + (p2.x - p1.x) * progress;
      const cy = p1.y + (p2.y - p1.y) * progress;
      return /* @__PURE__ */ jsx25(
        "line",
        {
          x1: p1.x,
          y1: p1.y,
          x2: cx,
          y2: cy,
          stroke: theme.colors.textMuted,
          strokeWidth: Math.max(1.8, strokeWidth - 0.8),
          strokeDasharray: "8 6",
          strokeLinecap: "round"
        },
        e.key
      );
    }),
    edges.filter((e) => !e.isHidden).map((e) => {
      const p1 = projectedVerts[e.a];
      const p2 = projectedVerts[e.b];
      const cx = p1.x + (p2.x - p1.x) * progress;
      const cy = p1.y + (p2.y - p1.y) * progress;
      return /* @__PURE__ */ jsx25(
        "line",
        {
          x1: p1.x,
          y1: p1.y,
          x2: cx,
          y2: cy,
          stroke: resolvedStroke,
          strokeWidth,
          strokeLinecap: "round"
        },
        e.key
      );
    }),
    showVertices && keys.map((k) => {
      const p = projectedVerts[k];
      const dx = p.x - centroidX;
      const dy = p.y - centroidY;
      const len = Math.hypot(dx, dy) || 1;
      const lx = p.x + dx / len * 24;
      const ly = p.y + dy / len * 24;
      return /* @__PURE__ */ jsxs24("g", { opacity: progress, children: [
        /* @__PURE__ */ jsx25("circle", { cx: p.x, cy: p.y, r: 4.5, fill: resolvedStroke }),
        showLabels && labelMap[k] && /* @__PURE__ */ jsx25(
          SvgLatex20,
          {
            latex: labelMap[k],
            x: lx,
            y: ly,
            fontSize: 23,
            color: resolvedStroke,
            halo: true
          }
        )
      ] }, `v-${k}`);
    })
  ] });
};

// src/libs/math/SpaceSegment.tsx
import { interpolate as interpolate20 } from "remotion";
import { SvgLatex as SvgLatex21, useSafeFrame as useSafeFrame22, useVideoTheme as useVideoTheme26 } from "@lib/core";
import { jsx as jsx26, jsxs as jsxs25 } from "react/jsx-runtime";
var SpaceSegment = ({
  from,
  to,
  kind = "solid",
  dashed,
  showRightAngle = false,
  rightAngleRef,
  rightAngleSize = 0.32,
  color,
  strokeWidth = 3,
  label,
  delayFrames = 0,
  durationFrames = 26
}) => {
  const theme = useVideoTheme26();
  const resolvedColor = color ?? (kind === "altitude" ? theme.colors.warning : theme.colors.accent);
  const isDashed = dashed ?? (kind === "dashed" || kind === "altitude");
  const frame = useSafeFrame22();
  const { project } = useSpace3D();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate20(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  if (progress <= 0.01) {
    return null;
  }
  const p1_3d = normalizePoint3D(from);
  const p2_3d = normalizePoint3D(to);
  const p1 = project(p1_3d);
  const p2 = project(p2_3d);
  const cx = p1.x + (p2.x - p1.x) * progress;
  const cy = p1.y + (p2.y - p1.y) * progress;
  const renderRightAngle = () => {
    if (!showRightAngle || !rightAngleRef) {
      return null;
    }
    const ref3d = normalizePoint3D(rightAngleRef);
    const vUp = { x: p1_3d.x - p2_3d.x, y: p1_3d.y - p2_3d.y, z: p1_3d.z - p2_3d.z };
    const vRef = { x: ref3d.x - p2_3d.x, y: ref3d.y - p2_3d.y, z: ref3d.z - p2_3d.z };
    const lenUp = Math.hypot(vUp.x, vUp.y, vUp.z) || 1;
    const lenRef = Math.hypot(vRef.x, vRef.y, vRef.z) || 1;
    const u1 = {
      x: vUp.x / lenUp * rightAngleSize,
      y: vUp.y / lenUp * rightAngleSize,
      z: vUp.z / lenUp * rightAngleSize
    };
    const u2 = {
      x: vRef.x / lenRef * rightAngleSize,
      y: vRef.y / lenRef * rightAngleSize,
      z: vRef.z / lenRef * rightAngleSize
    };
    const q1 = project({ x: p2_3d.x + u1.x, y: p2_3d.y + u1.y, z: p2_3d.z + u1.z });
    const q2 = project({ x: p2_3d.x + u2.x, y: p2_3d.y + u2.y, z: p2_3d.z + u2.z });
    const qCorner = project({
      x: p2_3d.x + u1.x + u2.x,
      y: p2_3d.y + u1.y + u2.y,
      z: p2_3d.z + u1.z + u2.z
    });
    return /* @__PURE__ */ jsx26(
      "polyline",
      {
        points: `${q1.x},${q1.y} ${qCorner.x},${qCorner.y} ${q2.x},${q2.y}`,
        fill: "none",
        stroke: resolvedColor,
        strokeWidth: 2,
        opacity: progress
      }
    );
  };
  return /* @__PURE__ */ jsxs25("g", { children: [
    /* @__PURE__ */ jsx26(
      "line",
      {
        x1: p1.x,
        y1: p1.y,
        x2: cx,
        y2: cy,
        stroke: resolvedColor,
        strokeWidth,
        strokeDasharray: isDashed ? "8 6" : void 0,
        strokeLinecap: "round"
      }
    ),
    renderRightAngle(),
    label && /* @__PURE__ */ jsx26(
      SvgLatex21,
      {
        latex: label,
        x: (p1.x + p2.x) / 2 + 16,
        y: (p1.y + p2.y) / 2 - 12,
        fontSize: 22,
        color: resolvedColor,
        opacity: progress,
        halo: true
      }
    )
  ] });
};

// src/libs/math/SpacePlaneSlice.tsx
import { interpolate as interpolate21 } from "remotion";
import { SvgLatex as SvgLatex22, useSafeFrame as useSafeFrame23, useVideoTheme as useVideoTheme27 } from "@lib/core";
import { jsx as jsx27, jsxs as jsxs26 } from "react/jsx-runtime";
var SpacePlaneSlice = ({
  points,
  fill,
  stroke,
  dashedBorder = false,
  label,
  delayFrames = 0,
  durationFrames = 26
}) => {
  const theme = useVideoTheme27();
  const resolvedStroke = stroke ?? theme.colors.success;
  const resolvedFill = fill ?? theme.colors.success;
  const frame = useSafeFrame23();
  const { project } = useSpace3D();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate21(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  if (points.length < 3 || progress <= 0.01) {
    return null;
  }
  const pts = points.map((pt) => project(normalizePoint3D(pt)));
  const d = pts.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ") + " Z";
  const cx = pts.reduce((acc, p) => acc + p.x, 0) / pts.length;
  const cy = pts.reduce((acc, p) => acc + p.y, 0) / pts.length;
  return /* @__PURE__ */ jsxs26("g", { opacity: progress, children: [
    /* @__PURE__ */ jsx27("path", { d, fill: resolvedFill, fillOpacity: 0.22, stroke: "none" }),
    /* @__PURE__ */ jsx27(
      "path",
      {
        d,
        fill: "none",
        stroke: resolvedStroke,
        strokeWidth: 2.5,
        strokeDasharray: dashedBorder ? "8 6" : void 0,
        strokeLinejoin: "round"
      }
    ),
    label && /* @__PURE__ */ jsx27(
      SvgLatex22,
      {
        latex: label,
        x: cx,
        y: cy,
        fontSize: 22,
        color: resolvedStroke,
        halo: true
      }
    )
  ] });
};

// src/libs/math/DihedralAngleMarker.tsx
import { interpolate as interpolate22 } from "remotion";
import { SvgLatex as SvgLatex23, useSafeFrame as useSafeFrame24, useVideoTheme as useVideoTheme28 } from "@lib/core";
import { Fragment as Fragment6, jsx as jsx28, jsxs as jsxs27 } from "react/jsx-runtime";
var DihedralAngleMarker = ({
  apex,
  ray1,
  ray2,
  radius = 0.72,
  showRays = true,
  color,
  label = "\\varphi",
  delayFrames = 0,
  durationFrames = 24
}) => {
  const theme = useVideoTheme28();
  const resolvedColor = color ?? theme.colors.warning;
  const frame = useSafeFrame24();
  const { project } = useSpace3D();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate22(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  if (progress <= 0.01) {
    return null;
  }
  const A = normalizePoint3D(apex);
  const R1 = normalizePoint3D(ray1);
  const R2 = normalizePoint3D(ray2);
  const v1 = { x: R1.x - A.x, y: R1.y - A.y, z: R1.z - A.z };
  const v2 = { x: R2.x - A.x, y: R2.y - A.y, z: R2.z - A.z };
  const l1 = Math.hypot(v1.x, v1.y, v1.z) || 1;
  const l2 = Math.hypot(v2.x, v2.y, v2.z) || 1;
  const u1 = { x: v1.x / l1, y: v1.y / l1, z: v1.z / l1 };
  const u2 = { x: v2.x / l2, y: v2.y / l2, z: v2.z / l2 };
  const dot = Math.max(-1, Math.min(1, u1.x * u2.x + u1.y * u2.y + u1.z * u2.z));
  const omega = Math.acos(dot);
  const sinOmega = Math.sin(omega);
  const steps = 24;
  const arcPts2D = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps * progress;
    let dir;
    if (sinOmega < 1e-4) {
      dir = u1;
    } else {
      const k1 = Math.sin((1 - t) * omega) / sinOmega;
      const k2 = Math.sin(t * omega) / sinOmega;
      dir = {
        x: k1 * u1.x + k2 * u2.x,
        y: k1 * u1.y + k2 * u2.y,
        z: k1 * u1.z + k2 * u2.z
      };
    }
    arcPts2D.push(
      project({
        x: A.x + dir.x * radius,
        y: A.y + dir.y * radius,
        z: A.z + dir.z * radius
      })
    );
  }
  const pApex = project(A);
  const pRay1 = project(R1);
  const pRay2 = project(R2);
  const wedgePath = `M ${pApex.x.toFixed(2)} ${pApex.y.toFixed(2)} ` + arcPts2D.map((p) => `L ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ") + " Z";
  const arcPath = arcPts2D.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");
  const midDir = {
    x: u1.x + u2.x,
    y: u1.y + u2.y,
    z: u1.z + u2.z
  };
  const midLen = Math.hypot(midDir.x, midDir.y, midDir.z) || 1;
  const labelPt = project({
    x: A.x + midDir.x / midLen * (radius * 1.45),
    y: A.y + midDir.y / midLen * (radius * 1.45),
    z: A.z + midDir.z / midLen * (radius * 1.45)
  });
  return /* @__PURE__ */ jsxs27("g", { opacity: progress, children: [
    showRays && /* @__PURE__ */ jsxs27(Fragment6, { children: [
      /* @__PURE__ */ jsx28(
        "line",
        {
          x1: pApex.x,
          y1: pApex.y,
          x2: pRay1.x,
          y2: pRay1.y,
          stroke: resolvedColor,
          strokeWidth: 2.5
        }
      ),
      /* @__PURE__ */ jsx28(
        "line",
        {
          x1: pApex.x,
          y1: pApex.y,
          x2: pRay2.x,
          y2: pRay2.y,
          stroke: resolvedColor,
          strokeWidth: 2.5
        }
      )
    ] }),
    /* @__PURE__ */ jsx28("path", { d: wedgePath, fill: resolvedColor, fillOpacity: 0.25, stroke: "none" }),
    /* @__PURE__ */ jsx28("path", { d: arcPath, fill: "none", stroke: resolvedColor, strokeWidth: 2.8, strokeLinecap: "round" }),
    label && /* @__PURE__ */ jsx28(
      SvgLatex23,
      {
        latex: label,
        x: labelPt.x,
        y: labelPt.y,
        fontSize: 22,
        color: resolvedColor,
        halo: true
      }
    )
  ] });
};

// src/libs/math/OxyzAxes.tsx
import { interpolate as interpolate23 } from "remotion";
import { SvgLatex as SvgLatex24, useSafeFrame as useSafeFrame25, useVideoTheme as useVideoTheme29 } from "@lib/core";
import { jsx as jsx29, jsxs as jsxs28 } from "react/jsx-runtime";
var renderArrowHead = (x1, y1, x2, y2, color, size = 11) => {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const lx = x2 - size * Math.cos(angle - Math.PI / 6);
  const ly = y2 - size * Math.sin(angle - Math.PI / 6);
  const rx = x2 - size * Math.cos(angle + Math.PI / 6);
  const ry = y2 - size * Math.sin(angle + Math.PI / 6);
  return /* @__PURE__ */ jsx29("polygon", { points: `${x2},${y2} ${lx},${ly} ${rx},${ry}`, fill: color });
};
var OxyzAxes = ({
  axisLength = 3.2,
  showUnitVectors = false,
  showNegativeAxes = false,
  color,
  delayFrames = 0,
  durationFrames = 26
}) => {
  const theme = useVideoTheme29();
  const resolvedColor = color ?? theme.colors.axis;
  const frame = useSafeFrame25();
  const { project } = useSpace3D();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate23(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  if (progress <= 0.01) {
    return null;
  }
  const O = project({ x: 0, y: 0, z: 0 });
  const X = project({ x: axisLength * progress, y: 0, z: 0 });
  const Y = project({ x: 0, y: axisLength * progress, z: 0 });
  const Z = project({ x: 0, y: 0, z: axisLength * progress });
  const negX = project({ x: -axisLength * 0.55 * progress, y: 0, z: 0 });
  const negY = project({ x: 0, y: -axisLength * 0.55 * progress, z: 0 });
  const negZ = project({ x: 0, y: 0, z: -axisLength * 0.55 * progress });
  const ui = project({ x: 1, y: 0, z: 0 });
  const uj = project({ x: 0, y: 1, z: 0 });
  const uk = project({ x: 0, y: 0, z: 1 });
  return /* @__PURE__ */ jsxs28("g", { children: [
    showNegativeAxes && /* @__PURE__ */ jsxs28("g", { opacity: 0.45, children: [
      /* @__PURE__ */ jsx29("line", { x1: O.x, y1: O.y, x2: negX.x, y2: negX.y, stroke: resolvedColor, strokeWidth: 1.8, strokeDasharray: "6 5" }),
      /* @__PURE__ */ jsx29("line", { x1: O.x, y1: O.y, x2: negY.x, y2: negY.y, stroke: resolvedColor, strokeWidth: 1.8, strokeDasharray: "6 5" }),
      /* @__PURE__ */ jsx29("line", { x1: O.x, y1: O.y, x2: negZ.x, y2: negZ.y, stroke: resolvedColor, strokeWidth: 1.8, strokeDasharray: "6 5" })
    ] }),
    /* @__PURE__ */ jsx29("line", { x1: O.x, y1: O.y, x2: X.x, y2: X.y, stroke: resolvedColor, strokeWidth: 2.6 }),
    /* @__PURE__ */ jsx29("line", { x1: O.x, y1: O.y, x2: Y.x, y2: Y.y, stroke: resolvedColor, strokeWidth: 2.6 }),
    /* @__PURE__ */ jsx29("line", { x1: O.x, y1: O.y, x2: Z.x, y2: Z.y, stroke: resolvedColor, strokeWidth: 2.6 }),
    renderArrowHead(O.x, O.y, X.x, X.y, resolvedColor),
    renderArrowHead(O.x, O.y, Y.x, Y.y, resolvedColor),
    renderArrowHead(O.x, O.y, Z.x, Z.y, resolvedColor),
    /* @__PURE__ */ jsx29(SvgLatex24, { latex: "O", x: O.x - 16, y: O.y + 18, fontSize: 22, color: resolvedColor, halo: true }),
    /* @__PURE__ */ jsx29(SvgLatex24, { latex: "x", x: X.x - 12, y: X.y + 18, fontSize: 24, color: theme.colors.textMuted, opacity: progress, halo: true }),
    /* @__PURE__ */ jsx29(SvgLatex24, { latex: "y", x: Y.x + 16, y: Y.y + 4, fontSize: 24, color: theme.colors.textMuted, opacity: progress, halo: true }),
    /* @__PURE__ */ jsx29(SvgLatex24, { latex: "z", x: Z.x, y: Z.y - 22, fontSize: 24, color: theme.colors.textMuted, opacity: progress, halo: true }),
    showUnitVectors && progress > 0.45 && /* @__PURE__ */ jsxs28("g", { opacity: interpolate23(progress, [0.45, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), children: [
      /* @__PURE__ */ jsx29("line", { x1: O.x, y1: O.y, x2: ui.x, y2: ui.y, stroke: theme.colors.danger, strokeWidth: 4 }),
      renderArrowHead(O.x, O.y, ui.x, ui.y, theme.colors.danger, 10),
      /* @__PURE__ */ jsx29(SvgLatex24, { latex: "\\vec{i}", x: ui.x - 14, y: ui.y - 12, fontSize: 20, color: theme.colors.danger, halo: true }),
      /* @__PURE__ */ jsx29("line", { x1: O.x, y1: O.y, x2: uj.x, y2: uj.y, stroke: theme.colors.success, strokeWidth: 4 }),
      renderArrowHead(O.x, O.y, uj.x, uj.y, theme.colors.success, 10),
      /* @__PURE__ */ jsx29(SvgLatex24, { latex: "\\vec{j}", x: uj.x, y: uj.y + 20, fontSize: 20, color: theme.colors.success, halo: true }),
      /* @__PURE__ */ jsx29("line", { x1: O.x, y1: O.y, x2: uk.x, y2: uk.y, stroke: theme.colors.accent, strokeWidth: 4 }),
      renderArrowHead(O.x, O.y, uk.x, uk.y, theme.colors.accent, 10),
      /* @__PURE__ */ jsx29(SvgLatex24, { latex: "\\vec{k}", x: uk.x + 18, y: uk.y, fontSize: 20, color: theme.colors.accent, halo: true })
    ] })
  ] });
};

// src/libs/math/RiemannSum.tsx
import { interpolate as interpolate24 } from "remotion";
import { SvgLatex as SvgLatex25, useSafeFrame as useSafeFrame26, useVideoTheme as useVideoTheme30 } from "@lib/core";
import { jsx as jsx30, jsxs as jsxs29 } from "react/jsx-runtime";
var RiemannSum = ({
  fn,
  fromX,
  toX,
  subdivisions = 8,
  method = "left",
  fill,
  stroke,
  showSumLabel = true,
  delayFrames = 0,
  durationFrames = 56
}) => {
  const theme = useVideoTheme30();
  const resolvedFill = fill ?? theme.colors.accentSoft;
  const resolvedStroke = stroke ?? theme.colors.accent;
  const frame = useSafeFrame26();
  const { plotBounds, toSvgX, toSvgY } = useCoordinateSystem();
  const resolvedFn = normalizeScalarFn(fn);
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate24(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  if (progress <= 0.01) {
    return null;
  }
  const isMultiStage = Array.isArray(subdivisions);
  const stages = isMultiStage ? subdivisions : [subdivisions];
  const stageIdx = isMultiStage ? Math.min(stages.length - 1, Math.floor(progress * stages.length)) : 0;
  const n = Math.max(1, Math.round(stages[stageIdx] ?? 8));
  const minX = Math.min(fromX, toX);
  const maxX = Math.max(fromX, toX);
  const dx = (maxX - minX) / n;
  const yZeroSvg = toSvgY(0);
  let approxSum = 0;
  const shapes = Array.from({ length: n }).map((_, i) => {
    const xL = minX + i * dx;
    const xR = xL + dx;
    const sxL = toSvgX(xL);
    const sxR = toSvgX(xR);
    const itemProgress = isMultiStage ? 1 : interpolate24(progress * n - i * 0.5, [0, 1], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp"
    });
    if (method === "trapezoid") {
      const yL = resolvedFn(xL);
      const yR = resolvedFn(xR);
      if (!Number.isFinite(yL) || !Number.isFinite(yR)) {
        return null;
      }
      approxSum += 0.5 * (yL + yR) * dx;
      const syL = yZeroSvg + (toSvgY(yL) - yZeroSvg) * itemProgress;
      const syR = yZeroSvg + (toSvgY(yR) - yZeroSvg) * itemProgress;
      const d = `M ${sxL.toFixed(2)} ${yZeroSvg.toFixed(2)} L ${sxL.toFixed(2)} ${syL.toFixed(2)} L ${sxR.toFixed(2)} ${syR.toFixed(2)} L ${sxR.toFixed(2)} ${yZeroSvg.toFixed(2)} Z`;
      return /* @__PURE__ */ jsx30(
        "path",
        {
          d,
          fill: resolvedFill,
          stroke: resolvedStroke,
          strokeWidth: 1.8
        },
        i
      );
    }
    const sampleX = method === "right" ? xR : method === "midpoint" ? (xL + xR) / 2 : xL;
    const yVal = resolvedFn(sampleX);
    if (!Number.isFinite(yVal)) {
      return null;
    }
    approxSum += yVal * dx;
    const syTarget = toSvgY(yVal);
    const syCur = yZeroSvg + (syTarget - yZeroSvg) * itemProgress;
    const rectY = Math.min(yZeroSvg, syCur);
    const rectH = Math.abs(syCur - yZeroSvg);
    return /* @__PURE__ */ jsx30(
      "rect",
      {
        x: sxL,
        y: rectY,
        width: Math.max(0.5, sxR - sxL),
        height: rectH,
        fill: resolvedFill,
        stroke: resolvedStroke,
        strokeWidth: 1.8
      },
      i
    );
  });
  return /* @__PURE__ */ jsxs29("g", { children: [
    shapes,
    showSumLabel && /* @__PURE__ */ jsx30(
      SvgLatex25,
      {
        latex: `n = ${n}, \\quad S_n \\approx ${approxSum.toFixed(3)}`,
        x: plotBounds.left + 16,
        y: plotBounds.top + 24,
        fontSize: 22,
        color: resolvedStroke,
        anchor: "start",
        boxWidth: 320,
        boxHeight: 40,
        halo: true
      }
    )
  ] });
};

// src/libs/math/CobwebPlot.tsx
import { useMemo as useMemo12 } from "react";
import { interpolate as interpolate25 } from "remotion";
import { SvgLatex as SvgLatex26, useSafeFrame as useSafeFrame27, useVideoTheme as useVideoTheme31 } from "@lib/core";
import { jsx as jsx31, jsxs as jsxs30 } from "react/jsx-runtime";
var CobwebPlot = ({
  fn,
  u0,
  steps = 6,
  showDiagonal = true,
  showStepLabels = true,
  maxStepLabels = 4,
  color,
  diagonalColor,
  delayFrames = 0,
  framesPerStep = 14
}) => {
  const theme = useVideoTheme31();
  const resolvedColor = color ?? theme.colors.warning;
  const resolvedDiag = diagonalColor ?? theme.colors.textMuted;
  const frame = useSafeFrame27();
  const { xDomain, yDomain, toSvgX, toSvgY } = useCoordinateSystem();
  const resolvedFn = useMemo12(() => normalizeScalarFn(fn), [fn]);
  const { segments, termPoints } = useMemo12(() => {
    const segs = [];
    const terms = [{ val: u0, idx: 0 }];
    let u = u0;
    for (let i = 0; i < steps; i++) {
      const nextU = resolvedFn(u);
      if (!Number.isFinite(nextU)) {
        break;
      }
      const startY = i === 0 ? 0 : u;
      segs.push({
        from: { x: toSvgX(u), y: toSvgY(startY) },
        to: { x: toSvgX(u), y: toSvgY(nextU) },
        stepIdx: i * 2
      });
      segs.push({
        from: { x: toSvgX(u), y: toSvgY(nextU) },
        to: { x: toSvgX(nextU), y: toSvgY(nextU) },
        stepIdx: i * 2 + 1
      });
      terms.push({ val: nextU, idx: i + 1 });
      u = nextU;
    }
    return { segments: segs, termPoints: terms };
  }, [resolvedFn, u0, steps, toSvgX, toSvgY]);
  const diagMin = Math.max(xDomain[0], yDomain[0]);
  const diagMax = Math.min(xDomain[1], yDomain[1]);
  const localFrame = frame - delayFrames;
  const diagProgress = interpolate25(localFrame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const halfStepFrames = Math.max(4, framesPerStep / 2);
  return /* @__PURE__ */ jsxs30("g", { children: [
    showDiagonal && diagMax > diagMin && diagProgress > 0.01 && /* @__PURE__ */ jsx31(
      "line",
      {
        x1: toSvgX(diagMin),
        y1: toSvgY(diagMin),
        x2: toSvgX(diagMin + (diagMax - diagMin) * diagProgress),
        y2: toSvgY(diagMin + (diagMax - diagMin) * diagProgress),
        stroke: resolvedDiag,
        strokeWidth: 2.2,
        strokeDasharray: "8 6"
      }
    ),
    segments.map((seg, idx) => {
      const segDelay = 10 + seg.stepIdx * halfStepFrames;
      const p = interpolate25(localFrame - segDelay, [0, halfStepFrames], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp"
      });
      if (p <= 0.01) {
        return null;
      }
      const cx = seg.from.x + (seg.to.x - seg.from.x) * p;
      const cy = seg.from.y + (seg.to.y - seg.from.y) * p;
      return /* @__PURE__ */ jsxs30("g", { children: [
        /* @__PURE__ */ jsx31(
          "line",
          {
            x1: seg.from.x,
            y1: seg.from.y,
            x2: cx,
            y2: cy,
            stroke: resolvedColor,
            strokeWidth: 2.8,
            strokeLinecap: "round"
          }
        ),
        p > 0.95 && seg.stepIdx % 2 === 0 && /* @__PURE__ */ jsx31("circle", { cx: seg.to.x, cy: seg.to.y, r: 4.5, fill: resolvedColor })
      ] }, idx);
    }),
    showStepLabels && termPoints.slice(0, maxStepLabels).map((tp) => {
      const tpDelay = 10 + tp.idx * framesPerStep;
      const op = interpolate25(localFrame - tpDelay, [0, 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp"
      });
      if (op <= 0.01) {
        return null;
      }
      const sx = toSvgX(tp.val);
      const syZero = toSvgY(0);
      return /* @__PURE__ */ jsxs30("g", { opacity: op, children: [
        /* @__PURE__ */ jsx31("circle", { cx: sx, cy: syZero, r: 4, fill: resolvedColor }),
        /* @__PURE__ */ jsx31(
          SvgLatex26,
          {
            latex: `u_${tp.idx}`,
            x: sx,
            y: syZero + 24,
            fontSize: 19,
            color: resolvedColor,
            halo: true
          }
        )
      ] }, `ut-${tp.idx}`);
    })
  ] });
};

// src/libs/math/VennDiagram.tsx
import { interpolate as interpolate26 } from "remotion";
import { SvgLatex as SvgLatex27, useSafeFrame as useSafeFrame28, useSvgId as useSvgId9, useVideoTheme as useVideoTheme32 } from "@lib/core";
import { jsx as jsx32, jsxs as jsxs31 } from "react/jsx-runtime";
var VennDiagram = ({
  sets,
  highlightRegion,
  regionLabels = {},
  universeLabel = "\\Omega",
  width = 840,
  height = 540,
  delayFrames = 0,
  durationFrames = 28,
  style
}) => {
  const theme = useVideoTheme32();
  const frame = useSafeFrame28();
  const clipA = useSvgId9("venn-clip-a");
  const clipB = useSvgId9("venn-clip-b");
  const clipC = useSvgId9("venn-clip-c");
  const maskMinusB = useSvgId9("venn-mask-minus-b");
  const maskMinusA = useSvgId9("venn-mask-minus-a");
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate26(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const isThree = sets.length >= 3;
  const cx = width / 2;
  const cy = height / 2 + 10;
  const r = isThree ? Math.min(width, height) * 0.24 : Math.min(width, height) * 0.28;
  const circleCenters = isThree ? [
    { x: cx - r * 0.56, y: cy - r * 0.34 },
    { x: cx + r * 0.56, y: cy - r * 0.34 },
    { x: cx, y: cy + r * 0.56 }
  ] : [
    { x: cx - r * 0.58, y: cy },
    { x: cx + r * 0.58, y: cy }
  ];
  const defaultColors = [theme.colors.accent, theme.colors.warning, theme.colors.success];
  const resolvedSets = sets.slice(0, 3).map((s, idx) => ({
    ...s,
    color: s.color ?? defaultColors[idx],
    center: circleCenters[idx]
  }));
  const renderHighlight = () => {
    if (!highlightRegion || resolvedSets.length < 2) {
      return null;
    }
    const cA = resolvedSets[0].center;
    const cB = resolvedSets[1].center;
    const cC = resolvedSets[2]?.center;
    const hiFill = theme.colors.accent;
    const hiOp = 0.34 * progress;
    switch (highlightRegion) {
      case "A":
        return /* @__PURE__ */ jsx32("circle", { cx: cA.x, cy: cA.y, r, fill: resolvedSets[0].color, fillOpacity: hiOp });
      case "B":
        return /* @__PURE__ */ jsx32("circle", { cx: cB.x, cy: cB.y, r, fill: resolvedSets[1].color, fillOpacity: hiOp });
      case "C":
        return cC ? /* @__PURE__ */ jsx32("circle", { cx: cC.x, cy: cC.y, r, fill: resolvedSets[2].color, fillOpacity: hiOp }) : null;
      case "A_OR_B":
        return /* @__PURE__ */ jsxs31("g", { fill: hiFill, fillOpacity: hiOp, children: [
          /* @__PURE__ */ jsx32("circle", { cx: cA.x, cy: cA.y, r }),
          /* @__PURE__ */ jsx32("circle", { cx: cB.x, cy: cB.y, r })
        ] });
      case "ALL":
        return /* @__PURE__ */ jsx32("g", { fill: hiFill, fillOpacity: hiOp, children: resolvedSets.map((s) => /* @__PURE__ */ jsx32("circle", { cx: s.center.x, cy: s.center.y, r }, s.id)) });
      case "A_AND_B":
        return /* @__PURE__ */ jsx32(
          "circle",
          {
            cx: cA.x,
            cy: cA.y,
            r,
            fill: hiFill,
            fillOpacity: hiOp,
            clipPath: `url(#${clipB})`
          }
        );
      case "A_AND_B_AND_C":
        return cC ? /* @__PURE__ */ jsx32("g", { clipPath: `url(#${clipC})`, children: /* @__PURE__ */ jsx32(
          "circle",
          {
            cx: cA.x,
            cy: cA.y,
            r,
            fill: hiFill,
            fillOpacity: hiOp,
            clipPath: `url(#${clipB})`
          }
        ) }) : null;
      case "A_MINUS_B":
        return /* @__PURE__ */ jsx32(
          "circle",
          {
            cx: cA.x,
            cy: cA.y,
            r,
            fill: resolvedSets[0].color,
            fillOpacity: hiOp,
            mask: `url(#${maskMinusB})`
          }
        );
      case "B_MINUS_A":
        return /* @__PURE__ */ jsx32(
          "circle",
          {
            cx: cB.x,
            cy: cB.y,
            r,
            fill: resolvedSets[1].color,
            fillOpacity: hiOp,
            mask: `url(#${maskMinusA})`
          }
        );
      default:
        return null;
    }
  };
  const regionPositions = isThree ? {
    onlyA: { x: cx - r * 0.95, y: cy - r * 0.55 },
    onlyB: { x: cx + r * 0.95, y: cy - r * 0.55 },
    onlyC: { x: cx, y: cy + r * 1.05 },
    AandB: { x: cx, y: cy - r * 0.5 },
    BandC: { x: cx + r * 0.45, y: cy + r * 0.25 },
    CandA: { x: cx - r * 0.45, y: cy + r * 0.25 },
    center: { x: cx, y: cy - r * 0.04 },
    outside: { x: width - 92, y: height - 56 }
  } : {
    onlyA: { x: cx - r * 0.88, y: cy },
    AandB: { x: cx, y: cy },
    onlyB: { x: cx + r * 0.88, y: cy },
    outside: { x: width - 92, y: height - 56 }
  };
  return /* @__PURE__ */ jsxs31(
    "svg",
    {
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      "aria-label": "Venn diagram",
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        fontFamily: theme.typography.fontFamily,
        ...style
      },
      children: [
        /* @__PURE__ */ jsxs31("defs", { children: [
          resolvedSets[0] && /* @__PURE__ */ jsx32("clipPath", { id: clipA, children: /* @__PURE__ */ jsx32("circle", { cx: resolvedSets[0].center.x, cy: resolvedSets[0].center.y, r }) }),
          resolvedSets[1] && /* @__PURE__ */ jsx32("clipPath", { id: clipB, children: /* @__PURE__ */ jsx32("circle", { cx: resolvedSets[1].center.x, cy: resolvedSets[1].center.y, r }) }),
          resolvedSets[2] && /* @__PURE__ */ jsx32("clipPath", { id: clipC, children: /* @__PURE__ */ jsx32("circle", { cx: resolvedSets[2].center.x, cy: resolvedSets[2].center.y, r }) }),
          resolvedSets[1] && /* @__PURE__ */ jsxs31("mask", { id: maskMinusB, children: [
            /* @__PURE__ */ jsx32("rect", { x: 0, y: 0, width, height, fill: "white" }),
            /* @__PURE__ */ jsx32("circle", { cx: resolvedSets[1].center.x, cy: resolvedSets[1].center.y, r, fill: "black" })
          ] }),
          resolvedSets[0] && /* @__PURE__ */ jsxs31("mask", { id: maskMinusA, children: [
            /* @__PURE__ */ jsx32("rect", { x: 0, y: 0, width, height, fill: "white" }),
            /* @__PURE__ */ jsx32("circle", { cx: resolvedSets[0].center.x, cy: resolvedSets[0].center.y, r, fill: "black" })
          ] })
        ] }),
        /* @__PURE__ */ jsx32(
          "rect",
          {
            x: 12,
            y: 12,
            width: width - 24,
            height: height - 24,
            rx: 16,
            fill: theme.colors.surface,
            stroke: theme.colors.border,
            strokeWidth: 2
          }
        ),
        universeLabel && /* @__PURE__ */ jsx32(
          SvgLatex27,
          {
            latex: universeLabel,
            x: 46,
            y: 46,
            fontSize: 26,
            color: theme.colors.textMuted
          }
        ),
        renderHighlight(),
        resolvedSets.map((s, idx) => {
          const setOp = interpolate26(progress * resolvedSets.length - idx * 0.4, [0, 1], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          });
          const labelDx = idx === 0 ? -r * 0.85 : idx === 1 ? r * 0.85 : 0;
          const labelDy = idx === 2 ? r * 1.15 : -r * 0.96;
          return /* @__PURE__ */ jsxs31("g", { opacity: setOp, children: [
            /* @__PURE__ */ jsx32(
              "circle",
              {
                cx: s.center.x,
                cy: s.center.y,
                r,
                fill: s.color,
                fillOpacity: highlightRegion ? 0.05 : 0.14,
                stroke: s.color,
                strokeWidth: 3.2
              }
            ),
            /* @__PURE__ */ jsx32(
              SvgLatex27,
              {
                latex: s.label,
                x: s.center.x + labelDx,
                y: s.center.y + labelDy,
                fontSize: 26,
                color: s.color,
                halo: true
              }
            )
          ] }, s.id);
        }),
        Object.entries(regionLabels).map(([key, latexVal]) => {
          const pos = regionPositions[key];
          if (!pos) {
            return null;
          }
          return /* @__PURE__ */ jsx32(
            SvgLatex27,
            {
              latex: latexVal,
              x: pos.x,
              y: pos.y,
              fontSize: 24,
              color: theme.colors.textPrimary,
              opacity: progress,
              halo: true
            },
            key
          );
        })
      ]
    }
  );
};

// src/libs/math/TermGrouping.tsx
import React17 from "react";
import { interpolate as interpolate27 } from "remotion";
import { Latex as Latex3, useSafeFrame as useSafeFrame29, useVideoTheme as useVideoTheme33 } from "@lib/core";
import { jsx as jsx33, jsxs as jsxs32 } from "react/jsx-runtime";
var HorizontalCurlyBrace = ({ color, flipTop = false }) => {
  const path = flipTop ? "M 2 22 Q 2 10 18 10 L 86 10 Q 100 10 100 2 Q 100 10 114 10 L 182 10 Q 198 10 198 22" : "M 2 2 Q 2 14 18 14 L 86 14 Q 100 14 100 22 Q 100 14 114 14 L 182 14 Q 198 14 198 2";
  return /* @__PURE__ */ jsx33(
    "svg",
    {
      width: "100%",
      height: 24,
      viewBox: "0 0 200 24",
      preserveAspectRatio: "none",
      "aria-hidden": "true",
      style: { display: "block", maxWidth: "100%", height: "auto", overflow: "visible" },
      children: /* @__PURE__ */ jsx33(
        "path",
        {
          d: path,
          fill: "none",
          stroke: color,
          strokeWidth: 2.5,
          strokeLinecap: "round",
          vectorEffect: "non-scaling-stroke"
        }
      )
    }
  );
};
var TermGrouping = ({
  groups,
  fontSize = 38,
  staggerFrames = 20,
  style
}) => {
  const theme = useVideoTheme33();
  const frame = useSafeFrame29();
  return /* @__PURE__ */ jsx33(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: 14,
        fontFamily: theme.typography.fontFamily,
        ...style
      },
      children: groups.map((item, idx) => {
        const delay = item.delayFrames ?? idx * staggerFrames;
        const localFrame = frame - delay;
        const braceProgress = interpolate27(localFrame, [0, 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp"
        });
        const accentColor = item.color ?? theme.colors.accent;
        const hasAnnotation = Boolean(item.annotation || item.annotationMath);
        const isTop = item.position === "top";
        const annotationBlock = hasAnnotation && /* @__PURE__ */ jsxs32(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              opacity: braceProgress
            },
            children: [
              !isTop && /* @__PURE__ */ jsx33(HorizontalCurlyBrace, { color: accentColor }),
              /* @__PURE__ */ jsxs32(
                "div",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: Math.max(18, Math.round(fontSize * 0.56)),
                    fontWeight: 600,
                    color: accentColor,
                    whiteSpace: "nowrap"
                  },
                  children: [
                    item.annotation && /* @__PURE__ */ jsx33("span", { children: item.annotation }),
                    item.annotationMath && /* @__PURE__ */ jsx33(
                      Latex3,
                      {
                        latex: item.annotationMath,
                        fontSize: Math.max(18, Math.round(fontSize * 0.58)),
                        color: accentColor
                      }
                    )
                  ]
                }
              ),
              isTop && /* @__PURE__ */ jsx33(HorizontalCurlyBrace, { color: accentColor, flipTop: true })
            ]
          }
        );
        return /* @__PURE__ */ jsxs32(React17.Fragment, { children: [
          item.operatorBefore && /* @__PURE__ */ jsx33(
            Latex3,
            {
              latex: item.operatorBefore,
              fontSize,
              color: theme.colors.textSecondary
            }
          ),
          /* @__PURE__ */ jsxs32(
            "div",
            {
              style: {
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6
              },
              children: [
                isTop && annotationBlock,
                /* @__PURE__ */ jsx33(
                  "div",
                  {
                    style: {
                      padding: item.highlight ? "6px 14px" : "4px 6px",
                      borderRadius: 10,
                      backgroundColor: item.highlight ? theme.colors.accentSoft : "transparent"
                    },
                    children: /* @__PURE__ */ jsx33(
                      Latex3,
                      {
                        latex: item.latex,
                        fontSize,
                        color: item.highlight || hasAnnotation ? accentColor : theme.colors.textPrimary
                      }
                    )
                  }
                ),
                !isTop && annotationBlock
              ]
            }
          )
        ] }, item.id);
      })
    }
  );
};

// src/libs/math/SolidOfRevolution.tsx
import { useMemo as useMemo13 } from "react";
import { interpolate as interpolate28 } from "remotion";
import { SvgLatex as SvgLatex28, useSafeFrame as useSafeFrame30, useSvgId as useSvgId10, useVideoTheme as useVideoTheme34 } from "@lib/core";
import { jsx as jsx34, jsxs as jsxs33 } from "react/jsx-runtime";
var SolidOfRevolution = ({
  fn,
  lowerFn,
  fromX,
  toX,
  samples = 64,
  ringCount = 5,
  ellipseAspect = 0.28,
  sliceAtX,
  sliceThickness,
  sliceLabel = "R = f(x)",
  showMirrorCurve = true,
  fill,
  stroke,
  sliceColor,
  delayFrames = 0,
  durationFrames = 48
}) => {
  const theme = useVideoTheme34();
  const resolvedFill = fill ?? theme.colors.accentSoft;
  const resolvedStroke = stroke ?? theme.colors.accent;
  const resolvedSlice = sliceColor ?? theme.colors.warning;
  const frame = useSafeFrame30();
  const { viewBoxHeight, toSvgX, toSvgY } = useCoordinateSystem();
  const clipId = useSvgId10("solid-rev-clip");
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate28(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const minX = Math.min(fromX, toX);
  const maxX = Math.max(fromX, toX);
  const spanX = Math.max(1e-6, maxX - minX);
  const resolvedFn = useMemo13(() => normalizeScalarFn(fn), [fn]);
  const resolvedLowerFn = useMemo13(
    () => lowerFn ? normalizeScalarFn(lowerFn) : void 0,
    [lowerFn]
  );
  const { envelopePath, mirrorPath, upperPath, rings } = useMemo13(() => {
    const count = Math.max(16, samples);
    const upperPts = [];
    const lowerMirrorPts = [];
    const innerTopPts = [];
    const innerBotPts = [];
    for (let i = 0; i <= count; i++) {
      const x = minX + spanX * i / count;
      const y1 = Math.abs(resolvedFn(x));
      const y2 = resolvedLowerFn ? Math.abs(resolvedLowerFn(x)) : 0;
      const rOut = Math.max(y1, y2);
      const rIn = resolvedLowerFn ? Math.min(y1, y2) : 0;
      if (!Number.isFinite(rOut) || !Number.isFinite(rIn)) {
        continue;
      }
      const sx = toSvgX(x);
      upperPts.push({ x: sx, y: toSvgY(rOut) });
      lowerMirrorPts.push({ x: sx, y: toSvgY(-rOut) });
      if (resolvedLowerFn) {
        innerTopPts.push({ x: sx, y: toSvgY(rIn) });
        innerBotPts.push({ x: sx, y: toSvgY(-rIn) });
      }
    }
    const toLine = (pts) => pts.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");
    let envPath = "";
    if (upperPts.length >= 2) {
      envPath = `${toLine(upperPts)} ${[...lowerMirrorPts].reverse().map((p) => `L ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ")} Z`;
    }
    const rCount = Math.max(2, ringCount);
    const ringItems = Array.from({ length: rCount }).map((_, idx) => {
      const t = rCount === 1 ? 0.5 : idx / (rCount - 1);
      const x = minX + spanX * t;
      const y1 = Math.abs(resolvedFn(x));
      const y2 = resolvedLowerFn ? Math.abs(resolvedLowerFn(x)) : 0;
      const rOut = Math.max(y1, y2);
      const rIn = resolvedLowerFn ? Math.min(y1, y2) : 0;
      const cx = toSvgX(x);
      const cy = toSvgY(0);
      const ryOut = Math.abs(toSvgY(rOut) - cy);
      const rxOut = ryOut * ellipseAspect;
      const ryIn = Math.abs(toSvgY(rIn) - cy);
      const rxIn = ryIn * ellipseAspect;
      return {
        x,
        cx,
        cy,
        rxOut,
        ryOut,
        rxIn,
        ryIn,
        isEndpoint: idx === 0 || idx === rCount - 1
      };
    });
    return {
      envelopePath: envPath,
      upperPath: toLine(upperPts),
      mirrorPath: toLine(lowerMirrorPts),
      rings: ringItems
    };
  }, [resolvedFn, resolvedLowerFn, minX, spanX, samples, ringCount, ellipseAspect, toSvgX, toSvgY]);
  if (progress <= 0.01) {
    return null;
  }
  const svgFromX = toSvgX(minX);
  const svgToX = toSvgX(maxX);
  const clipLeft = Math.min(svgFromX, svgToX) - 60;
  const clipSpan = Math.abs(svgToX - svgFromX) + 120;
  const renderEllipseHalves = (cx, cy, rx, ry, keyPrefix, strokeColor, width, solidBack = false) => {
    if (ry < 1) {
      return null;
    }
    const safeRx = Math.max(1.5, rx);
    const backD = `M ${cx.toFixed(2)} ${(cy - ry).toFixed(2)} A ${safeRx.toFixed(2)} ${ry.toFixed(2)} 0 0 0 ${cx.toFixed(2)} ${(cy + ry).toFixed(2)}`;
    const frontD = `M ${cx.toFixed(2)} ${(cy - ry).toFixed(2)} A ${safeRx.toFixed(2)} ${ry.toFixed(2)} 0 0 1 ${cx.toFixed(2)} ${(cy + ry).toFixed(2)}`;
    return /* @__PURE__ */ jsxs33("g", { children: [
      /* @__PURE__ */ jsx34(
        "path",
        {
          d: backD,
          fill: "none",
          stroke: strokeColor,
          strokeWidth: width,
          strokeDasharray: solidBack ? void 0 : "6 5",
          strokeOpacity: solidBack ? 0.85 : 0.6
        }
      ),
      /* @__PURE__ */ jsx34(
        "path",
        {
          d: frontD,
          fill: "none",
          stroke: strokeColor,
          strokeWidth: width,
          strokeOpacity: 0.95
        }
      )
    ] }, keyPrefix);
  };
  const renderSlice = () => {
    if (sliceAtX === void 0) {
      return null;
    }
    const rawSx = typeof sliceAtX === "function" ? sliceAtX(progress) : sliceAtX;
    const sx = Math.max(minX, Math.min(maxX, rawSx));
    const y1 = Math.abs(resolvedFn(sx));
    const y2 = resolvedLowerFn ? Math.abs(resolvedLowerFn(sx)) : 0;
    const rOut = Math.max(y1, y2);
    const rIn = resolvedLowerFn ? Math.min(y1, y2) : 0;
    if (!Number.isFinite(rOut)) {
      return null;
    }
    const cx = toSvgX(sx);
    const cy = toSvgY(0);
    const topY = toSvgY(rOut);
    const ryOut = Math.abs(topY - cy);
    const rxOut = Math.max(2, ryOut * ellipseAspect);
    const ryIn = Math.abs(toSvgY(rIn) - cy);
    const rxIn = Math.max(1, ryIn * ellipseAspect);
    const dxWidth = Math.abs(toSvgX(sx + (sliceThickness ?? spanX * 0.03)) - cx);
    const bandW = Math.max(4, dxWidth);
    const sliceReveal = interpolate28(progress, [0.35, 0.85], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp"
    });
    if (sliceReveal <= 0.01) {
      return null;
    }
    return /* @__PURE__ */ jsxs33("g", { opacity: sliceReveal, children: [
      /* @__PURE__ */ jsx34(
        "path",
        {
          d: `M ${cx.toFixed(2)} ${(cy - ryOut).toFixed(2)} L ${(cx + bandW).toFixed(2)} ${(cy - ryOut).toFixed(2)} A ${rxOut.toFixed(2)} ${ryOut.toFixed(2)} 0 0 1 ${(cx + bandW).toFixed(2)} ${(cy + ryOut).toFixed(2)} L ${cx.toFixed(2)} ${(cy + ryOut).toFixed(2)} Z`,
          fill: resolvedSlice,
          fillOpacity: 0.28,
          stroke: resolvedSlice,
          strokeWidth: 1.8
        }
      ),
      /* @__PURE__ */ jsx34(
        "ellipse",
        {
          cx,
          cy,
          rx: rxOut,
          ry: ryOut,
          fill: resolvedSlice,
          fillOpacity: 0.34,
          stroke: resolvedSlice,
          strokeWidth: 2.6
        }
      ),
      lowerFn && ryIn > 2 && /* @__PURE__ */ jsx34(
        "ellipse",
        {
          cx,
          cy,
          rx: rxIn,
          ry: ryIn,
          fill: theme.colors.background,
          fillOpacity: 0.85,
          stroke: resolvedSlice,
          strokeWidth: 2
        }
      ),
      /* @__PURE__ */ jsx34(
        "line",
        {
          x1: cx,
          y1: cy,
          x2: cx,
          y2: topY,
          stroke: resolvedSlice,
          strokeWidth: 3
        }
      ),
      /* @__PURE__ */ jsx34("circle", { cx, cy, r: 4, fill: resolvedSlice }),
      /* @__PURE__ */ jsx34("circle", { cx, cy: topY, r: 4.5, fill: resolvedSlice }),
      sliceLabel && /* @__PURE__ */ jsx34(
        SvgLatex28,
        {
          latex: sliceLabel,
          x: cx + Math.max(18, rxOut + 14),
          y: (cy + topY) / 2,
          anchor: "start",
          fontSize: 22,
          color: resolvedSlice,
          halo: true
        }
      )
    ] });
  };
  return /* @__PURE__ */ jsxs33("g", { children: [
    /* @__PURE__ */ jsx34("defs", { children: /* @__PURE__ */ jsx34("clipPath", { id: clipId, children: /* @__PURE__ */ jsx34(
      "rect",
      {
        x: clipLeft,
        y: 0,
        width: clipSpan * progress,
        height: viewBoxHeight
      }
    ) }) }),
    /* @__PURE__ */ jsxs33("g", { clipPath: `url(#${clipId})`, children: [
      envelopePath && /* @__PURE__ */ jsx34("path", { d: envelopePath, fill: resolvedFill, fillOpacity: 0.36, stroke: "none" }),
      upperPath && /* @__PURE__ */ jsx34(
        "path",
        {
          d: upperPath,
          fill: "none",
          stroke: resolvedStroke,
          strokeWidth: 3.2,
          strokeLinecap: "round"
        }
      ),
      showMirrorCurve && mirrorPath && /* @__PURE__ */ jsx34(
        "path",
        {
          d: mirrorPath,
          fill: "none",
          stroke: resolvedStroke,
          strokeWidth: 2.4,
          strokeDasharray: "7 5",
          strokeOpacity: 0.8
        }
      ),
      rings.map((ring, idx) => /* @__PURE__ */ jsxs33("g", { children: [
        renderEllipseHalves(
          ring.cx,
          ring.cy,
          ring.rxOut,
          ring.ryOut,
          `out-${idx}`,
          resolvedStroke,
          ring.isEndpoint ? 2.6 : 1.8,
          idx === 0
        ),
        lowerFn && renderEllipseHalves(
          ring.cx,
          ring.cy,
          ring.rxIn,
          ring.ryIn,
          `in-${idx}`,
          theme.colors.textMuted,
          1.6
        )
      ] }, `ring-${idx}`))
    ] }),
    renderSlice()
  ] });
};

// src/libs/math/CombinatorialGrid.tsx
import { interpolate as interpolate29 } from "remotion";
import {
  computePolylineLength as computePolylineLength4,
  SvgLatex as SvgLatex29,
  useSafeFrame as useSafeFrame31,
  useVideoTheme as useVideoTheme35
} from "@lib/core";
import { jsx as jsx35, jsxs as jsxs34 } from "react/jsx-runtime";
var CombinatorialGrid = ({
  rows,
  cols,
  origin = "bottom-left",
  checkerboard = false,
  highlightedCells = [],
  paths = [],
  showCoordinates = true,
  cellSize,
  width = 860,
  height = 640,
  delayFrames = 0,
  durationFrames = 26,
  staggerFrames = 10,
  ariaLabel = "Combinatorial lattice grid",
  style
}) => {
  const theme = useVideoTheme35();
  const frame = useSafeFrame31();
  const safeRows = Math.max(1, Math.round(rows));
  const safeCols = Math.max(1, Math.round(cols));
  const padLeft = showCoordinates ? 76 : 40;
  const padRight = 40;
  const padTop = 40;
  const padBottom = showCoordinates ? 72 : 40;
  const availW = Math.max(100, width - padLeft - padRight);
  const availH = Math.max(100, height - padTop - padBottom);
  const resolvedCell = cellSize ?? Math.min(availW / safeCols, availH / safeRows);
  const gridW = resolvedCell * safeCols;
  const gridH = resolvedCell * safeRows;
  const startX = padLeft + (availW - gridW) / 2;
  const startY = padTop + (availH - gridH) / 2;
  const localFrame = frame - delayFrames;
  const baseProgress = durationFrames > 0 ? interpolate29(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const vertexToSvg = (colCoord, rowCoord) => ({
    x: startX + colCoord * resolvedCell,
    y: origin === "bottom-left" ? startY + gridH - rowCoord * resolvedCell : startY + rowCoord * resolvedCell
  });
  const cellTopLeftSvg = (row, col) => ({
    x: startX + col * resolvedCell,
    y: origin === "bottom-left" ? startY + gridH - (row + 1) * resolvedCell : startY + row * resolvedCell
  });
  return /* @__PURE__ */ jsxs34(
    "svg",
    {
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      "aria-label": ariaLabel,
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        fontFamily: theme.typography.fontFamily,
        ...style
      },
      children: [
        /* @__PURE__ */ jsx35("g", { opacity: baseProgress, children: Array.from({ length: safeRows }).map(
          (_, r) => Array.from({ length: safeCols }).map((__, c) => {
            const tl = cellTopLeftSvg(r, c);
            const isDarkCell = checkerboard && (r + c) % 2 === 1;
            return /* @__PURE__ */ jsx35(
              "rect",
              {
                x: tl.x,
                y: tl.y,
                width: resolvedCell,
                height: resolvedCell,
                fill: isDarkCell ? theme.colors.surfaceElevated : theme.colors.surface,
                fillOpacity: isDarkCell ? 0.9 : 0.45
              },
              `cell-${r}-${c}`
            );
          })
        ) }),
        highlightedCells.map((hc, idx) => {
          if (hc.row < 0 || hc.row >= safeRows || hc.col < 0 || hc.col >= safeCols) {
            return null;
          }
          const cellDelay = hc.delayFrames ?? durationFrames * 0.4 + idx * staggerFrames;
          const op = interpolate29(localFrame - cellDelay, [0, 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          });
          if (op <= 0.01) {
            return null;
          }
          const tl = cellTopLeftSvg(hc.row, hc.col);
          const fillCol = hc.color ?? theme.colors.accent;
          return /* @__PURE__ */ jsxs34("g", { opacity: op, children: [
            /* @__PURE__ */ jsx35(
              "rect",
              {
                x: tl.x + 2,
                y: tl.y + 2,
                width: Math.max(2, resolvedCell - 4),
                height: Math.max(2, resolvedCell - 4),
                rx: 4,
                fill: fillCol,
                fillOpacity: 0.34,
                stroke: fillCol,
                strokeWidth: 2
              }
            ),
            hc.label && /* @__PURE__ */ jsx35(
              SvgLatex29,
              {
                latex: hc.label,
                x: tl.x + resolvedCell / 2,
                y: tl.y + resolvedCell / 2,
                fontSize: Math.max(16, Math.min(26, resolvedCell * 0.42)),
                color: theme.colors.textPrimary,
                halo: true
              }
            )
          ] }, `hc-${hc.row}-${hc.col}-${idx}`);
        }),
        /* @__PURE__ */ jsxs34("g", { opacity: baseProgress, children: [
          Array.from({ length: safeCols + 1 }).map((_, c) => {
            const x = startX + c * resolvedCell;
            return /* @__PURE__ */ jsx35(
              "line",
              {
                x1: x,
                y1: startY,
                x2: x,
                y2: startY + gridH,
                stroke: theme.colors.border,
                strokeWidth: c === 0 || c === safeCols ? 2.4 : 1.4
              },
              `v-${c}`
            );
          }),
          Array.from({ length: safeRows + 1 }).map((_, r) => {
            const y = startY + r * resolvedCell;
            return /* @__PURE__ */ jsx35(
              "line",
              {
                x1: startX,
                y1: y,
                x2: startX + gridW,
                y2: y,
                stroke: theme.colors.border,
                strokeWidth: r === 0 || r === safeRows ? 2.4 : 1.4
              },
              `h-${r}`
            );
          })
        ] }),
        showCoordinates && /* @__PURE__ */ jsxs34("g", { opacity: baseProgress, children: [
          Array.from({ length: safeCols + 1 }).map((_, c) => {
            const p = vertexToSvg(c, 0);
            const labelY = origin === "bottom-left" ? startY + gridH + 26 : startY - 24;
            return /* @__PURE__ */ jsx35(
              SvgLatex29,
              {
                latex: String(c),
                x: p.x,
                y: labelY,
                fontSize: 20,
                color: theme.colors.textMuted
              },
              `cx-${c}`
            );
          }),
          Array.from({ length: safeRows + 1 }).map((_, r) => {
            const p = vertexToSvg(0, r);
            return /* @__PURE__ */ jsx35(
              SvgLatex29,
              {
                latex: String(r),
                x: startX - 24,
                y: p.y,
                fontSize: 20,
                color: theme.colors.textMuted
              },
              `cy-${r}`
            );
          })
        ] }),
        paths.map((lp, pIdx) => {
          if (lp.points.length < 2) {
            return null;
          }
          const pathDelay = lp.delayFrames ?? durationFrames * 0.6 + pIdx * 24;
          const pathDur = lp.durationFrames ?? 36;
          const pProg = pathDur > 0 ? interpolate29(localFrame - pathDelay, [0, pathDur], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          }) : localFrame >= pathDelay ? 1 : 0;
          if (pProg <= 0.01) {
            return null;
          }
          const svgPts = lp.points.map(([colC, rowC]) => vertexToSvg(colC, rowC));
          const len = computePolylineLength4(svgPts);
          const pathD = svgPts.map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`).join(" ");
          const strokeCol = lp.color ?? (pIdx % 2 === 0 ? theme.colors.accent : theme.colors.warning);
          const last = svgPts[svgPts.length - 1];
          const prev = svgPts[svgPts.length - 2];
          const mid = svgPts[Math.floor(svgPts.length / 2)];
          const angle = Math.atan2(last.y - prev.y, last.x - prev.x);
          const headSize = 12;
          return /* @__PURE__ */ jsxs34("g", { children: [
            /* @__PURE__ */ jsx35(
              "path",
              {
                d: pathD,
                fill: "none",
                stroke: strokeCol,
                strokeWidth: lp.strokeWidth ?? 4.5,
                strokeLinecap: "round",
                strokeLinejoin: "round",
                strokeDasharray: lp.dashed ? "10 6" : len,
                strokeDashoffset: lp.dashed ? void 0 : len * (1 - pProg),
                opacity: lp.dashed ? pProg : 1
              }
            ),
            lp.showVertices !== false && svgPts.map((pt, vIdx) => {
              const vThresh = vIdx / Math.max(1, svgPts.length - 1);
              if (pProg + 0.02 < vThresh) {
                return null;
              }
              return /* @__PURE__ */ jsx35("circle", { cx: pt.x, cy: pt.y, r: 5.5, fill: strokeCol }, `pv-${vIdx}`);
            }),
            lp.showArrow !== false && pProg > 0.94 && /* @__PURE__ */ jsx35(
              "polygon",
              {
                points: `${last.x},${last.y} ${last.x - headSize * Math.cos(angle - Math.PI / 6)},${last.y - headSize * Math.sin(angle - Math.PI / 6)} ${last.x - headSize * Math.cos(angle + Math.PI / 6)},${last.y - headSize * Math.sin(angle + Math.PI / 6)}`,
                fill: strokeCol
              }
            ),
            lp.label && pProg > 0.5 && /* @__PURE__ */ jsx35(
              SvgLatex29,
              {
                latex: lp.label,
                x: mid.x + 14,
                y: mid.y - 20,
                fontSize: 21,
                color: strokeCol,
                opacity: pProg,
                halo: true
              }
            )
          ] }, lp.id ?? `path-${pIdx}`);
        })
      ]
    }
  );
};

// src/libs/math/ModularCircle.tsx
import { useMemo as useMemo14 } from "react";
import { interpolate as interpolate30 } from "remotion";
import { SvgLatex as SvgLatex30, useSafeFrame as useSafeFrame32, useVideoTheme as useVideoTheme36 } from "@lib/core";
import { jsx as jsx36, jsxs as jsxs35 } from "react/jsx-runtime";
var normalizeMod = (n, m) => (n % m + m) % m;
var ModularCircle = ({
  modulus,
  stepMode = "power",
  multiplier = 3,
  startValue,
  steps,
  edges: customEdges,
  highlightResidues = [],
  showArrows = true,
  centerLabel,
  radius,
  width = 720,
  height = 720,
  delayFrames = 0,
  staggerFrames,
  stepStaggerFrames = 10,
  ariaLabel = "Modular arithmetic residue circle",
  style
}) => {
  const theme = useVideoTheme36();
  const frame = useSafeFrame32();
  const resolvedStagger = staggerFrames ?? stepStaggerFrames;
  const m = Math.max(2, Math.round(modulus));
  const cx = width / 2;
  const cy = height / 2;
  const r = radius ?? Math.min(width, height) * 0.36;
  const computedEdges = useMemo14(() => {
    if (stepMode === "custom" && customEdges) {
      return customEdges.map((e) => ({
        ...e,
        from: normalizeMod(e.from, m),
        to: normalizeMod(e.to, m)
      }));
    }
    if (stepMode === "multiply") {
      const k = Math.round(multiplier);
      return Array.from({ length: m }).map((_, i) => ({
        from: i,
        to: normalizeMod(i * k, m)
      }));
    }
    if (stepMode === "add") {
      const k = Math.round(multiplier);
      if (startValue !== void 0) {
        const out2 = [];
        const maxSteps2 = steps ?? m;
        let cur2 = normalizeMod(startValue, m);
        const seen = /* @__PURE__ */ new Set();
        for (let s = 0; s < maxSteps2; s++) {
          if (seen.has(cur2)) break;
          seen.add(cur2);
          const next = normalizeMod(cur2 + k, m);
          out2.push({ from: cur2, to: next, highlight: true });
          cur2 = next;
        }
        return out2;
      }
      return Array.from({ length: m }).map((_, i) => ({
        from: i,
        to: normalizeMod(i + k, m)
      }));
    }
    const a = Math.round(multiplier);
    const out = [];
    const maxSteps = steps ?? m;
    let cur = normalizeMod(startValue ?? 1, m);
    const visitedEdges = /* @__PURE__ */ new Set();
    for (let s = 0; s < maxSteps; s++) {
      const next = normalizeMod(cur * a, m);
      const key = `${cur}->${next}`;
      if (visitedEdges.has(key)) break;
      visitedEdges.add(key);
      out.push({
        from: cur,
        to: next,
        highlight: true,
        label: s === 0 ? `\\times ${a}` : void 0
      });
      cur = next;
      if (cur === normalizeMod(startValue ?? 1, m)) {
        break;
      }
    }
    return out;
  }, [stepMode, customEdges, m, multiplier, startValue, steps]);
  const localFrame = frame - delayFrames;
  const circleProgress = interpolate30(localFrame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  if (circleProgress <= 0.01) {
    return null;
  }
  const nodePositions = Array.from({ length: m }).map((_, i) => {
    const theta = -Math.PI / 2 + 2 * Math.PI * i / m;
    return {
      index: i,
      x: cx + r * Math.cos(theta),
      y: cy + r * Math.sin(theta),
      lx: cx + (r + 36) * Math.cos(theta),
      ly: cy + (r + 36) * Math.sin(theta)
    };
  });
  const highlightSet = new Set(highlightResidues.map((v) => normalizeMod(v, m)));
  const activeChainNodes = /* @__PURE__ */ new Set();
  computedEdges.forEach((e) => {
    if (e.highlight) {
      activeChainNodes.add(e.from);
      activeChainNodes.add(e.to);
    }
  });
  return /* @__PURE__ */ jsxs35(
    "svg",
    {
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      "aria-label": ariaLabel,
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        fontFamily: theme.typography.fontFamily,
        ...style
      },
      children: [
        /* @__PURE__ */ jsx36(
          "circle",
          {
            cx,
            cy,
            r,
            fill: "none",
            stroke: theme.colors.border,
            strokeWidth: 2.5,
            opacity: circleProgress
          }
        ),
        centerLabel && /* @__PURE__ */ jsx36(
          SvgLatex30,
          {
            latex: centerLabel,
            x: cx,
            y: cy,
            fontSize: 24,
            color: theme.colors.textMuted,
            opacity: circleProgress * 0.9,
            halo: true
          }
        ),
        computedEdges.map((edge, idx) => {
          const edgeDelay = 14 + idx * resolvedStagger;
          const p = interpolate30(localFrame - edgeDelay, [0, 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          });
          if (p <= 0.01) {
            return null;
          }
          const fromPt = nodePositions[edge.from];
          const toPt = nodePositions[edge.to];
          const edgeColor = edge.color ?? (edge.highlight ? theme.colors.accent : theme.colors.textSecondary);
          if (edge.from === edge.to) {
            const dx = fromPt.x - cx;
            const dy = fromPt.y - cy;
            const len = Math.hypot(dx, dy) || 1;
            const loopCx = fromPt.x + dx / len * 16;
            const loopCy = fromPt.y + dy / len * 16;
            return /* @__PURE__ */ jsx36(
              "circle",
              {
                cx: loopCx,
                cy: loopCy,
                r: 14,
                fill: "none",
                stroke: edgeColor,
                strokeWidth: 2.4,
                opacity: p
              },
              `e-${idx}`
            );
          }
          const midX = (fromPt.x + toPt.x) / 2;
          const midY = (fromPt.y + toPt.y) / 2;
          const vx = toPt.x - fromPt.x;
          const vy = toPt.y - fromPt.y;
          const vLen = Math.hypot(vx, vy) || 1;
          const nx = -vy / vLen;
          const ny = vx / vLen;
          const bend = Math.min(34, vLen * 0.14);
          const ctrlX = midX * 0.88 + cx * 0.12 + nx * bend;
          const ctrlY = midY * 0.88 + cy * 0.12 + ny * bend;
          const segs = 16;
          const pts = [];
          for (let s = 0; s <= segs; s++) {
            const t = s / segs * p;
            const mt = 1 - t;
            pts.push({
              x: mt * mt * fromPt.x + 2 * mt * t * ctrlX + t * t * toPt.x,
              y: mt * mt * fromPt.y + 2 * mt * t * ctrlY + t * t * toPt.y
            });
          }
          const d = pts.map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`).join(" ");
          const tip = pts[pts.length - 1];
          const pre = pts[Math.max(0, pts.length - 2)];
          const angle = Math.atan2(tip.y - pre.y, tip.x - pre.x);
          const headSize = 10;
          const arrowX = tip.x - Math.cos(angle) * 11;
          const arrowY = tip.y - Math.sin(angle) * 11;
          return /* @__PURE__ */ jsxs35("g", { children: [
            /* @__PURE__ */ jsx36(
              "path",
              {
                d,
                fill: "none",
                stroke: edgeColor,
                strokeWidth: edge.highlight ? 3 : 2,
                strokeOpacity: edge.highlight ? 0.92 : 0.65,
                strokeLinecap: "round"
              }
            ),
            showArrows && p > 0.85 && /* @__PURE__ */ jsx36(
              "polygon",
              {
                points: `${arrowX},${arrowY} ${arrowX - headSize * Math.cos(angle - Math.PI / 6)},${arrowY - headSize * Math.sin(angle - Math.PI / 6)} ${arrowX - headSize * Math.cos(angle + Math.PI / 6)},${arrowY - headSize * Math.sin(angle + Math.PI / 6)}`,
                fill: edgeColor
              }
            ),
            edge.label && p > 0.5 && /* @__PURE__ */ jsx36(
              SvgLatex30,
              {
                latex: edge.label,
                x: ctrlX,
                y: ctrlY,
                fontSize: 19,
                color: edgeColor,
                opacity: p,
                halo: true
              }
            )
          ] }, `e-${idx}`);
        }),
        nodePositions.map((np) => {
          const isHi = highlightSet.has(np.index) || activeChainNodes.has(np.index);
          const nodeColor = highlightSet.has(np.index) ? theme.colors.warning : isHi ? theme.colors.accent : theme.colors.textPrimary;
          return /* @__PURE__ */ jsxs35("g", { opacity: circleProgress, children: [
            /* @__PURE__ */ jsx36(
              "circle",
              {
                cx: np.x,
                cy: np.y,
                r: isHi ? 10 : 7.5,
                fill: isHi ? nodeColor : theme.colors.surface,
                stroke: nodeColor,
                strokeWidth: 2.6
              }
            ),
            /* @__PURE__ */ jsx36(
              SvgLatex30,
              {
                latex: String(np.index),
                x: np.lx,
                y: np.ly,
                fontSize: 22,
                color: isHi ? nodeColor : theme.colors.textPrimary,
                halo: true
              }
            )
          ] }, `n-${np.index}`);
        })
      ]
    }
  );
};

// src/libs/math/GeoArc.tsx
import { useMemo as useMemo15 } from "react";
import { interpolate as interpolate31 } from "remotion";
import {
  SvgLatex as SvgLatex31,
  useSafeFrame as useSafeFrame33,
  useSvgId as useSvgId11,
  useVideoTheme as useVideoTheme37
} from "@lib/core";
import { jsx as jsx37, jsxs as jsxs36 } from "react/jsx-runtime";
var GeoArc = ({
  center,
  radius,
  arc,
  startAngleDeg = 0,
  endAngleDeg = 120,
  startAngleRad,
  endAngleRad,
  anticlockwise,
  showMidpoint = false,
  label,
  arrowEnd = false,
  dashed = false,
  strokeDasharray = "8 6",
  stroke,
  strokeWidth = 3,
  delayFrames = 0,
  durationFrames = 30
}) => {
  const theme = useVideoTheme37();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const frame = useSafeFrame33();
  const markerId = useSvgId11("geo-arc");
  const { pxPerUnit, toSvgX, toSvgY } = useGeometryCanvas();
  const resolvedCenter = center ?? arc?.center ?? [0, 0];
  const resolvedRadius = radius ?? arc?.radius ?? 1;
  const [cxMath, cyMath] = normalizeGeoPoint(resolvedCenter);
  const cx = toSvgX(cxMath);
  const cy = toSvgY(cyMath);
  const rPx = Math.max(1, resolvedRadius * pxPerUnit);
  const effStartRad = startAngleRad ?? arc?.startAngle;
  const effEndRad = endAngleRad ?? arc?.endAngle;
  const effAnti = anticlockwise ?? arc?.anticlockwise;
  let resolvedStartDeg = effStartRad !== void 0 ? effStartRad * 180 / Math.PI : startAngleDeg;
  let resolvedEndDeg = effEndRad !== void 0 ? effEndRad * 180 / Math.PI : endAngleDeg;
  if (effStartRad !== void 0 && effEndRad !== void 0 && effAnti === false && resolvedEndDeg > resolvedStartDeg) {
    resolvedEndDeg -= 360;
  } else if (effStartRad !== void 0 && effEndRad !== void 0 && effAnti === true && resolvedEndDeg < resolvedStartDeg) {
    resolvedEndDeg += 360;
  }
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate31(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const currentEndDeg = resolvedStartDeg + (resolvedEndDeg - resolvedStartDeg) * progress;
  const { pathD, midPoint } = useMemo15(() => {
    const steps = 64;
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const deg = resolvedStartDeg + (currentEndDeg - resolvedStartDeg) * i / steps;
      const rad = deg * Math.PI / 180;
      pts.push({
        x: cx + rPx * Math.cos(rad),
        y: cy - rPx * Math.sin(rad)
      });
    }
    const d = pts.map(
      (p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`
    ).join(" ");
    const midDeg = (resolvedStartDeg + resolvedEndDeg) / 2;
    const midRad = midDeg * Math.PI / 180;
    return {
      pathD: d,
      midPoint: {
        x: cx + rPx * Math.cos(midRad),
        y: cy - rPx * Math.sin(midRad),
        nx: Math.cos(midRad),
        ny: -Math.sin(midRad)
      }
    };
  }, [cx, cy, rPx, resolvedStartDeg, resolvedEndDeg, currentEndDeg]);
  if (progress <= 2e-3) {
    return null;
  }
  return /* @__PURE__ */ jsxs36("g", { children: [
    arrowEnd && /* @__PURE__ */ jsx37("defs", { children: /* @__PURE__ */ jsx37(
      "marker",
      {
        id: markerId,
        markerWidth: "10",
        markerHeight: "10",
        refX: "7",
        refY: "5",
        orient: "auto",
        children: /* @__PURE__ */ jsx37("path", { d: "M 1 1 L 8 5 L 1 9 z", fill: resolvedStroke })
      }
    ) }),
    /* @__PURE__ */ jsx37(
      "path",
      {
        d: pathD,
        fill: "none",
        stroke: resolvedStroke,
        strokeWidth,
        strokeLinecap: "round",
        strokeDasharray: dashed ? strokeDasharray : void 0,
        markerEnd: arrowEnd ? `url(#${markerId})` : void 0
      }
    ),
    showMidpoint && progress >= 0.5 && /* @__PURE__ */ jsx37(
      "circle",
      {
        cx: midPoint.x,
        cy: midPoint.y,
        r: Math.max(4, strokeWidth * 1.4),
        fill: theme.colors.background,
        stroke: resolvedStroke,
        strokeWidth: 2.2,
        opacity: Math.min(1, (progress - 0.5) * 2)
      }
    ),
    label && progress > 0.65 && /* @__PURE__ */ jsx37(
      SvgLatex31,
      {
        latex: label,
        x: midPoint.x + midPoint.nx * 24,
        y: midPoint.y + midPoint.ny * 24,
        fontSize: 22,
        color: resolvedStroke,
        opacity: Math.min(1, (progress - 0.65) * 2.85)
      }
    )
  ] });
};

// src/libs/math/GeoSector.tsx
import { useMemo as useMemo16 } from "react";
import { interpolate as interpolate32 } from "remotion";
import {
  SvgLatex as SvgLatex32,
  toRgba,
  useSafeFrame as useSafeFrame34,
  useVideoTheme as useVideoTheme38
} from "@lib/core";
import { jsx as jsx38, jsxs as jsxs37 } from "react/jsx-runtime";
var GeoSector = ({
  center,
  radius,
  innerRadius = 0.5,
  sector,
  variant = "sector",
  startAngleDeg = 0,
  endAngleDeg = 90,
  startAngleRad,
  endAngleRad,
  fill,
  fillOpacity = 0.28,
  stroke,
  strokeWidth = 2.5,
  label,
  delayFrames = 0,
  durationFrames = 30
}) => {
  const theme = useVideoTheme38();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const resolvedFill = fill ?? resolvedStroke;
  const frame = useSafeFrame34();
  const { pxPerUnit, toSvgX, toSvgY } = useGeometryCanvas();
  const resolvedCenter = center ?? sector?.center ?? [0, 0];
  const resolvedRadius = radius ?? sector?.radius ?? 1;
  const [cxMath, cyMath] = normalizeGeoPoint(resolvedCenter);
  const cx = toSvgX(cxMath);
  const cy = toSvgY(cyMath);
  const rOuter = Math.max(2, resolvedRadius * pxPerUnit);
  const rInner = Math.max(0, Math.min(rOuter - 2, innerRadius * pxPerUnit));
  const effStartRad = startAngleRad ?? sector?.startAngle;
  const effEndRad = endAngleRad ?? sector?.endAngle;
  const resolvedStartDeg = effStartRad !== void 0 ? effStartRad * 180 / Math.PI : startAngleDeg;
  const resolvedEndDeg = effEndRad !== void 0 ? effEndRad * 180 / Math.PI : endAngleDeg;
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate32(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const currentEndDeg = resolvedStartDeg + (resolvedEndDeg - resolvedStartDeg) * progress;
  const { pathD, labelPos } = useMemo16(() => {
    const steps = 64;
    const outerPts = [];
    for (let i = 0; i <= steps; i++) {
      const deg = resolvedStartDeg + (currentEndDeg - resolvedStartDeg) * i / steps;
      const rad = deg * Math.PI / 180;
      outerPts.push({
        x: cx + rOuter * Math.cos(rad),
        y: cy - rOuter * Math.sin(rad)
      });
    }
    let d = "";
    if (variant === "annulus" && rInner > 0) {
      const innerPts = [];
      for (let i = steps; i >= 0; i--) {
        const deg = resolvedStartDeg + (currentEndDeg - resolvedStartDeg) * i / steps;
        const rad = deg * Math.PI / 180;
        innerPts.push({
          x: cx + rInner * Math.cos(rad),
          y: cy - rInner * Math.sin(rad)
        });
      }
      const outerCmd = outerPts.map(
        (p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`
      ).join(" ");
      const innerCmd = innerPts.map((p) => `L ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");
      d = `${outerCmd} ${innerCmd} Z`;
    } else if (variant === "segment") {
      d = outerPts.map(
        (p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`
      ).join(" ") + " Z";
    } else {
      const arcCmd = outerPts.map((p) => `L ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");
      d = `M ${cx.toFixed(2)} ${cy.toFixed(2)} ${arcCmd} Z`;
    }
    const midRad = (resolvedStartDeg + resolvedEndDeg) / 2 * Math.PI / 180;
    const labelRadius = variant === "annulus" ? (rOuter + rInner) / 2 : variant === "segment" ? rOuter * 0.72 : rOuter * 0.56;
    return {
      pathD: d,
      labelPos: {
        x: cx + labelRadius * Math.cos(midRad),
        y: cy - labelRadius * Math.sin(midRad)
      }
    };
  }, [
    cx,
    cy,
    rOuter,
    rInner,
    variant,
    resolvedStartDeg,
    resolvedEndDeg,
    currentEndDeg
  ]);
  if (progress <= 2e-3) {
    return null;
  }
  return /* @__PURE__ */ jsxs37("g", { children: [
    /* @__PURE__ */ jsx38(
      "path",
      {
        d: pathD,
        fill: toRgba(resolvedFill, fillOpacity * progress),
        stroke: resolvedStroke,
        strokeWidth,
        strokeLinejoin: "round"
      }
    ),
    label && progress > 0.7 && /* @__PURE__ */ jsx38(
      SvgLatex32,
      {
        latex: label,
        x: labelPos.x,
        y: labelPos.y,
        fontSize: 22,
        color: theme.colors.textPrimary,
        opacity: Math.min(1, (progress - 0.7) * 3.33)
      }
    )
  ] });
};

// src/libs/math/GeoSegmentMark.tsx
import { useMemo as useMemo17 } from "react";
import { interpolate as interpolate33 } from "remotion";
import { useSafeFrame as useSafeFrame35, useVideoTheme as useVideoTheme39 } from "@lib/core";
import { jsx as jsx39, jsxs as jsxs38 } from "react/jsx-runtime";
var GeoSegmentMark = ({
  from,
  to,
  tickCount = 1,
  parallelCount = 0,
  tangentPoint,
  tickLength = 14,
  stroke,
  strokeWidth = 2.4,
  delayFrames = 0,
  durationFrames = 18
}) => {
  const theme = useVideoTheme39();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const frame = useSafeFrame35();
  const { toSvgX, toSvgY } = useGeometryCanvas();
  const [x1m, y1m] = normalizeGeoPoint(from);
  const [x2m, y2m] = normalizeGeoPoint(to);
  const x1 = toSvgX(x1m);
  const y1 = toSvgY(y1m);
  const x2 = toSvgX(x2m);
  const y2 = toSvgY(y2m);
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate33(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const geometry = useMemo17(() => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const nx = -uy;
    const ny = ux;
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const ticks = [];
    const tickSpacing = 7;
    const halfSpan = (tickCount - 1) * tickSpacing / 2;
    const halfLen = tickLength / 2;
    for (let i = 0; i < tickCount; i++) {
      const offset = -halfSpan + i * tickSpacing;
      const cx = mx + ux * offset;
      const cy = my + uy * offset;
      ticks.push({
        x1: cx - nx * halfLen,
        y1: cy - ny * halfLen,
        x2: cx + nx * halfLen,
        y2: cy + ny * halfLen
      });
    }
    const chevrons = [];
    const chevronSpacing = 9;
    const chevronHalfSpan = (parallelCount - 1) * chevronSpacing / 2;
    const tipOffset = tickCount > 0 ? 22 : 0;
    for (let i = 0; i < parallelCount; i++) {
      const offset = tipOffset - chevronHalfSpan + i * chevronSpacing;
      const tipX = mx + ux * offset;
      const tipY = my + uy * offset;
      const wing = 7;
      const backX = tipX - ux * wing;
      const backY = tipY - uy * wing;
      chevrons.push(
        `M ${(backX + nx * wing).toFixed(2)} ${(backY + ny * wing).toFixed(2)} L ${tipX.toFixed(2)} ${tipY.toFixed(2)} L ${(backX - nx * wing).toFixed(2)} ${(backY - ny * wing).toFixed(2)}`
      );
    }
    return { ticks, chevrons };
  }, [x1, y1, x2, y2, tickCount, parallelCount, tickLength]);
  if (progress <= 2e-3) {
    return null;
  }
  const tangentCoords = tangentPoint ? normalizeGeoPoint(tangentPoint) : null;
  return /* @__PURE__ */ jsxs38("g", { opacity: progress, children: [
    geometry.ticks.map((t, idx) => /* @__PURE__ */ jsx39(
      "line",
      {
        x1: t.x1,
        y1: t.y1,
        x2: t.x2,
        y2: t.y2,
        stroke: resolvedStroke,
        strokeWidth,
        strokeLinecap: "round"
      },
      `tick-${idx}`
    )),
    geometry.chevrons.map((d, idx) => /* @__PURE__ */ jsx39(
      "path",
      {
        d,
        fill: "none",
        stroke: resolvedStroke,
        strokeWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      },
      `chevron-${idx}`
    )),
    tangentCoords && /* @__PURE__ */ jsx39(
      "circle",
      {
        cx: toSvgX(tangentCoords[0]),
        cy: toSvgY(tangentCoords[1]),
        r: 5.5,
        fill: theme.colors.background,
        stroke: resolvedStroke,
        strokeWidth: 2.5
      }
    )
  ] });
};

// src/libs/math/TheoremAssertionBadge.tsx
import { interpolate as interpolate34 } from "remotion";
import {
  Latex as Latex4,
  toRgba as toRgba2,
  useSafeFrame as useSafeFrame36,
  useVideoTheme as useVideoTheme40
} from "@lib/core";
import { jsx as jsx40, jsxs as jsxs39 } from "react/jsx-runtime";
var TheoremAssertionBadge = ({
  passed,
  label,
  labelLatex,
  detailLatex,
  accentColor,
  delayFrames = 0,
  durationFrames = 18,
  style
}) => {
  const theme = useVideoTheme40();
  const frame = useSafeFrame36();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate34(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  if (progress <= 2e-3) {
    return null;
  }
  const tone = accentColor ?? (passed ? theme.colors.success : theme.colors.danger);
  const translateY = (1 - progress) * 10;
  return /* @__PURE__ */ jsxs39(
    "div",
    {
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 16px",
        borderRadius: theme.layout.radiusMd,
        backgroundColor: toRgba2(theme.colors.surfaceElevated, 0.92),
        border: `1.5px solid ${toRgba2(tone, 0.55)}`,
        boxShadow: `0 6px 20px ${toRgba2(tone, 0.16)}`,
        color: theme.colors.textPrimary,
        fontFamily: theme.typography.fontFamily,
        opacity: progress,
        transform: `translateY(${translateY.toFixed(2)}px)`,
        ...style
      },
      children: [
        /* @__PURE__ */ jsx40(
          "span",
          {
            "aria-hidden": "true",
            style: {
              width: 26,
              height: 26,
              borderRadius: 999,
              backgroundColor: toRgba2(tone, 0.18),
              border: `1px solid ${toRgba2(tone, 0.45)}`,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0
            },
            children: passed ? /* @__PURE__ */ jsx40(
              "svg",
              {
                width: "14",
                height: "14",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: tone,
                strokeWidth: "2.8",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                children: /* @__PURE__ */ jsx40("polyline", { points: "20 6 9 17 4 12" })
              }
            ) : /* @__PURE__ */ jsxs39(
              "svg",
              {
                width: "14",
                height: "14",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: tone,
                strokeWidth: "2.8",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                children: [
                  /* @__PURE__ */ jsx40("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                  /* @__PURE__ */ jsx40("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsxs39("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
          /* @__PURE__ */ jsx40(
            "div",
            {
              style: {
                fontSize: 22,
                fontWeight: 600,
                lineHeight: 1.25,
                color: theme.colors.textPrimary
              },
              children: labelLatex ? /* @__PURE__ */ jsx40(Latex4, { latex: labelLatex, fontSize: 22, color: theme.colors.textPrimary }) : label ?? (passed ? "\u0110\xE3 ki\u1EC3m ch\u1EE9ng" : "Ch\u01B0a th\u1ECFa m\xE3n")
            }
          ),
          detailLatex && /* @__PURE__ */ jsx40("div", { style: { fontSize: 18, color: tone, lineHeight: 1.2 }, children: /* @__PURE__ */ jsx40(Latex4, { latex: detailLatex, fontSize: 18, color: tone }) })
        ] })
      ]
    }
  );
};

// src/libs/math/GeoConic.tsx
import { useMemo as useMemo18 } from "react";
import { interpolate as interpolate35 } from "remotion";
import {
  SvgLatex as SvgLatex33,
  toRgba as toRgba3,
  useSafeFrame as useSafeFrame37,
  useVideoTheme as useVideoTheme41
} from "@lib/core";
import { jsx as jsx41, jsxs as jsxs40 } from "react/jsx-runtime";
function rotatePoint(x, y, cx, cy, cosR, sinR) {
  return [cx + x * cosR - y * sinR, cy + x * sinR + y * cosR];
}
var GeoConic = ({
  kind,
  center = [0, 0],
  a = 3,
  b = 2,
  p = 1.5,
  rotationDeg = 0,
  tMax,
  showFoci = true,
  showAsymptotes = false,
  showDirectrices = false,
  focalPoint,
  stroke,
  strokeWidth = 3,
  fill = "none",
  delayFrames = 0,
  durationFrames = 40
}) => {
  const theme = useVideoTheme41();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const frame = useSafeFrame37();
  const { toSvgX, toSvgY } = useGeometryCanvas();
  const [cxMath, cyMath] = normalizeGeoPoint(center);
  const rad = rotationDeg * Math.PI / 180;
  const cosR = Math.cos(rad);
  const sinR = Math.sin(rad);
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate35(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const data = useMemo18(() => {
    const branches = [];
    const foci = [];
    const asymptotes = [];
    const directrices = [];
    const toPath = (pts) => pts.map(
      ([mx, my], idx) => `${idx === 0 ? "M" : "L"} ${toSvgX(mx).toFixed(2)} ${toSvgY(my).toFixed(2)}`
    ).join(" ");
    if (kind === "ellipse") {
      const safeA = Math.max(0.2, a);
      const safeB = Math.max(0.2, b);
      const steps = 96;
      const maxAngle = Math.PI * 2 * progress;
      const pts = [];
      for (let i = 0; i <= steps; i++) {
        const theta = maxAngle * i / steps;
        pts.push(
          rotatePoint(
            safeA * Math.cos(theta),
            safeB * Math.sin(theta),
            cxMath,
            cyMath,
            cosR,
            sinR
          )
        );
      }
      branches.push(toPath(pts) + (progress >= 0.999 ? " Z" : ""));
      const c = Math.sqrt(Math.max(0, safeA * safeA - safeB * safeB));
      if (c > 0.01) {
        const [f1x, f1y] = rotatePoint(-c, 0, cxMath, cyMath, cosR, sinR);
        const [f2x, f2y] = rotatePoint(c, 0, cxMath, cyMath, cosR, sinR);
        foci.push({ x: f1x, y: f1y, label: "F_1" });
        foci.push({ x: f2x, y: f2y, label: "F_2" });
        const dVal = safeA * safeA / c;
        const [d1a, d1b] = [
          rotatePoint(-dVal, -safeB * 1.6, cxMath, cyMath, cosR, sinR),
          rotatePoint(-dVal, safeB * 1.6, cxMath, cyMath, cosR, sinR)
        ];
        const [d2a, d2b] = [
          rotatePoint(dVal, -safeB * 1.6, cxMath, cyMath, cosR, sinR),
          rotatePoint(dVal, safeB * 1.6, cxMath, cyMath, cosR, sinR)
        ];
        directrices.push([d1a[0], d1a[1], d1b[0], d1b[1]]);
        directrices.push([d2a[0], d2a[1], d2b[0], d2b[1]]);
      } else {
        foci.push({ x: cxMath, y: cyMath, label: "O" });
      }
    } else if (kind === "hyperbola") {
      const safeA = Math.max(0.2, a);
      const safeB = Math.max(0.2, b);
      const limit = (tMax ?? 1.5) * progress;
      const steps = 48;
      const rightPts = [];
      const leftPts = [];
      for (let i = 0; i <= steps; i++) {
        const t = -limit + 2 * limit * i / steps;
        rightPts.push(
          rotatePoint(
            safeA * Math.cosh(t),
            safeB * Math.sinh(t),
            cxMath,
            cyMath,
            cosR,
            sinR
          )
        );
        leftPts.push(
          rotatePoint(
            -safeA * Math.cosh(t),
            safeB * Math.sinh(t),
            cxMath,
            cyMath,
            cosR,
            sinR
          )
        );
      }
      branches.push(toPath(rightPts), toPath(leftPts));
      const c = Math.sqrt(safeA * safeA + safeB * safeB);
      const [f1x, f1y] = rotatePoint(-c, 0, cxMath, cyMath, cosR, sinR);
      const [f2x, f2y] = rotatePoint(c, 0, cxMath, cyMath, cosR, sinR);
      foci.push({ x: f1x, y: f1y, label: "F_1" });
      foci.push({ x: f2x, y: f2y, label: "F_2" });
      const asymX = safeA * Math.cosh(tMax ?? 1.5);
      const asymY = safeB / safeA * asymX;
      const a1 = rotatePoint(-asymX, -asymY, cxMath, cyMath, cosR, sinR);
      const a2 = rotatePoint(asymX, asymY, cxMath, cyMath, cosR, sinR);
      const b1 = rotatePoint(-asymX, asymY, cxMath, cyMath, cosR, sinR);
      const b2 = rotatePoint(asymX, -asymY, cxMath, cyMath, cosR, sinR);
      asymptotes.push([a1[0], a1[1], a2[0], a2[1]]);
      asymptotes.push([b1[0], b1[1], b2[0], b2[1]]);
      const dVal = safeA * safeA / c;
      const d1a = rotatePoint(-dVal, -asymY * 0.85, cxMath, cyMath, cosR, sinR);
      const d1b = rotatePoint(-dVal, asymY * 0.85, cxMath, cyMath, cosR, sinR);
      const d2a = rotatePoint(dVal, -asymY * 0.85, cxMath, cyMath, cosR, sinR);
      const d2b = rotatePoint(dVal, asymY * 0.85, cxMath, cyMath, cosR, sinR);
      directrices.push([d1a[0], d1a[1], d1b[0], d1b[1]]);
      directrices.push([d2a[0], d2a[1], d2b[0], d2b[1]]);
    } else {
      const safeP = Math.max(0.2, p);
      const limit = (tMax ?? 3.2) * progress;
      const steps = 64;
      const pts = [];
      for (let i = 0; i <= steps; i++) {
        const y = -limit + 2 * limit * i / steps;
        const x = y * y / (2 * safeP);
        pts.push(rotatePoint(x, y, cxMath, cyMath, cosR, sinR));
      }
      branches.push(toPath(pts));
      const [fx, fy] = rotatePoint(safeP / 2, 0, cxMath, cyMath, cosR, sinR);
      foci.push({ x: fx, y: fy, label: "F" });
      const da = rotatePoint(-safeP / 2, -(tMax ?? 3.2), cxMath, cyMath, cosR, sinR);
      const db = rotatePoint(-safeP / 2, tMax ?? 3.2, cxMath, cyMath, cosR, sinR);
      directrices.push([da[0], da[1], db[0], db[1]]);
    }
    return { branches, foci, asymptotes, directrices };
  }, [kind, cxMath, cyMath, a, b, p, cosR, sinR, tMax, progress, toSvgX, toSvgY]);
  if (progress <= 2e-3) {
    return null;
  }
  const focalCoords = focalPoint ? normalizeGeoPoint(focalPoint) : null;
  return /* @__PURE__ */ jsxs40("g", { children: [
    showAsymptotes && data.asymptotes.map(([x1, y1, x2, y2], idx) => /* @__PURE__ */ jsx41(
      "line",
      {
        x1: toSvgX(x1),
        y1: toSvgY(y1),
        x2: toSvgX(x2),
        y2: toSvgY(y2),
        stroke: theme.colors.textMuted,
        strokeWidth: 1.6,
        strokeDasharray: "6 6",
        opacity: progress * 0.8
      },
      `asym-${idx}`
    )),
    showDirectrices && data.directrices.map(([x1, y1, x2, y2], idx) => /* @__PURE__ */ jsx41(
      "line",
      {
        x1: toSvgX(x1),
        y1: toSvgY(y1),
        x2: toSvgX(x2),
        y2: toSvgY(y2),
        stroke: theme.colors.warning,
        strokeWidth: 1.8,
        strokeDasharray: "8 5",
        opacity: progress * 0.85
      },
      `dir-${idx}`
    )),
    data.branches.map((d, idx) => /* @__PURE__ */ jsx41(
      "path",
      {
        d,
        fill: kind === "ellipse" && fill !== "none" ? toRgba3(fill, 0.16 * progress) : "none",
        stroke: resolvedStroke,
        strokeWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      },
      `branch-${idx}`
    )),
    focalCoords && progress > 0.7 && data.foci.map((f, idx) => /* @__PURE__ */ jsx41(
      "line",
      {
        x1: toSvgX(focalCoords[0]),
        y1: toSvgY(focalCoords[1]),
        x2: toSvgX(f.x),
        y2: toSvgY(f.y),
        stroke: theme.colors.success,
        strokeWidth: 2,
        strokeDasharray: "4 4",
        opacity: Math.min(1, (progress - 0.7) * 3.33)
      },
      `focal-rad-${idx}`
    )),
    showFoci && progress > 0.35 && data.foci.map((f, idx) => {
      const sx = toSvgX(f.x);
      const sy = toSvgY(f.y);
      const op = Math.min(1, (progress - 0.35) * 2);
      return /* @__PURE__ */ jsxs40("g", { opacity: op, children: [
        /* @__PURE__ */ jsx41(
          "circle",
          {
            cx: sx,
            cy: sy,
            r: 4.5,
            fill: theme.colors.warning,
            stroke: theme.colors.background,
            strokeWidth: 1.8
          }
        ),
        /* @__PURE__ */ jsx41(
          SvgLatex33,
          {
            latex: f.label,
            x: sx,
            y: sy + 20,
            fontSize: 20,
            color: theme.colors.warning
          }
        )
      ] }, `focus-${idx}`);
    })
  ] });
};

// src/libs/math/GeoTransformMorph.tsx
import { useMemo as useMemo19 } from "react";
import { interpolate as interpolate36 } from "remotion";
import {
  toRgba as toRgba4,
  useSafeFrame as useSafeFrame38,
  useSvgId as useSvgId12,
  useVideoTheme as useVideoTheme42
} from "@lib/core";
import { jsx as jsx42, jsxs as jsxs41 } from "react/jsx-runtime";
function transformPoint(pt, mode, opts) {
  const [x, y] = pt;
  const [cx, cy] = opts.center;
  if (mode === "translate") {
    return [x + opts.vector[0], y + opts.vector[1]];
  }
  if (mode === "rotate") {
    const rad = opts.angleDeg * Math.PI / 180;
    const dx = x - cx;
    const dy = y - cy;
    return [
      cx + dx * Math.cos(rad) - dy * Math.sin(rad),
      cy + dx * Math.sin(rad) + dy * Math.cos(rad)
    ];
  }
  if (mode === "reflect-point") {
    return [2 * cx - x, 2 * cy - y];
  }
  if (mode === "homothety") {
    return [cx + opts.scale * (x - cx), cy + opts.scale * (y - cy)];
  }
  if (mode === "invert") {
    const dx = x - cx;
    const dy = y - cy;
    const d2 = dx * dx + dy * dy;
    if (d2 < 1e-6) return [cx, cy];
    const factor = opts.inversionRadius * opts.inversionRadius / d2;
    return [cx + dx * factor, cy + dy * factor];
  }
  const [p1, p2] = opts.axisLine ?? [
    [0, -1],
    [0, 1]
  ];
  const vx = p2[0] - p1[0];
  const vy = p2[1] - p1[1];
  const len2 = vx * vx + vy * vy || 1;
  const t = ((x - p1[0]) * vx + (y - p1[1]) * vy) / len2;
  const projX = p1[0] + t * vx;
  const projY = p1[1] + t * vy;
  return [2 * projX - x, 2 * projY - y];
}
var GeoTransformMorph = ({
  sourcePoints,
  targetPoints,
  mode = "translate",
  vector = [3, 1.5],
  center = [0, 0],
  angleDeg = 90,
  scale = 1.6,
  inversionRadius = 2,
  axisLine,
  showGuides = true,
  sourceColor,
  targetColor,
  strokeWidth = 2.6,
  delayFrames = 0,
  durationFrames = 42
}) => {
  const theme = useVideoTheme42();
  const resolvedSource = sourceColor ?? theme.colors.textSecondary;
  const resolvedTarget = targetColor ?? theme.colors.accent;
  const frame = useSafeFrame38();
  const markerId = useSvgId12("geo-morph");
  const { pxPerUnit, toSvgX, toSvgY } = useGeometryCanvas();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate36(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const { srcPts, tgtPts, interpPts, centerNorm, axisNorm } = useMemo19(() => {
    const src = sourcePoints.map(normalizeGeoPoint);
    const cNorm = normalizeGeoPoint(center);
    const aNorm = axisLine ? [normalizeGeoPoint(axisLine[0]), normalizeGeoPoint(axisLine[1])] : void 0;
    const tgt = targetPoints && targetPoints.length === src.length ? targetPoints.map(normalizeGeoPoint) : src.map(
      (pt) => transformPoint(pt, mode, {
        vector,
        center: cNorm,
        angleDeg,
        scale,
        inversionRadius,
        axisLine: aNorm
      })
    );
    const interp = src.map((s, idx) => {
      const t = tgt[idx];
      if (mode === "rotate" && !targetPoints) {
        const curAngle = angleDeg * progress * Math.PI / 180;
        const dx = s[0] - cNorm[0];
        const dy = s[1] - cNorm[1];
        return [
          cNorm[0] + dx * Math.cos(curAngle) - dy * Math.sin(curAngle),
          cNorm[1] + dx * Math.sin(curAngle) + dy * Math.cos(curAngle)
        ];
      }
      return [s[0] + (t[0] - s[0]) * progress, s[1] + (t[1] - s[1]) * progress];
    });
    return { srcPts: src, tgtPts: tgt, interpPts: interp, centerNorm: cNorm, axisNorm: aNorm };
  }, [
    sourcePoints,
    targetPoints,
    mode,
    vector,
    center,
    angleDeg,
    scale,
    inversionRadius,
    axisLine,
    progress
  ]);
  if (srcPts.length === 0) {
    return null;
  }
  const toPolyPoints = (pts) => pts.map(([x, y]) => `${toSvgX(x).toFixed(2)},${toSvgY(y).toFixed(2)}`).join(" ");
  return /* @__PURE__ */ jsxs41("g", { children: [
    /* @__PURE__ */ jsx42("defs", { children: /* @__PURE__ */ jsx42(
      "marker",
      {
        id: markerId,
        markerWidth: "9",
        markerHeight: "9",
        refX: "6",
        refY: "4.5",
        orient: "auto",
        children: /* @__PURE__ */ jsx42("path", { d: "M 1 1 L 7 4.5 L 1 8 z", fill: theme.colors.warning })
      }
    ) }),
    mode === "invert" && /* @__PURE__ */ jsx42(
      "circle",
      {
        cx: toSvgX(centerNorm[0]),
        cy: toSvgY(centerNorm[1]),
        r: inversionRadius * pxPerUnit,
        fill: "none",
        stroke: theme.colors.warning,
        strokeWidth: 2,
        strokeDasharray: "7 5"
      }
    ),
    (mode === "rotate" || mode === "reflect-point" || mode === "homothety" || mode === "invert") && /* @__PURE__ */ jsx42(
      "circle",
      {
        cx: toSvgX(centerNorm[0]),
        cy: toSvgY(centerNorm[1]),
        r: 4.5,
        fill: theme.colors.warning
      }
    ),
    mode === "reflect-line" && axisNorm && /* @__PURE__ */ jsx42(
      "line",
      {
        x1: toSvgX(axisNorm[0][0]),
        y1: toSvgY(axisNorm[0][1]),
        x2: toSvgX(axisNorm[1][0]),
        y2: toSvgY(axisNorm[1][1]),
        stroke: theme.colors.warning,
        strokeWidth: 2.2,
        strokeDasharray: "8 5"
      }
    ),
    /* @__PURE__ */ jsx42(
      "polygon",
      {
        points: toPolyPoints(srcPts),
        fill: toRgba4(resolvedSource, 0.1),
        stroke: resolvedSource,
        strokeWidth: 2,
        strokeDasharray: "5 4"
      }
    ),
    showGuides && progress > 0.05 && srcPts.map((s, idx) => {
      const end = interpPts[idx];
      return /* @__PURE__ */ jsx42(
        "line",
        {
          x1: toSvgX(s[0]),
          y1: toSvgY(s[1]),
          x2: toSvgX(end[0]),
          y2: toSvgY(end[1]),
          stroke: theme.colors.warning,
          strokeWidth: 1.5,
          strokeDasharray: "4 4",
          markerEnd: mode === "translate" ? `url(#${markerId})` : void 0,
          opacity: 0.75
        },
        `guide-${idx}`
      );
    }),
    progress > 2e-3 && /* @__PURE__ */ jsx42(
      "polygon",
      {
        points: toPolyPoints(interpPts),
        fill: toRgba4(resolvedTarget, 0.22 * progress),
        stroke: resolvedTarget,
        strokeWidth,
        strokeLinejoin: "round"
      }
    ),
    progress >= 0.99 && tgtPts.map(([x, y], idx) => /* @__PURE__ */ jsx42(
      "circle",
      {
        cx: toSvgX(x),
        cy: toSvgY(y),
        r: 3.8,
        fill: resolvedTarget
      },
      `tgt-pt-${idx}`
    ))
  ] });
};

// src/libs/math/GeoLocus.tsx
import { useMemo as useMemo20 } from "react";
import { interpolate as interpolate37 } from "remotion";
import {
  SvgLatex as SvgLatex34,
  useSafeFrame as useSafeFrame39,
  useVideoTheme as useVideoTheme43
} from "@lib/core";
import { jsx as jsx43, jsxs as jsxs42 } from "react/jsx-runtime";
var GeoLocus = ({
  samples,
  driverSamples,
  showLinkSegment = true,
  showMovingPoint = true,
  pointLabel,
  driverLabel,
  stroke,
  strokeWidth = 3,
  dashed = false,
  delayFrames = 0,
  durationFrames = 48
}) => {
  const theme = useVideoTheme43();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const frame = useSafeFrame39();
  const { toSvgX, toSvgY } = useGeometryCanvas();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate37(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const { normSamples, normDrivers, pathD, tipIndex } = useMemo20(() => {
    const s = samples.map(normalizeGeoPoint);
    const d = driverSamples ? driverSamples.map(normalizeGeoPoint) : null;
    if (s.length === 0) {
      return { normSamples: s, normDrivers: d, pathD: "", tipIndex: 0 };
    }
    const maxIdx = Math.min(
      s.length - 1,
      Math.max(0, Math.floor((s.length - 1) * progress))
    );
    const cmd = s.slice(0, maxIdx + 1).map(
      ([x, y], idx) => `${idx === 0 ? "M" : "L"} ${toSvgX(x).toFixed(2)} ${toSvgY(y).toFixed(2)}`
    ).join(" ");
    return { normSamples: s, normDrivers: d, pathD: cmd, tipIndex: maxIdx };
  }, [samples, driverSamples, progress, toSvgX, toSvgY]);
  if (progress <= 2e-3 || normSamples.length === 0) {
    return null;
  }
  const tip = normSamples[tipIndex];
  const tipX = toSvgX(tip[0]);
  const tipY = toSvgY(tip[1]);
  const driverTip = normDrivers && normDrivers.length > 0 ? normDrivers[Math.min(tipIndex, normDrivers.length - 1)] : null;
  const drvX = driverTip ? toSvgX(driverTip[0]) : 0;
  const drvY = driverTip ? toSvgY(driverTip[1]) : 0;
  return /* @__PURE__ */ jsxs42("g", { children: [
    /* @__PURE__ */ jsx43(
      "path",
      {
        d: pathD,
        fill: "none",
        stroke: resolvedStroke,
        strokeWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        strokeDasharray: dashed ? "7 5" : void 0
      }
    ),
    driverTip && showLinkSegment && /* @__PURE__ */ jsx43(
      "line",
      {
        x1: drvX,
        y1: drvY,
        x2: tipX,
        y2: tipY,
        stroke: theme.colors.warning,
        strokeWidth: 1.8,
        strokeDasharray: "5 4"
      }
    ),
    driverTip && /* @__PURE__ */ jsxs42("g", { children: [
      /* @__PURE__ */ jsx43(
        "circle",
        {
          cx: drvX,
          cy: drvY,
          r: 5,
          fill: theme.colors.warning,
          stroke: theme.colors.background,
          strokeWidth: 1.8
        }
      ),
      driverLabel && /* @__PURE__ */ jsx43(
        SvgLatex34,
        {
          latex: driverLabel,
          x: drvX,
          y: drvY - 22,
          fontSize: 20,
          color: theme.colors.warning
        }
      )
    ] }),
    showMovingPoint && /* @__PURE__ */ jsxs42("g", { children: [
      /* @__PURE__ */ jsx43(
        "circle",
        {
          cx: tipX,
          cy: tipY,
          r: 5.5,
          fill: resolvedStroke,
          stroke: theme.colors.background,
          strokeWidth: 2
        }
      ),
      pointLabel && /* @__PURE__ */ jsx43(
        SvgLatex34,
        {
          latex: pointLabel,
          x: tipX,
          y: tipY - 22,
          fontSize: 20,
          color: resolvedStroke
        }
      )
    ] })
  ] });
};

// src/libs/math/GeoSweep.tsx
import { useMemo as useMemo21 } from "react";
import { interpolate as interpolate38 } from "remotion";
import {
  toRgba as toRgba5,
  useSafeFrame as useSafeFrame40,
  useVideoTheme as useVideoTheme44
} from "@lib/core";
import { jsx as jsx44 } from "react/jsx-runtime";
var GeoSweep = ({
  segments,
  extremumIndex,
  stroke,
  extremumColor,
  strokeWidth = 2,
  delayFrames = 0,
  durationFrames = 42
}) => {
  const theme = useVideoTheme44();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const resolvedExtremum = extremumColor ?? theme.colors.warning;
  const frame = useSafeFrame40();
  const { toSvgX, toSvgY } = useGeometryCanvas();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate38(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const normalizedSegments = useMemo21(
    () => segments.map((seg) => ({
      from: normalizeGeoPoint(seg.from),
      to: normalizeGeoPoint(seg.to)
    })),
    [segments]
  );
  if (progress <= 2e-3 || normalizedSegments.length === 0) {
    return null;
  }
  const visibleCount = Math.max(
    1,
    Math.ceil(normalizedSegments.length * progress)
  );
  return /* @__PURE__ */ jsx44("g", { children: normalizedSegments.slice(0, visibleCount).map((seg, idx) => {
    const isExtremum = extremumIndex === idx;
    return /* @__PURE__ */ jsx44(
      "line",
      {
        x1: toSvgX(seg.from[0]),
        y1: toSvgY(seg.from[1]),
        x2: toSvgX(seg.to[0]),
        y2: toSvgY(seg.to[1]),
        stroke: isExtremum ? resolvedExtremum : toRgba5(resolvedStroke, 0.35 + idx / visibleCount * 0.45),
        strokeWidth: isExtremum ? strokeWidth * 1.8 : strokeWidth,
        strokeLinecap: "round"
      },
      `sweep-${idx}`
    );
  }) });
};

// src/libs/math/SpaceSphere.tsx
import { useMemo as useMemo22 } from "react";
import { interpolate as interpolate39 } from "remotion";
import {
  SvgLatex as SvgLatex35,
  toRgba as toRgba6,
  useSafeFrame as useSafeFrame41,
  useVideoTheme as useVideoTheme45
} from "@lib/core";
import { jsx as jsx45, jsxs as jsxs43 } from "react/jsx-runtime";
function buildCircleBasis(normal) {
  const len = Math.hypot(normal.x, normal.y, normal.z) || 1;
  const n = { x: normal.x / len, y: normal.y / len, z: normal.z / len };
  const ref = Math.abs(n.z) < 0.9 ? { x: 0, y: 0, z: 1 } : { x: 1, y: 0, z: 0 };
  const ux = ref.y * n.z - ref.z * n.y;
  const uy = ref.z * n.x - ref.x * n.z;
  const uz = ref.x * n.y - ref.y * n.x;
  const uLen = Math.hypot(ux, uy, uz) || 1;
  const u = { x: ux / uLen, y: uy / uLen, z: uz / uLen };
  const v = {
    x: n.y * u.z - n.z * u.y,
    y: n.z * u.x - n.x * u.z,
    z: n.x * u.y - n.y * u.x
  };
  return { u, v };
}
var SpaceSphere = ({
  center = [0, 0, 0],
  radius = 1.6,
  showCenter = true,
  showEquator = true,
  showMeridian = false,
  sectionCenter,
  sectionRadius,
  sectionNormal = [0, 0, 1],
  stroke,
  fill,
  sectionColor,
  label,
  delayFrames = 0,
  durationFrames = 36
}) => {
  const theme = useVideoTheme45();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const resolvedFill = fill ?? resolvedStroke;
  const resolvedSection = sectionColor ?? theme.colors.warning;
  const frame = useSafeFrame41();
  const { project, scale } = useSpace3D();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate39(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const c3 = normalizePoint3D(center);
  const cProj = project(c3);
  const rPx = Math.max(2, radius * scale);
  const { equatorD, meridianD, sectionD, sectionProj } = useMemo22(() => {
    const sampleRing = (ringCenter, r, u, v) => {
      const steps = 64;
      const cmds = [];
      for (let i = 0; i <= steps; i++) {
        const theta = i / steps * Math.PI * 2;
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);
        const pt = project({
          x: ringCenter.x + r * (cosT * u.x + sinT * v.x),
          y: ringCenter.y + r * (cosT * u.y + sinT * v.y),
          z: ringCenter.z + r * (cosT * u.z + sinT * v.z)
        });
        cmds.push(
          `${i === 0 ? "M" : "L"} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`
        );
      }
      return cmds.join(" ") + " Z";
    };
    const eq = sampleRing(
      c3,
      radius,
      { x: 1, y: 0, z: 0 },
      { x: 0, y: 1, z: 0 }
    );
    const mer = sampleRing(
      c3,
      radius,
      { x: 1, y: 0, z: 0 },
      { x: 0, y: 0, z: 1 }
    );
    let secD = null;
    let secProj = null;
    if (sectionCenter && sectionRadius !== void 0 && sectionRadius > 0) {
      const sc = normalizePoint3D(sectionCenter);
      const sn = normalizePoint3D(sectionNormal);
      const { u, v } = buildCircleBasis(sn);
      secD = sampleRing(sc, sectionRadius, u, v);
      secProj = project(sc);
    }
    return { equatorD: eq, meridianD: mer, sectionD: secD, sectionProj: secProj };
  }, [c3, radius, sectionCenter, sectionRadius, sectionNormal, project]);
  if (progress <= 2e-3) {
    return null;
  }
  return /* @__PURE__ */ jsxs43("g", { opacity: progress, children: [
    /* @__PURE__ */ jsx45(
      "circle",
      {
        cx: cProj.x,
        cy: cProj.y,
        r: rPx * progress,
        fill: toRgba6(resolvedFill, 0.12),
        stroke: resolvedStroke,
        strokeWidth: 2.6
      }
    ),
    showEquator && /* @__PURE__ */ jsx45(
      "path",
      {
        d: equatorD,
        fill: "none",
        stroke: resolvedStroke,
        strokeWidth: 1.8,
        strokeDasharray: "6 5",
        opacity: 0.85
      }
    ),
    showMeridian && /* @__PURE__ */ jsx45(
      "path",
      {
        d: meridianD,
        fill: "none",
        stroke: resolvedStroke,
        strokeWidth: 1.5,
        strokeDasharray: "4 5",
        opacity: 0.65
      }
    ),
    sectionD && /* @__PURE__ */ jsxs43("g", { children: [
      /* @__PURE__ */ jsx45(
        "path",
        {
          d: sectionD,
          fill: toRgba6(resolvedSection, 0.25),
          stroke: resolvedSection,
          strokeWidth: 2.4
        }
      ),
      sectionProj && /* @__PURE__ */ jsx45(
        "circle",
        {
          cx: sectionProj.x,
          cy: sectionProj.y,
          r: 3.5,
          fill: resolvedSection
        }
      )
    ] }),
    showCenter && /* @__PURE__ */ jsx45(
      "circle",
      {
        cx: cProj.x,
        cy: cProj.y,
        r: 4,
        fill: resolvedStroke,
        stroke: theme.colors.background,
        strokeWidth: 1.5
      }
    ),
    label && progress > 0.6 && /* @__PURE__ */ jsx45(
      SvgLatex35,
      {
        latex: label,
        x: cProj.x,
        y: cProj.y - rPx - 20,
        fontSize: 22,
        color: resolvedStroke,
        opacity: Math.min(1, (progress - 0.6) * 2.5)
      }
    )
  ] });
};

// src/libs/math/SpacePlane.tsx
import { useMemo as useMemo23 } from "react";
import { interpolate as interpolate40 } from "remotion";
import {
  SvgLatex as SvgLatex36,
  toRgba as toRgba7,
  useSafeFrame as useSafeFrame42,
  useSvgId as useSvgId13,
  useVideoTheme as useVideoTheme46
} from "@lib/core";
import { jsx as jsx46, jsxs as jsxs44 } from "react/jsx-runtime";
function buildPlaneBasis(normal) {
  const len = Math.hypot(normal.x, normal.y, normal.z) || 1;
  const n = { x: normal.x / len, y: normal.y / len, z: normal.z / len };
  const ref = Math.abs(n.z) < 0.9 ? { x: 0, y: 0, z: 1 } : { x: 1, y: 0, z: 0 };
  const ux = ref.y * n.z - ref.z * n.y;
  const uy = ref.z * n.x - ref.x * n.z;
  const uz = ref.x * n.y - ref.y * n.x;
  const uLen = Math.hypot(ux, uy, uz) || 1;
  const u = { x: ux / uLen, y: uy / uLen, z: uz / uLen };
  const v = {
    x: n.y * u.z - n.z * u.y,
    y: n.z * u.x - n.x * u.z,
    z: n.x * u.y - n.y * u.x
  };
  return { u, v, n };
}
var SpacePlane = ({
  point = [0, 0, 0],
  normal = [0, 0, 1],
  corners,
  halfSize = 2.4,
  gridDivisions = 4,
  showNormal = false,
  normalLength = 1.2,
  fill,
  fillOpacity = 0.16,
  stroke,
  label,
  delayFrames = 0,
  durationFrames = 28
}) => {
  const theme = useVideoTheme46();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const resolvedFill = fill ?? resolvedStroke;
  const frame = useSafeFrame42();
  const markerId = useSvgId13("space-plane-n");
  const { project } = useSpace3D();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate40(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const { polyPts, gridLines, normalArrow, labelPos } = useMemo23(() => {
    const p0 = normalizePoint3D(point);
    const n0 = normalizePoint3D(normal);
    const { u, v, n } = buildPlaneBasis(n0);
    const c3d = corners ? [
      normalizePoint3D(corners[0]),
      normalizePoint3D(corners[1]),
      normalizePoint3D(corners[2]),
      normalizePoint3D(corners[3])
    ] : [
      {
        x: p0.x - halfSize * u.x - halfSize * v.x,
        y: p0.y - halfSize * u.y - halfSize * v.y,
        z: p0.z - halfSize * u.z - halfSize * v.z
      },
      {
        x: p0.x + halfSize * u.x - halfSize * v.x,
        y: p0.y + halfSize * u.y - halfSize * v.y,
        z: p0.z + halfSize * u.z - halfSize * v.z
      },
      {
        x: p0.x + halfSize * u.x + halfSize * v.x,
        y: p0.y + halfSize * u.y + halfSize * v.y,
        z: p0.z + halfSize * u.z + halfSize * v.z
      },
      {
        x: p0.x - halfSize * u.x + halfSize * v.x,
        y: p0.y - halfSize * u.y + halfSize * v.y,
        z: p0.z - halfSize * u.z + halfSize * v.z
      }
    ];
    const projCorners = c3d.map(project);
    const lines = [];
    if (gridDivisions > 1) {
      for (let i = 1; i < gridDivisions; i++) {
        const t = i / gridDivisions;
        const a1 = project({
          x: c3d[0].x + (c3d[1].x - c3d[0].x) * t,
          y: c3d[0].y + (c3d[1].y - c3d[0].y) * t,
          z: c3d[0].z + (c3d[1].z - c3d[0].z) * t
        });
        const a2 = project({
          x: c3d[3].x + (c3d[2].x - c3d[3].x) * t,
          y: c3d[3].y + (c3d[2].y - c3d[3].y) * t,
          z: c3d[3].z + (c3d[2].z - c3d[3].z) * t
        });
        lines.push({ x1: a1.x, y1: a1.y, x2: a2.x, y2: a2.y });
        const b1 = project({
          x: c3d[0].x + (c3d[3].x - c3d[0].x) * t,
          y: c3d[0].y + (c3d[3].y - c3d[0].y) * t,
          z: c3d[0].z + (c3d[3].z - c3d[0].z) * t
        });
        const b2 = project({
          x: c3d[1].x + (c3d[2].x - c3d[1].x) * t,
          y: c3d[1].y + (c3d[2].y - c3d[1].y) * t,
          z: c3d[1].z + (c3d[2].z - c3d[1].z) * t
        });
        lines.push({ x1: b1.x, y1: b1.y, x2: b2.x, y2: b2.y });
      }
    }
    const nStart = project(p0);
    const nEnd = project({
      x: p0.x + n.x * normalLength,
      y: p0.y + n.y * normalLength,
      z: p0.z + n.z * normalLength
    });
    return {
      polyPts: projCorners.map((pt) => `${pt.x.toFixed(2)},${pt.y.toFixed(2)}`).join(" "),
      gridLines: lines,
      normalArrow: { x1: nStart.x, y1: nStart.y, x2: nEnd.x, y2: nEnd.y },
      labelPos: projCorners[2]
    };
  }, [point, normal, corners, halfSize, gridDivisions, normalLength, project]);
  if (progress <= 2e-3) {
    return null;
  }
  return /* @__PURE__ */ jsxs44("g", { opacity: progress, children: [
    showNormal && /* @__PURE__ */ jsx46("defs", { children: /* @__PURE__ */ jsx46(
      "marker",
      {
        id: markerId,
        markerWidth: "10",
        markerHeight: "10",
        refX: "7",
        refY: "5",
        orient: "auto",
        children: /* @__PURE__ */ jsx46("path", { d: "M 1 1 L 8 5 L 1 9 z", fill: theme.colors.warning })
      }
    ) }),
    /* @__PURE__ */ jsx46(
      "polygon",
      {
        points: polyPts,
        fill: toRgba7(resolvedFill, fillOpacity),
        stroke: resolvedStroke,
        strokeWidth: 2,
        strokeLinejoin: "round"
      }
    ),
    gridLines.map((gl, idx) => /* @__PURE__ */ jsx46(
      "line",
      {
        x1: gl.x1,
        y1: gl.y1,
        x2: gl.x2,
        y2: gl.y2,
        stroke: toRgba7(resolvedStroke, 0.3),
        strokeWidth: 1
      },
      `grid-${idx}`
    )),
    showNormal && /* @__PURE__ */ jsx46(
      "line",
      {
        x1: normalArrow.x1,
        y1: normalArrow.y1,
        x2: normalArrow.x2,
        y2: normalArrow.y2,
        stroke: theme.colors.warning,
        strokeWidth: 2.5,
        markerEnd: `url(#${markerId})`
      }
    ),
    label && progress > 0.65 && /* @__PURE__ */ jsx46(
      SvgLatex36,
      {
        latex: label,
        x: labelPos.x + 18,
        y: labelPos.y,
        fontSize: 22,
        color: resolvedStroke,
        opacity: Math.min(1, (progress - 0.65) * 2.85)
      }
    )
  ] });
};

// src/libs/math/SpaceVector3D.tsx
import { interpolate as interpolate41 } from "remotion";
import {
  SvgLatex as SvgLatex37,
  useSafeFrame as useSafeFrame43,
  useSvgId as useSvgId14,
  useVideoTheme as useVideoTheme47
} from "@lib/core";
import { jsx as jsx47, jsxs as jsxs45 } from "react/jsx-runtime";
var SpaceVector3D = ({
  from = [0, 0, 0],
  to,
  direction = [1.5, 1.5, 1.5],
  showProjections = false,
  color,
  strokeWidth = 3,
  label,
  delayFrames = 0,
  durationFrames = 24
}) => {
  const theme = useVideoTheme47();
  const resolvedColor = color ?? theme.colors.accent;
  const frame = useSafeFrame43();
  const markerId = useSvgId14("space-vec3d");
  const { project } = useSpace3D();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate41(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  if (progress <= 2e-3) {
    return null;
  }
  const pFrom = normalizePoint3D(from);
  const pTo = to ? normalizePoint3D(to) : (() => {
    const d = normalizePoint3D(direction);
    return { x: pFrom.x + d.x, y: pFrom.y + d.y, z: pFrom.z + d.z };
  })();
  const s1 = project(pFrom);
  const s2 = project(pTo);
  const curX = s1.x + (s2.x - s1.x) * progress;
  const curY = s1.y + (s2.y - s1.y) * progress;
  const footXY = project({ x: pTo.x, y: pTo.y, z: 0 });
  const footX = project({ x: pTo.x, y: 0, z: 0 });
  const footY = project({ x: 0, y: pTo.y, z: 0 });
  return /* @__PURE__ */ jsxs45("g", { children: [
    /* @__PURE__ */ jsx47("defs", { children: /* @__PURE__ */ jsx47(
      "marker",
      {
        id: markerId,
        markerWidth: "10",
        markerHeight: "10",
        refX: "7",
        refY: "5",
        orient: "auto",
        children: /* @__PURE__ */ jsx47("path", { d: "M 1 1 L 8 5 L 1 9 z", fill: resolvedColor })
      }
    ) }),
    showProjections && progress > 0.5 && /* @__PURE__ */ jsxs45(
      "g",
      {
        stroke: theme.colors.textMuted,
        strokeWidth: 1.4,
        strokeDasharray: "4 4",
        opacity: Math.min(0.85, (progress - 0.5) * 2),
        children: [
          /* @__PURE__ */ jsx47("line", { x1: s2.x, y1: s2.y, x2: footXY.x, y2: footXY.y }),
          /* @__PURE__ */ jsx47("line", { x1: footXY.x, y1: footXY.y, x2: footX.x, y2: footX.y }),
          /* @__PURE__ */ jsx47("line", { x1: footXY.x, y1: footXY.y, x2: footY.x, y2: footY.y }),
          /* @__PURE__ */ jsx47("circle", { cx: footXY.x, cy: footXY.y, r: 2.5, fill: theme.colors.textMuted })
        ]
      }
    ),
    /* @__PURE__ */ jsx47(
      "line",
      {
        x1: s1.x,
        y1: s1.y,
        x2: curX,
        y2: curY,
        stroke: resolvedColor,
        strokeWidth,
        strokeLinecap: "round",
        markerEnd: `url(#${markerId})`
      }
    ),
    label && progress > 0.65 && /* @__PURE__ */ jsx47(
      SvgLatex37,
      {
        latex: label,
        x: s2.x + 16,
        y: s2.y - 16,
        fontSize: 22,
        color: resolvedColor,
        opacity: Math.min(1, (progress - 0.65) * 2.85)
      }
    )
  ] });
};

// src/libs/math/IntervalSetVisualizer.tsx
import { interpolate as interpolate42 } from "remotion";
import {
  mapDomainToSvg as mapDomainToSvg4,
  SvgLatex as SvgLatex38,
  toRgba as toRgba8,
  useSafeFrame as useSafeFrame44,
  useVideoTheme as useVideoTheme48
} from "@lib/core";
import { jsx as jsx48, jsxs as jsxs46 } from "react/jsx-runtime";
var OP_DEFAULT_LABEL = {
  union: "A \\cup B",
  intersection: "A \\cap B",
  difference: "A \\setminus B",
  complement: "\\mathbb{R} \\setminus A"
};
var isClosed = (b) => b === "[" || b === "]" || b === "closed";
var renderBracket = (x, y, side, closed, color) => {
  const halfH = 12;
  const arm = 6;
  if (closed) {
    const dir = side === "left" ? 1 : -1;
    const d2 = `M ${x + dir * arm} ${y - halfH} L ${x} ${y - halfH} L ${x} ${y + halfH} L ${x + dir * arm} ${y + halfH}`;
    return /* @__PURE__ */ jsx48(
      "path",
      {
        d: d2,
        fill: "none",
        stroke: color,
        strokeWidth: 2.8,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    );
  }
  const ctrl = side === "left" ? -7 : 7;
  const endOff = side === "left" ? 4 : -4;
  const d = `M ${x + endOff} ${y - halfH} Q ${x + ctrl} ${y} ${x + endOff} ${y + halfH}`;
  return /* @__PURE__ */ jsx48(
    "path",
    {
      d,
      fill: "none",
      stroke: color,
      strokeWidth: 2.8,
      strokeLinecap: "round"
    }
  );
};
var IntervalSetVisualizer = ({
  domain = [-6, 6],
  intervalsA,
  intervalsB = [],
  resultIntervals,
  operation = "intersection",
  labelALatex = "A",
  labelBLatex = "B",
  resultLabelLatex,
  width = 920,
  height = 360,
  delayFrames = 0,
  durationFrames = 42,
  style
}) => {
  const theme = useVideoTheme48();
  const frame = useSafeFrame44();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate42(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const isComplement = operation === "complement";
  const padLeft = 140;
  const padRight = 44;
  const svgRange = [padLeft, width - padRight];
  const yA = isComplement ? height * 0.34 : height * 0.22;
  const yB = height * 0.5;
  const yRes = isComplement ? height * 0.72 : height * 0.8;
  const pInput = Math.min(1, progress * 2);
  const pResult = Math.max(0, Math.min(1, (progress - 0.35) * 1.55));
  const renderTrack = (y, label, intervals, color, op) => /* @__PURE__ */ jsxs46("g", { opacity: op, children: [
    /* @__PURE__ */ jsx48(
      SvgLatex38,
      {
        latex: label,
        x: 64,
        y,
        fontSize: 22,
        color
      }
    ),
    /* @__PURE__ */ jsx48(
      "line",
      {
        x1: svgRange[0],
        y1: y,
        x2: svgRange[1],
        y2: y,
        stroke: theme.colors.axis,
        strokeWidth: 2
      }
    ),
    intervals.map((iv, idx) => {
      const xStart = iv.from === "-inf" ? svgRange[0] : mapDomainToSvg4(iv.from, domain, svgRange);
      const xEnd = iv.to === "+inf" ? svgRange[1] : mapDomainToSvg4(iv.to, domain, svgRange);
      const segColor = iv.color ?? color;
      return /* @__PURE__ */ jsxs46("g", { children: [
        /* @__PURE__ */ jsx48(
          "rect",
          {
            x: xStart,
            y: y - 7,
            width: Math.max(2, xEnd - xStart),
            height: 14,
            rx: 4,
            fill: toRgba8(segColor, 0.26),
            stroke: segColor,
            strokeWidth: 2
          }
        ),
        iv.from !== "-inf" && /* @__PURE__ */ jsxs46("g", { children: [
          renderBracket(
            xStart,
            y,
            "left",
            isClosed(iv.leftBracket),
            segColor
          ),
          /* @__PURE__ */ jsx48(
            SvgLatex38,
            {
              latex: String(iv.from),
              x: xStart,
              y: y + 24,
              fontSize: 16,
              color: theme.colors.textSecondary
            }
          )
        ] }),
        iv.to !== "+inf" && /* @__PURE__ */ jsxs46("g", { children: [
          renderBracket(
            xEnd,
            y,
            "right",
            isClosed(iv.rightBracket),
            segColor
          ),
          /* @__PURE__ */ jsx48(
            SvgLatex38,
            {
              latex: String(iv.to),
              x: xEnd,
              y: y + 24,
              fontSize: 16,
              color: theme.colors.textSecondary
            }
          )
        ] })
      ] }, `iv-${idx}`);
    })
  ] });
  const resLabel = resultLabelLatex ?? OP_DEFAULT_LABEL[operation];
  return /* @__PURE__ */ jsxs46(
    "svg",
    {
      viewBox: `0 0 ${width} ${height}`,
      width,
      height,
      role: "img",
      "aria-label": "Interval set operation visualizer",
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        ...style
      },
      children: [
        renderTrack(yA, labelALatex, intervalsA, theme.colors.accent, pInput),
        !isComplement && renderTrack(yB, labelBLatex, intervalsB, theme.colors.warning, pInput),
        pResult > 0.01 && resultIntervals.map((iv, idx) => /* @__PURE__ */ jsxs46(
          "g",
          {
            stroke: theme.colors.success,
            strokeWidth: 1.4,
            strokeDasharray: "4 4",
            opacity: pResult * 0.7,
            children: [
              iv.from !== "-inf" && /* @__PURE__ */ jsx48(
                "line",
                {
                  x1: mapDomainToSvg4(iv.from, domain, svgRange),
                  y1: yA,
                  x2: mapDomainToSvg4(iv.from, domain, svgRange),
                  y2: yRes
                }
              ),
              iv.to !== "+inf" && /* @__PURE__ */ jsx48(
                "line",
                {
                  x1: mapDomainToSvg4(iv.to, domain, svgRange),
                  y1: yA,
                  x2: mapDomainToSvg4(iv.to, domain, svgRange),
                  y2: yRes
                }
              )
            ]
          },
          `guide-${idx}`
        )),
        renderTrack(
          yRes,
          resLabel,
          resultIntervals,
          theme.colors.success,
          pResult
        )
      ]
    }
  );
};

// src/libs/math/LinearProgramSweep.tsx
import { useMemo as useMemo24 } from "react";
import { interpolate as interpolate43 } from "remotion";
import {
  SvgLatex as SvgLatex39,
  toRgba as toRgba9,
  useSafeFrame as useSafeFrame45,
  useVideoTheme as useVideoTheme49
} from "@lib/core";
import { jsx as jsx49, jsxs as jsxs47 } from "react/jsx-runtime";
var LinearProgramSweep = ({
  vertices,
  objective,
  goal = "max",
  optimalPoint,
  showVertices = true,
  regionColor,
  sweepColor,
  optimalColor,
  delayFrames = 0,
  durationFrames = 48
}) => {
  const theme = useVideoTheme49();
  const resolvedRegion = regionColor ?? theme.colors.accent;
  const resolvedSweep = sweepColor ?? theme.colors.warning;
  const resolvedOptimal = optimalColor ?? theme.colors.success;
  const frame = useSafeFrame45();
  const { xDomain, yDomain, plotClipId, toSvgX, toSvgY } = useCoordinateSystem();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate43(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const { normVerts, mStart, mEnd, bestPt, bestVal } = useMemo24(() => {
    const pts = vertices.map(normalizePoint2D);
    if (pts.length === 0) {
      return {
        normVerts: pts,
        mStart: 0,
        mEnd: 0,
        bestPt: [0, 0],
        bestVal: 0
      };
    }
    const vals = pts.map(([x, y]) => objective.a * x + objective.b * y);
    const minVal = Math.min(...vals);
    const maxVal = Math.max(...vals);
    const bestIdx = vals.indexOf(goal === "max" ? maxVal : minVal);
    const resolvedBest = optimalPoint ? normalizePoint2D(optimalPoint) : pts[bestIdx];
    const resolvedVal = objective.a * resolvedBest[0] + objective.b * resolvedBest[1];
    return {
      normVerts: pts,
      mStart: goal === "max" ? minVal : maxVal,
      mEnd: resolvedVal,
      bestPt: resolvedBest,
      bestVal: resolvedVal
    };
  }, [vertices, objective, goal, optimalPoint]);
  if (progress <= 2e-3 || normVerts.length < 3) {
    return null;
  }
  const pRegion = Math.min(1, progress * 2.5);
  const pSweep = Math.max(0, Math.min(1, (progress - 0.25) / 0.65));
  const currentM = mStart + (mEnd - mStart) * pSweep;
  const lineSeg = (() => {
    const { a, b } = objective;
    if (Math.abs(b) > 1e-6) {
      const x1 = xDomain[0] - 1;
      const x2 = xDomain[1] + 1;
      return {
        x1,
        y1: (currentM - a * x1) / b,
        x2,
        y2: (currentM - a * x2) / b
      };
    }
    if (Math.abs(a) > 1e-6) {
      const xConst = currentM / a;
      return { x1: xConst, y1: yDomain[0] - 1, x2: xConst, y2: yDomain[1] + 1 };
    }
    return null;
  })();
  const polyStr = normVerts.map(([x, y]) => `${toSvgX(x).toFixed(2)},${toSvgY(y).toFixed(2)}`).join(" ");
  const bestSvgX = toSvgX(bestPt[0]);
  const bestSvgY = toSvgY(bestPt[1]);
  return /* @__PURE__ */ jsxs47("g", { clipPath: plotClipId ? `url(#${plotClipId})` : void 0, children: [
    /* @__PURE__ */ jsx49(
      "polygon",
      {
        points: polyStr,
        fill: toRgba9(resolvedRegion, 0.22 * pRegion),
        stroke: resolvedRegion,
        strokeWidth: 2.5,
        opacity: pRegion
      }
    ),
    showVertices && normVerts.map(([vx, vy], idx) => /* @__PURE__ */ jsx49(
      "circle",
      {
        cx: toSvgX(vx),
        cy: toSvgY(vy),
        r: 4,
        fill: resolvedRegion,
        opacity: pRegion
      },
      `lp-v-${idx}`
    )),
    lineSeg && pSweep > 0 && /* @__PURE__ */ jsx49(
      "line",
      {
        x1: toSvgX(lineSeg.x1),
        y1: toSvgY(lineSeg.y1),
        x2: toSvgX(lineSeg.x2),
        y2: toSvgY(lineSeg.y2),
        stroke: resolvedSweep,
        strokeWidth: 2.8,
        strokeDasharray: "8 5"
      }
    ),
    pSweep >= 0.92 && /* @__PURE__ */ jsxs47("g", { opacity: Math.min(1, (pSweep - 0.92) / 0.08), children: [
      /* @__PURE__ */ jsx49(
        "circle",
        {
          cx: bestSvgX,
          cy: bestSvgY,
          r: 7,
          fill: resolvedOptimal,
          stroke: theme.colors.background,
          strokeWidth: 2.2
        }
      ),
      /* @__PURE__ */ jsx49(
        SvgLatex39,
        {
          latex: `${goal === "max" ? "M_{\\max}" : "M_{\\min}"} = ${Number(bestVal.toFixed(2))}`,
          x: bestSvgX + 16,
          y: bestSvgY - 22,
          fontSize: 20,
          color: resolvedOptimal
        }
      )
    ] })
  ] });
};

// src/libs/math/SequencePlot.tsx
import { useMemo as useMemo25 } from "react";
import { interpolate as interpolate44 } from "remotion";
import {
  SvgLatex as SvgLatex40,
  toRgba as toRgba10,
  useSafeFrame as useSafeFrame46,
  useVideoTheme as useVideoTheme50
} from "@lib/core";
import { jsx as jsx50, jsxs as jsxs48 } from "react/jsx-runtime";
var SequencePlot = ({
  points,
  values,
  startIndex = 1,
  limit,
  epsilon,
  showStems = true,
  connectLine = false,
  color,
  limitColor,
  delayFrames = 0,
  durationFrames = 48
}) => {
  const theme = useVideoTheme50();
  const resolvedColor = color ?? theme.colors.accent;
  const resolvedLimit = limitColor ?? theme.colors.warning;
  const frame = useSafeFrame46();
  const { xDomain, plotClipId, toSvgX, toSvgY } = useCoordinateSystem();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate44(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const terms = useMemo25(() => {
    if (points && points.length > 0) return points;
    if (values && values.length > 0) {
      return values.map((value, idx) => ({ n: startIndex + idx, value }));
    }
    return [];
  }, [points, values, startIndex]);
  if (progress <= 2e-3 || terms.length === 0) {
    return null;
  }
  const visibleCount = Math.max(1, Math.ceil(terms.length * progress));
  const visibleTerms = terms.slice(0, visibleCount);
  const baseZeroY = toSvgY(0);
  const linePath = connectLine ? visibleTerms.map(
    (t, idx) => `${idx === 0 ? "M" : "L"} ${toSvgX(t.n).toFixed(2)} ${toSvgY(t.value).toFixed(2)}`
  ).join(" ") : "";
  return /* @__PURE__ */ jsxs48("g", { clipPath: plotClipId ? `url(#${plotClipId})` : void 0, children: [
    limit !== void 0 && epsilon !== void 0 && epsilon > 0 && /* @__PURE__ */ jsx50(
      "rect",
      {
        x: toSvgX(xDomain[0]),
        y: toSvgY(limit + epsilon),
        width: Math.max(0, toSvgX(xDomain[1]) - toSvgX(xDomain[0])),
        height: Math.max(
          0,
          toSvgY(limit - epsilon) - toSvgY(limit + epsilon)
        ),
        fill: toRgba10(resolvedLimit, 0.14)
      }
    ),
    limit !== void 0 && /* @__PURE__ */ jsxs48("g", { children: [
      /* @__PURE__ */ jsx50(
        "line",
        {
          x1: toSvgX(xDomain[0]),
          y1: toSvgY(limit),
          x2: toSvgX(xDomain[1]),
          y2: toSvgY(limit),
          stroke: resolvedLimit,
          strokeWidth: 2,
          strokeDasharray: "7 5"
        }
      ),
      /* @__PURE__ */ jsx50(
        SvgLatex40,
        {
          latex: `L = ${limit}`,
          x: toSvgX(xDomain[1]) - 46,
          y: toSvgY(limit) - 18,
          fontSize: 18,
          color: resolvedLimit
        }
      )
    ] }),
    connectLine && visibleTerms.length > 1 && /* @__PURE__ */ jsx50(
      "path",
      {
        d: linePath,
        fill: "none",
        stroke: toRgba10(resolvedColor, 0.45),
        strokeWidth: 1.8
      }
    ),
    visibleTerms.map((term) => {
      const sx = toSvgX(term.n);
      const sy = toSvgY(term.value);
      return /* @__PURE__ */ jsxs48("g", { children: [
        showStems && /* @__PURE__ */ jsx50(
          "line",
          {
            x1: sx,
            y1: baseZeroY,
            x2: sx,
            y2: sy,
            stroke: toRgba10(resolvedColor, 0.55),
            strokeWidth: 2
          }
        ),
        /* @__PURE__ */ jsx50(
          "circle",
          {
            cx: sx,
            cy: sy,
            r: 4.5,
            fill: resolvedColor,
            stroke: theme.colors.background,
            strokeWidth: 1.6
          }
        )
      ] }, `seq-${term.n}`);
    })
  ] });
};

// src/libs/math/ComplexPlane.tsx
import { interpolate as interpolate45 } from "remotion";
import {
  SvgLatex as SvgLatex41,
  toRgba as toRgba11,
  useSafeFrame as useSafeFrame47,
  useSvgId as useSvgId15,
  useVideoTheme as useVideoTheme51
} from "@lib/core";
import { jsx as jsx51, jsxs as jsxs49 } from "react/jsx-runtime";
var ComplexPlane = ({
  reDomain = [-4, 4],
  imDomain = [-3, 3],
  showUnitCircle = true,
  showGrid = true,
  width = 880,
  height = 660,
  children,
  style
}) => {
  const theme = useVideoTheme51();
  const clipId = useSvgId15("cplx-clip");
  const pad = 64;
  const plotLeft = pad;
  const plotRight = width - pad;
  const plotTop = pad;
  const plotBottom = height - pad;
  const plotW = plotRight - plotLeft;
  const plotH = plotBottom - plotTop;
  const spanX = reDomain[1] - reDomain[0] || 1;
  const spanY = imDomain[1] - imDomain[0] || 1;
  const pxPerUnit = Math.min(plotW / spanX, plotH / spanY);
  const cx = (plotLeft + plotRight) / 2;
  const cy = (plotTop + plotBottom) / 2;
  const midX = (reDomain[0] + reDomain[1]) / 2;
  const midY = (imDomain[0] + imDomain[1]) / 2;
  const toSvgX = (x) => cx + (x - midX) * pxPerUnit;
  const toSvgY = (y) => cy - (y - midY) * pxPerUnit;
  const ox = toSvgX(0);
  const oy = toSvgY(0);
  const xTicks = [];
  for (let x = Math.ceil(reDomain[0]); x <= Math.floor(reDomain[1]); x++) {
    xTicks.push(x);
  }
  const yTicks = [];
  for (let y = Math.ceil(imDomain[0]); y <= Math.floor(imDomain[1]); y++) {
    yTicks.push(y);
  }
  return /* @__PURE__ */ jsx51(
    CoordinateContext.Provider,
    {
      value: {
        xDomain: reDomain,
        yDomain: imDomain,
        viewBoxWidth: width,
        viewBoxHeight: height,
        aspectRatio: "equal",
        plotClipId: clipId,
        plotBounds: {
          left: plotLeft,
          right: plotRight,
          top: plotTop,
          bottom: plotBottom
        },
        toSvgX,
        toSvgY
      },
      children: /* @__PURE__ */ jsxs49(
        "svg",
        {
          viewBox: `0 0 ${width} ${height}`,
          width,
          height,
          role: "img",
          "aria-label": "Complex plane",
          style: {
            display: "block",
            maxWidth: "100%",
            height: "auto",
            ...style
          },
          children: [
            /* @__PURE__ */ jsx51("defs", { children: /* @__PURE__ */ jsx51("clipPath", { id: clipId, children: /* @__PURE__ */ jsx51(
              "rect",
              {
                x: plotLeft,
                y: plotTop,
                width: plotW,
                height: plotH
              }
            ) }) }),
            showGrid && /* @__PURE__ */ jsxs49("g", { stroke: toRgba11(theme.colors.grid, 0.45), strokeWidth: 1, children: [
              xTicks.map((x) => /* @__PURE__ */ jsx51(
                "line",
                {
                  x1: toSvgX(x),
                  y1: plotTop,
                  x2: toSvgX(x),
                  y2: plotBottom
                },
                `gx-${x}`
              )),
              yTicks.map((y) => /* @__PURE__ */ jsx51(
                "line",
                {
                  x1: plotLeft,
                  y1: toSvgY(y),
                  x2: plotRight,
                  y2: toSvgY(y)
                },
                `gy-${y}`
              ))
            ] }),
            showUnitCircle && /* @__PURE__ */ jsx51(
              "circle",
              {
                cx: ox,
                cy: oy,
                r: pxPerUnit,
                fill: "none",
                stroke: toRgba11(theme.colors.textMuted, 0.5),
                strokeWidth: 1.6,
                strokeDasharray: "6 5"
              }
            ),
            /* @__PURE__ */ jsx51(
              "line",
              {
                x1: plotLeft,
                y1: oy,
                x2: plotRight,
                y2: oy,
                stroke: theme.colors.axis,
                strokeWidth: 2
              }
            ),
            /* @__PURE__ */ jsx51(
              "line",
              {
                x1: ox,
                y1: plotBottom,
                x2: ox,
                y2: plotTop,
                stroke: theme.colors.axis,
                strokeWidth: 2
              }
            ),
            /* @__PURE__ */ jsx51(
              SvgLatex41,
              {
                latex: "\\operatorname{Re}",
                x: plotRight - 14,
                y: oy - 20,
                fontSize: 20,
                color: theme.colors.textSecondary
              }
            ),
            /* @__PURE__ */ jsx51(
              SvgLatex41,
              {
                latex: "\\operatorname{Im}",
                x: ox + 26,
                y: plotTop + 16,
                fontSize: 20,
                color: theme.colors.textSecondary
              }
            ),
            children
          ]
        }
      )
    }
  );
};
var toPair = (val) => Array.isArray(val) ? [val[0], val[1]] : [val.re, val.im];
var ComplexVector = ({
  z,
  origin = [0, 0],
  showProjections = true,
  showArgument = false,
  label,
  color,
  strokeWidth = 3,
  delayFrames = 0,
  durationFrames = 28
}) => {
  const theme = useVideoTheme51();
  const resolvedColor = color ?? theme.colors.accent;
  const frame = useSafeFrame47();
  const markerId = useSvgId15("cplx-vec");
  const { toSvgX, toSvgY } = useCoordinateSystem();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate45(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  if (progress <= 2e-3) {
    return null;
  }
  const [re0, im0] = toPair(origin);
  const [re1, im1] = toPair(z);
  const sx1 = toSvgX(re0);
  const sy1 = toSvgY(im0);
  const sx2 = toSvgX(re1);
  const sy2 = toSvgY(im1);
  const curX = sx1 + (sx2 - sx1) * progress;
  const curY = sy1 + (sy2 - sy1) * progress;
  const ox = toSvgX(0);
  const oy = toSvgY(0);
  const argRad = Math.atan2(im1 - im0, re1 - re0);
  const arcR = 32;
  const arcEndX = sx1 + arcR * Math.cos(argRad);
  const arcEndY = sy1 - arcR * Math.sin(argRad);
  const largeArc = Math.abs(argRad) > Math.PI ? 1 : 0;
  const sweepFlag = argRad >= 0 ? 0 : 1;
  return /* @__PURE__ */ jsxs49("g", { children: [
    /* @__PURE__ */ jsx51("defs", { children: /* @__PURE__ */ jsx51(
      "marker",
      {
        id: markerId,
        markerWidth: "10",
        markerHeight: "10",
        refX: "7",
        refY: "5",
        orient: "auto",
        children: /* @__PURE__ */ jsx51("path", { d: "M 1 1 L 8 5 L 1 9 z", fill: resolvedColor })
      }
    ) }),
    showProjections && progress > 0.6 && /* @__PURE__ */ jsxs49(
      "g",
      {
        stroke: theme.colors.textMuted,
        strokeWidth: 1.5,
        strokeDasharray: "4 4",
        opacity: Math.min(0.85, (progress - 0.6) * 2.5),
        children: [
          /* @__PURE__ */ jsx51("line", { x1: sx2, y1: sy2, x2: sx2, y2: oy }),
          /* @__PURE__ */ jsx51("line", { x1: sx2, y1: sy2, x2: ox, y2: sy2 })
        ]
      }
    ),
    showArgument && progress > 0.4 && Math.abs(argRad) > 0.05 && /* @__PURE__ */ jsx51(
      "path",
      {
        d: `M ${sx1 + arcR} ${sy1} A ${arcR} ${arcR} 0 ${largeArc} ${sweepFlag} ${arcEndX.toFixed(2)} ${arcEndY.toFixed(2)}`,
        fill: "none",
        stroke: theme.colors.warning,
        strokeWidth: 2,
        opacity: Math.min(1, (progress - 0.4) * 2)
      }
    ),
    /* @__PURE__ */ jsx51(
      "line",
      {
        x1: sx1,
        y1: sy1,
        x2: curX,
        y2: curY,
        stroke: resolvedColor,
        strokeWidth,
        strokeLinecap: "round",
        markerEnd: `url(#${markerId})`
      }
    ),
    label && progress > 0.65 && /* @__PURE__ */ jsx51(
      SvgLatex41,
      {
        latex: label,
        x: sx2 + 18,
        y: sy2 - 18,
        fontSize: 22,
        color: resolvedColor,
        opacity: Math.min(1, (progress - 0.65) * 2.85)
      }
    )
  ] });
};

// src/libs/math/PolarCurve.tsx
import { useMemo as useMemo26 } from "react";
import { interpolate as interpolate46 } from "remotion";
import {
  toRgba as toRgba12,
  useSafeFrame as useSafeFrame48,
  useVideoTheme as useVideoTheme52
} from "@lib/core";
import { jsx as jsx52, jsxs as jsxs50 } from "react/jsx-runtime";
var PolarGrid = ({
  radii = [1, 2, 3],
  spokes = 12,
  stroke
}) => {
  const theme = useVideoTheme52();
  const resolvedStroke = stroke ?? toRgba12(theme.colors.grid, 0.55);
  const { toSvgX, toSvgY } = useCoordinateSystem();
  const ox = toSvgX(0);
  const oy = toSvgY(0);
  const unitPx = Math.abs(toSvgX(1) - ox);
  const maxR = Math.max(...radii, 1);
  return /* @__PURE__ */ jsxs50("g", { children: [
    radii.map((r) => /* @__PURE__ */ jsx52(
      "circle",
      {
        cx: ox,
        cy: oy,
        r: r * unitPx,
        fill: "none",
        stroke: resolvedStroke,
        strokeWidth: 1.2,
        strokeDasharray: "4 4"
      },
      `polar-r-${r}`
    )),
    Array.from({ length: spokes }, (_, i) => {
      const theta = i / spokes * Math.PI * 2;
      return /* @__PURE__ */ jsx52(
        "line",
        {
          x1: ox,
          y1: oy,
          x2: toSvgX(maxR * Math.cos(theta)),
          y2: toSvgY(maxR * Math.sin(theta)),
          stroke: resolvedStroke,
          strokeWidth: 1
        },
        `polar-sp-${i}`
      );
    })
  ] });
};
var PolarCurve = ({
  fn,
  thetaDomain = [0, Math.PI * 2],
  samples = 180,
  showRadiusRay = true,
  fillArea = false,
  stroke,
  strokeWidth = 3,
  delayFrames = 0,
  durationFrames = 48
}) => {
  const theme = useVideoTheme52();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const frame = useSafeFrame48();
  const { plotClipId, toSvgX, toSvgY } = useCoordinateSystem();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate46(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const { pathD, areaD, tip } = useMemo26(() => {
    const [t0, t1] = thetaDomain;
    const tMax = t0 + (t1 - t0) * progress;
    const count = Math.max(8, Math.round(samples * progress));
    const pts = [];
    for (let i = 0; i <= count; i++) {
      const th = t0 + (tMax - t0) * i / count;
      const r = fn(th);
      if (Number.isFinite(r)) {
        pts.push([toSvgX(r * Math.cos(th)), toSvgY(r * Math.sin(th))]);
      }
    }
    const line = pts.map(
      ([x, y], idx) => `${idx === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`
    ).join(" ");
    const ox = toSvgX(0);
    const oy = toSvgY(0);
    const area = pts.length > 1 ? `M ${ox.toFixed(2)} ${oy.toFixed(2)} ${pts.map(([x, y]) => `L ${x.toFixed(2)} ${y.toFixed(2)}`).join(" ")} Z` : "";
    return {
      pathD: line,
      areaD: area,
      tip: pts.length > 0 ? pts[pts.length - 1] : null
    };
  }, [fn, thetaDomain, samples, progress, toSvgX, toSvgY]);
  if (progress <= 2e-3 || !pathD) {
    return null;
  }
  return /* @__PURE__ */ jsxs50("g", { clipPath: plotClipId ? `url(#${plotClipId})` : void 0, children: [
    fillArea && areaD && /* @__PURE__ */ jsx52("path", { d: areaD, fill: toRgba12(resolvedStroke, 0.16), stroke: "none" }),
    /* @__PURE__ */ jsx52(
      "path",
      {
        d: pathD,
        fill: "none",
        stroke: resolvedStroke,
        strokeWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    ),
    showRadiusRay && tip && progress < 0.995 && /* @__PURE__ */ jsxs50("g", { children: [
      /* @__PURE__ */ jsx52(
        "line",
        {
          x1: toSvgX(0),
          y1: toSvgY(0),
          x2: tip[0],
          y2: tip[1],
          stroke: theme.colors.warning,
          strokeWidth: 1.8,
          strokeDasharray: "5 4"
        }
      ),
      /* @__PURE__ */ jsx52("circle", { cx: tip[0], cy: tip[1], r: 4.5, fill: theme.colors.warning })
    ] })
  ] });
};

// src/libs/math/TaylorApproximation.tsx
import { useMemo as useMemo27 } from "react";
import { interpolate as interpolate47 } from "remotion";
import {
  SvgLatex as SvgLatex42,
  toRgba as toRgba13,
  useSafeFrame as useSafeFrame49,
  useVideoTheme as useVideoTheme53
} from "@lib/core";
import { jsx as jsx53, jsxs as jsxs51 } from "react/jsx-runtime";
var TaylorApproximation = ({
  targetFn,
  approximations,
  samples = 160,
  targetColor,
  approxColor,
  strokeWidth = 3,
  delayFrames = 0,
  durationFrames = 60
}) => {
  const theme = useVideoTheme53();
  const resolvedTarget = targetColor ?? theme.colors.textMuted;
  const resolvedApprox = approxColor ?? theme.colors.accent;
  const frame = useSafeFrame49();
  const { xDomain, yDomain, plotClipId, toSvgX, toSvgY } = useCoordinateSystem();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate47(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const activeIdx = approximations.length > 0 ? Math.min(
    approximations.length - 1,
    Math.floor(progress * approximations.length)
  ) : 0;
  const { targetPath, approxPath } = useMemo27(() => {
    const samplePath = (fn) => {
      const [x0, x1] = xDomain;
      const yPad = (yDomain[1] - yDomain[0]) * 1.5;
      const cmds = [];
      let penDown = false;
      for (let i = 0; i <= samples; i++) {
        const x = x0 + (x1 - x0) * i / samples;
        const y = fn(x);
        if (!Number.isFinite(y) || y < yDomain[0] - yPad || y > yDomain[1] + yPad) {
          penDown = false;
          continue;
        }
        cmds.push(
          `${penDown ? "L" : "M"} ${toSvgX(x).toFixed(2)} ${toSvgY(y).toFixed(2)}`
        );
        penDown = true;
      }
      return cmds.join(" ");
    };
    return {
      targetPath: targetFn ? samplePath(targetFn) : "",
      approxPath: approximations.length > 0 ? samplePath(approximations[activeIdx].fn) : ""
    };
  }, [targetFn, approximations, activeIdx, xDomain, yDomain, samples, toSvgX, toSvgY]);
  if (progress <= 2e-3 || approximations.length === 0) {
    return null;
  }
  const activeLabel = approximations[activeIdx].label;
  return /* @__PURE__ */ jsxs51("g", { clipPath: plotClipId ? `url(#${plotClipId})` : void 0, children: [
    targetPath && /* @__PURE__ */ jsx53(
      "path",
      {
        d: targetPath,
        fill: "none",
        stroke: toRgba13(resolvedTarget, 0.75),
        strokeWidth: 2,
        strokeDasharray: "7 5"
      }
    ),
    approxPath && /* @__PURE__ */ jsx53(
      "path",
      {
        d: approxPath,
        fill: "none",
        stroke: resolvedApprox,
        strokeWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    ),
    activeLabel && /* @__PURE__ */ jsx53(
      SvgLatex42,
      {
        latex: activeLabel,
        x: toSvgX(xDomain[1]) - 68,
        y: toSvgY(yDomain[1]) + 28,
        fontSize: 20,
        color: resolvedApprox
      }
    )
  ] });
};

// src/libs/math/SlopeField.tsx
import { useMemo as useMemo28 } from "react";
import { interpolate as interpolate48 } from "remotion";
import {
  toRgba as toRgba14,
  useSafeFrame as useSafeFrame50,
  useVideoTheme as useVideoTheme54
} from "@lib/core";
import { jsx as jsx54, jsxs as jsxs52 } from "react/jsx-runtime";
var SlopeField = ({
  derivativeFn,
  cols = 14,
  rows = 10,
  solutionPoints,
  fieldColor,
  solutionColor,
  delayFrames = 0,
  durationFrames = 45
}) => {
  const theme = useVideoTheme54();
  const resolvedField = fieldColor ?? theme.colors.textMuted;
  const resolvedSolution = solutionColor ?? theme.colors.accent;
  const frame = useSafeFrame50();
  const { xDomain, yDomain, plotClipId, toSvgX, toSvgY } = useCoordinateSystem();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate48(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const segments = useMemo28(() => {
    const [x0, x1] = xDomain;
    const [y0, y1] = yDomain;
    const dxStep = (x1 - x0) / Math.max(2, cols);
    const dyStep = (y1 - y0) / Math.max(2, rows);
    const segLenPx = 14;
    const out = [];
    for (let ix = 0; ix <= cols; ix++) {
      const x = x0 + ix * dxStep;
      for (let iy = 0; iy <= rows; iy++) {
        const y = y0 + iy * dyStep;
        const slope = derivativeFn(x, y);
        if (!Number.isFinite(slope)) continue;
        const cx = toSvgX(x);
        const cy = toSvgY(y);
        const sxPerUnit = Math.abs(toSvgX(1) - toSvgX(0)) || 1;
        const syPerUnit = Math.abs(toSvgY(1) - toSvgY(0)) || 1;
        const vx = sxPerUnit;
        const vy = -slope * syPerUnit;
        const len = Math.hypot(vx, vy) || 1;
        const hx = vx / len * (segLenPx / 2);
        const hy = vy / len * (segLenPx / 2);
        out.push({ x1: cx - hx, y1: cy - hy, x2: cx + hx, y2: cy + hy });
      }
    }
    return out;
  }, [derivativeFn, cols, rows, xDomain, yDomain, toSvgX, toSvgY]);
  if (progress <= 2e-3) {
    return null;
  }
  const pField = Math.min(1, progress * 2.2);
  const pSol = Math.max(0, Math.min(1, (progress - 0.35) / 0.65));
  const solPath = solutionPoints && solutionPoints.length > 1 && pSol > 0 ? solutionPoints.slice(0, Math.max(2, Math.ceil(solutionPoints.length * pSol))).map(
    ([x, y], idx) => `${idx === 0 ? "M" : "L"} ${toSvgX(x).toFixed(2)} ${toSvgY(y).toFixed(2)}`
  ).join(" ") : "";
  return /* @__PURE__ */ jsxs52("g", { clipPath: plotClipId ? `url(#${plotClipId})` : void 0, children: [
    /* @__PURE__ */ jsx54(
      "g",
      {
        stroke: toRgba14(resolvedField, 0.72 * pField),
        strokeWidth: 1.6,
        strokeLinecap: "round",
        children: segments.map((s, idx) => /* @__PURE__ */ jsx54("line", { x1: s.x1, y1: s.y1, x2: s.x2, y2: s.y2 }, `sf-${idx}`))
      }
    ),
    solPath && /* @__PURE__ */ jsx54(
      "path",
      {
        d: solPath,
        fill: "none",
        stroke: resolvedSolution,
        strokeWidth: 3,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    )
  ] });
};

// src/libs/math/DistributionCurve.tsx
import { useMemo as useMemo29 } from "react";
import { interpolate as interpolate49 } from "remotion";
import {
  SvgLatex as SvgLatex43,
  toRgba as toRgba15,
  useSafeFrame as useSafeFrame51,
  useVideoTheme as useVideoTheme55
} from "@lib/core";
import { jsx as jsx55, jsxs as jsxs53 } from "react/jsx-runtime";
var normalPdf = (x, mean, stdDev) => {
  const s = Math.max(1e-4, stdDev);
  const z = (x - mean) / s;
  return Math.exp(-0.5 * z * z) / (s * Math.sqrt(2 * Math.PI));
};
var DistributionCurve = ({
  pdfFn,
  mean = 0,
  stdDev = 1,
  shadeRange,
  showSigmaMarkers = true,
  samples = 160,
  stroke,
  shadeColor,
  strokeWidth = 3,
  delayFrames = 0,
  durationFrames = 42
}) => {
  const theme = useVideoTheme55();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const resolvedShade = shadeColor ?? resolvedStroke;
  const frame = useSafeFrame51();
  const { xDomain, plotClipId, toSvgX, toSvgY } = useCoordinateSystem();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate49(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const evalPdf = pdfFn ?? ((x) => normalPdf(x, mean, stdDev));
  const { curvePath, shadePath } = useMemo29(() => {
    const [x0, x1] = xDomain;
    const maxX = x0 + (x1 - x0) * progress;
    const count = Math.max(8, Math.round(samples * progress));
    const cmds = [];
    for (let i = 0; i <= count; i++) {
      const x = x0 + (maxX - x0) * i / count;
      const y = evalPdf(x);
      cmds.push(
        `${i === 0 ? "M" : "L"} ${toSvgX(x).toFixed(2)} ${toSvgY(y).toFixed(2)}`
      );
    }
    let areaD = "";
    if (shadeRange && progress > 0.35) {
      const [sa, sb] = shadeRange;
      const a = Math.max(x0, Math.min(sa, sb));
      const b = Math.min(x1, Math.max(sa, sb));
      if (b > a) {
        const sSteps = 64;
        const sPts = [];
        for (let i = 0; i <= sSteps; i++) {
          const x = a + (b - a) * i / sSteps;
          sPts.push([toSvgX(x), toSvgY(evalPdf(x))]);
        }
        const yZero2 = toSvgY(0);
        areaD = `M ${toSvgX(a).toFixed(2)} ${yZero2.toFixed(2)} ` + sPts.map(([sx, sy]) => `L ${sx.toFixed(2)} ${sy.toFixed(2)}`).join(" ") + ` L ${toSvgX(b).toFixed(2)} ${yZero2.toFixed(2)} Z`;
      }
    }
    return { curvePath: cmds.join(" "), shadePath: areaD };
  }, [xDomain, progress, samples, evalPdf, shadeRange, toSvgX, toSvgY]);
  if (progress <= 2e-3) {
    return null;
  }
  const pShade = Math.max(0, Math.min(1, (progress - 0.35) * 2));
  const yZero = toSvgY(0);
  return /* @__PURE__ */ jsxs53("g", { clipPath: plotClipId ? `url(#${plotClipId})` : void 0, children: [
    shadePath && pShade > 0 && /* @__PURE__ */ jsx55(
      "path",
      {
        d: shadePath,
        fill: toRgba15(resolvedShade, 0.25 * pShade),
        stroke: "none"
      }
    ),
    showSigmaMarkers && progress > 0.5 && /* @__PURE__ */ jsx55("g", { opacity: Math.min(0.85, (progress - 0.5) * 2), children: [
      { x: mean, label: "\\mu" },
      { x: mean - stdDev, label: "\\mu-\\sigma" },
      { x: mean + stdDev, label: "\\mu+\\sigma" }
    ].map((m, idx) => /* @__PURE__ */ jsxs53("g", { children: [
      /* @__PURE__ */ jsx55(
        "line",
        {
          x1: toSvgX(m.x),
          y1: yZero,
          x2: toSvgX(m.x),
          y2: toSvgY(evalPdf(m.x)),
          stroke: theme.colors.textMuted,
          strokeWidth: 1.5,
          strokeDasharray: "4 4"
        }
      ),
      /* @__PURE__ */ jsx55(
        SvgLatex43,
        {
          latex: m.label,
          x: toSvgX(m.x),
          y: yZero + 22,
          fontSize: 16,
          color: theme.colors.textSecondary
        }
      )
    ] }, `sigma-${idx}`)) }),
    /* @__PURE__ */ jsx55(
      "path",
      {
        d: curvePath,
        fill: "none",
        stroke: resolvedStroke,
        strokeWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    )
  ] });
};

// src/libs/math/AlgebraicTransformBoard.tsx
import { interpolate as interpolate50 } from "remotion";
import {
  Latex as Latex5,
  toRgba as toRgba16,
  useSafeFrame as useSafeFrame52,
  useVideoTheme as useVideoTheme56
} from "@lib/core";
import { jsx as jsx56, jsxs as jsxs54 } from "react/jsx-runtime";
var AlgebraicTransformBoard = ({
  steps,
  staggerFrames = 18,
  delayFrames = 0,
  durationFrames = 16,
  accentColor,
  style
}) => {
  const theme = useVideoTheme56();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const frame = useSafeFrame52();
  if (steps.length === 0) {
    return null;
  }
  return /* @__PURE__ */ jsx56(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 10,
        padding: 24,
        borderRadius: theme.layout.radiusLg,
        backgroundColor: toRgba16(theme.colors.surfaceElevated, 0.9),
        border: `1.5px solid ${toRgba16(theme.colors.border, 0.9)}`,
        fontFamily: theme.typography.fontFamily,
        color: theme.colors.textPrimary,
        ...style
      },
      children: steps.map((step, idx) => {
        const start = delayFrames + idx * staggerFrames;
        const local = frame - start;
        const p = durationFrames > 0 ? interpolate50(local, [0, durationFrames], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp"
        }) : local >= 0 ? 1 : 0;
        const isLast = idx === steps.length - 1;
        const translateY = (1 - p) * 10;
        return /* @__PURE__ */ jsxs54(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: 8,
              opacity: p,
              transform: `translateY(${translateY.toFixed(2)}px)`
            },
            children: [
              idx > 0 && step.ruleLabel && /* @__PURE__ */ jsxs54(
                "div",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    paddingLeft: 14
                  },
                  children: [
                    /* @__PURE__ */ jsx56(
                      "span",
                      {
                        "aria-hidden": "true",
                        style: {
                          color: resolvedAccent,
                          fontSize: 16,
                          fontWeight: 700
                        },
                        children: "\u2193"
                      }
                    ),
                    /* @__PURE__ */ jsx56(
                      "span",
                      {
                        style: {
                          padding: "2px 10px",
                          borderRadius: 999,
                          backgroundColor: toRgba16(resolvedAccent, 0.14),
                          border: `1px solid ${toRgba16(resolvedAccent, 0.35)}`,
                          color: resolvedAccent,
                          fontSize: 14,
                          fontWeight: 600
                        },
                        children: step.ruleLabel
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsx56(
                "div",
                {
                  style: {
                    padding: "10px 16px",
                    borderRadius: theme.layout.radiusMd,
                    backgroundColor: isLast ? toRgba16(theme.colors.success, 0.12) : toRgba16(theme.colors.surface, 0.75),
                    border: `1px solid ${isLast ? toRgba16(theme.colors.success, 0.45) : toRgba16(theme.colors.border, 0.7)}`
                  },
                  children: /* @__PURE__ */ jsx56(
                    Latex5,
                    {
                      latex: step.expressionLatex,
                      fontSize: 24,
                      color: theme.colors.textPrimary
                    }
                  )
                }
              )
            ]
          },
          `alg-step-${idx}`
        );
      })
    }
  );
};

// src/libs/math/GraphCanvas.tsx
import { createContext as createContext4, useContext as useContext4, useMemo as useMemo30 } from "react";
import {
  SvgLatex as SvgLatex44,
  toRgba as toRgba17,
  useSvgId as useSvgId16,
  useVideoTheme as useVideoTheme57
} from "@lib/core";
import { jsx as jsx57, jsxs as jsxs55 } from "react/jsx-runtime";
var GraphContext = createContext4(null);
function useGraphCanvas() {
  const ctx = useContext4(GraphContext);
  if (!ctx) {
    throw new Error("GraphNode and GraphEdge must be used inside <GraphCanvas>.");
  }
  return ctx;
}
var GraphCanvas = ({
  nodes = [],
  nodeRadius = 24,
  width = 880,
  height = 600,
  children,
  style
}) => {
  const { nodeCoords, toSvgX, toSvgY } = useMemo30(() => {
    const map = /* @__PURE__ */ new Map();
    const n = Math.max(1, nodes.length);
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    nodes.forEach((node, idx) => {
      const angle = idx / n * Math.PI * 2 - Math.PI / 2;
      const x = node.x ?? Math.cos(angle) * 3;
      const y = node.y ?? Math.sin(angle) * 3;
      map.set(node.id, { x, y });
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    });
    if (!Number.isFinite(minX)) {
      minX = -4;
      maxX = 4;
      minY = -3;
      maxY = 3;
    }
    const spanX = Math.max(1, maxX - minX);
    const spanY = Math.max(1, maxY - minY);
    const pad = 76;
    const scale = Math.min((width - pad * 2) / spanX, (height - pad * 2) / spanY);
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;
    return {
      nodeCoords: map,
      toSvgX: (x) => width / 2 + (x - midX) * scale,
      toSvgY: (y) => height / 2 - (y - midY) * scale
    };
  }, [nodes, width, height]);
  return /* @__PURE__ */ jsx57(GraphContext.Provider, { value: { toSvgX, toSvgY, nodeCoords, nodeRadius }, children: /* @__PURE__ */ jsx57(
    "svg",
    {
      viewBox: `0 0 ${width} ${height}`,
      width,
      height,
      role: "img",
      "aria-label": "Graph visualization",
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        ...style
      },
      children
    }
  ) });
};
var GraphNode = ({
  id,
  x,
  y,
  label,
  badge,
  color,
  state = "default"
}) => {
  const theme = useVideoTheme57();
  const { toSvgX, toSvgY, nodeCoords, nodeRadius } = useGraphCanvas();
  const pt = nodeCoords.get(id) ?? { x: x ?? 0, y: y ?? 0 };
  const sx = toSvgX(x ?? pt.x);
  const sy = toSvgY(y ?? pt.y);
  const tone = color ?? (state === "active" ? theme.colors.warning : state === "visited" ? theme.colors.success : state === "queued" ? theme.colors.accent : theme.colors.textSecondary);
  const opacity = state === "dimmed" ? 0.35 : 1;
  const fillBg = state === "active" || state === "visited" ? toRgba17(tone, 0.24) : theme.colors.surfaceElevated;
  return /* @__PURE__ */ jsxs55("g", { opacity, children: [
    /* @__PURE__ */ jsx57(
      "circle",
      {
        cx: sx,
        cy: sy,
        r: nodeRadius,
        fill: fillBg,
        stroke: tone,
        strokeWidth: state === "active" ? 3.5 : 2.4
      }
    ),
    /* @__PURE__ */ jsx57(
      SvgLatex44,
      {
        latex: label ?? id,
        x: sx,
        y: sy,
        fontSize: 20,
        color: theme.colors.textPrimary
      }
    ),
    badge !== void 0 && badge !== "" && /* @__PURE__ */ jsxs55("g", { children: [
      /* @__PURE__ */ jsx57(
        "rect",
        {
          x: sx - 24,
          y: sy - nodeRadius - 24,
          width: 48,
          height: 18,
          rx: 6,
          fill: theme.colors.background,
          stroke: toRgba17(tone, 0.6),
          strokeWidth: 1.2
        }
      ),
      /* @__PURE__ */ jsx57(
        SvgLatex44,
        {
          latex: badge,
          x: sx,
          y: sy - nodeRadius - 15,
          fontSize: 13,
          color: tone
        }
      )
    ] })
  ] });
};
var GraphEdge = ({
  from,
  to,
  weight,
  directed = false,
  curveOffset = 0,
  state = "default"
}) => {
  const theme = useVideoTheme57();
  const markerId = useSvgId16("graph-edge");
  const { toSvgX, toSvgY, nodeCoords, nodeRadius } = useGraphCanvas();
  const p1 = nodeCoords.get(from) ?? { x: 0, y: 0 };
  const p2 = nodeCoords.get(to) ?? { x: 1, y: 0 };
  const x1 = toSvgX(p1.x);
  const y1 = toSvgY(p1.y);
  const x2 = toSvgX(p2.x);
  const y2 = toSvgY(p2.y);
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = dx / dist;
  const uy = dy / dist;
  const nx = -uy;
  const ny = ux;
  const startX = x1 + ux * nodeRadius;
  const startY = y1 + uy * nodeRadius;
  const endPad = directed ? nodeRadius + 4 : nodeRadius;
  const endX = x2 - ux * endPad;
  const endY = y2 - uy * endPad;
  const ctrlX = (startX + endX) / 2 + nx * curveOffset;
  const ctrlY = (startY + endY) / 2 + ny * curveOffset;
  const pathD = Math.abs(curveOffset) > 0.5 ? `M ${startX.toFixed(2)} ${startY.toFixed(2)} Q ${ctrlX.toFixed(2)} ${ctrlY.toFixed(2)} ${endX.toFixed(2)} ${endY.toFixed(2)}` : `M ${startX.toFixed(2)} ${startY.toFixed(2)} L ${endX.toFixed(2)} ${endY.toFixed(2)}`;
  const tone = state === "active" ? theme.colors.warning : state === "selected" ? theme.colors.success : state === "rejected" ? theme.colors.danger : theme.colors.textMuted;
  const opacity = state === "dimmed" ? 0.25 : state === "rejected" ? 0.45 : 1;
  const strokeW = state === "active" || state === "selected" ? 3.4 : 2;
  const labelX = (startX + endX) / 2 + nx * (curveOffset * 0.55 + 14);
  const labelY = (startY + endY) / 2 + ny * (curveOffset * 0.55 + 14);
  return /* @__PURE__ */ jsxs55("g", { opacity, children: [
    directed && /* @__PURE__ */ jsx57("defs", { children: /* @__PURE__ */ jsx57(
      "marker",
      {
        id: markerId,
        markerWidth: "9",
        markerHeight: "9",
        refX: "7",
        refY: "4.5",
        orient: "auto",
        children: /* @__PURE__ */ jsx57("path", { d: "M 1 1 L 7 4.5 L 1 8 z", fill: tone })
      }
    ) }),
    /* @__PURE__ */ jsx57(
      "path",
      {
        d: pathD,
        fill: "none",
        stroke: tone,
        strokeWidth: strokeW,
        strokeDasharray: state === "rejected" ? "5 5" : void 0,
        markerEnd: directed ? `url(#${markerId})` : void 0
      }
    ),
    weight !== void 0 && /* @__PURE__ */ jsxs55("g", { children: [
      /* @__PURE__ */ jsx57("circle", { cx: labelX, cy: labelY, r: 12, fill: theme.colors.background }),
      /* @__PURE__ */ jsx57(
        SvgLatex44,
        {
          latex: String(weight),
          x: labelX,
          y: labelY,
          fontSize: 16,
          color: tone
        }
      )
    ] })
  ] });
};

// src/libs/math/GraphAlgorithmPlayer.tsx
import { toRgba as toRgba18, useSafeFrame as useSafeFrame53, useVideoTheme as useVideoTheme58 } from "@lib/core";
import { jsx as jsx58, jsxs as jsxs56 } from "react/jsx-runtime";
var GraphAlgorithmPlayer = ({
  nodes,
  edges,
  steps,
  stepFrames = 32,
  delayFrames = 0,
  directed = false,
  width = 880,
  height = 560,
  style
}) => {
  const theme = useVideoTheme58();
  const frame = useSafeFrame53();
  const localFrame = Math.max(0, frame - delayFrames);
  const stepIdx = steps.length > 0 ? Math.min(steps.length - 1, Math.floor(localFrame / Math.max(1, stepFrames))) : 0;
  const currentStep = steps[stepIdx] ?? {};
  const activeNodes = new Set(currentStep.activeNodeIds ?? []);
  const visitedNodes = new Set(currentStep.visitedNodeIds ?? []);
  const queuedNodes = new Set(currentStep.queuedNodeIds ?? []);
  const activeEdges = new Set(currentStep.activeEdgeIds ?? []);
  const selectedEdges = new Set(currentStep.selectedEdgeIds ?? []);
  const rejectedEdges = new Set(currentStep.rejectedEdgeIds ?? []);
  return /* @__PURE__ */ jsxs56(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
        ...style
      },
      children: [
        /* @__PURE__ */ jsxs56(GraphCanvas, { nodes, width, height, children: [
          edges.map((edge, idx) => {
            const eid = edge.id ?? `${edge.from}-${edge.to}`;
            const state = activeEdges.has(eid) ? "active" : selectedEdges.has(eid) ? "selected" : rejectedEdges.has(eid) ? "rejected" : edge.state ?? "default";
            return /* @__PURE__ */ jsx58(
              GraphEdge,
              {
                from: edge.from,
                to: edge.to,
                weight: edge.weight,
                directed: edge.directed ?? directed,
                curveOffset: edge.curveOffset,
                state
              },
              `${eid}-${idx}`
            );
          }),
          nodes.map((node) => {
            const state = activeNodes.has(node.id) ? "active" : visitedNodes.has(node.id) ? "visited" : queuedNodes.has(node.id) ? "queued" : node.state ?? "default";
            const badge = currentStep.nodeBadges?.[node.id] ?? node.badge;
            return /* @__PURE__ */ jsx58(
              GraphNode,
              {
                id: node.id,
                x: node.x,
                y: node.y,
                label: node.label,
                badge,
                color: node.color,
                state
              },
              node.id
            );
          })
        ] }),
        currentStep.caption && /* @__PURE__ */ jsx58(
          "div",
          {
            style: {
              padding: "8px 16px",
              borderRadius: theme.layout.radiusMd,
              backgroundColor: toRgba18(theme.colors.surfaceElevated, 0.9),
              border: `1px solid ${toRgba18(theme.colors.border, 0.8)}`,
              color: theme.colors.textPrimary,
              fontFamily: theme.typography.fontFamily,
              fontSize: 20,
              fontWeight: 500
            },
            children: currentStep.caption
          }
        )
      ]
    }
  );
};

// src/libs/math/MinHeapQueueView.tsx
import { interpolate as interpolate51 } from "remotion";
import {
  toRgba as toRgba19,
  useSafeFrame as useSafeFrame54,
  useVideoTheme as useVideoTheme59
} from "@lib/core";
import { jsx as jsx59, jsxs as jsxs57 } from "react/jsx-runtime";
var MinHeapQueueView = ({
  items,
  title = "MinHeap / Priority Queue",
  mode = "min-heap",
  delayFrames = 0,
  durationFrames = 20,
  style
}) => {
  const theme = useVideoTheme59();
  const frame = useSafeFrame54();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate51(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  if (progress <= 2e-3) {
    return null;
  }
  return /* @__PURE__ */ jsxs57(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 10,
        padding: 16,
        borderRadius: theme.layout.radiusMd,
        backgroundColor: toRgba19(theme.colors.surfaceElevated, 0.92),
        border: `1.5px solid ${toRgba19(theme.colors.border, 0.85)}`,
        fontFamily: theme.typography.fontFamily,
        color: theme.colors.textPrimary,
        opacity: progress,
        ...style
      },
      children: [
        /* @__PURE__ */ jsxs57(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12
            },
            children: [
              /* @__PURE__ */ jsx59("span", { style: { fontSize: 16, fontWeight: 700 }, children: title }),
              /* @__PURE__ */ jsx59(
                "span",
                {
                  style: {
                    fontSize: 12,
                    fontFamily: theme.typography.monoFamily,
                    color: theme.colors.accent,
                    textTransform: "uppercase"
                  },
                  children: mode
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsx59("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: items.length === 0 ? /* @__PURE__ */ jsx59("span", { style: { fontSize: 14, color: theme.colors.textMuted }, children: "(R\u1ED7ng)" }) : items.map((item) => {
          const tone = item.state === "active" ? theme.colors.warning : item.state === "popped" ? theme.colors.textMuted : theme.colors.accent;
          return /* @__PURE__ */ jsxs57(
            "div",
            {
              style: {
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 12px",
                borderRadius: 8,
                backgroundColor: toRgba19(tone, 0.14),
                border: `1px solid ${toRgba19(tone, 0.45)}`,
                opacity: item.state === "popped" ? 0.5 : 1
              },
              children: [
                /* @__PURE__ */ jsx59("span", { style: { fontSize: 16, fontWeight: 700 }, children: item.label }),
                item.priority !== void 0 && /* @__PURE__ */ jsxs57(
                  "span",
                  {
                    style: {
                      fontSize: 14,
                      fontFamily: theme.typography.monoFamily,
                      color: tone
                    },
                    children: [
                      ":",
                      item.priority
                    ]
                  }
                )
              ]
            },
            item.id
          );
        }) })
      ]
    }
  );
};

// src/libs/math/FlowNetworkView.tsx
import { interpolate as interpolate52 } from "remotion";
import {
  toRgba as toRgba20,
  useSafeFrame as useSafeFrame55,
  useVideoTheme as useVideoTheme60
} from "@lib/core";
import { jsx as jsx60, jsxs as jsxs58 } from "react/jsx-runtime";
var FlowNetworkView = ({
  nodes,
  edges,
  augmentingEdgeIds = [],
  sourceCutIds = [],
  sinkCutIds = [],
  width = 880,
  height = 560,
  delayFrames = 0,
  durationFrames = 30,
  style
}) => {
  const theme = useVideoTheme60();
  const frame = useSafeFrame55();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate52(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const augSet = new Set(augmentingEdgeIds);
  const sSet = new Set(sourceCutIds);
  const tSet = new Set(sinkCutIds);
  return /* @__PURE__ */ jsx60("div", { style: { opacity: progress, ...style }, children: /* @__PURE__ */ jsxs58(GraphCanvas, { nodes, width, height, children: [
    edges.map((edge, idx) => {
      const eid = edge.id ?? `${edge.from}-${edge.to}`;
      const isAug = augSet.has(eid);
      const isSaturated = edge.flow >= edge.capacity && edge.capacity > 0;
      const state = isAug ? "active" : isSaturated ? "selected" : edge.flow === 0 ? "dimmed" : "default";
      return /* @__PURE__ */ jsx60(
        GraphEdge,
        {
          from: edge.from,
          to: edge.to,
          weight: `${edge.flow}/${edge.capacity}`,
          directed: true,
          curveOffset: edge.curveOffset,
          state
        },
        `${eid}-${idx}`
      );
    }),
    nodes.map((node) => {
      const cutColor = sSet.has(node.id) ? theme.colors.accent : tSet.has(node.id) ? theme.colors.warning : node.color;
      const cutBadge = sSet.has(node.id) ? "S" : tSet.has(node.id) ? "T" : node.badge;
      return /* @__PURE__ */ jsx60(
        GraphNode,
        {
          id: node.id,
          x: node.x,
          y: node.y,
          label: node.label,
          badge: cutBadge,
          color: cutColor ?? toRgba20(theme.colors.accent, 0.9),
          state: node.state
        },
        node.id
      );
    })
  ] }) });
};

// src/libs/math/BipartiteGraphView.tsx
import { useMemo as useMemo31 } from "react";
import { interpolate as interpolate53 } from "remotion";
import { useSafeFrame as useSafeFrame56, useVideoTheme as useVideoTheme61 } from "@lib/core";
import { jsx as jsx61, jsxs as jsxs59 } from "react/jsx-runtime";
var BipartiteGraphView = ({
  leftNodes,
  rightNodes,
  edges,
  matchedEdgeIds = [],
  augmentingEdgeIds = [],
  width = 860,
  height = 560,
  delayFrames = 0,
  durationFrames = 30,
  style
}) => {
  const theme = useVideoTheme61();
  const frame = useSafeFrame56();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate53(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const { positionedNodes, matchedSet, augSet, matchedNodes } = useMemo31(() => {
    const layoutColumn = (col, xCoord, color) => {
      const n = Math.max(1, col.length);
      return col.map((item, idx) => ({
        id: item.id,
        label: item.label ?? item.id,
        x: xCoord,
        y: (n - 1) / 2 - idx,
        color
      }));
    };
    const mSet = new Set(matchedEdgeIds);
    const aSet = new Set(augmentingEdgeIds);
    const mNodes = /* @__PURE__ */ new Set();
    for (const e of edges) {
      const eid = e.id ?? `${e.from}-${e.to}`;
      if (mSet.has(eid)) {
        mNodes.add(e.from);
        mNodes.add(e.to);
      }
    }
    return {
      positionedNodes: [
        ...layoutColumn(leftNodes, -2.4, theme.colors.accent),
        ...layoutColumn(rightNodes, 2.4, theme.colors.success)
      ],
      matchedSet: mSet,
      augSet: aSet,
      matchedNodes: mNodes
    };
  }, [leftNodes, rightNodes, edges, matchedEdgeIds, augmentingEdgeIds, theme]);
  return /* @__PURE__ */ jsx61("div", { style: { opacity: progress, ...style }, children: /* @__PURE__ */ jsxs59(GraphCanvas, { nodes: positionedNodes, width, height, children: [
    edges.map((edge, idx) => {
      const eid = edge.id ?? `${edge.from}-${edge.to}`;
      const state = augSet.has(eid) ? "active" : matchedSet.has(eid) ? "selected" : matchedSet.size > 0 ? "dimmed" : "default";
      return /* @__PURE__ */ jsx61(
        GraphEdge,
        {
          from: edge.from,
          to: edge.to,
          weight: edge.weight,
          state
        },
        `${eid}-${idx}`
      );
    }),
    positionedNodes.map((node) => /* @__PURE__ */ jsx61(
      GraphNode,
      {
        id: node.id,
        x: node.x,
        y: node.y,
        label: node.label,
        color: node.color,
        state: matchedNodes.has(node.id) ? "visited" : matchedSet.size > 0 ? "default" : "default"
      },
      node.id
    ))
  ] }) });
};

// src/libs/math/TreeHierarchyView.tsx
import { useMemo as useMemo32 } from "react";
import { interpolate as interpolate54 } from "remotion";
import {
  toRgba as toRgba21,
  useSafeFrame as useSafeFrame57,
  useVideoTheme as useVideoTheme62
} from "@lib/core";
import { jsx as jsx62, jsxs as jsxs60 } from "react/jsx-runtime";
var TreeHierarchyView = ({
  nodes,
  edges,
  rootId,
  highlightNodeIds = [],
  highlightEdgeIds = [],
  pruferCode,
  width = 880,
  height = 540,
  delayFrames = 0,
  durationFrames = 30,
  style
}) => {
  const theme = useVideoTheme62();
  const frame = useSafeFrame57();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate54(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const positionedNodes = useMemo32(() => {
    const adj = /* @__PURE__ */ new Map();
    for (const n of nodes) adj.set(n.id, []);
    for (const e of edges) {
      adj.get(e.from)?.push(e.to);
      adj.get(e.to)?.push(e.from);
    }
    const levels = /* @__PURE__ */ new Map();
    const visited = /* @__PURE__ */ new Set();
    const queue = [{ id: rootId, depth: 0 }];
    visited.add(rootId);
    while (queue.length > 0) {
      const { id, depth } = queue.shift();
      const bucket = levels.get(depth) ?? [];
      bucket.push(id);
      levels.set(depth, bucket);
      for (const nb of adj.get(id) ?? []) {
        if (!visited.has(nb)) {
          visited.add(nb);
          queue.push({ id: nb, depth: depth + 1 });
        }
      }
    }
    const maxDepth = Math.max(0, ...levels.keys());
    for (const n of nodes) {
      if (!visited.has(n.id)) {
        const bucket = levels.get(maxDepth + 1) ?? [];
        bucket.push(n.id);
        levels.set(maxDepth + 1, bucket);
      }
    }
    const totalLevels = Math.max(1, levels.size);
    const metaById = new Map(nodes.map((n) => [n.id, n]));
    const out = [];
    for (const [depth, ids] of levels.entries()) {
      const count = ids.length;
      ids.forEach((id, idx) => {
        const meta = metaById.get(id);
        out.push({
          id,
          label: meta?.label ?? id,
          badge: meta?.badge,
          x: (idx - (count - 1) / 2) * 1.8,
          y: (totalLevels - 1) / 2 - depth * 1.4
        });
      });
    }
    return out;
  }, [nodes, edges, rootId]);
  const hiNodes = new Set(highlightNodeIds);
  const hiEdges = new Set(highlightEdgeIds);
  return /* @__PURE__ */ jsxs60(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        opacity: progress,
        ...style
      },
      children: [
        /* @__PURE__ */ jsxs60(GraphCanvas, { nodes: positionedNodes, width, height, children: [
          edges.map((edge, idx) => {
            const eid = edge.id ?? `${edge.from}-${edge.to}`;
            const revEid = `${edge.to}-${edge.from}`;
            const isHi = hiEdges.has(eid) || hiEdges.has(revEid);
            return /* @__PURE__ */ jsx62(
              GraphEdge,
              {
                from: edge.from,
                to: edge.to,
                state: isHi ? "selected" : "default"
              },
              `${eid}-${idx}`
            );
          }),
          positionedNodes.map((node) => /* @__PURE__ */ jsx62(
            GraphNode,
            {
              id: node.id,
              x: node.x,
              y: node.y,
              label: node.label,
              badge: node.badge,
              state: hiNodes.has(node.id) ? "active" : node.id === rootId ? "visited" : "default"
            },
            node.id
          ))
        ] }),
        pruferCode && /* @__PURE__ */ jsxs60(
          "div",
          {
            style: {
              padding: "6px 14px",
              borderRadius: 999,
              backgroundColor: toRgba21(theme.colors.surfaceElevated, 0.9),
              border: `1px solid ${toRgba21(theme.colors.border, 0.85)}`,
              fontFamily: theme.typography.monoFamily,
              fontSize: 16,
              color: theme.colors.accent
            },
            children: [
              "Pr\xFCfer: [",
              pruferCode.join(", "),
              "]"
            ]
          }
        )
      ]
    }
  );
};

// src/libs/math/DisjointSetVisualizer.tsx
import { interpolate as interpolate55 } from "remotion";
import {
  toRgba as toRgba22,
  useSafeFrame as useSafeFrame58,
  useVideoTheme as useVideoTheme63
} from "@lib/core";
import { jsx as jsx63, jsxs as jsxs61 } from "react/jsx-runtime";
var DisjointSetVisualizer = ({
  groups,
  activePair,
  title = "Disjoint Set Union (DSU)",
  delayFrames = 0,
  durationFrames = 22,
  style
}) => {
  const theme = useVideoTheme63();
  const frame = useSafeFrame58();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate55(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  if (progress <= 2e-3) {
    return null;
  }
  const activeSet = new Set(activePair ?? []);
  return /* @__PURE__ */ jsxs61(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 12,
        padding: 18,
        borderRadius: theme.layout.radiusLg,
        backgroundColor: toRgba22(theme.colors.surfaceElevated, 0.92),
        border: `1.5px solid ${toRgba22(theme.colors.border, 0.85)}`,
        fontFamily: theme.typography.fontFamily,
        color: theme.colors.textPrimary,
        opacity: progress,
        ...style
      },
      children: [
        /* @__PURE__ */ jsx63("div", { style: { fontSize: 16, fontWeight: 700 }, children: title }),
        /* @__PURE__ */ jsx63("div", { style: { display: "flex", flexWrap: "wrap", gap: 12 }, children: groups.map((grp, idx) => {
          const tone = grp.color ?? theme.colors.seriesPalette[idx % theme.colors.seriesPalette.length];
          return /* @__PURE__ */ jsxs61(
            "div",
            {
              style: {
                display: "flex",
                flexDirection: "column",
                gap: 8,
                padding: "10px 14px",
                borderRadius: theme.layout.radiusMd,
                backgroundColor: toRgba22(tone, 0.1),
                border: `1.5px solid ${toRgba22(tone, 0.45)}`
              },
              children: [
                /* @__PURE__ */ jsxs61(
                  "div",
                  {
                    style: {
                      fontSize: 12,
                      fontFamily: theme.typography.monoFamily,
                      color: tone,
                      fontWeight: 700
                    },
                    children: [
                      "root: ",
                      grp.root
                    ]
                  }
                ),
                /* @__PURE__ */ jsx63("div", { style: { display: "flex", flexWrap: "wrap", gap: 6 }, children: grp.members.map((m) => {
                  const isHit = activeSet.has(m);
                  return /* @__PURE__ */ jsx63(
                    "span",
                    {
                      style: {
                        padding: "4px 10px",
                        borderRadius: 999,
                        fontSize: 15,
                        fontWeight: 600,
                        backgroundColor: isHit ? toRgba22(theme.colors.warning, 0.25) : toRgba22(theme.colors.background, 0.75),
                        color: isHit ? theme.colors.warning : theme.colors.textPrimary,
                        border: `1.5px solid ${isHit ? theme.colors.warning : toRgba22(tone, 0.4)}`
                      },
                      children: m
                    },
                    m
                  );
                }) })
              ]
            },
            `${grp.root}-${idx}`
          );
        }) })
      ]
    }
  );
};

// src/libs/math/TwoSatImplicationView.tsx
import { useMemo as useMemo33 } from "react";
import { interpolate as interpolate56 } from "remotion";
import { useSafeFrame as useSafeFrame59, useVideoTheme as useVideoTheme64 } from "@lib/core";
import { jsx as jsx64, jsxs as jsxs62 } from "react/jsx-runtime";
var TwoSatImplicationView = ({
  variables,
  edges,
  assignment,
  width = 880,
  height = 520,
  delayFrames = 0,
  durationFrames = 30,
  style
}) => {
  const theme = useVideoTheme64();
  const frame = useSafeFrame59();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate56(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const nodes = useMemo33(() => {
    const n = Math.max(1, variables.length);
    const out = [];
    variables.forEach((v, idx) => {
      const x = (idx - (n - 1) / 2) * 2.2;
      const val = assignment?.[v];
      const posState = val === void 0 ? "default" : val ? "visited" : "dimmed";
      const negState = val === void 0 ? "default" : !val ? "visited" : "dimmed";
      out.push({
        id: v,
        label: v,
        x,
        y: 1.2,
        state: posState,
        badge: val === void 0 ? void 0 : val ? "T" : "F",
        color: val === void 0 ? theme.colors.accent : val ? theme.colors.success : theme.colors.textMuted
      });
      out.push({
        id: `!${v}`,
        label: `\\neg ${v}`,
        x,
        y: -1.2,
        state: negState,
        badge: val === void 0 ? void 0 : !val ? "T" : "F",
        color: val === void 0 ? theme.colors.warning : !val ? theme.colors.success : theme.colors.textMuted
      });
    });
    return out;
  }, [variables, assignment, theme]);
  return /* @__PURE__ */ jsx64("div", { style: { opacity: progress, ...style }, children: /* @__PURE__ */ jsxs62(GraphCanvas, { nodes, width, height, children: [
    edges.map((edge, idx) => /* @__PURE__ */ jsx64(
      GraphEdge,
      {
        from: edge.from,
        to: edge.to,
        directed: true,
        curveOffset: edge.from.replace("!", "") === edge.to.replace("!", "") ? 18 : 10
      },
      `${edge.from}-${edge.to}-${idx}`
    )),
    nodes.map((node) => /* @__PURE__ */ jsx64(
      GraphNode,
      {
        id: node.id,
        x: node.x,
        y: node.y,
        label: node.label,
        badge: node.badge,
        color: node.color,
        state: node.state
      },
      node.id
    ))
  ] }) });
};

// src/libs/math/GridTilingBoard.tsx
import { interpolate as interpolate57 } from "remotion";
import {
  toRgba as toRgba23,
  useSafeFrame as useSafeFrame60,
  useVideoTheme as useVideoTheme65
} from "@lib/core";
import { jsx as jsx65, jsxs as jsxs63 } from "react/jsx-runtime";
var GridTilingBoard = ({
  rows,
  cols,
  blockedCells = [],
  tiles,
  cellSize = 68,
  delayFrames = 0,
  durationFrames = 45,
  style
}) => {
  const theme = useVideoTheme65();
  const frame = useSafeFrame60();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate57(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const pad = 20;
  const width = cols * cellSize + pad * 2;
  const height = rows * cellSize + pad * 2;
  const visibleTiles = progress <= 2e-3 ? 0 : Math.min(tiles.length, Math.ceil(tiles.length * progress));
  const blockedSet = new Set(blockedCells.map(([r, c]) => `${r},${c}`));
  return /* @__PURE__ */ jsxs63(
    "svg",
    {
      viewBox: `0 0 ${width} ${height}`,
      width,
      height,
      role: "img",
      "aria-label": "Grid tiling board",
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        ...style
      },
      children: [
        Array.from(
          { length: rows },
          (_, r) => Array.from({ length: cols }, (_2, c) => {
            const isBlocked = blockedSet.has(`${r},${c}`);
            return /* @__PURE__ */ jsx65(
              "rect",
              {
                x: pad + c * cellSize,
                y: pad + r * cellSize,
                width: cellSize,
                height: cellSize,
                fill: isBlocked ? toRgba23(theme.colors.danger, 0.25) : toRgba23(theme.colors.surfaceElevated, 0.75),
                stroke: theme.colors.border,
                strokeWidth: 1.5
              },
              `cell-${r}-${c}`
            );
          })
        ),
        tiles.slice(0, visibleTiles).map((tile, idx) => {
          const tone = tile.color ?? theme.colors.seriesPalette[idx % theme.colors.seriesPalette.length];
          return /* @__PURE__ */ jsx65("g", { children: tile.cells.map(([r, c]) => /* @__PURE__ */ jsx65(
            "rect",
            {
              x: pad + c * cellSize + 4,
              y: pad + r * cellSize + 4,
              width: Math.max(4, cellSize - 8),
              height: Math.max(4, cellSize - 8),
              rx: 8,
              fill: toRgba23(tone, 0.38),
              stroke: tone,
              strokeWidth: 2.4
            },
            `${tile.id}-${r}-${c}`
          )) }, tile.id);
        })
      ]
    }
  );
};
export {
  AlgebraicTransformBoard,
  AnimatedCurve,
  AsymptoteLine,
  BipartiteGraphView,
  CobwebPlot,
  CombinatorialGrid,
  ComplexPlane,
  ComplexVector,
  CoordinateContext,
  CoordinatePlane,
  DihedralAngleMarker,
  DisjointSetVisualizer,
  DistributionCurve,
  FlowNetworkView,
  FormulaReveal,
  GeoAngle,
  GeoArc,
  GeoCircle,
  GeoConic,
  GeoLine,
  GeoLocus,
  GeoPoint,
  GeoPolygon,
  GeoSector,
  GeoSegment,
  GeoSegmentMark,
  GeoSweep,
  GeoTransformMorph,
  GeoVector,
  GeometryCanvas,
  GeometryContext,
  GraphAlgorithmPlayer,
  GraphCanvas,
  GraphEdge,
  GraphNode,
  GridTilingBoard,
  HalfPlaneRegion,
  IntervalSetVisualizer,
  LinearProgramSweep,
  MinHeapQueueView,
  ModularCircle,
  NumberLine,
  OxyzAxes,
  PointMarker,
  PolarCurve,
  PolarGrid,
  Polyhedron3D,
  ProbabilityTree,
  RiemannSum,
  SequencePlot,
  ShadedArea,
  SignTable,
  SlopeField,
  SolidOfRevolution,
  Space3DCanvas,
  Space3DContext,
  SpacePlane,
  SpacePlaneSlice,
  SpaceSegment,
  SpaceSphere,
  SpaceVector3D,
  StepDerivation,
  TangentLine,
  TaylorApproximation,
  TermGrouping,
  TheoremAssertionBadge,
  TreeHierarchyView,
  TwoSatImplicationView,
  UnitCircle,
  VariationTable,
  VectorArrow,
  VennDiagram,
  computeGeoDomains,
  computeMathDomains,
  getParametricRange,
  getScalarFnDomain,
  normalizeGeoPoint,
  normalizeParametricFn,
  normalizePoint2D,
  normalizePoint3D,
  normalizeScalarFn,
  normalizeVerticalAsymptotes,
  useCoordinateSystem,
  useGeometryCanvas,
  useGraphCanvas,
  useSpace3D
};
//# sourceMappingURL=index.js.map
