// src/libs/charts/DataTable.tsx
import { Fade, SpringSlide, useVideoTheme } from "@lib/core";
import { jsx, jsxs } from "react/jsx-runtime";
var DataTable = ({
  columns,
  rows,
  highlightRow,
  highlightCol,
  staggerFrames,
  rowStaggerFrames = 5,
  delayFrames = 0,
  accentColor,
  width = 1120,
  style
}) => {
  const theme = useVideoTheme();
  const resolvedStagger = staggerFrames ?? rowStaggerFrames;
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const wrapperStyle = {
    width,
    backgroundColor: theme.colors.surfaceOverlay,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: 12,
    overflow: "hidden",
    fontFamily: theme.typography.fontFamily,
    ...style
  };
  const headerRowStyle = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.surfaceElevated,
    borderBottom: `1px solid ${theme.colors.border}`
  };
  const baseCellStyle = {
    padding: "18px 24px",
    fontSize: Math.round(theme.typography.bodySize * 0.857),
    fontVariantNumeric: "tabular-nums",
    boxSizing: "border-box",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  };
  return /* @__PURE__ */ jsxs("div", { style: wrapperStyle, children: [
    /* @__PURE__ */ jsx(Fade, { delayFrames, inFrames: 12, children: /* @__PURE__ */ jsx("div", { style: headerRowStyle, children: columns.map((col) => {
      const isHighlightedCol = highlightCol === col.key;
      return /* @__PURE__ */ jsx(
        "div",
        {
          style: {
            ...baseCellStyle,
            flex: col.width ? void 0 : 1,
            width: col.width,
            textAlign: col.align ?? "left",
            fontWeight: 700,
            color: isHighlightedCol ? resolvedAccent : theme.colors.textPrimary
          },
          children: col.label
        },
        col.key
      );
    }) }) }),
    /* @__PURE__ */ jsx("div", { children: rows.map((row, rowIdx) => {
      const rowDelay = delayFrames + 8 + rowIdx * resolvedStagger;
      const isHighlightedRow = highlightRow === rowIdx;
      return /* @__PURE__ */ jsx(Fade, { delayFrames: rowDelay, inFrames: 12, children: /* @__PURE__ */ jsx(SpringSlide, { delayFrames: rowDelay, fromY: 14, damping: 20, stiffness: 130, children: /* @__PURE__ */ jsx(
        "div",
        {
          style: {
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: isHighlightedRow ? theme.colors.accentSoft : "transparent",
            borderBottom: rowIdx < rows.length - 1 ? `1px solid ${theme.colors.borderSubtle}` : "none"
          },
          children: columns.map((col) => {
            const isHighlightedCell = isHighlightedRow || highlightCol === col.key;
            return /* @__PURE__ */ jsx(
              "div",
              {
                style: {
                  ...baseCellStyle,
                  flex: col.width ? void 0 : 1,
                  width: col.width,
                  textAlign: col.align ?? "left",
                  fontWeight: isHighlightedCell ? 600 : 400,
                  color: isHighlightedCell ? theme.colors.textPrimary : theme.colors.textSecondary
                },
                children: row[col.key]
              },
              `${rowIdx}-${col.key}`
            );
          })
        }
      ) }) }, `row-${rowIdx}`);
    }) })
  ] });
};

// src/libs/charts/BarChart.tsx
import { spring } from "remotion";
import { mapDomainToSvg, useSafeFrame, useSafeVideoConfig, useVideoTheme as useVideoTheme2 } from "@lib/core";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
var BarChart = ({
  data,
  orientation = "vertical",
  maxValue,
  width = 1040,
  height = 620,
  staggerFrames = 6,
  delayFrames = 0,
  showValues = true,
  unit = "",
  defaultColor,
  ariaLabel = "Animated bar chart",
  style
}) => {
  const theme = useVideoTheme2();
  const resolvedDefaultColor = defaultColor ?? theme.colors.accent;
  const frame = useSafeFrame();
  const { fps } = useSafeVideoConfig();
  const resolvedMax = maxValue ?? Math.max(1, ...data.map((d) => d.value)) * 1.15;
  const padLeft = orientation === "vertical" ? 84 : 180;
  const padRight = orientation === "vertical" ? 48 : 96;
  const padTop = 56;
  const padBottom = orientation === "vertical" ? 76 : 48;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const tickCount = 4;
  const ticks = Array.from(
    { length: tickCount + 1 },
    (_, i) => Math.round(resolvedMax * i / tickCount)
  );
  return /* @__PURE__ */ jsxs2(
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
        orientation === "vertical" ? /* @__PURE__ */ jsxs2("g", { children: [
          ticks.map((tv) => {
            const y = mapDomainToSvg(tv, [0, resolvedMax], [padTop + plotH, padTop]);
            return /* @__PURE__ */ jsxs2("g", { children: [
              /* @__PURE__ */ jsx2(
                "line",
                {
                  x1: padLeft,
                  y1: y,
                  x2: padLeft + plotW,
                  y2: y,
                  stroke: theme.colors.grid,
                  strokeWidth: 2
                }
              ),
              /* @__PURE__ */ jsx2(
                "text",
                {
                  x: padLeft - 14,
                  y: y + 7,
                  fill: theme.colors.textMuted,
                  fontSize: 20,
                  textAnchor: "end",
                  style: { fontVariantNumeric: "tabular-nums" },
                  children: tv
                }
              )
            ] }, `vt-${tv}`);
          }),
          /* @__PURE__ */ jsx2(
            "line",
            {
              x1: padLeft,
              y1: padTop + plotH,
              x2: padLeft + plotW,
              y2: padTop + plotH,
              stroke: theme.colors.axis,
              strokeWidth: 2.5
            }
          )
        ] }) : /* @__PURE__ */ jsxs2("g", { children: [
          ticks.map((tv) => {
            const x = mapDomainToSvg(tv, [0, resolvedMax], [padLeft, padLeft + plotW]);
            return /* @__PURE__ */ jsxs2("g", { children: [
              /* @__PURE__ */ jsx2(
                "line",
                {
                  x1: x,
                  y1: padTop,
                  x2: x,
                  y2: padTop + plotH,
                  stroke: theme.colors.grid,
                  strokeWidth: 2
                }
              ),
              /* @__PURE__ */ jsx2(
                "text",
                {
                  x,
                  y: padTop + plotH + 30,
                  fill: theme.colors.textMuted,
                  fontSize: 20,
                  textAnchor: "middle",
                  style: { fontVariantNumeric: "tabular-nums" },
                  children: tv
                }
              )
            ] }, `ht-${tv}`);
          }),
          /* @__PURE__ */ jsx2(
            "line",
            {
              x1: padLeft,
              y1: padTop,
              x2: padLeft,
              y2: padTop + plotH,
              stroke: theme.colors.axis,
              strokeWidth: 2.5
            }
          )
        ] }),
        data.map((datum, idx) => {
          const localFrame = Math.max(0, frame - delayFrames - idx * staggerFrames);
          const progress = Math.max(
            0,
            spring({
              frame: localFrame,
              fps,
              config: { damping: 18, stiffness: 120 }
            })
          );
          const barColor = datum.color ?? resolvedDefaultColor;
          const displayValue = Math.round(datum.value * Math.min(1, progress));
          if (orientation === "vertical") {
            const slotW = plotW / Math.max(1, data.length);
            const barW2 = Math.min(96, slotW * 0.58);
            const cx = padLeft + slotW * (idx + 0.5);
            const fullBarH = mapDomainToSvg(datum.value, [0, resolvedMax], [0, plotH]);
            const barH2 = Math.max(0, fullBarH * progress);
            const barY = padTop + plotH - barH2;
            return /* @__PURE__ */ jsxs2("g", { children: [
              /* @__PURE__ */ jsx2(
                "rect",
                {
                  x: cx - barW2 / 2,
                  y: barY,
                  width: barW2,
                  height: barH2,
                  rx: 6,
                  fill: barColor
                }
              ),
              showValues && /* @__PURE__ */ jsxs2(
                "text",
                {
                  x: cx,
                  y: barY - 12,
                  fill: theme.colors.textPrimary,
                  fontSize: 22,
                  fontWeight: 600,
                  textAnchor: "middle",
                  opacity: Math.min(1, progress * 2),
                  style: { fontVariantNumeric: "tabular-nums" },
                  children: [
                    displayValue,
                    unit
                  ]
                }
              ),
              /* @__PURE__ */ jsx2(
                "text",
                {
                  x: cx,
                  y: padTop + plotH + 36,
                  fill: theme.colors.textMuted,
                  fontSize: 22,
                  textAnchor: "middle",
                  children: datum.label
                }
              )
            ] }, `vbar-${datum.label}-${idx}`);
          }
          const slotH = plotH / Math.max(1, data.length);
          const barH = Math.min(54, slotH * 0.58);
          const cy = padTop + slotH * (idx + 0.5);
          const fullBarW = mapDomainToSvg(datum.value, [0, resolvedMax], [0, plotW]);
          const barW = Math.max(0, fullBarW * progress);
          return /* @__PURE__ */ jsxs2("g", { children: [
            /* @__PURE__ */ jsx2(
              "rect",
              {
                x: padLeft,
                y: cy - barH / 2,
                width: barW,
                height: barH,
                rx: 6,
                fill: barColor
              }
            ),
            /* @__PURE__ */ jsx2(
              "text",
              {
                x: padLeft - 16,
                y: cy + 7,
                fill: theme.colors.textMuted,
                fontSize: 22,
                textAnchor: "end",
                children: datum.label
              }
            ),
            showValues && /* @__PURE__ */ jsxs2(
              "text",
              {
                x: padLeft + barW + 14,
                y: cy + 7,
                fill: theme.colors.textPrimary,
                fontSize: 22,
                fontWeight: 600,
                textAnchor: "start",
                opacity: Math.min(1, progress * 2),
                style: { fontVariantNumeric: "tabular-nums" },
                children: [
                  displayValue,
                  unit
                ]
              }
            )
          ] }, `hbar-${datum.label}-${idx}`);
        })
      ]
    }
  );
};

// src/libs/charts/LineChart.tsx
import { useMemo } from "react";
import { interpolate } from "remotion";
import {
  computePolylineLength,
  mapDomainToSvg as mapDomainToSvg2,
  useSafeFrame as useSafeFrame2,
  useVideoTheme as useVideoTheme3
} from "@lib/core";
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
var LineChart = ({
  series,
  xDomain,
  yDomain,
  width = 1040,
  height = 620,
  durationFrames,
  drawDuration = 45,
  delayFrames = 0,
  showMarkers = true,
  showLegend = true,
  ariaLabel = "Multi-series line chart",
  style
}) => {
  const resolvedDuration = durationFrames ?? drawDuration;
  const theme = useVideoTheme3();
  const frame = useSafeFrame2();
  const allPoints = series.flatMap((s) => s.points);
  const resolvedXDomain = xDomain ?? [
    Math.min(...allPoints.map((p) => p.x), 0),
    Math.max(...allPoints.map((p) => p.x), 1)
  ];
  const resolvedYDomain = yDomain ?? [
    Math.min(...allPoints.map((p) => p.y), 0),
    Math.max(...allPoints.map((p) => p.y), 1) * 1.1
  ];
  const padLeft = 84;
  const padRight = 56;
  const padTop = showLegend ? 78 : 48;
  const padBottom = 72;
  const toSvgX = (x) => mapDomainToSvg2(x, resolvedXDomain, [padLeft, width - padRight]);
  const toSvgY = (y) => mapDomainToSvg2(y, resolvedYDomain, [height - padBottom, padTop]);
  const preparedSeries = useMemo(() => {
    return series.map((s) => {
      const svgPts = s.points.map((p) => ({
        x: toSvgX(p.x),
        y: toSvgY(p.y),
        rawX: p.x
      }));
      const pathData = svgPts.map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`).join(" ");
      return {
        ...s,
        svgPts,
        pathData,
        length: computePolylineLength(svgPts)
      };
    });
  }, [series, resolvedXDomain, resolvedYDomain, width, height, padTop]);
  const localFrame = frame - delayFrames;
  const progress = resolvedDuration > 0 ? interpolate(localFrame, [0, resolvedDuration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const xTicks = 5;
  const yTicks = 4;
  return /* @__PURE__ */ jsxs3(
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
        showLegend && /* @__PURE__ */ jsx3("g", { children: series.map((s, idx) => {
          const lx = padLeft + idx * 200;
          return /* @__PURE__ */ jsxs3("g", { children: [
            /* @__PURE__ */ jsx3("rect", { x: lx, y: 18, width: 18, height: 6, rx: 3, fill: s.color }),
            /* @__PURE__ */ jsx3(
              "text",
              {
                x: lx + 28,
                y: 27,
                fill: theme.colors.textPrimary,
                fontSize: 20,
                fontWeight: 600,
                children: s.label
              }
            )
          ] }, `leg-${s.id}`);
        }) }),
        Array.from({ length: yTicks + 1 }, (_, i) => {
          const val = resolvedYDomain[0] + (resolvedYDomain[1] - resolvedYDomain[0]) * i / yTicks;
          const y = toSvgY(val);
          return /* @__PURE__ */ jsxs3("g", { children: [
            /* @__PURE__ */ jsx3(
              "line",
              {
                x1: padLeft,
                y1: y,
                x2: width - padRight,
                y2: y,
                stroke: theme.colors.grid,
                strokeWidth: 2
              }
            ),
            /* @__PURE__ */ jsx3(
              "text",
              {
                x: padLeft - 14,
                y: y + 7,
                fill: theme.colors.textMuted,
                fontSize: 20,
                textAnchor: "end",
                style: { fontVariantNumeric: "tabular-nums" },
                children: Math.round(val)
              }
            )
          ] }, `ly-${i}`);
        }),
        Array.from({ length: xTicks + 1 }, (_, i) => {
          const val = resolvedXDomain[0] + (resolvedXDomain[1] - resolvedXDomain[0]) * i / xTicks;
          const x = toSvgX(val);
          return /* @__PURE__ */ jsx3(
            "text",
            {
              x,
              y: height - padBottom + 34,
              fill: theme.colors.textMuted,
              fontSize: 20,
              textAnchor: "middle",
              style: { fontVariantNumeric: "tabular-nums" },
              children: Math.round(val)
            },
            `lx-${i}`
          );
        }),
        /* @__PURE__ */ jsx3(
          "line",
          {
            x1: padLeft,
            y1: padTop,
            x2: padLeft,
            y2: height - padBottom,
            stroke: theme.colors.axis,
            strokeWidth: 2.5
          }
        ),
        /* @__PURE__ */ jsx3(
          "line",
          {
            x1: padLeft,
            y1: height - padBottom,
            x2: width - padRight,
            y2: height - padBottom,
            stroke: theme.colors.axis,
            strokeWidth: 2.5
          }
        ),
        preparedSeries.map((s) => /* @__PURE__ */ jsxs3("g", { children: [
          /* @__PURE__ */ jsx3(
            "path",
            {
              d: s.pathData,
              fill: "none",
              stroke: s.color,
              strokeWidth: 4.5,
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeDasharray: s.length,
              strokeDashoffset: s.length * (1 - progress)
            }
          ),
          showMarkers && s.svgPts.map((pt, pIdx) => {
            const xNorm = (pt.rawX - resolvedXDomain[0]) / Math.max(1e-6, resolvedXDomain[1] - resolvedXDomain[0]);
            const visible = progress >= xNorm;
            return /* @__PURE__ */ jsx3(
              "circle",
              {
                cx: pt.x,
                cy: pt.y,
                r: 6,
                fill: s.color,
                stroke: theme.colors.background,
                strokeWidth: 2,
                opacity: visible ? 1 : 0
              },
              `${s.id}-pt-${pIdx}`
            );
          })
        ] }, s.id))
      ]
    }
  );
};

// src/libs/charts/PieDonutChart.tsx
import { interpolate as interpolate2 } from "remotion";
import { useSafeFrame as useSafeFrame3, useVideoTheme as useVideoTheme4 } from "@lib/core";
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
var PieDonutChart = ({
  slices,
  radius = 200,
  innerRadius = 110,
  durationFrames = 42,
  delayFrames = 0,
  centerLabel,
  showLegend = true,
  legendPlacement = "right",
  style
}) => {
  const theme = useVideoTheme4();
  const frame = useSafeFrame3();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate2(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const total = slices.reduce((acc, s) => acc + Math.max(0, s.value), 0) || 1;
  const clampedInner = Math.max(0, Math.min(radius - 4, innerRadius));
  const strokeWidth = radius - clampedInner;
  const ringRadius = clampedInner + strokeWidth / 2;
  const circumference = 2 * Math.PI * ringRadius;
  const svgSize = radius * 2 + 32;
  const cx = svgSize / 2;
  const cy = svgSize / 2;
  let cumulativeFraction = 0;
  const computedSlices = slices.map((slice) => {
    const fraction = Math.max(0, slice.value) / total;
    const startAngleDeg = -90 + cumulativeFraction * 360;
    cumulativeFraction += fraction;
    const arcLength = fraction * circumference * progress;
    return {
      ...slice,
      fraction,
      startAngleDeg,
      arcLength
    };
  });
  const isBottomLegend = legendPlacement === "bottom";
  return /* @__PURE__ */ jsxs4(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: isBottomLegend ? "column" : "row",
        alignItems: "center",
        gap: isBottomLegend ? 32 : 64,
        maxWidth: "100%",
        fontFamily: theme.typography.fontFamily,
        ...style
      },
      children: [
        /* @__PURE__ */ jsxs4(
          "svg",
          {
            width: svgSize,
            height: svgSize,
            viewBox: `0 0 ${svgSize} ${svgSize}`,
            "aria-label": "Pie and donut chart",
            style: {
              display: "block",
              maxWidth: "100%",
              height: "auto",
              flexShrink: 0
            },
            children: [
              /* @__PURE__ */ jsx4(
                "circle",
                {
                  cx,
                  cy,
                  r: ringRadius,
                  fill: "none",
                  stroke: theme.colors.grid,
                  strokeWidth
                }
              ),
              computedSlices.map((slice, idx) => /* @__PURE__ */ jsx4(
                "circle",
                {
                  cx,
                  cy,
                  r: ringRadius,
                  fill: "none",
                  stroke: slice.color,
                  strokeWidth,
                  strokeDasharray: `${slice.arcLength.toFixed(2)} ${circumference.toFixed(2)}`,
                  transform: `rotate(${slice.startAngleDeg.toFixed(2)} ${cx} ${cy})`
                },
                `slice-${slice.label}-${idx}`
              )),
              centerLabel && clampedInner > 40 && /* @__PURE__ */ jsx4(
                "text",
                {
                  x: cx,
                  y: cy + 10,
                  fill: theme.colors.textPrimary,
                  fontSize: 32,
                  fontWeight: 700,
                  textAnchor: "middle",
                  style: { fontVariantNumeric: "tabular-nums" },
                  children: centerLabel
                }
              )
            ]
          }
        ),
        showLegend && /* @__PURE__ */ jsx4("div", { style: { display: "flex", flexDirection: "column", gap: 20 }, children: computedSlices.map((slice, idx) => /* @__PURE__ */ jsxs4(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 16,
              opacity: progress
            },
            children: [
              /* @__PURE__ */ jsx4(
                "div",
                {
                  style: {
                    width: 18,
                    height: 18,
                    borderRadius: 4,
                    backgroundColor: slice.color,
                    flexShrink: 0
                  }
                }
              ),
              /* @__PURE__ */ jsx4(
                "span",
                {
                  style: {
                    fontSize: 26,
                    fontWeight: 500,
                    color: theme.colors.textPrimary,
                    minWidth: 160
                  },
                  children: slice.label
                }
              ),
              /* @__PURE__ */ jsxs4(
                "span",
                {
                  style: {
                    fontSize: 26,
                    fontWeight: 700,
                    color: theme.colors.textMuted,
                    fontVariantNumeric: "tabular-nums"
                  },
                  children: [
                    Math.round(slice.fraction * 100),
                    "%"
                  ]
                }
              )
            ]
          },
          `legend-${slice.label}-${idx}`
        )) })
      ]
    }
  );
};

// src/libs/charts/ComparisonMatrix.tsx
import { Fade as Fade2, SpringSlide as SpringSlide2, useVideoTheme as useVideoTheme5 } from "@lib/core";
import { jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";
var TickIcon = ({ color, bgColor }) => /* @__PURE__ */ jsxs5(
  "svg",
  {
    width: 28,
    height: 28,
    viewBox: "0 0 28 28",
    "aria-hidden": "true",
    style: { display: "block", maxWidth: "100%", height: "auto" },
    children: [
      /* @__PURE__ */ jsx5("circle", { cx: 14, cy: 14, r: 12, fill: bgColor }),
      /* @__PURE__ */ jsx5(
        "path",
        {
          d: "M 8.5 14.5 L 12.2 18.2 L 19.5 10.2",
          fill: "none",
          stroke: color,
          strokeWidth: 2.8,
          strokeLinecap: "round",
          strokeLinejoin: "round"
        }
      )
    ]
  }
);
var CrossIcon = ({ color, bgColor }) => /* @__PURE__ */ jsxs5(
  "svg",
  {
    width: 28,
    height: 28,
    viewBox: "0 0 28 28",
    "aria-hidden": "true",
    style: { display: "block", maxWidth: "100%", height: "auto" },
    children: [
      /* @__PURE__ */ jsx5("circle", { cx: 14, cy: 14, r: 12, fill: bgColor }),
      /* @__PURE__ */ jsx5(
        "path",
        {
          d: "M 10 10 L 18 18 M 18 10 L 10 18",
          fill: "none",
          stroke: color,
          strokeWidth: 2.5,
          strokeLinecap: "round"
        }
      )
    ]
  }
);
var ComparisonMatrix = ({
  headers,
  items,
  highlightColumn,
  staggerFrames,
  rowStaggerFrames = 5,
  delayFrames = 0,
  width = 1120,
  style
}) => {
  const theme = useVideoTheme5();
  const resolvedStagger = staggerFrames ?? rowStaggerFrames;
  const wrapperStyle = {
    width,
    backgroundColor: theme.colors.surfaceOverlay,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: 12,
    overflow: "hidden",
    fontFamily: theme.typography.fontFamily,
    ...style
  };
  const baseCellSize = Math.round(theme.typography.bodySize * 0.857);
  const valueCellSize = Math.round(theme.typography.bodySize * 0.786);
  return /* @__PURE__ */ jsxs5("div", { style: wrapperStyle, children: [
    /* @__PURE__ */ jsx5(Fade2, { delayFrames, inFrames: 12, children: /* @__PURE__ */ jsxs5(
      "div",
      {
        style: {
          display: "flex",
          flexDirection: "row",
          backgroundColor: theme.colors.surfaceElevated,
          borderBottom: `1px solid ${theme.colors.border}`
        },
        children: [
          /* @__PURE__ */ jsx5(
            "div",
            {
              style: {
                flex: 1.6,
                padding: "20px 26px",
                fontSize: baseCellSize,
                fontWeight: 700,
                color: theme.colors.textMuted
              },
              children: "Capability"
            }
          ),
          headers.map((header, idx) => /* @__PURE__ */ jsx5(
            "div",
            {
              style: {
                flex: 1,
                padding: "20px 22px",
                fontSize: baseCellSize,
                fontWeight: 700,
                textAlign: "center",
                color: highlightColumn === idx ? theme.colors.accent : theme.colors.textPrimary
              },
              children: header
            },
            `cm-h-${idx}`
          ))
        ]
      }
    ) }),
    items.map((item, rowIdx) => {
      const rowDelay = delayFrames + 8 + rowIdx * resolvedStagger;
      return /* @__PURE__ */ jsx5(Fade2, { delayFrames: rowDelay, inFrames: 12, children: /* @__PURE__ */ jsx5(SpringSlide2, { delayFrames: rowDelay, fromY: 12, damping: 20, stiffness: 130, children: /* @__PURE__ */ jsxs5(
        "div",
        {
          style: {
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            borderBottom: rowIdx < items.length - 1 ? `1px solid ${theme.colors.borderSubtle}` : "none"
          },
          children: [
            /* @__PURE__ */ jsx5(
              "div",
              {
                style: {
                  flex: 1.6,
                  padding: "18px 26px",
                  fontSize: baseCellSize,
                  fontWeight: 500,
                  color: theme.colors.textPrimary
                },
                children: item.feature
              }
            ),
            item.values.map((val, cIdx) => /* @__PURE__ */ jsx5(
              "div",
              {
                style: {
                  flex: 1,
                  padding: "18px 22px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: highlightColumn === cIdx ? theme.colors.accentSoft : "transparent",
                  fontSize: valueCellSize,
                  fontWeight: 600,
                  color: theme.colors.textSecondary,
                  fontVariantNumeric: "tabular-nums"
                },
                children: typeof val === "boolean" ? val ? /* @__PURE__ */ jsx5(
                  TickIcon,
                  {
                    color: theme.colors.success,
                    bgColor: theme.colors.borderSubtle
                  }
                ) : /* @__PURE__ */ jsx5(
                  CrossIcon,
                  {
                    color: theme.colors.textMuted,
                    bgColor: theme.colors.borderSubtle
                  }
                ) : val
              },
              `cm-c-${rowIdx}-${cIdx}`
            ))
          ]
        }
      ) }) }, `cm-r-${rowIdx}`);
    })
  ] });
};

// src/libs/charts/HistogramChart.tsx
import { useMemo as useMemo2 } from "react";
import { interpolate as interpolate3, spring as spring2 } from "remotion";
import {
  binNumericValues,
  computeHistogramBins,
  computePolylineLength as computePolylineLength2,
  mapDomainToSvg as mapDomainToSvg3,
  niceTickValues,
  SvgLatex,
  useSafeFrame as useSafeFrame4,
  useSafeVideoConfig as useSafeVideoConfig2,
  useVideoTheme as useVideoTheme6
} from "@lib/core";
import { jsx as jsx6, jsxs as jsxs6 } from "react/jsx-runtime";
var formatNum = (val, decimals) => {
  if (!Number.isFinite(val)) return "0";
  if (decimals !== void 0) {
    return val.toFixed(decimals);
  }
  const rounded = Number(val.toPrecision(6));
  if (Number.isInteger(rounded)) return String(rounded);
  return String(Number(rounded.toFixed(3)));
};
var HistogramChart = ({
  bins,
  values,
  binCount,
  binRange,
  binStep,
  metric = "auto",
  title,
  xLabel,
  xLabelLatex,
  yLabel,
  yLabelLatex,
  showValues = true,
  showPolygon = false,
  showOgive = false,
  intervalNotation = false,
  highlightBins,
  decimalPlaces,
  width = 1080,
  height = 640,
  staggerFrames = 4,
  delayFrames = 0,
  durationFrames,
  overlayDuration = 28,
  defaultColor,
  polygonColor,
  ogiveColor,
  ariaLabel = "Grouped frequency histogram chart",
  style
}) => {
  const resolvedDuration = durationFrames ?? overlayDuration;
  const theme = useVideoTheme6();
  const frame = useSafeFrame4();
  const { fps } = useSafeVideoConfig2();
  const barBaseColor = defaultColor ?? theme.colors.accent;
  const resolvedPolygonColor = polygonColor ?? theme.colors.warning;
  const resolvedOgiveColor = ogiveColor ?? theme.colors.success;
  const computedBins = useMemo2(() => {
    const source = bins && bins.length > 0 ? bins : binNumericValues(values ?? [], {
      binCount,
      min: binRange?.[0],
      max: binRange?.[1],
      step: binStep
    });
    return computeHistogramBins(source);
  }, [bins, values, binCount, binRange, binStep]);
  const resolvedMetric = useMemo2(() => {
    if (metric !== "auto") return metric;
    if (computedBins.length <= 1) return "count";
    const w0 = computedBins[0].width;
    const unequal = computedBins.some((b) => Math.abs(b.width - w0) > Math.max(1e-6, w0 * 0.02));
    return unequal ? "density" : "count";
  }, [metric, computedBins]);
  const getMetricValue = (b) => {
    if (resolvedMetric === "frequency") return b.relativeFrequency * 100;
    if (resolvedMetric === "density") return b.density;
    return b.count;
  };
  const resolvedDecimals = decimalPlaces ?? (resolvedMetric === "count" ? 0 : resolvedMetric === "frequency" ? 1 : 2);
  const hasTitle = Boolean(title);
  const hasLegend = showPolygon || showOgive;
  const padLeft = yLabel || yLabelLatex ? 102 : 84;
  const padRight = showOgive ? 92 : 48;
  const padTop = (hasTitle ? 48 : 16) + (hasLegend ? 38 : 20);
  const padBottom = xLabel || xLabelLatex ? 98 : 72;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const minX = computedBins.length > 0 ? computedBins[0].from : 0;
  const maxX = computedBins.length > 0 ? computedBins[computedBins.length - 1].to : 1;
  const maxMetricVal = Math.max(
    1e-6,
    ...computedBins.map((b) => getMetricValue(b))
  );
  const yMax = maxMetricVal * 1.16;
  const toSvgX = (x) => mapDomainToSvg3(x, [minX, maxX], [padLeft, padLeft + plotW]);
  const toSvgY = (y) => mapDomainToSvg3(y, [0, yMax], [padTop + plotH, padTop]);
  const toOgiveY = (pct) => mapDomainToSvg3(pct, [0, 100], [padTop + plotH, padTop]);
  const yTicks = useMemo2(() => niceTickValues([0, yMax], 5), [yMax]);
  const xBoundaries = useMemo2(() => {
    if (computedBins.length === 0) return [];
    const pts = [computedBins[0].from];
    for (const b of computedBins) {
      const last = pts[pts.length - 1];
      if (Math.abs(b.from - last) > 1e-6) {
        pts.push(b.from);
      }
      pts.push(b.to);
    }
    return pts;
  }, [computedBins]);
  const polygonData = useMemo2(() => {
    if (!showPolygon || computedBins.length === 0) return null;
    const pts = computedBins.map((b) => ({
      x: toSvgX(b.midpoint),
      y: toSvgY(getMetricValue(b))
    }));
    const d = pts.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");
    return { pts, d, length: computePolylineLength2(pts) };
  }, [showPolygon, computedBins, resolvedMetric, width, height, padTop, padLeft, padRight, padBottom]);
  const ogiveData = useMemo2(() => {
    if (!showOgive || computedBins.length === 0) return null;
    const pts = [
      { x: toSvgX(computedBins[0].from), y: toOgiveY(0), pct: 0 },
      ...computedBins.map((b) => ({
        x: toSvgX(b.to),
        y: toOgiveY(b.cumulativeFrequency * 100),
        pct: b.cumulativeFrequency * 100
      }))
    ];
    const d = pts.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");
    return { pts, d, length: computePolylineLength2(pts) };
  }, [showOgive, computedBins, width, height, padTop, padLeft, padRight, padBottom]);
  const overlayStart = delayFrames + computedBins.length * staggerFrames + 8;
  const overlayProgress = resolvedDuration > 0 ? interpolate3(frame - overlayStart, [0, resolvedDuration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : frame >= overlayStart ? 1 : 0;
  const autoYAxisLabel = yLabel ?? (resolvedMetric === "density" ? "M\u1EADt \u0111\u1ED9 t\u1EA7n s\u1ED1" : resolvedMetric === "frequency" ? "T\u1EA7n su\u1EA5t (%)" : "T\u1EA7n s\u1ED1 (n)");
  const hasHighlightFilter = Boolean(highlightBins && highlightBins.length > 0);
  return /* @__PURE__ */ jsxs6(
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
        title && /* @__PURE__ */ jsx6(
          "text",
          {
            x: width / 2,
            y: 34,
            fill: theme.colors.textPrimary,
            fontSize: 26,
            fontWeight: 700,
            textAnchor: "middle",
            children: title
          }
        ),
        hasLegend && /* @__PURE__ */ jsxs6("g", { transform: `translate(${padLeft}, ${hasTitle ? 54 : 18})`, children: [
          /* @__PURE__ */ jsxs6("g", { children: [
            /* @__PURE__ */ jsx6("rect", { x: 0, y: 4, width: 18, height: 14, rx: 3, fill: barBaseColor, fillOpacity: 0.8 }),
            /* @__PURE__ */ jsx6("text", { x: 26, y: 16, fill: theme.colors.textSecondary, fontSize: 18, fontWeight: 600, children: resolvedMetric === "density" ? "Bi\u1EC3u \u0111\u1ED3 c\u1ED9t (M\u1EADt \u0111\u1ED9)" : resolvedMetric === "frequency" ? "Bi\u1EC3u \u0111\u1ED3 c\u1ED9t (T\u1EA7n su\u1EA5t %)" : "Bi\u1EC3u \u0111\u1ED3 t\u1EA7n s\u1ED1" })
          ] }),
          showPolygon && /* @__PURE__ */ jsxs6("g", { transform: "translate(240, 0)", children: [
            /* @__PURE__ */ jsx6(
              "line",
              {
                x1: 0,
                y1: 11,
                x2: 24,
                y2: 11,
                stroke: resolvedPolygonColor,
                strokeWidth: 3.5
              }
            ),
            /* @__PURE__ */ jsx6("circle", { cx: 12, cy: 11, r: 4.5, fill: resolvedPolygonColor }),
            /* @__PURE__ */ jsx6("text", { x: 32, y: 16, fill: theme.colors.textPrimary, fontSize: 18, fontWeight: 600, children: "\u0110a gi\xE1c t\u1EA7n s\u1ED1" })
          ] }),
          showOgive && /* @__PURE__ */ jsxs6("g", { transform: `translate(${showPolygon ? 440 : 240}, 0)`, children: [
            /* @__PURE__ */ jsx6(
              "line",
              {
                x1: 0,
                y1: 11,
                x2: 24,
                y2: 11,
                stroke: resolvedOgiveColor,
                strokeWidth: 3.5,
                strokeDasharray: "6 4"
              }
            ),
            /* @__PURE__ */ jsx6("circle", { cx: 12, cy: 11, r: 4.5, fill: resolvedOgiveColor }),
            /* @__PURE__ */ jsx6("text", { x: 32, y: 16, fill: theme.colors.textPrimary, fontSize: 18, fontWeight: 600, children: "T\u1EA7n s\u1ED1 t\xEDch l\u0169y (Ogive)" })
          ] })
        ] }),
        [0, ...yTicks].map((tv) => {
          const y = toSvgY(tv);
          if (y < padTop - 2 || y > padTop + plotH + 2) return null;
          return /* @__PURE__ */ jsxs6("g", { children: [
            /* @__PURE__ */ jsx6(
              "line",
              {
                x1: padLeft,
                y1: y,
                x2: padLeft + plotW,
                y2: y,
                stroke: theme.colors.grid,
                strokeWidth: 1.5
              }
            ),
            /* @__PURE__ */ jsx6(
              "text",
              {
                x: padLeft - 12,
                y: y + 6,
                fill: theme.colors.textMuted,
                fontSize: 18,
                textAnchor: "end",
                style: { fontVariantNumeric: "tabular-nums" },
                children: formatNum(tv, resolvedMetric === "count" ? 0 : void 0)
              }
            )
          ] }, `hy-${tv}`);
        }),
        showOgive && /* @__PURE__ */ jsxs6("g", { children: [
          /* @__PURE__ */ jsx6(
            "line",
            {
              x1: padLeft + plotW,
              y1: padTop,
              x2: padLeft + plotW,
              y2: padTop + plotH,
              stroke: resolvedOgiveColor,
              strokeOpacity: 0.6,
              strokeWidth: 2
            }
          ),
          [0, 25, 50, 75, 100].map((pct) => {
            const y = toOgiveY(pct);
            return /* @__PURE__ */ jsxs6("g", { children: [
              /* @__PURE__ */ jsx6(
                "line",
                {
                  x1: padLeft + plotW,
                  y1: y,
                  x2: padLeft + plotW + 6,
                  y2: y,
                  stroke: resolvedOgiveColor,
                  strokeWidth: 2
                }
              ),
              /* @__PURE__ */ jsxs6(
                "text",
                {
                  x: padLeft + plotW + 12,
                  y: y + 6,
                  fill: resolvedOgiveColor,
                  fontSize: 17,
                  fontWeight: 600,
                  textAnchor: "start",
                  style: { fontVariantNumeric: "tabular-nums" },
                  children: [
                    pct,
                    "%"
                  ]
                }
              )
            ] }, `og-tick-${pct}`);
          })
        ] }),
        computedBins.map((bin, idx) => {
          const localFrame = Math.max(0, frame - delayFrames - idx * staggerFrames);
          const progress = Math.max(
            0,
            spring2({
              frame: localFrame,
              fps,
              config: { damping: 18, stiffness: 120 }
            })
          );
          const val = getMetricValue(bin);
          const x1 = toSvgX(bin.from);
          const x2 = toSvgX(bin.to);
          const barW = Math.max(2, x2 - x1);
          const fullY = toSvgY(val);
          const fullH = Math.max(0, padTop + plotH - fullY);
          const barH = fullH * progress;
          const barY = padTop + plotH - barH;
          const isHighlighted = !hasHighlightFilter || highlightBins?.includes(idx);
          const fill = bin.color ?? barBaseColor;
          const displayVal = val * Math.min(1, progress);
          return /* @__PURE__ */ jsxs6("g", { children: [
            /* @__PURE__ */ jsx6(
              "rect",
              {
                x: x1,
                y: barY,
                width: barW,
                height: barH,
                fill,
                fillOpacity: isHighlighted ? 0.85 : 0.25,
                stroke: theme.colors.background,
                strokeWidth: 2
              }
            ),
            showValues && val > 0 && /* @__PURE__ */ jsxs6(
              "text",
              {
                x: (x1 + x2) / 2,
                y: barY - 10,
                fill: isHighlighted ? theme.colors.textPrimary : theme.colors.textMuted,
                fontSize: 18,
                fontWeight: 600,
                textAnchor: "middle",
                opacity: Math.min(1, progress * 2),
                style: { fontVariantNumeric: "tabular-nums" },
                children: [
                  formatNum(displayVal, resolvedDecimals),
                  resolvedMetric === "frequency" ? "%" : ""
                ]
              }
            ),
            intervalNotation && /* @__PURE__ */ jsx6(
              "text",
              {
                x: (x1 + x2) / 2,
                y: padTop + plotH + 30,
                fill: theme.colors.textMuted,
                fontSize: 16,
                textAnchor: "middle",
                style: { fontVariantNumeric: "tabular-nums" },
                children: bin.label ?? `[${formatNum(bin.from)}; ${formatNum(bin.to)})`
              }
            )
          ] }, `hbin-${bin.from}-${bin.to}-${idx}`);
        }),
        polygonData && /* @__PURE__ */ jsxs6("g", { children: [
          /* @__PURE__ */ jsx6(
            "path",
            {
              d: polygonData.d,
              fill: "none",
              stroke: resolvedPolygonColor,
              strokeWidth: 3.5,
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeDasharray: polygonData.length || 1,
              strokeDashoffset: (polygonData.length || 1) * (1 - overlayProgress)
            }
          ),
          polygonData.pts.map((pt, idx) => {
            const thresh = computedBins.length > 1 ? idx / (computedBins.length - 1) : 0;
            return /* @__PURE__ */ jsx6(
              "circle",
              {
                cx: pt.x,
                cy: pt.y,
                r: 5.5,
                fill: resolvedPolygonColor,
                stroke: theme.colors.background,
                strokeWidth: 2,
                opacity: overlayProgress >= thresh ? 1 : 0
              },
              `poly-pt-${idx}`
            );
          })
        ] }),
        ogiveData && /* @__PURE__ */ jsxs6("g", { children: [
          /* @__PURE__ */ jsx6(
            "path",
            {
              d: ogiveData.d,
              fill: "none",
              stroke: resolvedOgiveColor,
              strokeWidth: 3.5,
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeDasharray: ogiveData.length || 1,
              strokeDashoffset: (ogiveData.length || 1) * (1 - overlayProgress)
            }
          ),
          ogiveData.pts.map((pt, idx) => {
            const thresh = ogiveData.pts.length > 1 ? idx / (ogiveData.pts.length - 1) : 0;
            return /* @__PURE__ */ jsx6(
              "circle",
              {
                cx: pt.x,
                cy: pt.y,
                r: 5,
                fill: resolvedOgiveColor,
                stroke: theme.colors.background,
                strokeWidth: 2,
                opacity: overlayProgress >= thresh ? 1 : 0
              },
              `og-pt-${idx}`
            );
          })
        ] }),
        /* @__PURE__ */ jsx6(
          "line",
          {
            x1: padLeft,
            y1: padTop,
            x2: padLeft,
            y2: padTop + plotH,
            stroke: theme.colors.axis,
            strokeWidth: 2.5
          }
        ),
        /* @__PURE__ */ jsx6(
          "line",
          {
            x1: padLeft,
            y1: padTop + plotH,
            x2: padLeft + plotW,
            y2: padTop + plotH,
            stroke: theme.colors.axis,
            strokeWidth: 2.5
          }
        ),
        !intervalNotation && xBoundaries.map((bv, idx) => {
          const x = toSvgX(bv);
          return /* @__PURE__ */ jsxs6("g", { children: [
            /* @__PURE__ */ jsx6(
              "line",
              {
                x1: x,
                y1: padTop + plotH,
                x2: x,
                y2: padTop + plotH + 7,
                stroke: theme.colors.axis,
                strokeWidth: 2
              }
            ),
            /* @__PURE__ */ jsx6(
              "text",
              {
                x,
                y: padTop + plotH + 28,
                fill: theme.colors.textMuted,
                fontSize: 18,
                textAnchor: "middle",
                style: { fontVariantNumeric: "tabular-nums" },
                children: formatNum(bv)
              }
            )
          ] }, `xb-${idx}-${bv}`);
        }),
        xLabelLatex ? /* @__PURE__ */ jsx6(
          SvgLatex,
          {
            latex: xLabelLatex,
            x: padLeft + plotW / 2,
            y: height - 22,
            fontSize: 20,
            color: theme.colors.textSecondary
          }
        ) : xLabel && /* @__PURE__ */ jsx6(
          "text",
          {
            x: padLeft + plotW / 2,
            y: height - 16,
            fill: theme.colors.textSecondary,
            fontSize: 20,
            fontWeight: 600,
            textAnchor: "middle",
            children: xLabel
          }
        ),
        yLabelLatex ? /* @__PURE__ */ jsx6(
          SvgLatex,
          {
            latex: yLabelLatex,
            x: 26,
            y: padTop + plotH / 2,
            fontSize: 20,
            color: theme.colors.textSecondary,
            rotation: -90
          }
        ) : /* @__PURE__ */ jsx6(
          "text",
          {
            x: 26,
            y: padTop + plotH / 2,
            fill: theme.colors.textSecondary,
            fontSize: 20,
            fontWeight: 600,
            textAnchor: "middle",
            transform: `rotate(-90 26 ${padTop + plotH / 2})`,
            children: autoYAxisLabel
          }
        )
      ]
    }
  );
};

// src/libs/charts/BoxPlotChart.tsx
import { useMemo as useMemo3 } from "react";
import { spring as spring3 } from "remotion";
import {
  computeQuartiles,
  mapDomainToSvg as mapDomainToSvg4,
  niceTickValues as niceTickValues2,
  SvgLatex as SvgLatex2,
  useSafeFrame as useSafeFrame5,
  useSafeVideoConfig as useSafeVideoConfig3,
  useVideoTheme as useVideoTheme7
} from "@lib/core";
import { Fragment, jsx as jsx7, jsxs as jsxs7 } from "react/jsx-runtime";
var formatStat = (val, decimals = 2) => {
  if (!Number.isFinite(val)) return "0";
  const rounded = Number(val.toFixed(decimals));
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
};
var BoxPlotChart = ({
  groups,
  orientation = "vertical",
  domain,
  title,
  valueLabel,
  valueLabelLatex,
  showOutliers = true,
  showMean = true,
  showAnnotations = true,
  showIqrBracket = false,
  referenceLine,
  highlightGroupId,
  decimalPlaces = 2,
  width = 1080,
  height = 640,
  staggerFrames = 8,
  delayFrames = 0,
  ariaLabel = "Box and whisker quartile distribution chart",
  style
}) => {
  const theme = useVideoTheme7();
  const frame = useSafeFrame5();
  const { fps } = useSafeVideoConfig3();
  const resolvedGroups = useMemo3(() => {
    const palette = theme.colors.seriesPalette.length > 0 ? theme.colors.seriesPalette : [theme.colors.accent, theme.colors.success, theme.colors.warning];
    return groups.map((g, idx) => {
      const summary = g.stats ? {
        min: g.stats.min,
        q1: g.stats.q1,
        median: g.stats.median,
        q3: g.stats.q3,
        max: g.stats.max,
        iqr: g.stats.q3 - g.stats.q1,
        mean: g.stats.mean ?? g.stats.median,
        rawMin: Math.min(g.stats.min, ...g.stats.outliers ?? [g.stats.min]),
        rawMax: Math.max(g.stats.max, ...g.stats.outliers ?? [g.stats.max]),
        outliers: g.stats.outliers ?? [],
        n: g.values?.length ?? 0
      } : computeQuartiles(g.values ?? []);
      return {
        ...g,
        summary,
        color: g.color ?? palette[idx % palette.length]
      };
    });
  }, [groups, theme.colors]);
  const resolvedDomain = useMemo3(() => {
    if (domain) return domain;
    const allVals = [];
    for (const g of resolvedGroups) {
      allVals.push(g.summary.min, g.summary.max);
      if (showOutliers) {
        allVals.push(...g.summary.outliers);
      }
    }
    if (referenceLine) {
      allVals.push(referenceLine.value);
    }
    if (allVals.length === 0) return [0, 10];
    const lo = Math.min(...allVals);
    const hi = Math.max(...allVals);
    const pad = Math.max(1e-3, (hi - lo) * 0.14);
    return [lo - pad, hi + pad];
  }, [domain, resolvedGroups, showOutliers, referenceLine]);
  const hasTitle = Boolean(title);
  const padTop = hasTitle ? 72 : 44;
  const padBottom = orientation === "vertical" ? 84 : valueLabel || valueLabelLatex ? 92 : 68;
  const padLeft = orientation === "vertical" ? valueLabel || valueLabelLatex ? 102 : 84 : 170;
  const padRight = showIqrBracket ? 120 : 56;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const ticks = useMemo3(() => niceTickValues2(resolvedDomain, 6), [resolvedDomain]);
  const toValPos = (v) => orientation === "vertical" ? mapDomainToSvg4(v, resolvedDomain, [padTop + plotH, padTop]) : mapDomainToSvg4(v, resolvedDomain, [padLeft, padLeft + plotW]);
  const hasHighlight = Boolean(highlightGroupId);
  return /* @__PURE__ */ jsxs7(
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
        title && /* @__PURE__ */ jsx7(
          "text",
          {
            x: width / 2,
            y: 36,
            fill: theme.colors.textPrimary,
            fontSize: 26,
            fontWeight: 700,
            textAnchor: "middle",
            children: title
          }
        ),
        ticks.map((tv) => {
          const pos = toValPos(tv);
          if (orientation === "vertical") {
            return /* @__PURE__ */ jsxs7("g", { children: [
              /* @__PURE__ */ jsx7(
                "line",
                {
                  x1: padLeft,
                  y1: pos,
                  x2: padLeft + plotW,
                  y2: pos,
                  stroke: theme.colors.grid,
                  strokeWidth: 1.5
                }
              ),
              /* @__PURE__ */ jsx7(
                "text",
                {
                  x: padLeft - 12,
                  y: pos + 6,
                  fill: theme.colors.textMuted,
                  fontSize: 18,
                  textAnchor: "end",
                  style: { fontVariantNumeric: "tabular-nums" },
                  children: formatStat(tv, 2)
                }
              )
            ] }, `bpt-${tv}`);
          }
          return /* @__PURE__ */ jsxs7("g", { children: [
            /* @__PURE__ */ jsx7(
              "line",
              {
                x1: pos,
                y1: padTop,
                x2: pos,
                y2: padTop + plotH,
                stroke: theme.colors.grid,
                strokeWidth: 1.5
              }
            ),
            /* @__PURE__ */ jsx7(
              "text",
              {
                x: pos,
                y: padTop + plotH + 28,
                fill: theme.colors.textMuted,
                fontSize: 18,
                textAnchor: "middle",
                style: { fontVariantNumeric: "tabular-nums" },
                children: formatStat(tv, 2)
              }
            )
          ] }, `bpt-${tv}`);
        }),
        referenceLine && /* @__PURE__ */ jsx7("g", { children: orientation === "vertical" ? /* @__PURE__ */ jsxs7(Fragment, { children: [
          /* @__PURE__ */ jsx7(
            "line",
            {
              x1: padLeft,
              y1: toValPos(referenceLine.value),
              x2: padLeft + plotW,
              y2: toValPos(referenceLine.value),
              stroke: referenceLine.color ?? theme.colors.danger,
              strokeWidth: 2,
              strokeDasharray: "7 5"
            }
          ),
          referenceLine.label && /* @__PURE__ */ jsx7(
            "text",
            {
              x: padLeft + plotW - 6,
              y: toValPos(referenceLine.value) - 8,
              fill: referenceLine.color ?? theme.colors.danger,
              fontSize: 16,
              fontWeight: 600,
              textAnchor: "end",
              children: referenceLine.label
            }
          )
        ] }) : /* @__PURE__ */ jsxs7(Fragment, { children: [
          /* @__PURE__ */ jsx7(
            "line",
            {
              x1: toValPos(referenceLine.value),
              y1: padTop,
              x2: toValPos(referenceLine.value),
              y2: padTop + plotH,
              stroke: referenceLine.color ?? theme.colors.danger,
              strokeWidth: 2,
              strokeDasharray: "7 5"
            }
          ),
          referenceLine.label && /* @__PURE__ */ jsx7(
            "text",
            {
              x: toValPos(referenceLine.value) + 8,
              y: padTop + 18,
              fill: referenceLine.color ?? theme.colors.danger,
              fontSize: 16,
              fontWeight: 600,
              textAnchor: "start",
              children: referenceLine.label
            }
          )
        ] }) }),
        /* @__PURE__ */ jsx7(
          "line",
          {
            x1: padLeft,
            y1: padTop,
            x2: padLeft,
            y2: padTop + plotH,
            stroke: theme.colors.axis,
            strokeWidth: 2.5
          }
        ),
        /* @__PURE__ */ jsx7(
          "line",
          {
            x1: padLeft,
            y1: padTop + plotH,
            x2: padLeft + plotW,
            y2: padTop + plotH,
            stroke: theme.colors.axis,
            strokeWidth: 2.5
          }
        ),
        resolvedGroups.map((g, idx) => {
          const localFrame = Math.max(0, frame - delayFrames - idx * staggerFrames);
          const boxProgress = Math.max(
            0,
            spring3({
              frame: localFrame,
              fps,
              config: { damping: 18, stiffness: 120 }
            })
          );
          const whiskerProgress = Math.max(
            0,
            spring3({
              frame: Math.max(0, localFrame - 6),
              fps,
              config: { damping: 18, stiffness: 110 }
            })
          );
          const s = g.summary;
          const pMin = toValPos(s.min);
          const pQ1 = toValPos(s.q1);
          const pMed = toValPos(s.median);
          const pQ3 = toValPos(s.q3);
          const pMax = toValPos(s.max);
          const pMean = toValPos(s.mean);
          const animQ1 = pMed + (pQ1 - pMed) * boxProgress;
          const animQ3 = pMed + (pQ3 - pMed) * boxProgress;
          const animMin = animQ1 + (pMin - animQ1) * whiskerProgress;
          const animMax = animQ3 + (pMax - animQ3) * whiskerProgress;
          const isFocused = !hasHighlight || highlightGroupId === g.id;
          const groupOpacity = isFocused ? 1 : 0.35;
          if (orientation === "vertical") {
            const slotW = plotW / Math.max(1, resolvedGroups.length);
            const cx = padLeft + slotW * (idx + 0.5);
            const boxW = Math.min(110, slotW * 0.44);
            const capW = boxW * 0.56;
            const boxTop = Math.min(animQ1, animQ3);
            const boxHeight = Math.max(2, Math.abs(animQ1 - animQ3));
            return /* @__PURE__ */ jsxs7("g", { opacity: groupOpacity, children: [
              /* @__PURE__ */ jsx7(
                "line",
                {
                  x1: cx,
                  y1: animQ3,
                  x2: cx,
                  y2: animMax,
                  stroke: g.color,
                  strokeWidth: 2.5,
                  strokeDasharray: "6 4"
                }
              ),
              /* @__PURE__ */ jsx7(
                "line",
                {
                  x1: cx,
                  y1: animQ1,
                  x2: cx,
                  y2: animMin,
                  stroke: g.color,
                  strokeWidth: 2.5,
                  strokeDasharray: "6 4"
                }
              ),
              /* @__PURE__ */ jsx7(
                "line",
                {
                  x1: cx - capW / 2,
                  y1: animMax,
                  x2: cx + capW / 2,
                  y2: animMax,
                  stroke: g.color,
                  strokeWidth: 3,
                  strokeLinecap: "round"
                }
              ),
              /* @__PURE__ */ jsx7(
                "line",
                {
                  x1: cx - capW / 2,
                  y1: animMin,
                  x2: cx + capW / 2,
                  y2: animMin,
                  stroke: g.color,
                  strokeWidth: 3,
                  strokeLinecap: "round"
                }
              ),
              /* @__PURE__ */ jsx7(
                "rect",
                {
                  x: cx - boxW / 2,
                  y: boxTop,
                  width: boxW,
                  height: boxHeight,
                  rx: 6,
                  fill: g.color,
                  fillOpacity: 0.24,
                  stroke: g.color,
                  strokeWidth: 3
                }
              ),
              /* @__PURE__ */ jsx7(
                "line",
                {
                  x1: cx - boxW / 2,
                  y1: pMed,
                  x2: cx + boxW / 2,
                  y2: pMed,
                  stroke: theme.colors.textPrimary,
                  strokeWidth: 4,
                  opacity: Math.min(1, boxProgress * 2)
                }
              ),
              showMean && /* @__PURE__ */ jsx7(
                "polygon",
                {
                  points: `${cx},${pMean - 7} ${cx + 7},${pMean} ${cx},${pMean + 7} ${cx - 7},${pMean}`,
                  fill: theme.colors.warning,
                  stroke: theme.colors.background,
                  strokeWidth: 1.5,
                  opacity: whiskerProgress
                }
              ),
              showOutliers && s.outliers.map((ov, oIdx) => {
                const oy = toValPos(ov);
                return /* @__PURE__ */ jsx7(
                  "circle",
                  {
                    cx,
                    cy: oy,
                    r: 5.5,
                    fill: theme.colors.background,
                    stroke: theme.colors.danger,
                    strokeWidth: 2.5,
                    opacity: whiskerProgress
                  },
                  `${g.id}-out-${oIdx}`
                );
              }),
              showAnnotations && /* @__PURE__ */ jsxs7("g", { opacity: Math.min(1, whiskerProgress * 1.4), children: [
                /* @__PURE__ */ jsx7(
                  SvgLatex2,
                  {
                    latex: `Q_3 = ${formatStat(s.q3, decimalPlaces)}`,
                    x: cx + boxW / 2 + 10,
                    y: pQ3,
                    fontSize: 15,
                    anchor: "start",
                    color: g.color
                  }
                ),
                /* @__PURE__ */ jsx7(
                  SvgLatex2,
                  {
                    latex: `M_e = ${formatStat(s.median, decimalPlaces)}`,
                    x: cx + boxW / 2 + 10,
                    y: pMed,
                    fontSize: 15,
                    anchor: "start",
                    color: theme.colors.textPrimary
                  }
                ),
                /* @__PURE__ */ jsx7(
                  SvgLatex2,
                  {
                    latex: `Q_1 = ${formatStat(s.q1, decimalPlaces)}`,
                    x: cx + boxW / 2 + 10,
                    y: pQ1,
                    fontSize: 15,
                    anchor: "start",
                    color: g.color
                  }
                )
              ] }),
              showIqrBracket && /* @__PURE__ */ jsxs7("g", { opacity: whiskerProgress, children: [
                /* @__PURE__ */ jsx7(
                  "path",
                  {
                    d: `M ${cx - boxW / 2 - 12} ${pQ3} L ${cx - boxW / 2 - 22} ${pQ3} L ${cx - boxW / 2 - 22} ${pQ1} L ${cx - boxW / 2 - 12} ${pQ1}`,
                    fill: "none",
                    stroke: theme.colors.textMuted,
                    strokeWidth: 1.8
                  }
                ),
                /* @__PURE__ */ jsx7(
                  SvgLatex2,
                  {
                    latex: `\\Delta_Q=${formatStat(s.iqr, decimalPlaces)}`,
                    x: cx - boxW / 2 - 30,
                    y: (pQ1 + pQ3) / 2,
                    fontSize: 15,
                    anchor: "end",
                    color: theme.colors.textSecondary
                  }
                )
              ] }),
              g.labelLatex ? /* @__PURE__ */ jsx7(
                SvgLatex2,
                {
                  latex: g.labelLatex,
                  x: cx,
                  y: padTop + plotH + 34,
                  fontSize: 20,
                  color: theme.colors.textPrimary
                }
              ) : /* @__PURE__ */ jsx7(
                "text",
                {
                  x: cx,
                  y: padTop + plotH + 34,
                  fill: theme.colors.textPrimary,
                  fontSize: 20,
                  fontWeight: 600,
                  textAnchor: "middle",
                  children: g.label ?? g.id
                }
              )
            ] }, g.id);
          }
          const slotH = plotH / Math.max(1, resolvedGroups.length);
          const cy = padTop + slotH * (idx + 0.5);
          const boxH = Math.min(68, slotH * 0.48);
          const capH = boxH * 0.56;
          const boxLeft = Math.min(animQ1, animQ3);
          const boxWidth = Math.max(2, Math.abs(animQ3 - animQ1));
          return /* @__PURE__ */ jsxs7("g", { opacity: groupOpacity, children: [
            /* @__PURE__ */ jsx7(
              "line",
              {
                x1: animMin,
                y1: cy,
                x2: animQ1,
                y2: cy,
                stroke: g.color,
                strokeWidth: 2.5,
                strokeDasharray: "6 4"
              }
            ),
            /* @__PURE__ */ jsx7(
              "line",
              {
                x1: animQ3,
                y1: cy,
                x2: animMax,
                y2: cy,
                stroke: g.color,
                strokeWidth: 2.5,
                strokeDasharray: "6 4"
              }
            ),
            /* @__PURE__ */ jsx7(
              "line",
              {
                x1: animMin,
                y1: cy - capH / 2,
                x2: animMin,
                y2: cy + capH / 2,
                stroke: g.color,
                strokeWidth: 3,
                strokeLinecap: "round"
              }
            ),
            /* @__PURE__ */ jsx7(
              "line",
              {
                x1: animMax,
                y1: cy - capH / 2,
                x2: animMax,
                y2: cy + capH / 2,
                stroke: g.color,
                strokeWidth: 3,
                strokeLinecap: "round"
              }
            ),
            /* @__PURE__ */ jsx7(
              "rect",
              {
                x: boxLeft,
                y: cy - boxH / 2,
                width: boxWidth,
                height: boxH,
                rx: 6,
                fill: g.color,
                fillOpacity: 0.24,
                stroke: g.color,
                strokeWidth: 3
              }
            ),
            /* @__PURE__ */ jsx7(
              "line",
              {
                x1: pMed,
                y1: cy - boxH / 2,
                x2: pMed,
                y2: cy + boxH / 2,
                stroke: theme.colors.textPrimary,
                strokeWidth: 4,
                opacity: Math.min(1, boxProgress * 2)
              }
            ),
            showMean && /* @__PURE__ */ jsx7(
              "polygon",
              {
                points: `${pMean},${cy - 7} ${pMean + 7},${cy} ${pMean},${cy + 7} ${pMean - 7},${cy}`,
                fill: theme.colors.warning,
                stroke: theme.colors.background,
                strokeWidth: 1.5,
                opacity: whiskerProgress
              }
            ),
            showOutliers && s.outliers.map((ov, oIdx) => /* @__PURE__ */ jsx7(
              "circle",
              {
                cx: toValPos(ov),
                cy,
                r: 5.5,
                fill: theme.colors.background,
                stroke: theme.colors.danger,
                strokeWidth: 2.5,
                opacity: whiskerProgress
              },
              `${g.id}-hout-${oIdx}`
            )),
            showAnnotations && /* @__PURE__ */ jsx7("g", { opacity: Math.min(1, whiskerProgress * 1.4), children: /* @__PURE__ */ jsx7(
              SvgLatex2,
              {
                latex: `M_e=${formatStat(s.median, decimalPlaces)},\\;\\Delta_Q=${formatStat(s.iqr, decimalPlaces)}`,
                x: pMed,
                y: cy - boxH / 2 - 16,
                fontSize: 15,
                anchor: "center",
                color: theme.colors.textPrimary
              }
            ) }),
            g.labelLatex ? /* @__PURE__ */ jsx7(
              SvgLatex2,
              {
                latex: g.labelLatex,
                x: padLeft - 16,
                y: cy,
                fontSize: 20,
                anchor: "end",
                color: theme.colors.textPrimary
              }
            ) : /* @__PURE__ */ jsx7(
              "text",
              {
                x: padLeft - 16,
                y: cy + 6,
                fill: theme.colors.textPrimary,
                fontSize: 20,
                fontWeight: 600,
                textAnchor: "end",
                children: g.label ?? g.id
              }
            )
          ] }, g.id);
        }),
        valueLabelLatex ? orientation === "vertical" ? /* @__PURE__ */ jsx7(
          SvgLatex2,
          {
            latex: valueLabelLatex,
            x: 26,
            y: padTop + plotH / 2,
            fontSize: 20,
            color: theme.colors.textSecondary,
            rotation: -90
          }
        ) : /* @__PURE__ */ jsx7(
          SvgLatex2,
          {
            latex: valueLabelLatex,
            x: padLeft + plotW / 2,
            y: height - 22,
            fontSize: 20,
            color: theme.colors.textSecondary
          }
        ) : valueLabel && (orientation === "vertical" ? /* @__PURE__ */ jsx7(
          "text",
          {
            x: 26,
            y: padTop + plotH / 2,
            fill: theme.colors.textSecondary,
            fontSize: 20,
            fontWeight: 600,
            textAnchor: "middle",
            transform: `rotate(-90 26 ${padTop + plotH / 2})`,
            children: valueLabel
          }
        ) : /* @__PURE__ */ jsx7(
          "text",
          {
            x: padLeft + plotW / 2,
            y: height - 18,
            fill: theme.colors.textSecondary,
            fontSize: 20,
            fontWeight: 600,
            textAnchor: "middle",
            children: valueLabel
          }
        ))
      ]
    }
  );
};

// src/libs/charts/ScatterRegressionChart.tsx
import { useMemo as useMemo4 } from "react";
import { interpolate as interpolate4, spring as spring4 } from "remotion";
import {
  computeLinearRegression,
  computePolylineLength as computePolylineLength3,
  computeQuadraticRegression,
  mapDomainToSvg as mapDomainToSvg5,
  niceTickValues as niceTickValues3,
  sampleCurveSegments,
  SvgLatex as SvgLatex3,
  useSafeFrame as useSafeFrame6,
  useSafeVideoConfig as useSafeVideoConfig4,
  useVideoTheme as useVideoTheme8
} from "@lib/core";
import { jsx as jsx8, jsxs as jsxs8 } from "react/jsx-runtime";
var fmtCoeff = (v, decimals) => {
  if (!Number.isFinite(v)) return "0";
  const rounded = Number(v.toFixed(decimals));
  return String(rounded);
};
var fmtSignedTerm = (v, decimals) => {
  const absVal = Math.abs(Number(v.toFixed(decimals)));
  return v >= 0 ? `+ ${absVal}` : `- ${absVal}`;
};
var fitRegression = (pts, type, decimals) => {
  if (type === "none" || pts.length < 2) {
    return null;
  }
  if (type === "linear") {
    const res = computeLinearRegression(pts);
    const signIntercept = fmtSignedTerm(res.intercept, decimals);
    return {
      type,
      predict: (x) => res.slope * x + res.intercept,
      r2: res.r2,
      rmse: res.rmse,
      equationLatex: `\\hat{y} = ${fmtCoeff(res.slope, decimals)}x ${signIntercept}`
    };
  }
  if (type === "quadratic") {
    const res = computeQuadraticRegression(pts);
    return {
      type,
      predict: (x) => res.a * x * x + res.b * x + res.c,
      r2: res.r2,
      rmse: res.rmse,
      equationLatex: `\\hat{y} = ${fmtCoeff(res.a, decimals)}x^2 ${fmtSignedTerm(res.b, decimals)}x ${fmtSignedTerm(res.c, decimals)}`
    };
  }
  const posPts = pts.filter((p) => p.y > 0);
  if (posPts.length < 2) {
    const res = computeLinearRegression(pts);
    return {
      type: "linear",
      predict: (x) => res.slope * x + res.intercept,
      r2: res.r2,
      rmse: res.rmse,
      equationLatex: `\\hat{y} = ${fmtCoeff(res.slope, decimals)}x ${fmtSignedTerm(res.intercept, decimals)}`
    };
  }
  const logPts = posPts.map((p) => ({ x: p.x, y: Math.log(p.y) }));
  const lin = computeLinearRegression(logPts);
  const a = Math.exp(lin.intercept);
  const b = lin.slope;
  const meanY = posPts.reduce((acc, p) => acc + p.y, 0) / posPts.length;
  let sse = 0;
  let syy = 0;
  for (const p of posPts) {
    const pred = a * Math.exp(b * p.x);
    sse += (p.y - pred) * (p.y - pred);
    syy += (p.y - meanY) * (p.y - meanY);
  }
  const r2 = Math.abs(syy) > 1e-12 ? Math.max(0, Math.min(1, 1 - sse / syy)) : 1;
  const rmse = Math.sqrt(sse / Math.max(1, posPts.length - 2));
  return {
    type: "exponential",
    predict: (x) => a * Math.exp(b * x),
    r2,
    rmse,
    equationLatex: `\\hat{y} = ${fmtCoeff(a, decimals)}e^{${fmtCoeff(b, decimals)}x}`
  };
};
var formatTick = (val) => {
  if (!Number.isFinite(val)) return "0";
  const rounded = Number(val.toPrecision(6));
  if (Math.abs(rounded) < 1e-9) return "0";
  return String(Number(rounded.toFixed(3)));
};
var ScatterRegressionChart = ({
  points,
  series,
  regression = "linear",
  xDomain,
  yDomain,
  title,
  xLabel,
  xLabelLatex,
  yLabel,
  yLabelLatex,
  showEquation = true,
  showR2 = true,
  showResiduals = false,
  showConfidenceBand = false,
  showLegend = true,
  decimalPlaces = 2,
  width = 1080,
  height = 660,
  delayFrames = 0,
  staggerFrames,
  pointStaggerFrames = 3,
  durationFrames,
  regressionDuration = 30,
  ariaLabel = "Experimental scatter and regression chart",
  style
}) => {
  const resolvedStagger = staggerFrames ?? pointStaggerFrames;
  const resolvedDuration = durationFrames ?? regressionDuration;
  const theme = useVideoTheme8();
  const frame = useSafeFrame6();
  const { fps } = useSafeVideoConfig4();
  const resolvedSeries = useMemo4(() => {
    const palette = [
      theme.colors.accent,
      theme.colors.warning,
      theme.colors.success,
      theme.colors.seriesPalette[1] ?? theme.colors.danger
    ];
    if (series && series.length > 0) {
      return series.map((s, idx) => ({
        ...s,
        color: s.color ?? palette[idx % palette.length],
        regression: s.regression ?? regression,
        showResiduals: s.showResiduals ?? showResiduals,
        showConfidenceBand: s.showConfidenceBand ?? showConfidenceBand
      }));
    }
    return [
      {
        id: "default",
        label: "S\u1ED1 li\u1EC7u \u0111o",
        color: theme.colors.accent,
        points: points ?? [],
        regression,
        showResiduals,
        showConfidenceBand
      }
    ];
  }, [series, points, regression, showResiduals, showConfidenceBand, theme.colors]);
  const allPoints = useMemo4(
    () => resolvedSeries.flatMap((s) => s.points),
    [resolvedSeries]
  );
  const resolvedXDomain = useMemo4(() => {
    if (xDomain) return xDomain;
    if (allPoints.length === 0) return [0, 10];
    const xs = allPoints.flatMap((p) => [p.x - (p.xErr ?? 0), p.x + (p.xErr ?? 0)]);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const pad = Math.max(1e-3, (maxX - minX) * 0.12);
    return [minX - pad, maxX + pad];
  }, [xDomain, allPoints]);
  const resolvedYDomain = useMemo4(() => {
    if (yDomain) return yDomain;
    if (allPoints.length === 0) return [0, 10];
    const ys = allPoints.flatMap((p) => [p.y - (p.yErr ?? 0), p.y + (p.yErr ?? 0)]);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    const pad = Math.max(1e-3, (maxY - minY) * 0.16);
    return [minY - pad, maxY + pad];
  }, [yDomain, allPoints]);
  const hasTitle = Boolean(title);
  const displayLegend = showLegend && resolvedSeries.length > 1;
  const padLeft = yLabel || yLabelLatex ? 102 : 84;
  const padRight = 48;
  const padTop = (hasTitle ? 48 : 16) + (displayLegend ? 38 : 18);
  const padBottom = xLabel || xLabelLatex ? 94 : 70;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const toSvgX = (x) => mapDomainToSvg5(x, resolvedXDomain, [padLeft, padLeft + plotW]);
  const toSvgY = (y) => mapDomainToSvg5(y, resolvedYDomain, [padTop + plotH, padTop]);
  const xTicks = useMemo4(() => niceTickValues3(resolvedXDomain, 6), [resolvedXDomain]);
  const yTicks = useMemo4(() => niceTickValues3(resolvedYDomain, 5), [resolvedYDomain]);
  const preparedSeries = useMemo4(() => {
    return resolvedSeries.map((s) => {
      const regType = s.regression ?? "none";
      const fit = fitRegression(s.points, regType, decimalPlaces);
      let curveSegments = [];
      let totalCurveLen = 0;
      let bandPoints = "";
      if (fit && s.points.length >= 2) {
        const xs = s.points.map((p) => p.x);
        const span = resolvedXDomain[1] - resolvedXDomain[0];
        const minFitX = Math.max(resolvedXDomain[0], Math.min(...xs) - span * 0.04);
        const maxFitX = Math.min(resolvedXDomain[1], Math.max(...xs) + span * 0.04);
        curveSegments = sampleCurveSegments(
          fit.predict,
          minFitX,
          maxFitX,
          90,
          resolvedYDomain,
          toSvgX,
          toSvgY
        );
        totalCurveLen = curveSegments.reduce(
          (acc, seg) => acc + computePolylineLength3(seg),
          0
        );
        if (s.showConfidenceBand && fit.rmse > 0) {
          const upper = [];
          const lower = [];
          const bandSteps = 32;
          for (let i = 0; i <= bandSteps; i++) {
            const xVal = minFitX + (maxFitX - minFitX) * i / bandSteps;
            const yPred = fit.predict(xVal);
            const sx = toSvgX(xVal);
            const syUp = Math.max(padTop, Math.min(padTop + plotH, toSvgY(yPred + fit.rmse)));
            const syLo = Math.max(padTop, Math.min(padTop + plotH, toSvgY(yPred - fit.rmse)));
            upper.push(`${sx.toFixed(1)},${syUp.toFixed(1)}`);
            lower.unshift(`${sx.toFixed(1)},${syLo.toFixed(1)}`);
          }
          bandPoints = [...upper, ...lower].join(" ");
        }
      }
      return {
        ...s,
        fit,
        curveSegments,
        totalCurveLen,
        bandPoints
      };
    });
  }, [resolvedSeries, resolvedXDomain, resolvedYDomain, decimalPlaces, width, height, padTop, padLeft, padRight, padBottom]);
  const maxPointsInSeries = Math.max(0, ...resolvedSeries.map((s) => s.points.length));
  const regStartFrame = delayFrames + maxPointsInSeries * resolvedStagger + 6;
  const regProgress = resolvedDuration > 0 ? interpolate4(frame - regStartFrame, [0, resolvedDuration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : frame >= regStartFrame ? 1 : 0;
  const badgeFits = preparedSeries.filter((s) => s.fit && (showEquation || showR2));
  return /* @__PURE__ */ jsxs8(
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
        title && /* @__PURE__ */ jsx8(
          "text",
          {
            x: width / 2,
            y: 34,
            fill: theme.colors.textPrimary,
            fontSize: 26,
            fontWeight: 700,
            textAnchor: "middle",
            children: title
          }
        ),
        displayLegend && /* @__PURE__ */ jsx8("g", { transform: `translate(${padLeft}, ${hasTitle ? 54 : 18})`, children: resolvedSeries.map((s, idx) => /* @__PURE__ */ jsxs8("g", { transform: `translate(${idx * 220}, 0)`, children: [
          /* @__PURE__ */ jsx8("circle", { cx: 8, cy: 12, r: 6, fill: s.color }),
          /* @__PURE__ */ jsx8("text", { x: 22, y: 18, fill: theme.colors.textPrimary, fontSize: 18, fontWeight: 600, children: s.label })
        ] }, `sleg-${s.id}`)) }),
        yTicks.map((tv) => {
          const y = toSvgY(tv);
          if (y < padTop || y > padTop + plotH) return null;
          return /* @__PURE__ */ jsxs8("g", { children: [
            /* @__PURE__ */ jsx8(
              "line",
              {
                x1: padLeft,
                y1: y,
                x2: padLeft + plotW,
                y2: y,
                stroke: theme.colors.grid,
                strokeWidth: 1.5
              }
            ),
            /* @__PURE__ */ jsx8(
              "text",
              {
                x: padLeft - 12,
                y: y + 6,
                fill: theme.colors.textMuted,
                fontSize: 18,
                textAnchor: "end",
                style: { fontVariantNumeric: "tabular-nums" },
                children: formatTick(tv)
              }
            )
          ] }, `sy-${tv}`);
        }),
        xTicks.map((tv) => {
          const x = toSvgX(tv);
          if (x < padLeft || x > padLeft + plotW) return null;
          return /* @__PURE__ */ jsxs8("g", { children: [
            /* @__PURE__ */ jsx8(
              "line",
              {
                x1: x,
                y1: padTop,
                x2: x,
                y2: padTop + plotH,
                stroke: theme.colors.grid,
                strokeWidth: 1.5
              }
            ),
            /* @__PURE__ */ jsx8(
              "text",
              {
                x,
                y: padTop + plotH + 28,
                fill: theme.colors.textMuted,
                fontSize: 18,
                textAnchor: "middle",
                style: { fontVariantNumeric: "tabular-nums" },
                children: formatTick(tv)
              }
            )
          ] }, `sx-${tv}`);
        }),
        /* @__PURE__ */ jsx8(
          "line",
          {
            x1: padLeft,
            y1: padTop,
            x2: padLeft,
            y2: padTop + plotH,
            stroke: theme.colors.axis,
            strokeWidth: 2.5
          }
        ),
        /* @__PURE__ */ jsx8(
          "line",
          {
            x1: padLeft,
            y1: padTop + plotH,
            x2: padLeft + plotW,
            y2: padTop + plotH,
            stroke: theme.colors.axis,
            strokeWidth: 2.5
          }
        ),
        preparedSeries.map((s) => /* @__PURE__ */ jsxs8("g", { children: [
          s.bandPoints && /* @__PURE__ */ jsx8(
            "polygon",
            {
              points: s.bandPoints,
              fill: s.color,
              fillOpacity: 0.14 * regProgress
            }
          ),
          s.showResiduals && s.fit && s.points.map((pt, pIdx) => {
            const px = toSvgX(pt.x);
            const py = toSvgY(pt.y);
            const pyHat = toSvgY(s.fit.predict(pt.x));
            return /* @__PURE__ */ jsx8(
              "line",
              {
                x1: px,
                y1: py,
                x2: px,
                y2: pyHat,
                stroke: theme.colors.danger,
                strokeWidth: 1.8,
                strokeDasharray: "4 3",
                opacity: regProgress * 0.8
              },
              `res-${s.id}-${pIdx}`
            );
          }),
          s.curveSegments.map((seg, segIdx) => {
            const d = seg.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");
            const len = computePolylineLength3(seg) || 1;
            return /* @__PURE__ */ jsx8(
              "path",
              {
                d,
                fill: "none",
                stroke: s.color,
                strokeWidth: 3.5,
                strokeLinecap: "round",
                strokeDasharray: len,
                strokeDashoffset: len * (1 - regProgress)
              },
              `rc-${s.id}-${segIdx}`
            );
          })
        ] }, `reg-${s.id}`)),
        resolvedSeries.map(
          (s) => s.points.map((pt, pIdx) => {
            const localFrame = Math.max(0, frame - delayFrames - pIdx * resolvedStagger);
            const pop = Math.max(
              0,
              spring4({
                frame: localFrame,
                fps,
                config: { damping: 16, stiffness: 150 }
              })
            );
            const sx = toSvgX(pt.x);
            const sy = toSvgY(pt.y);
            const ptColor = pt.color ?? s.color ?? theme.colors.accent;
            const r = (pt.radius ?? 6.5) * Math.min(1, pop);
            const xErrPx = pt.xErr ? Math.abs(toSvgX(pt.x + pt.xErr) - sx) : 0;
            const yErrPx = pt.yErr ? Math.abs(toSvgY(pt.y + pt.yErr) - sy) : 0;
            return /* @__PURE__ */ jsxs8("g", { opacity: Math.min(1, pop * 1.4), children: [
              xErrPx > 0 && /* @__PURE__ */ jsxs8("g", { stroke: ptColor, strokeWidth: 2, strokeOpacity: 0.75, children: [
                /* @__PURE__ */ jsx8("line", { x1: sx - xErrPx * pop, y1: sy, x2: sx + xErrPx * pop, y2: sy }),
                /* @__PURE__ */ jsx8("line", { x1: sx - xErrPx * pop, y1: sy - 5, x2: sx - xErrPx * pop, y2: sy + 5 }),
                /* @__PURE__ */ jsx8("line", { x1: sx + xErrPx * pop, y1: sy - 5, x2: sx + xErrPx * pop, y2: sy + 5 })
              ] }),
              yErrPx > 0 && /* @__PURE__ */ jsxs8("g", { stroke: ptColor, strokeWidth: 2, strokeOpacity: 0.75, children: [
                /* @__PURE__ */ jsx8("line", { x1: sx, y1: sy - yErrPx * pop, x2: sx, y2: sy + yErrPx * pop }),
                /* @__PURE__ */ jsx8("line", { x1: sx - 5, y1: sy - yErrPx * pop, x2: sx + 5, y2: sy - yErrPx * pop }),
                /* @__PURE__ */ jsx8("line", { x1: sx - 5, y1: sy + yErrPx * pop, x2: sx + 5, y2: sy + yErrPx * pop })
              ] }),
              /* @__PURE__ */ jsx8(
                "circle",
                {
                  cx: sx,
                  cy: sy,
                  r,
                  fill: ptColor,
                  stroke: theme.colors.background,
                  strokeWidth: 2
                }
              ),
              pt.labelLatex ? /* @__PURE__ */ jsx8(
                SvgLatex3,
                {
                  latex: pt.labelLatex,
                  x: sx + 10,
                  y: sy - 14,
                  fontSize: 16,
                  anchor: "start",
                  color: theme.colors.textPrimary,
                  halo: true
                }
              ) : pt.label && /* @__PURE__ */ jsx8(
                "text",
                {
                  x: sx + 10,
                  y: sy - 10,
                  fill: theme.colors.textPrimary,
                  fontSize: 16,
                  fontWeight: 600,
                  children: pt.label
                }
              )
            ] }, `pt-${s.id}-${pIdx}`);
          })
        ),
        badgeFits.length > 0 && /* @__PURE__ */ jsxs8("g", { opacity: Math.min(1, regProgress * 1.6), children: [
          /* @__PURE__ */ jsx8(
            "rect",
            {
              x: padLeft + 18,
              y: padTop + 14,
              width: 430,
              height: badgeFits.length * 38 + 16,
              rx: 10,
              fill: theme.colors.surfaceOverlay,
              stroke: theme.colors.border,
              strokeWidth: 1.5
            }
          ),
          badgeFits.map((s, idx) => {
            const fit = s.fit;
            const eqPart = showEquation ? fit.equationLatex : "";
            const r2Part = showR2 ? `R^2 = ${fit.r2.toFixed(4)}` : "";
            const latexStr = [eqPart, r2Part].filter(Boolean).join(",\\quad ");
            return /* @__PURE__ */ jsxs8("g", { children: [
              /* @__PURE__ */ jsx8(
                "circle",
                {
                  cx: padLeft + 36,
                  cy: padTop + 40 + idx * 38,
                  r: 5.5,
                  fill: s.color
                }
              ),
              /* @__PURE__ */ jsx8(
                SvgLatex3,
                {
                  latex: latexStr,
                  x: padLeft + 52,
                  y: padTop + 40 + idx * 38,
                  fontSize: 18,
                  anchor: "start",
                  boxWidth: 380,
                  color: theme.colors.textPrimary
                }
              )
            ] }, `eq-${s.id}`);
          })
        ] }),
        xLabelLatex ? /* @__PURE__ */ jsx8(
          SvgLatex3,
          {
            latex: xLabelLatex,
            x: padLeft + plotW / 2,
            y: height - 22,
            fontSize: 20,
            color: theme.colors.textSecondary
          }
        ) : xLabel && /* @__PURE__ */ jsx8(
          "text",
          {
            x: padLeft + plotW / 2,
            y: height - 16,
            fill: theme.colors.textSecondary,
            fontSize: 20,
            fontWeight: 600,
            textAnchor: "middle",
            children: xLabel
          }
        ),
        yLabelLatex ? /* @__PURE__ */ jsx8(
          SvgLatex3,
          {
            latex: yLabelLatex,
            x: 26,
            y: padTop + plotH / 2,
            fontSize: 20,
            color: theme.colors.textSecondary,
            rotation: -90
          }
        ) : yLabel && /* @__PURE__ */ jsx8(
          "text",
          {
            x: 26,
            y: padTop + plotH / 2,
            fill: theme.colors.textSecondary,
            fontSize: 20,
            fontWeight: 600,
            textAnchor: "middle",
            transform: `rotate(-90 26 ${padTop + plotH / 2})`,
            children: yLabel
          }
        )
      ]
    }
  );
};

// src/libs/charts/TraceTruthTable.tsx
import { Fade as Fade3, SpringSlide as SpringSlide3, toRgba, useSafeFrame as useSafeFrame7, useVideoTheme as useVideoTheme9 } from "@lib/core";
import { jsx as jsx9, jsxs as jsxs9 } from "react/jsx-runtime";
var TraceTruthTable = ({
  mode = "trace",
  title,
  subtitle,
  columnGroups,
  columns,
  rows,
  activeStep,
  framesPerStep = 22,
  delayFrames = 0,
  staggerFrames,
  rowStaggerFrames = 4,
  progressiveReveal,
  showStepColumn = mode === "trace",
  stepColumnLabel = "B\u01B0\u1EDBc",
  showLegend = mode === "trace",
  width = 1160,
  compact = false,
  ariaLabel,
  style
}) => {
  const theme = useVideoTheme9();
  const frame = useSafeFrame7();
  const resolvedStagger = staggerFrames ?? rowStaggerFrames;
  const resolvedAria = ariaLabel ?? (mode === "truth" ? "Logic truth table" : "Algorithm execution trace table");
  const isProgressive = progressiveReveal ?? mode === "trace";
  const totalRows = rows.length;
  const elapsed = Math.max(0, frame - delayFrames);
  const computedActiveStep = activeStep !== void 0 ? Math.max(-1, Math.min(totalRows - 1, activeStep)) : mode === "trace" && totalRows > 0 ? Math.min(totalRows - 1, Math.floor(elapsed / Math.max(1, framesPerStep))) : -1;
  const cellPad = compact ? "10px 14px" : "14px 18px";
  const fontSize = Math.round(theme.typography.bodySize * (compact ? 0.78 : 0.84));
  const getCellPalette = (state) => {
    if (state === "write") {
      return {
        bg: theme.mode === "dark" ? "rgba(56, 189, 248, 0.22)" : "rgba(2, 132, 199, 0.16)",
        border: theme.colors.accent,
        color: theme.colors.textPrimary
      };
    }
    if (state === "read") {
      return {
        bg: theme.mode === "dark" ? "rgba(251, 191, 36, 0.2)" : "rgba(217, 119, 6, 0.15)",
        border: theme.colors.warning,
        color: theme.colors.textPrimary
      };
    }
    if (state === "compare") {
      const compareColor = theme.colors.seriesPalette[1] ?? theme.colors.accent;
      return {
        bg: toRgba(compareColor, theme.mode === "dark" ? 0.22 : 0.14, theme.colors.accentSoft),
        border: compareColor,
        color: theme.colors.textPrimary
      };
    }
    if (state === "match") {
      return {
        bg: theme.mode === "dark" ? "rgba(52, 211, 153, 0.24)" : "rgba(5, 150, 105, 0.16)",
        border: theme.colors.success,
        color: theme.colors.textPrimary
      };
    }
    if (state === "muted") {
      return {
        bg: "transparent",
        border: "transparent",
        color: theme.colors.textMuted
      };
    }
    return null;
  };
  const activeRowNote = mode === "trace" && computedActiveStep >= 0 && rows[computedActiveStep]?.note ? rows[computedActiveStep].note : null;
  const getColumnWidthStyle = (colWidth) => colWidth !== void 0 ? { width: colWidth, flex: "0 0 auto" } : { flex: 1, minWidth: 0 };
  return /* @__PURE__ */ jsxs9(
    "div",
    {
      "aria-label": resolvedAria,
      style: {
        width,
        maxWidth: "100%",
        backgroundColor: theme.colors.surfaceOverlay,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: 14,
        overflow: "hidden",
        fontFamily: theme.typography.fontFamily,
        boxSizing: "border-box",
        ...style
      },
      children: [
        (title || subtitle || showLegend) && /* @__PURE__ */ jsxs9(
          "div",
          {
            style: {
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              padding: "16px 22px",
              backgroundColor: theme.colors.surfaceElevated,
              borderBottom: `1px solid ${theme.colors.border}`
            },
            children: [
              /* @__PURE__ */ jsxs9("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
                title && /* @__PURE__ */ jsx9(
                  "div",
                  {
                    style: {
                      fontSize: Math.round(theme.typography.bodySize * 0.92),
                      fontWeight: 700,
                      color: theme.colors.textPrimary
                    },
                    children: title
                  }
                ),
                subtitle && /* @__PURE__ */ jsx9(
                  "div",
                  {
                    style: {
                      fontSize: Math.round(theme.typography.bodySize * 0.72),
                      color: theme.colors.textSecondary
                    },
                    children: subtitle
                  }
                )
              ] }),
              showLegend && /* @__PURE__ */ jsx9("div", { style: { display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }, children: [
                { state: "read", label: "\u0110\u1ECDc (Read)" },
                { state: "write", label: "Ghi (Write)" },
                { state: "compare", label: "So s\xE1nh" },
                { state: "match", label: "K\u1EBFt qu\u1EA3" }
              ].map((item) => {
                const pal = getCellPalette(item.state);
                return /* @__PURE__ */ jsxs9(
                  "div",
                  {
                    style: { display: "flex", alignItems: "center", gap: 8, fontSize: 16 },
                    children: [
                      /* @__PURE__ */ jsx9(
                        "span",
                        {
                          style: {
                            display: "inline-block",
                            width: 14,
                            height: 14,
                            borderRadius: 4,
                            backgroundColor: pal.bg,
                            border: `2px solid ${pal.border}`
                          }
                        }
                      ),
                      /* @__PURE__ */ jsx9("span", { style: { color: theme.colors.textSecondary, fontWeight: 600 }, children: item.label })
                    ]
                  },
                  item.state
                );
              }) })
            ]
          }
        ),
        columnGroups && columnGroups.length > 0 && /* @__PURE__ */ jsxs9(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "row",
              backgroundColor: theme.colors.surfaceElevated,
              borderBottom: `1px solid ${theme.colors.border}`
            },
            children: [
              showStepColumn && /* @__PURE__ */ jsx9(
                "div",
                {
                  style: {
                    width: 112,
                    flex: "0 0 auto",
                    padding: "10px 14px",
                    borderRight: `1px solid ${theme.colors.border}`,
                    boxSizing: "border-box"
                  }
                }
              ),
              columnGroups.map((grp, gIdx) => {
                const grpAccent = grp.accent === "input" ? theme.colors.accent : grp.accent === "output" ? theme.colors.success : theme.colors.textSecondary;
                return /* @__PURE__ */ jsx9(
                  "div",
                  {
                    style: {
                      flex: grp.colSpan,
                      padding: "10px 14px",
                      textAlign: "center",
                      fontSize: Math.round(fontSize * 0.88),
                      fontWeight: 700,
                      letterSpacing: "0.03em",
                      color: grpAccent,
                      borderRight: gIdx < columnGroups.length - 1 ? `1px solid ${theme.colors.border}` : "none",
                      boxSizing: "border-box"
                    },
                    children: grp.label
                  },
                  `cgrp-${gIdx}`
                );
              })
            ]
          }
        ),
        /* @__PURE__ */ jsx9(Fade3, { delayFrames, inFrames: 10, children: /* @__PURE__ */ jsxs9(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: theme.colors.surfaceElevated,
              borderBottom: `2px solid ${theme.colors.border}`
            },
            children: [
              showStepColumn && /* @__PURE__ */ jsx9(
                "div",
                {
                  style: {
                    width: 112,
                    flex: "0 0 auto",
                    padding: cellPad,
                    fontSize,
                    fontWeight: 700,
                    color: theme.colors.textMuted,
                    borderRight: `1px solid ${theme.colors.borderSubtle}`,
                    boxSizing: "border-box"
                  },
                  children: stepColumnLabel
                }
              ),
              columns.map((col, cIdx) => {
                const prevCol = cIdx > 0 ? columns[cIdx - 1] : null;
                const isOutputBoundary = mode === "truth" && prevCol?.role === "input" && col.role === "output";
                const roleColor = col.role === "output" ? theme.colors.success : col.role === "pointer" ? theme.colors.warning : theme.colors.textPrimary;
                return /* @__PURE__ */ jsx9(
                  "div",
                  {
                    style: {
                      ...getColumnWidthStyle(col.width),
                      padding: cellPad,
                      textAlign: col.align ?? (mode === "truth" ? "center" : "center"),
                      fontSize,
                      fontWeight: 700,
                      color: roleColor,
                      fontFamily: col.role === "pointer" ? theme.typography.monoFamily : theme.typography.fontFamily,
                      borderLeft: isOutputBoundary ? `2px solid ${theme.colors.border}` : cIdx > 0 ? `1px solid ${theme.colors.borderSubtle}` : "none",
                      boxSizing: "border-box"
                    },
                    children: col.label
                  },
                  col.key
                );
              })
            ]
          }
        ) }),
        /* @__PURE__ */ jsx9("div", { children: rows.map((row, rIdx) => {
          const stepDelay = mode === "trace" && isProgressive ? delayFrames + rIdx * (activeStep !== void 0 ? resolvedStagger : framesPerStep) : delayFrames + 4 + rIdx * resolvedStagger;
          const isVisible = frame >= stepDelay || !isProgressive;
          const isActiveStep = mode === "trace" && computedActiveStep === rIdx;
          const rowBg = row.rowState === "match" ? theme.mode === "dark" ? "rgba(52, 211, 153, 0.14)" : "rgba(5, 150, 105, 0.10)" : row.rowState === "error" ? theme.mode === "dark" ? "rgba(248, 113, 113, 0.14)" : "rgba(220, 38, 38, 0.10)" : isActiveStep || row.rowState === "highlight" ? theme.colors.accentSoft : rIdx % 2 === 1 ? theme.mode === "dark" ? "rgba(255,255,255,0.02)" : "rgba(15,23,42,0.02)" : "transparent";
          return /* @__PURE__ */ jsx9(
            Fade3,
            {
              delayFrames: isProgressive ? stepDelay : delayFrames + 4 + rIdx * resolvedStagger,
              inFrames: 10,
              children: /* @__PURE__ */ jsx9(
                SpringSlide3,
                {
                  delayFrames: isProgressive ? stepDelay : delayFrames + 4 + rIdx * resolvedStagger,
                  fromY: 10,
                  damping: 20,
                  stiffness: 140,
                  children: /* @__PURE__ */ jsxs9(
                    "div",
                    {
                      style: {
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "stretch",
                        backgroundColor: rowBg,
                        opacity: isVisible ? 1 : 0,
                        borderBottom: rIdx < rows.length - 1 ? `1px solid ${theme.colors.borderSubtle}` : "none",
                        borderLeft: isActiveStep ? `4px solid ${theme.colors.accent}` : "4px solid transparent"
                      },
                      children: [
                        showStepColumn && /* @__PURE__ */ jsx9(
                          "div",
                          {
                            style: {
                              width: 108,
                              flex: "0 0 auto",
                              padding: cellPad,
                              fontSize: Math.round(fontSize * 0.92),
                              fontWeight: isActiveStep ? 700 : 600,
                              color: isActiveStep ? theme.colors.accent : theme.colors.textMuted,
                              borderRight: `1px solid ${theme.colors.borderSubtle}`,
                              fontVariantNumeric: "tabular-nums",
                              display: "flex",
                              alignItems: "center",
                              boxSizing: "border-box"
                            },
                            children: row.stepLabel ?? `#${rIdx + 1}`
                          }
                        ),
                        columns.map((col, cIdx) => {
                          const prevCol = cIdx > 0 ? columns[cIdx - 1] : null;
                          const isOutputBoundary = mode === "truth" && prevCol?.role === "input" && col.role === "output";
                          const cellState = row.cellStates?.[col.key];
                          const cellPalette = getCellPalette(cellState);
                          return /* @__PURE__ */ jsx9(
                            "div",
                            {
                              style: {
                                ...getColumnWidthStyle(col.width),
                                padding: cellPad,
                                textAlign: col.align ?? "center",
                                fontSize,
                                fontWeight: cellPalette || isActiveStep || col.role === "output" ? 600 : 400,
                                fontFamily: col.role === "pointer" || col.role === "state" ? theme.typography.monoFamily : theme.typography.fontFamily,
                                fontVariantNumeric: "tabular-nums",
                                color: cellPalette ? cellPalette.color : isActiveStep ? theme.colors.textPrimary : theme.colors.textSecondary,
                                backgroundColor: cellPalette ? cellPalette.bg : "transparent",
                                boxShadow: cellPalette ? `inset 0 0 0 2px ${cellPalette.border}` : void 0,
                                borderLeft: isOutputBoundary ? `2px solid ${theme.colors.border}` : cIdx > 0 ? `1px solid ${theme.colors.borderSubtle}` : "none",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: col.align === "left" ? "flex-start" : col.align === "right" ? "flex-end" : "center",
                                wordBreak: "break-word",
                                boxSizing: "border-box"
                              },
                              children: row.values[col.key]
                            },
                            `tc-${rIdx}-${col.key}`
                          );
                        })
                      ]
                    }
                  )
                }
              )
            },
            `tr-${rIdx}`
          );
        }) }),
        activeRowNote && /* @__PURE__ */ jsxs9(
          "div",
          {
            style: {
              padding: "12px 22px",
              backgroundColor: theme.colors.surfaceElevated,
              borderTop: `1px solid ${theme.colors.border}`,
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: Math.round(fontSize * 0.9),
              color: theme.colors.textPrimary
            },
            children: [
              /* @__PURE__ */ jsx9(
                "span",
                {
                  style: {
                    padding: "3px 10px",
                    borderRadius: 6,
                    backgroundColor: theme.colors.accentSoft,
                    color: theme.colors.accent,
                    fontWeight: 700,
                    fontSize: Math.round(fontSize * 0.8),
                    fontVariantNumeric: "tabular-nums"
                  },
                  children: rows[computedActiveStep]?.stepLabel ?? `B\u01B0\u1EDBc ${computedActiveStep + 1}`
                }
              ),
              /* @__PURE__ */ jsx9("div", { style: { color: theme.colors.textSecondary }, children: activeRowNote })
            ]
          }
        )
      ]
    }
  );
};

// src/libs/charts/HeatmapMatrix.tsx
import { useMemo as useMemo5 } from "react";
import { spring as spring5 } from "remotion";
import {
  isBrightColor,
  lerpRgbColor,
  SvgLatex as SvgLatex4,
  useSafeFrame as useSafeFrame8,
  useSafeVideoConfig as useSafeVideoConfig5,
  useSvgId,
  useVideoTheme as useVideoTheme10
} from "@lib/core";
import { jsx as jsx10, jsxs as jsxs10 } from "react/jsx-runtime";
var normalizeAxisItem = (item) => typeof item === "string" ? { label: item } : item;
var formatCellNumber = (v, decimals) => {
  if (!Number.isFinite(v)) return "\u2014";
  if (decimals !== void 0) return v.toFixed(decimals);
  return Number.isInteger(v) ? String(v) : String(Number(v.toFixed(2)));
};
var HeatmapMatrix = ({
  values,
  rowLabels,
  colLabels,
  colorScale = "sequential",
  minValue,
  maxValue,
  title,
  xAxisTitle,
  yAxisTitle,
  showValues = true,
  showColorbar = true,
  decimalPlaces,
  unit = "",
  nullLabel = "\u2014",
  highlightCells,
  width = 1040,
  height = 660,
  staggerFrames = 2,
  delayFrames = 0,
  ariaLabel = "2D heatmap and confusion matrix",
  style
}) => {
  const theme = useVideoTheme10();
  const frame = useSafeFrame8();
  const { fps } = useSafeVideoConfig5();
  const numRows = Math.max(1, rowLabels.length, values.length);
  const numCols = Math.max(1, colLabels.length, ...values.map((r) => r.length));
  const { resolvedMin, resolvedMax, resolvedDecimals } = useMemo5(() => {
    const nums = [];
    for (const row of values) {
      for (const v of row) {
        if (v !== null && Number.isFinite(v)) nums.push(v);
      }
    }
    const rawMin = nums.length > 0 ? Math.min(...nums) : 0;
    const rawMax = nums.length > 0 ? Math.max(...nums) : 1;
    const hasDecimal = nums.some((v) => !Number.isInteger(v));
    if (colorScale === "diverging" && minValue === void 0 && maxValue === void 0) {
      const absMax = Math.max(1e-6, Math.abs(rawMin), Math.abs(rawMax));
      return {
        resolvedMin: -absMax,
        resolvedMax: absMax,
        resolvedDecimals: decimalPlaces ?? (hasDecimal ? 2 : 0)
      };
    }
    const rMin = minValue ?? (colorScale === "confusion" || rawMin >= 0 ? Math.min(0, rawMin) : rawMin);
    const rMax = maxValue ?? (rawMax > rMin ? rawMax : rMin + 1);
    return {
      resolvedMin: rMin,
      resolvedMax: rMax,
      resolvedDecimals: decimalPlaces ?? (hasDecimal ? 2 : 0)
    };
  }, [values, colorScale, minValue, maxValue, decimalPlaces]);
  const palette = useMemo5(() => {
    const baseSurface = theme.colors.surfaceElevated;
    if (typeof colorScale === "object") {
      return {
        low: colorScale.lowColor,
        mid: colorScale.midColor ?? baseSurface,
        high: colorScale.highColor
      };
    }
    if (colorScale === "diverging") {
      return {
        low: theme.colors.danger,
        mid: baseSurface,
        high: theme.colors.accent
      };
    }
    if (colorScale === "confusion") {
      return {
        low: baseSurface,
        mid: baseSurface,
        high: theme.colors.success,
        offDiagHigh: theme.colors.danger
      };
    }
    return {
      low: baseSurface,
      mid: baseSurface,
      high: theme.colors.accent
    };
  }, [colorScale, theme.colors]);
  const getCellFill = (val, r, c) => {
    if (val === null || !Number.isFinite(val)) {
      return theme.mode === "dark" ? theme.colors.background : theme.colors.grid;
    }
    if (colorScale === "confusion") {
      const norm = (val - resolvedMin) / Math.max(1e-6, resolvedMax - resolvedMin);
      const t2 = Math.max(0.08, Math.min(1, norm));
      return r === c ? lerpRgbColor(palette.low, palette.high, t2) : lerpRgbColor(palette.low, palette.offDiagHigh ?? theme.colors.danger, norm * 0.85);
    }
    if (colorScale === "diverging" || typeof colorScale === "object" && colorScale.midColor) {
      const mid = (resolvedMin + resolvedMax) / 2;
      if (val >= mid) {
        const t3 = (val - mid) / Math.max(1e-6, resolvedMax - mid);
        return lerpRgbColor(palette.mid, palette.high, t3);
      }
      const t2 = (mid - val) / Math.max(1e-6, mid - resolvedMin);
      return lerpRgbColor(palette.mid, palette.low, t2);
    }
    const t = (val - resolvedMin) / Math.max(1e-6, resolvedMax - resolvedMin);
    return lerpRgbColor(palette.low, palette.high, t);
  };
  const hasTitle = Boolean(title);
  const padTop = (hasTitle ? 60 : 28) + (xAxisTitle ? 38 : 10) + 46;
  const padLeft = (yAxisTitle ? 56 : 24) + 132;
  const padRight = showColorbar ? 108 : 36;
  const padBottom = 34;
  const gridW = Math.max(120, width - padLeft - padRight);
  const gridH = Math.max(120, height - padTop - padBottom);
  const cellW = gridW / numCols;
  const cellH = gridH / numRows;
  const parsedRows = rowLabels.map(normalizeAxisItem);
  const parsedCols = colLabels.map(normalizeAxisItem);
  const gradId = useSvgId("hm-grad");
  return /* @__PURE__ */ jsxs10(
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
        /* @__PURE__ */ jsx10("defs", { children: /* @__PURE__ */ jsxs10("linearGradient", { id: gradId, x1: "0", y1: "1", x2: "0", y2: "0", children: [
          /* @__PURE__ */ jsx10("stop", { offset: "0%", stopColor: palette.low }),
          (colorScale === "diverging" || typeof colorScale === "object" && colorScale.midColor) && /* @__PURE__ */ jsx10("stop", { offset: "50%", stopColor: palette.mid }),
          /* @__PURE__ */ jsx10("stop", { offset: "100%", stopColor: palette.high })
        ] }) }),
        title && /* @__PURE__ */ jsx10(
          "text",
          {
            x: width / 2,
            y: 36,
            fill: theme.colors.textPrimary,
            fontSize: 26,
            fontWeight: 700,
            textAnchor: "middle",
            children: title
          }
        ),
        xAxisTitle && /* @__PURE__ */ jsx10(
          "text",
          {
            x: padLeft + gridW / 2,
            y: hasTitle ? 72 : 34,
            fill: theme.colors.textSecondary,
            fontSize: 19,
            fontWeight: 700,
            textAnchor: "middle",
            children: xAxisTitle
          }
        ),
        yAxisTitle && /* @__PURE__ */ jsx10(
          "text",
          {
            x: 32,
            y: padTop + gridH / 2,
            fill: theme.colors.textSecondary,
            fontSize: 19,
            fontWeight: 700,
            textAnchor: "middle",
            transform: `rotate(-90 32 ${padTop + gridH / 2})`,
            children: yAxisTitle
          }
        ),
        parsedCols.map((col, cIdx) => {
          const cx = padLeft + (cIdx + 0.5) * cellW;
          const cy = padTop - 20;
          return col.labelLatex ? /* @__PURE__ */ jsx10(
            SvgLatex4,
            {
              latex: col.labelLatex,
              x: cx,
              y: cy,
              fontSize: 18,
              color: theme.colors.textPrimary
            },
            `hm-col-${cIdx}`
          ) : /* @__PURE__ */ jsx10(
            "text",
            {
              x: cx,
              y: cy + 6,
              fill: theme.colors.textPrimary,
              fontSize: 18,
              fontWeight: 600,
              textAnchor: "middle",
              children: col.label
            },
            `hm-col-${cIdx}`
          );
        }),
        parsedRows.map((row, rIdx) => {
          const rx = padLeft - 14;
          const ry = padTop + (rIdx + 0.5) * cellH;
          return row.labelLatex ? /* @__PURE__ */ jsx10(
            SvgLatex4,
            {
              latex: row.labelLatex,
              x: rx,
              y: ry,
              fontSize: 18,
              anchor: "end",
              color: theme.colors.textPrimary
            },
            `hm-row-${rIdx}`
          ) : /* @__PURE__ */ jsx10(
            "text",
            {
              x: rx,
              y: ry + 6,
              fill: theme.colors.textPrimary,
              fontSize: 18,
              fontWeight: 600,
              textAnchor: "end",
              children: row.label
            },
            `hm-row-${rIdx}`
          );
        }),
        Array.from(
          { length: numRows },
          (_, rIdx) => Array.from({ length: numCols }, (__, cIdx) => {
            const val = values[rIdx]?.[cIdx] ?? null;
            const cellDelay = delayFrames + (rIdx + cIdx) * staggerFrames;
            const pop = Math.max(
              0,
              spring5({
                frame: Math.max(0, frame - cellDelay),
                fps,
                config: { damping: 20, stiffness: 150 }
              })
            );
            const x = padLeft + cIdx * cellW;
            const y = padTop + rIdx * cellH;
            const fill = getCellFill(val, rIdx, cIdx);
            const darkContrastText = theme.mode === "light" ? theme.colors.textPrimary : theme.colors.textOnAccent;
            const lightContrastText = theme.mode === "dark" ? theme.colors.textPrimary : theme.colors.textOnAccent;
            const textColor = val === null ? theme.colors.textMuted : isBrightColor(fill) ? darkContrastText : lightContrastText;
            const hl = highlightCells?.find((h) => h.row === rIdx && h.col === cIdx);
            const cellFontSize = Math.max(15, Math.min(24, Math.round(Math.min(cellW, cellH) * 0.28)));
            return /* @__PURE__ */ jsxs10("g", { opacity: Math.min(1, pop * 1.4), children: [
              /* @__PURE__ */ jsx10(
                "rect",
                {
                  x: x + 2,
                  y: y + 2,
                  width: Math.max(4, cellW - 4),
                  height: Math.max(4, cellH - 4),
                  rx: 8,
                  fill,
                  stroke: hl ? hl.color ?? theme.colors.warning : theme.colors.borderSubtle,
                  strokeWidth: hl ? 3.5 : 1.5
                }
              ),
              showValues && /* @__PURE__ */ jsx10(
                "text",
                {
                  x: x + cellW / 2,
                  y: y + cellH / 2 + cellFontSize * 0.34,
                  fill: textColor,
                  fontSize: cellFontSize,
                  fontWeight: 700,
                  textAnchor: "middle",
                  style: { fontVariantNumeric: "tabular-nums" },
                  children: val === null ? nullLabel : `${formatCellNumber(val, resolvedDecimals)}${unit}`
                }
              )
            ] }, `hm-cell-${rIdx}-${cIdx}`);
          })
        ),
        showColorbar && /* @__PURE__ */ jsxs10("g", { transform: `translate(${padLeft + gridW + 26}, ${padTop})`, children: [
          /* @__PURE__ */ jsx10(
            "rect",
            {
              x: 0,
              y: 0,
              width: 20,
              height: gridH,
              rx: 6,
              fill: `url(#${gradId})`,
              stroke: theme.colors.border,
              strokeWidth: 1.5
            }
          ),
          /* @__PURE__ */ jsxs10(
            "text",
            {
              x: 28,
              y: 14,
              fill: theme.colors.textSecondary,
              fontSize: 16,
              fontWeight: 600,
              style: { fontVariantNumeric: "tabular-nums" },
              children: [
                formatCellNumber(resolvedMax, resolvedDecimals),
                unit
              ]
            }
          ),
          (colorScale === "diverging" || typeof colorScale === "object" && colorScale.midColor) && /* @__PURE__ */ jsx10(
            "text",
            {
              x: 28,
              y: gridH / 2 + 5,
              fill: theme.colors.textMuted,
              fontSize: 16,
              style: { fontVariantNumeric: "tabular-nums" },
              children: formatCellNumber((resolvedMin + resolvedMax) / 2, resolvedDecimals)
            }
          ),
          /* @__PURE__ */ jsxs10(
            "text",
            {
              x: 28,
              y: gridH - 2,
              fill: theme.colors.textSecondary,
              fontSize: 16,
              fontWeight: 600,
              style: { fontVariantNumeric: "tabular-nums" },
              children: [
                formatCellNumber(resolvedMin, resolvedDecimals),
                unit
              ]
            }
          )
        ] })
      ]
    }
  );
};

// src/libs/charts/ComboChart.tsx
import { useMemo as useMemo6 } from "react";
import { interpolate as interpolate5, spring as spring6 } from "remotion";
import {
  computePolylineLength as computePolylineLength4,
  mapDomainToSvg as mapDomainToSvg6,
  niceTickValues as niceTickValues4,
  SvgLatex as SvgLatex5,
  useSafeFrame as useSafeFrame9,
  useSafeVideoConfig as useSafeVideoConfig6,
  useVideoTheme as useVideoTheme11
} from "@lib/core";
import { jsx as jsx11, jsxs as jsxs11 } from "react/jsx-runtime";
var fmtAxisVal = (val, decimals) => {
  if (!Number.isFinite(val)) return "0";
  if (decimals !== void 0) return val.toFixed(decimals);
  const rounded = Number(val.toPrecision(6));
  if (Math.abs(rounded) < 1e-9) return "0";
  return String(Number(rounded.toFixed(2)));
};
var buildSmoothSvgPath = (pts) => {
  if (pts.length === 0) return "";
  if (pts.length === 1) return `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
  if (pts.length === 2) {
    return `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)} L ${pts[1].x.toFixed(2)} ${pts[1].y.toFixed(2)}`;
  }
  const cmds = [`M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    cmds.push(
      `C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`
    );
  }
  return cmds.join(" ");
};
var ComboChart = ({
  categories,
  barSeries = [],
  lineSeries = [],
  leftAxis,
  rightAxis,
  title,
  showBarValues = false,
  showLineValues = true,
  showLegend = true,
  width = 1100,
  height = 660,
  staggerFrames = 4,
  durationFrames,
  lineDrawDuration = 36,
  delayFrames = 0,
  ariaLabel = "Dual-axis combo bar and line chart",
  style
}) => {
  const resolvedDuration = durationFrames ?? lineDrawDuration;
  const theme = useVideoTheme11();
  const frame = useSafeFrame9();
  const { fps } = useSafeVideoConfig6();
  const barPalette = [
    theme.colors.accent,
    theme.colors.seriesPalette[1] ?? theme.colors.accent,
    theme.colors.seriesPalette[4] ?? theme.colors.accent
  ];
  const linePalette = [theme.colors.warning, theme.colors.danger, theme.colors.success];
  const resolvedBars = useMemo6(
    () => barSeries.map((s, idx) => ({
      ...s,
      axis: s.axis ?? "left",
      color: s.color ?? barPalette[idx % barPalette.length]
    })),
    [barSeries, theme.colors]
  );
  const resolvedLines = useMemo6(
    () => lineSeries.map((s, idx) => ({
      ...s,
      axis: s.axis ?? "right",
      color: s.color ?? linePalette[idx % linePalette.length]
    })),
    [lineSeries, theme.colors]
  );
  const computeDomain = (axisName, explicit) => {
    if (explicit) return explicit;
    const vals = [];
    for (const bs of resolvedBars) {
      if (bs.axis === axisName) vals.push(...bs.values);
    }
    for (const ls of resolvedLines) {
      if (ls.axis === axisName) vals.push(...ls.values);
    }
    if (vals.length === 0) return [0, 100];
    const minVal = Math.min(0, ...vals);
    const maxVal = Math.max(0, ...vals);
    if (minVal === maxVal) return [0, Math.max(1, maxVal + 10)];
    const span = maxVal - minVal;
    return [minVal < 0 ? minVal - span * 0.1 : 0, maxVal + span * 0.16];
  };
  const leftDomain = useMemo6(
    () => computeDomain("left", leftAxis?.domain),
    [resolvedBars, resolvedLines, leftAxis?.domain]
  );
  const hasRightData = resolvedBars.some((s) => s.axis === "right") || resolvedLines.some((s) => s.axis === "right") || Boolean(rightAxis);
  const rightDomain = useMemo6(
    () => computeDomain("right", rightAxis?.domain),
    [resolvedBars, resolvedLines, rightAxis?.domain]
  );
  const leftTicks = useMemo6(() => {
    const t = niceTickValues4(leftDomain, 5);
    return leftDomain[0] <= 0 && leftDomain[1] >= 0 ? [0, ...t] : t;
  }, [leftDomain]);
  const rightTicks = useMemo6(() => {
    const t = niceTickValues4(rightDomain, 5);
    return rightDomain[0] <= 0 && rightDomain[1] >= 0 ? [0, ...t] : t;
  }, [rightDomain]);
  const hasTitle = Boolean(title);
  const legendItems = [
    ...resolvedBars.map((b) => ({ kind: "bar", id: b.id, label: b.label, color: b.color, dashed: false })),
    ...resolvedLines.map((l) => ({ kind: "line", id: l.id, label: l.label, color: l.color, dashed: Boolean(l.dashed) }))
  ];
  const padTop = (hasTitle ? 48 : 16) + (showLegend && legendItems.length > 0 ? 40 : 18);
  const padLeft = leftAxis?.label || leftAxis?.labelLatex ? 106 : 84;
  const padRight = hasRightData ? rightAxis?.label || rightAxis?.labelLatex ? 106 : 84 : 48;
  const padBottom = 74;
  const plotW = Math.max(120, width - padLeft - padRight);
  const plotH = Math.max(120, height - padTop - padBottom);
  const toLeftY = (v) => mapDomainToSvg6(v, leftDomain, [padTop + plotH, padTop]);
  const toRightY = (v) => mapDomainToSvg6(v, rightDomain, [padTop + plotH, padTop]);
  const toAxisY = (axis, v) => axis === "right" ? toRightY(v) : toLeftY(v);
  const slotW = plotW / Math.max(1, categories.length);
  const groupW = Math.min(slotW * 0.68, 120);
  const barGap = 6;
  const singleBarW = resolvedBars.length > 0 ? Math.max(10, (groupW - barGap * Math.max(0, resolvedBars.length - 1)) / resolvedBars.length) : 0;
  const lineStartFrame = delayFrames + Math.min(20, categories.length * 2);
  const lineProgress = resolvedDuration > 0 ? interpolate5(frame - lineStartFrame, [0, resolvedDuration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : frame >= lineStartFrame ? 1 : 0;
  const leftAxisColor = leftAxis?.color ?? resolvedBars[0]?.color ?? theme.colors.axis;
  const rightAxisColor = rightAxis?.color ?? resolvedLines[0]?.color ?? theme.colors.warning;
  return /* @__PURE__ */ jsxs11(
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
        title && /* @__PURE__ */ jsx11(
          "text",
          {
            x: width / 2,
            y: 34,
            fill: theme.colors.textPrimary,
            fontSize: 26,
            fontWeight: 700,
            textAnchor: "middle",
            children: title
          }
        ),
        showLegend && legendItems.length > 0 && /* @__PURE__ */ jsx11("g", { transform: `translate(${padLeft}, ${hasTitle ? 54 : 18})`, children: legendItems.map((item, idx) => {
          const xOff = idx % 4 * 230;
          const yOff = Math.floor(idx / 4) * 24;
          return /* @__PURE__ */ jsxs11("g", { transform: `translate(${xOff}, ${yOff})`, children: [
            item.kind === "bar" ? /* @__PURE__ */ jsx11("rect", { x: 0, y: 4, width: 16, height: 14, rx: 3, fill: item.color }) : /* @__PURE__ */ jsxs11("g", { children: [
              /* @__PURE__ */ jsx11(
                "line",
                {
                  x1: 0,
                  y1: 11,
                  x2: 22,
                  y2: 11,
                  stroke: item.color,
                  strokeWidth: 3.5,
                  strokeDasharray: item.dashed ? "5 3" : void 0
                }
              ),
              /* @__PURE__ */ jsx11("circle", { cx: 11, cy: 11, r: 4.5, fill: item.color })
            ] }),
            /* @__PURE__ */ jsx11(
              "text",
              {
                x: 28,
                y: 16,
                fill: theme.colors.textPrimary,
                fontSize: 17,
                fontWeight: 600,
                children: item.label
              }
            )
          ] }, `cleg-${item.kind}-${item.id}`);
        }) }),
        leftTicks.map((tv) => {
          const y = toLeftY(tv);
          if (y < padTop - 2 || y > padTop + plotH + 2) return null;
          return /* @__PURE__ */ jsxs11("g", { children: [
            /* @__PURE__ */ jsx11(
              "line",
              {
                x1: padLeft,
                y1: y,
                x2: padLeft + plotW,
                y2: y,
                stroke: tv === 0 ? theme.colors.axis : theme.colors.grid,
                strokeWidth: tv === 0 ? 2 : 1.5,
                strokeOpacity: tv === 0 ? 0.65 : 1
              }
            ),
            /* @__PURE__ */ jsxs11(
              "text",
              {
                x: padLeft - 12,
                y: y + 6,
                fill: leftAxisColor,
                fontSize: 17,
                fontWeight: 600,
                textAnchor: "end",
                style: { fontVariantNumeric: "tabular-nums" },
                children: [
                  fmtAxisVal(tv, leftAxis?.decimalPlaces),
                  leftAxis?.unit ?? ""
                ]
              }
            )
          ] }, `cly-${tv}`);
        }),
        hasRightData && rightTicks.map((tv) => {
          const y = toRightY(tv);
          if (y < padTop - 2 || y > padTop + plotH + 2) return null;
          return /* @__PURE__ */ jsxs11("g", { children: [
            /* @__PURE__ */ jsx11(
              "line",
              {
                x1: padLeft + plotW,
                y1: y,
                x2: padLeft + plotW + 6,
                y2: y,
                stroke: rightAxisColor,
                strokeWidth: 2
              }
            ),
            /* @__PURE__ */ jsxs11(
              "text",
              {
                x: padLeft + plotW + 12,
                y: y + 6,
                fill: rightAxisColor,
                fontSize: 17,
                fontWeight: 600,
                textAnchor: "start",
                style: { fontVariantNumeric: "tabular-nums" },
                children: [
                  fmtAxisVal(tv, rightAxis?.decimalPlaces),
                  rightAxis?.unit ?? ""
                ]
              }
            )
          ] }, `cry-${tv}`);
        }),
        categories.map((cat, cIdx) => {
          const slotCenter = padLeft + slotW * (cIdx + 0.5);
          const totalBarsW = resolvedBars.length * singleBarW + Math.max(0, resolvedBars.length - 1) * barGap;
          const groupStart = slotCenter - totalBarsW / 2;
          return /* @__PURE__ */ jsxs11("g", { children: [
            resolvedBars.map((bs, bIdx) => {
              const val = bs.values[cIdx] ?? 0;
              const localFrame = Math.max(
                0,
                frame - delayFrames - (cIdx * resolvedBars.length + bIdx) * staggerFrames
              );
              const prog = Math.max(
                0,
                spring6({
                  frame: localFrame,
                  fps,
                  config: { damping: 18, stiffness: 120 }
                })
              );
              const zeroY = toAxisY(bs.axis, 0);
              const targetY = toAxisY(bs.axis, val);
              const fullH = Math.abs(zeroY - targetY);
              const animH = fullH * prog;
              const barY = val >= 0 ? zeroY - animH : zeroY;
              const barX = groupStart + bIdx * (singleBarW + barGap);
              return /* @__PURE__ */ jsxs11("g", { children: [
                /* @__PURE__ */ jsx11(
                  "rect",
                  {
                    x: barX,
                    y: barY,
                    width: singleBarW,
                    height: Math.max(0, animH),
                    rx: 5,
                    fill: bs.color,
                    fillOpacity: 0.88
                  }
                ),
                showBarValues && /* @__PURE__ */ jsx11(
                  "text",
                  {
                    x: barX + singleBarW / 2,
                    y: val >= 0 ? barY - 8 : barY + animH + 18,
                    fill: theme.colors.textSecondary,
                    fontSize: 15,
                    fontWeight: 600,
                    textAnchor: "middle",
                    opacity: Math.min(1, prog * 2),
                    style: { fontVariantNumeric: "tabular-nums" },
                    children: fmtAxisVal(val * Math.min(1, prog), leftAxis?.decimalPlaces ?? 1)
                  }
                )
              ] }, `cbar-${bs.id}-${cIdx}`);
            }),
            /* @__PURE__ */ jsx11(
              "text",
              {
                x: slotCenter,
                y: padTop + plotH + 30,
                fill: theme.colors.textMuted,
                fontSize: 18,
                fontWeight: 600,
                textAnchor: "middle",
                children: cat
              }
            )
          ] }, `ccat-${cIdx}-${cat}`);
        }),
        resolvedLines.map((ls) => {
          const pts = categories.map((_, cIdx) => ({
            x: padLeft + slotW * (cIdx + 0.5),
            y: toAxisY(ls.axis, ls.values[cIdx] ?? 0),
            val: ls.values[cIdx] ?? 0
          }));
          const d = ls.smooth ? buildSmoothSvgPath(pts) : pts.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");
          const approxLen = Math.max(1, computePolylineLength4(pts) * 1.15);
          return /* @__PURE__ */ jsxs11("g", { children: [
            /* @__PURE__ */ jsx11(
              "path",
              {
                d,
                fill: "none",
                stroke: ls.color,
                strokeWidth: 4,
                strokeLinecap: "round",
                strokeLinejoin: "round",
                strokeDasharray: ls.dashed ? "9 6" : approxLen,
                strokeDashoffset: ls.dashed ? 0 : approxLen * (1 - lineProgress),
                opacity: ls.dashed ? lineProgress : 1
              }
            ),
            pts.map((pt, pIdx) => {
              const thresh = pts.length > 1 ? pIdx / (pts.length - 1) : 0;
              const visible = lineProgress >= thresh;
              return /* @__PURE__ */ jsxs11("g", { opacity: visible ? 1 : 0, children: [
                (ls.showMarkers ?? true) && /* @__PURE__ */ jsx11(
                  "circle",
                  {
                    cx: pt.x,
                    cy: pt.y,
                    r: 6,
                    fill: ls.color,
                    stroke: theme.colors.background,
                    strokeWidth: 2
                  }
                ),
                showLineValues && /* @__PURE__ */ jsxs11(
                  "text",
                  {
                    x: pt.x,
                    y: pt.y - 12,
                    fill: ls.color,
                    fontSize: 16,
                    fontWeight: 700,
                    textAnchor: "middle",
                    style: { fontVariantNumeric: "tabular-nums" },
                    children: [
                      fmtAxisVal(
                        pt.val,
                        (ls.axis === "right" ? rightAxis?.decimalPlaces : leftAxis?.decimalPlaces) ?? 1
                      ),
                      ls.axis === "right" ? rightAxis?.unit ?? "" : leftAxis?.unit ?? ""
                    ]
                  }
                )
              ] }, `clpt-${ls.id}-${pIdx}`);
            })
          ] }, `cline-${ls.id}`);
        }),
        /* @__PURE__ */ jsx11(
          "line",
          {
            x1: padLeft,
            y1: padTop,
            x2: padLeft,
            y2: padTop + plotH,
            stroke: leftAxisColor,
            strokeWidth: 2.5
          }
        ),
        /* @__PURE__ */ jsx11(
          "line",
          {
            x1: padLeft,
            y1: padTop + plotH,
            x2: padLeft + plotW,
            y2: padTop + plotH,
            stroke: theme.colors.axis,
            strokeWidth: 2.5
          }
        ),
        hasRightData && /* @__PURE__ */ jsx11(
          "line",
          {
            x1: padLeft + plotW,
            y1: padTop,
            x2: padLeft + plotW,
            y2: padTop + plotH,
            stroke: rightAxisColor,
            strokeWidth: 2.5
          }
        ),
        leftAxis?.labelLatex ? /* @__PURE__ */ jsx11(
          SvgLatex5,
          {
            latex: leftAxis.labelLatex,
            x: 26,
            y: padTop + plotH / 2,
            fontSize: 19,
            color: leftAxisColor,
            rotation: -90
          }
        ) : leftAxis?.label && /* @__PURE__ */ jsx11(
          "text",
          {
            x: 26,
            y: padTop + plotH / 2,
            fill: leftAxisColor,
            fontSize: 19,
            fontWeight: 700,
            textAnchor: "middle",
            transform: `rotate(-90 26 ${padTop + plotH / 2})`,
            children: leftAxis.label
          }
        ),
        hasRightData && (rightAxis?.labelLatex ? /* @__PURE__ */ jsx11(
          SvgLatex5,
          {
            latex: rightAxis.labelLatex,
            x: width - 26,
            y: padTop + plotH / 2,
            fontSize: 19,
            color: rightAxisColor,
            rotation: 90
          }
        ) : rightAxis?.label && /* @__PURE__ */ jsx11(
          "text",
          {
            x: width - 26,
            y: padTop + plotH / 2,
            fill: rightAxisColor,
            fontSize: 19,
            fontWeight: 700,
            textAnchor: "middle",
            transform: `rotate(90 ${width - 26} ${padTop + plotH / 2})`,
            children: rightAxis.label
          }
        ))
      ]
    }
  );
};

// src/libs/charts/RadarChart.tsx
import { useMemo as useMemo7 } from "react";
import { spring as spring7 } from "remotion";
import {
  generatePolygonVertices,
  SvgLatex as SvgLatex6,
  useSafeFrame as useSafeFrame10,
  useSafeVideoConfig as useSafeVideoConfig7,
  useVideoTheme as useVideoTheme12
} from "@lib/core";
import { jsx as jsx12, jsxs as jsxs12 } from "react/jsx-runtime";
var getSeriesValue = (values, axis, axisIdx) => {
  if (Array.isArray(values)) {
    return values[axisIdx] ?? 0;
  }
  return values[axis.key] ?? 0;
};
var RadarChart = ({
  axes,
  series,
  title,
  gridShape = "polygon",
  levels = 4,
  maxValue = 100,
  showLevelValues = true,
  showPoints = true,
  showValues = false,
  showLegend = true,
  width = 960,
  height = 660,
  staggerFrames = 8,
  delayFrames = 0,
  ariaLabel = "Multi-axis radar spider chart",
  style
}) => {
  const theme = useVideoTheme12();
  const frame = useSafeFrame10();
  const { fps } = useSafeVideoConfig7();
  const palette = theme.colors.seriesPalette.length > 0 ? theme.colors.seriesPalette : [theme.colors.accent, theme.colors.success, theme.colors.warning];
  const resolvedSeries = useMemo7(
    () => series.map((s, idx) => ({
      ...s,
      color: s.color ?? palette[idx % palette.length],
      fillOpacity: s.fillOpacity ?? 0.22
    })),
    [series, theme.colors]
  );
  const safeAxes = axes.length >= 3 ? axes : [
    ...axes,
    ...Array.from({ length: Math.max(0, 3 - axes.length) }, (_, i) => ({
      key: `pad-${i}`,
      label: `Axis ${axes.length + i + 1}`
    }))
  ];
  const numAxes = safeAxes.length;
  const hasTitle = Boolean(title);
  const hasLegend = showLegend && resolvedSeries.length > 0;
  const legendSpace = hasLegend ? 46 : 0;
  const titleSpace = hasTitle ? 48 : 16;
  const cx = width / 2;
  const cy = titleSpace + (height - titleSpace - legendSpace) / 2;
  const radius = Math.max(80, Math.min(width * 0.34, (height - titleSpace - legendSpace) * 0.36));
  const ringLevels = Array.from({ length: Math.max(1, levels) }, (_, i) => (i + 1) / levels);
  const axisAngles = useMemo7(
    () => safeAxes.map((_, idx) => -Math.PI / 2 + 2 * Math.PI * idx / numAxes),
    [numAxes]
  );
  return /* @__PURE__ */ jsxs12(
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
        title && /* @__PURE__ */ jsx12(
          "text",
          {
            x: width / 2,
            y: 34,
            fill: theme.colors.textPrimary,
            fontSize: 26,
            fontWeight: 700,
            textAnchor: "middle",
            children: title
          }
        ),
        ringLevels.map((frac, rIdx) => {
          const ringR = radius * frac;
          if (gridShape === "circle") {
            return /* @__PURE__ */ jsx12(
              "circle",
              {
                cx,
                cy,
                r: ringR,
                fill: "none",
                stroke: theme.colors.grid,
                strokeWidth: 1.6
              },
              `rring-${rIdx}`
            );
          }
          const verts = generatePolygonVertices(cx, cy, numAxes, ringR, -90);
          const ptsAttr = verts.map((v) => `${v.x.toFixed(1)},${v.y.toFixed(1)}`).join(" ");
          return /* @__PURE__ */ jsx12(
            "polygon",
            {
              points: ptsAttr,
              fill: "none",
              stroke: theme.colors.grid,
              strokeWidth: 1.6
            },
            `rring-${rIdx}`
          );
        }),
        safeAxes.map((axis, idx) => {
          const theta = axisAngles[idx];
          const endX = cx + radius * Math.cos(theta);
          const endY = cy + radius * Math.sin(theta);
          const labelR = radius + 28;
          const lx = cx + labelR * Math.cos(theta);
          const ly = cy + labelR * Math.sin(theta);
          const cosVal = Math.cos(theta);
          const anchor = cosVal > 0.2 ? "start" : cosVal < -0.2 ? "end" : "middle";
          const latexAnchor = anchor === "middle" ? "center" : anchor;
          return /* @__PURE__ */ jsxs12("g", { children: [
            /* @__PURE__ */ jsx12(
              "line",
              {
                x1: cx,
                y1: cy,
                x2: endX,
                y2: endY,
                stroke: theme.colors.axis,
                strokeOpacity: 0.45,
                strokeWidth: 1.6
              }
            ),
            axis.labelLatex ? /* @__PURE__ */ jsx12(
              SvgLatex6,
              {
                latex: axis.labelLatex,
                x: lx,
                y: ly,
                fontSize: 19,
                anchor: latexAnchor,
                color: theme.colors.textPrimary
              }
            ) : /* @__PURE__ */ jsx12(
              "text",
              {
                x: lx,
                y: ly + 6,
                fill: theme.colors.textPrimary,
                fontSize: 18,
                fontWeight: 600,
                textAnchor: anchor,
                children: axis.label ?? axis.key
              }
            )
          ] }, `raxis-${axis.key}`);
        }),
        showLevelValues && ringLevels.map((frac, rIdx) => {
          const val = Math.round((safeAxes[0]?.max ?? maxValue) * frac);
          return /* @__PURE__ */ jsx12(
            "text",
            {
              x: cx + 8,
              y: cy - radius * frac + 5,
              fill: theme.colors.textMuted,
              fontSize: 14,
              fontWeight: 600,
              style: { fontVariantNumeric: "tabular-nums" },
              children: val
            },
            `rlvl-${rIdx}`
          );
        }),
        resolvedSeries.map((s, sIdx) => {
          const localFrame = Math.max(0, frame - delayFrames - sIdx * staggerFrames);
          const prog = Math.max(
            0,
            spring7({
              frame: localFrame,
              fps,
              config: { damping: 17, stiffness: 115 }
            })
          );
          const polyVerts = safeAxes.map((axis, aIdx) => {
            const minA = axis.min ?? 0;
            const maxA = axis.max ?? maxValue;
            const rawVal = getSeriesValue(s.values, axis, aIdx);
            const norm = Math.max(0, Math.min(1, (rawVal - minA) / Math.max(1e-6, maxA - minA)));
            const r = radius * norm * prog;
            const theta = axisAngles[aIdx];
            return {
              x: cx + r * Math.cos(theta),
              y: cy + r * Math.sin(theta),
              rawVal
            };
          });
          const pointsAttr = polyVerts.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(" ");
          return /* @__PURE__ */ jsxs12("g", { children: [
            /* @__PURE__ */ jsx12(
              "polygon",
              {
                points: pointsAttr,
                fill: s.color,
                fillOpacity: s.fillOpacity,
                stroke: s.color,
                strokeWidth: 3.5,
                strokeDasharray: s.dashed ? "8 5" : void 0,
                strokeLinejoin: "round"
              }
            ),
            showPoints && polyVerts.map((pt, pIdx) => /* @__PURE__ */ jsxs12("g", { children: [
              /* @__PURE__ */ jsx12(
                "circle",
                {
                  cx: pt.x,
                  cy: pt.y,
                  r: 5.5,
                  fill: s.color,
                  stroke: theme.colors.background,
                  strokeWidth: 2,
                  opacity: Math.min(1, prog * 2)
                }
              ),
              showValues && /* @__PURE__ */ jsx12(
                "text",
                {
                  x: pt.x + 8,
                  y: pt.y - 8,
                  fill: s.color,
                  fontSize: 14,
                  fontWeight: 700,
                  opacity: Math.min(1, prog * 1.5),
                  style: { fontVariantNumeric: "tabular-nums" },
                  children: Number.isInteger(pt.rawVal) ? pt.rawVal : pt.rawVal.toFixed(1)
                }
              )
            ] }, `rpt-${s.id}-${pIdx}`))
          ] }, `rseries-${s.id}`);
        }),
        hasLegend && /* @__PURE__ */ jsx12("g", { transform: `translate(${width / 2}, ${height - 28})`, children: resolvedSeries.map((s, idx) => {
          const totalW = resolvedSeries.length * 200;
          const lx = -totalW / 2 + idx * 200 + 20;
          return /* @__PURE__ */ jsxs12("g", { transform: `translate(${lx}, 0)`, children: [
            /* @__PURE__ */ jsx12("rect", { x: 0, y: -8, width: 16, height: 16, rx: 4, fill: s.color }),
            /* @__PURE__ */ jsx12(
              "text",
              {
                x: 24,
                y: 6,
                fill: theme.colors.textPrimary,
                fontSize: 18,
                fontWeight: 600,
                children: s.label
              }
            )
          ] }, `rleg-${s.id}`);
        }) })
      ]
    }
  );
};

// src/libs/charts/WaterfallChart.tsx
import { useMemo as useMemo8 } from "react";
import { spring as spring8 } from "remotion";
import {
  mapDomainToSvg as mapDomainToSvg7,
  niceTickValues as niceTickValues5,
  SvgLatex as SvgLatex7,
  useSafeFrame as useSafeFrame11,
  useSafeVideoConfig as useSafeVideoConfig8,
  useVideoTheme as useVideoTheme13
} from "@lib/core";
import { jsx as jsx13, jsxs as jsxs13 } from "react/jsx-runtime";
var fmtAmount = (val, decimals) => {
  if (!Number.isFinite(val)) return "0";
  const rounded = Number(val.toFixed(decimals));
  return decimals > 0 ? rounded.toFixed(decimals) : String(rounded);
};
var WaterfallChart = ({
  items,
  title,
  yLabel,
  yLabelLatex,
  unit = "",
  prefix = "",
  decimalPlaces = 0,
  yDomain,
  showConnectors = true,
  showValues = true,
  width = 1100,
  height = 650,
  staggerFrames = 6,
  delayFrames = 0,
  totalColor,
  positiveColor,
  negativeColor,
  ariaLabel = "Cumulative waterfall bridge chart",
  style
}) => {
  const theme = useVideoTheme13();
  const frame = useSafeFrame11();
  const { fps } = useSafeVideoConfig8();
  const resolvedTotalColor = totalColor ?? theme.colors.accent;
  const resolvedPosColor = positiveColor ?? theme.colors.success;
  const resolvedNegColor = negativeColor ?? theme.colors.danger;
  const computedBars = useMemo8(() => {
    let running = 0;
    return items.map((item, idx) => {
      const kind = item.kind ?? (idx === 0 ? "start" : "delta");
      if (kind === "start") {
        const val = item.value ?? 0;
        running = val;
        return {
          id: item.id,
          label: item.label ?? item.id,
          labelLatex: item.labelLatex,
          kind,
          displayAmount: val,
          startY: 0,
          endY: val,
          connectorY: val,
          color: item.color ?? resolvedTotalColor
        };
      }
      if (kind === "total") {
        const totalVal = item.value ?? running;
        running = totalVal;
        return {
          id: item.id,
          label: item.label ?? item.id,
          labelLatex: item.labelLatex,
          kind,
          displayAmount: totalVal,
          startY: 0,
          endY: totalVal,
          connectorY: totalVal,
          color: item.color ?? resolvedTotalColor
        };
      }
      const delta = item.value ?? 0;
      const startY = running;
      const endY = running + delta;
      running = endY;
      return {
        id: item.id,
        label: item.label ?? item.id,
        labelLatex: item.labelLatex,
        kind,
        displayAmount: delta,
        startY,
        endY,
        connectorY: endY,
        color: item.color ?? (delta >= 0 ? resolvedPosColor : resolvedNegColor)
      };
    });
  }, [items, resolvedTotalColor, resolvedPosColor, resolvedNegColor]);
  const resolvedDomain = useMemo8(() => {
    if (yDomain) return yDomain;
    const allY = [0];
    for (const b of computedBars) {
      allY.push(b.startY, b.endY);
    }
    const minY = Math.min(...allY);
    const maxY = Math.max(...allY);
    const span = Math.max(1, maxY - minY);
    return [
      minY < 0 ? minY - span * 0.16 : 0,
      maxY > 0 ? maxY + span * 0.18 : span * 0.18
    ];
  }, [yDomain, computedBars]);
  const yTicks = useMemo8(() => {
    const t = niceTickValues5(resolvedDomain, 5);
    return resolvedDomain[0] <= 0 && resolvedDomain[1] >= 0 ? [0, ...t] : t;
  }, [resolvedDomain]);
  const hasTitle = Boolean(title);
  const padTop = hasTitle ? 68 : 38;
  const padBottom = 86;
  const padLeft = yLabel || yLabelLatex ? 104 : 84;
  const padRight = 44;
  const plotW = Math.max(120, width - padLeft - padRight);
  const plotH = Math.max(120, height - padTop - padBottom);
  const toSvgY = (v) => mapDomainToSvg7(v, resolvedDomain, [padTop + plotH, padTop]);
  const slotW = plotW / Math.max(1, computedBars.length);
  const barW = Math.min(96, slotW * 0.56);
  return /* @__PURE__ */ jsxs13(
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
        title && /* @__PURE__ */ jsx13(
          "text",
          {
            x: width / 2,
            y: 34,
            fill: theme.colors.textPrimary,
            fontSize: 26,
            fontWeight: 700,
            textAnchor: "middle",
            children: title
          }
        ),
        yTicks.map((tv) => {
          const y = toSvgY(tv);
          if (y < padTop - 2 || y > padTop + plotH + 2) return null;
          return /* @__PURE__ */ jsxs13("g", { children: [
            /* @__PURE__ */ jsx13(
              "line",
              {
                x1: padLeft,
                y1: y,
                x2: padLeft + plotW,
                y2: y,
                stroke: tv === 0 ? theme.colors.axis : theme.colors.grid,
                strokeWidth: tv === 0 ? 2.2 : 1.5,
                strokeOpacity: tv === 0 ? 0.75 : 1
              }
            ),
            /* @__PURE__ */ jsxs13(
              "text",
              {
                x: padLeft - 12,
                y: y + 6,
                fill: theme.colors.textMuted,
                fontSize: 18,
                textAnchor: "end",
                style: { fontVariantNumeric: "tabular-nums" },
                children: [
                  prefix,
                  fmtAmount(tv, decimalPlaces),
                  unit
                ]
              }
            )
          ] }, `wy-${tv}`);
        }),
        /* @__PURE__ */ jsx13(
          "line",
          {
            x1: padLeft,
            y1: padTop,
            x2: padLeft,
            y2: padTop + plotH,
            stroke: theme.colors.axis,
            strokeWidth: 2.5
          }
        ),
        /* @__PURE__ */ jsx13(
          "line",
          {
            x1: padLeft,
            y1: padTop + plotH,
            x2: padLeft + plotW,
            y2: padTop + plotH,
            stroke: theme.colors.axis,
            strokeWidth: 2.5
          }
        ),
        computedBars.map((bar, idx) => {
          const localFrame = Math.max(0, frame - delayFrames - idx * staggerFrames);
          const prog = Math.max(
            0,
            spring8({
              frame: localFrame,
              fps,
              config: { damping: 18, stiffness: 120 }
            })
          );
          const cx = padLeft + slotW * (idx + 0.5);
          const yStart = toSvgY(bar.startY);
          const yEnd = toSvgY(bar.endY);
          const yAnimEnd = yStart + (yEnd - yStart) * prog;
          const rectTop = Math.min(yStart, yAnimEnd);
          const rectH = Math.max(2, Math.abs(yAnimEnd - yStart));
          const isUp = bar.endY >= bar.startY;
          const valTextY = isUp ? rectTop - 12 : rectTop + rectH + 24;
          const signedPrefix = bar.kind === "delta" && bar.displayAmount > 0 ? "+" : "";
          const formattedVal = `${signedPrefix}${prefix}${fmtAmount(bar.displayAmount * Math.min(1, prog), decimalPlaces)}${unit}`;
          const nextBar = idx < computedBars.length - 1 ? computedBars[idx + 1] : null;
          const nextCx = padLeft + slotW * (idx + 1.5);
          const connY = toSvgY(bar.connectorY);
          return /* @__PURE__ */ jsxs13("g", { children: [
            showConnectors && nextBar && /* @__PURE__ */ jsx13(
              "line",
              {
                x1: cx + barW / 2,
                y1: connY,
                x2: nextCx - barW / 2,
                y2: connY,
                stroke: theme.colors.axis,
                strokeOpacity: 0.55 * Math.min(1, prog * 1.6),
                strokeWidth: 2,
                strokeDasharray: "5 4"
              }
            ),
            /* @__PURE__ */ jsx13(
              "rect",
              {
                x: cx - barW / 2,
                y: rectTop,
                width: barW,
                height: rectH,
                rx: 6,
                fill: bar.color,
                fillOpacity: bar.kind === "total" || bar.kind === "start" ? 0.92 : 0.85
              }
            ),
            showValues && /* @__PURE__ */ jsx13(
              "text",
              {
                x: cx,
                y: valTextY,
                fill: bar.kind === "delta" ? bar.color : theme.colors.textPrimary,
                fontSize: 19,
                fontWeight: 700,
                textAnchor: "middle",
                opacity: Math.min(1, prog * 2),
                style: { fontVariantNumeric: "tabular-nums" },
                children: formattedVal
              }
            ),
            bar.labelLatex ? /* @__PURE__ */ jsx13(
              SvgLatex7,
              {
                latex: bar.labelLatex,
                x: cx,
                y: padTop + plotH + 34,
                fontSize: 19,
                color: theme.colors.textSecondary
              }
            ) : /* @__PURE__ */ jsx13(
              "text",
              {
                x: cx,
                y: padTop + plotH + 34,
                fill: bar.kind === "total" ? theme.colors.textPrimary : theme.colors.textSecondary,
                fontSize: 18,
                fontWeight: bar.kind === "total" ? 700 : 500,
                textAnchor: "middle",
                children: bar.label
              }
            )
          ] }, `wf-${bar.id}`);
        }),
        yLabelLatex ? /* @__PURE__ */ jsx13(
          SvgLatex7,
          {
            latex: yLabelLatex,
            x: 26,
            y: padTop + plotH / 2,
            fontSize: 20,
            color: theme.colors.textSecondary,
            rotation: -90
          }
        ) : yLabel && /* @__PURE__ */ jsx13(
          "text",
          {
            x: 26,
            y: padTop + plotH / 2,
            fill: theme.colors.textSecondary,
            fontSize: 20,
            fontWeight: 600,
            textAnchor: "middle",
            transform: `rotate(-90 26 ${padTop + plotH / 2})`,
            children: yLabel
          }
        )
      ]
    }
  );
};

// src/libs/charts/FunnelChart.tsx
import { useMemo as useMemo9 } from "react";
import { spring as spring9 } from "remotion";
import { isBrightColor as isBrightColor2, useSafeFrame as useSafeFrame12, useSafeVideoConfig as useSafeVideoConfig9, useVideoTheme as useVideoTheme14 } from "@lib/core";
import { jsx as jsx14, jsxs as jsxs14 } from "react/jsx-runtime";
var fmtFunnelNum = (val, decimals) => {
  if (!Number.isFinite(val)) return "0";
  if (decimals > 0) return val.toFixed(decimals);
  return Math.round(val).toLocaleString("en-US");
};
var FunnelChart = ({
  stages,
  title,
  shape = "trapezoid",
  unit = "",
  showPercentages = true,
  showStepConversion = true,
  decimalPlaces = 0,
  width = 1040,
  height = 640,
  staggerFrames = 6,
  delayFrames = 0,
  ariaLabel = "Conversion funnel stage chart",
  style
}) => {
  const theme = useVideoTheme14();
  const frame = useSafeFrame12();
  const { fps } = useSafeVideoConfig9();
  const palette = theme.colors.seriesPalette.length > 0 ? theme.colors.seriesPalette : [theme.colors.accent, theme.colors.success, theme.colors.warning];
  const resolvedStages = useMemo9(() => {
    const topValue = Math.max(1e-6, stages[0]?.value ?? 1);
    return stages.map((st, idx) => {
      const prevValue = idx > 0 ? Math.max(1e-6, stages[idx - 1].value) : topValue;
      const overallPct = st.value / topValue * 100;
      const stepPct = idx > 0 ? st.value / prevValue * 100 : 100;
      const nextVal = idx < stages.length - 1 ? stages[idx + 1].value : st.value * 0.72;
      return {
        ...st,
        color: st.color ?? palette[idx % palette.length],
        topFrac: Math.max(0.14, Math.min(1, st.value / topValue)),
        bottomFrac: shape === "trapezoid" ? Math.max(0.12, Math.min(1, nextVal / topValue)) : Math.max(0.14, Math.min(1, st.value / topValue)),
        overallPct,
        stepPct
      };
    });
  }, [stages, shape, theme.colors]);
  const hasTitle = Boolean(title);
  const padTop = hasTitle ? 72 : 34;
  const padBottom = 34;
  const padLeft = 260;
  const padRight = showPercentages ? 240 : 60;
  const funnelW = Math.max(200, width - padLeft - padRight);
  const funnelH = Math.max(160, height - padTop - padBottom);
  const cx = padLeft + funnelW / 2;
  const n = Math.max(1, resolvedStages.length);
  const gap = shape === "trapezoid" ? 6 : 12;
  const rowH = (funnelH - gap * Math.max(0, n - 1)) / n;
  return /* @__PURE__ */ jsxs14(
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
        title && /* @__PURE__ */ jsx14(
          "text",
          {
            x: width / 2,
            y: 36,
            fill: theme.colors.textPrimary,
            fontSize: 26,
            fontWeight: 700,
            textAnchor: "middle",
            children: title
          }
        ),
        resolvedStages.map((stage, idx) => {
          const localFrame = Math.max(0, frame - delayFrames - idx * staggerFrames);
          const prog = Math.max(
            0,
            spring9({
              frame: localFrame,
              fps,
              config: { damping: 18, stiffness: 120 }
            })
          );
          const y1 = padTop + idx * (rowH + gap);
          const y2 = y1 + rowH;
          const cy = (y1 + y2) / 2;
          const topHalf = funnelW * stage.topFrac * prog / 2;
          const botHalf = funnelW * stage.bottomFrac * prog / 2;
          return /* @__PURE__ */ jsxs14("g", { opacity: Math.min(1, prog * 1.5), children: [
            /* @__PURE__ */ jsx14(
              "text",
              {
                x: padLeft - 24,
                y: stage.sublabel ? cy - 4 : cy + 6,
                fill: theme.colors.textPrimary,
                fontSize: 20,
                fontWeight: 700,
                textAnchor: "end",
                children: stage.label
              }
            ),
            stage.sublabel && /* @__PURE__ */ jsx14(
              "text",
              {
                x: padLeft - 24,
                y: cy + 20,
                fill: theme.colors.textMuted,
                fontSize: 15,
                textAnchor: "end",
                children: stage.sublabel
              }
            ),
            shape === "trapezoid" ? /* @__PURE__ */ jsx14(
              "polygon",
              {
                points: `${cx - topHalf},${y1} ${cx + topHalf},${y1} ${cx + botHalf},${y2} ${cx - botHalf},${y2}`,
                fill: stage.color,
                fillOpacity: 0.9
              }
            ) : /* @__PURE__ */ jsx14(
              "rect",
              {
                x: cx - topHalf,
                y: y1,
                width: Math.max(4, topHalf * 2),
                height: rowH,
                rx: 10,
                fill: stage.color,
                fillOpacity: 0.9
              }
            ),
            /* @__PURE__ */ jsxs14(
              "text",
              {
                x: cx,
                y: cy + 7,
                fill: isBrightColor2(stage.color) ? theme.mode === "light" ? theme.colors.textPrimary : theme.colors.textOnAccent : theme.mode === "dark" ? theme.colors.textPrimary : theme.colors.textOnAccent,
                fontSize: 22,
                fontWeight: 800,
                textAnchor: "middle",
                style: { fontVariantNumeric: "tabular-nums" },
                children: [
                  fmtFunnelNum(stage.value * Math.min(1, prog), decimalPlaces),
                  unit
                ]
              }
            ),
            showPercentages && /* @__PURE__ */ jsxs14("g", { style: { fontVariantNumeric: "tabular-nums" }, children: [
              /* @__PURE__ */ jsxs14(
                "text",
                {
                  x: padLeft + funnelW + 24,
                  y: showStepConversion && idx > 0 ? cy - 2 : cy + 6,
                  fill: theme.colors.textPrimary,
                  fontSize: 20,
                  fontWeight: 700,
                  textAnchor: "start",
                  children: [
                    stage.overallPct.toFixed(1),
                    "% t\u1ED5ng"
                  ]
                }
              ),
              showStepConversion && idx > 0 && /* @__PURE__ */ jsxs14(
                "text",
                {
                  x: padLeft + funnelW + 24,
                  y: cy + 20,
                  fill: stage.stepPct >= 50 ? theme.colors.success : theme.colors.warning,
                  fontSize: 15,
                  fontWeight: 600,
                  textAnchor: "start",
                  children: [
                    "\u21B3 ",
                    stage.stepPct.toFixed(1),
                    "% so v\u1EDBi t\u1EA7ng tr\u01B0\u1EDBc"
                  ]
                }
              )
            ] })
          ] }, `fn-${stage.id}`);
        })
      ]
    }
  );
};

// src/libs/charts/KpiStatCard.tsx
import { useMemo as useMemo10 } from "react";
import { interpolate as interpolate6, spring as spring10 } from "remotion";
import {
  computePolylineLength as computePolylineLength5,
  Fade as Fade4,
  mapDomainToSvg as mapDomainToSvg8,
  SpringSlide as SpringSlide4,
  useSafeFrame as useSafeFrame13,
  useSafeVideoConfig as useSafeVideoConfig10,
  useSvgId as useSvgId2,
  useVideoTheme as useVideoTheme15
} from "@lib/core";
import { jsx as jsx15, jsxs as jsxs15 } from "react/jsx-runtime";
var formatCountValue = (val, decimals) => {
  if (!Number.isFinite(val)) return "0";
  if (decimals > 0) {
    return val.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }
  return Math.round(val).toLocaleString("en-US");
};
var KpiStatCard = ({
  label,
  value,
  prefix = "",
  suffix = "",
  decimalPlaces = 0,
  delta,
  deltaLabel,
  deltaInvertColor = false,
  sparkline,
  targetLabel,
  badge,
  accentColor,
  width = 460,
  compact = false,
  delayFrames = 0,
  countDurationFrames = 32,
  ariaLabel = "Quantitative KPI stat card",
  style
}) => {
  const theme = useVideoTheme15();
  const frame = useSafeFrame13();
  const { fps } = useSafeVideoConfig10();
  const gradId = useSvgId2("kpi-spark");
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const localFrame = Math.max(0, frame - delayFrames);
  const countProgress = countDurationFrames > 0 ? interpolate6(localFrame, [0, countDurationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : frame >= delayFrames ? 1 : 0;
  const easedCount = 1 - Math.pow(1 - countProgress, 3);
  const animatedVal = value * easedCount;
  const sparkProgress = Math.max(
    0,
    Math.min(
      1,
      spring10({
        frame: Math.max(0, localFrame - 6),
        fps,
        config: { damping: 20, stiffness: 95 }
      })
    )
  );
  const isPositiveDelta = (delta ?? 0) >= 0;
  const isFavorable = deltaInvertColor ? !isPositiveDelta : isPositiveDelta;
  const deltaColor = delta === 0 ? theme.colors.textMuted : isFavorable ? theme.colors.success : theme.colors.danger;
  const deltaBg = delta === 0 ? theme.colors.surfaceElevated : isFavorable ? theme.mode === "dark" ? "rgba(52, 211, 153, 0.16)" : "rgba(5, 150, 105, 0.12)" : theme.mode === "dark" ? "rgba(248, 113, 113, 0.16)" : "rgba(220, 38, 38, 0.12)";
  const sparkSvgW = 360;
  const sparkSvgH = compact ? 58 : 78;
  const sparkGeom = useMemo10(() => {
    if (!sparkline || sparkline.length < 2) return null;
    const minV = Math.min(...sparkline);
    const maxV = Math.max(...sparkline);
    const span = Math.max(1e-6, maxV - minV);
    const padX = 8;
    const padY = 10;
    const pts = sparkline.map((v, idx) => ({
      x: mapDomainToSvg8(idx, [0, sparkline.length - 1], [padX, sparkSvgW - padX]),
      y: mapDomainToSvg8(
        v,
        [minV - span * 0.1, maxV + span * 0.1],
        [sparkSvgH - padY, padY]
      )
    }));
    const lineD = pts.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");
    const areaD = `${lineD} L ${pts[pts.length - 1].x.toFixed(2)} ${sparkSvgH} L ${pts[0].x.toFixed(2)} ${sparkSvgH} Z`;
    const length = Math.max(1, computePolylineLength5(pts));
    return { pts, lineD, areaD, length, lastPt: pts[pts.length - 1] };
  }, [sparkline, sparkSvgH]);
  return /* @__PURE__ */ jsx15(Fade4, { delayFrames, inFrames: 12, children: /* @__PURE__ */ jsx15(SpringSlide4, { delayFrames, fromY: 16, damping: 19, stiffness: 130, children: /* @__PURE__ */ jsxs15(
    "div",
    {
      "aria-label": ariaLabel,
      style: {
        width,
        maxWidth: "100%",
        backgroundColor: theme.colors.surfaceOverlay,
        border: `1px solid ${theme.colors.border}`,
        borderTop: `4px solid ${resolvedAccent}`,
        borderRadius: 16,
        padding: compact ? "18px 22px" : "24px 28px",
        fontFamily: theme.typography.fontFamily,
        display: "flex",
        flexDirection: "column",
        gap: compact ? 10 : 14,
        boxSizing: "border-box",
        ...style
      },
      children: [
        /* @__PURE__ */ jsxs15(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12
            },
            children: [
              /* @__PURE__ */ jsx15(
                "div",
                {
                  style: {
                    fontSize: Math.round(theme.typography.bodySize * 0.78),
                    fontWeight: 600,
                    color: theme.colors.textSecondary
                  },
                  children: label
                }
              ),
              badge && /* @__PURE__ */ jsx15(
                "div",
                {
                  style: {
                    padding: "4px 10px",
                    borderRadius: 8,
                    backgroundColor: theme.colors.surfaceElevated,
                    border: `1px solid ${theme.colors.borderSubtle}`,
                    fontSize: Math.round(theme.typography.bodySize * 0.56),
                    fontWeight: 700,
                    color: resolvedAccent
                  },
                  children: badge
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxs15(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 12
            },
            children: [
              /* @__PURE__ */ jsxs15(
                "div",
                {
                  style: {
                    fontSize: Math.round(
                      theme.typography.headingSize * (compact ? 0.85 : 1.05)
                    ),
                    fontWeight: 800,
                    lineHeight: 1.05,
                    color: theme.colors.textPrimary,
                    fontVariantNumeric: "tabular-nums"
                  },
                  children: [
                    prefix,
                    formatCountValue(animatedVal, decimalPlaces),
                    suffix
                  ]
                }
              ),
              delta !== void 0 && /* @__PURE__ */ jsxs15(
                "div",
                {
                  style: {
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "5px 11px",
                    borderRadius: 8,
                    backgroundColor: deltaBg,
                    color: deltaColor,
                    fontSize: Math.round(theme.typography.bodySize * 0.64),
                    fontWeight: 700,
                    fontVariantNumeric: "tabular-nums"
                  },
                  children: [
                    /* @__PURE__ */ jsx15("svg", { width: 12, height: 12, viewBox: "0 0 12 12", children: isPositiveDelta ? /* @__PURE__ */ jsx15("path", { d: "M6 2 L11 9 L1 9 Z", fill: deltaColor }) : /* @__PURE__ */ jsx15("path", { d: "M6 10 L11 3 L1 3 Z", fill: deltaColor }) }),
                    /* @__PURE__ */ jsxs15("span", { children: [
                      isPositiveDelta ? "+" : "",
                      delta.toFixed(1),
                      "%"
                    ] })
                  ]
                }
              )
            ]
          }
        ),
        (deltaLabel || targetLabel) && /* @__PURE__ */ jsxs15(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
              fontSize: Math.round(theme.typography.bodySize * 0.62),
              color: theme.colors.textMuted
            },
            children: [
              /* @__PURE__ */ jsx15("span", { children: deltaLabel }),
              targetLabel && /* @__PURE__ */ jsx15("span", { style: { fontWeight: 600, color: theme.colors.textSecondary }, children: targetLabel })
            ]
          }
        ),
        sparkGeom && /* @__PURE__ */ jsxs15(
          "svg",
          {
            width: sparkSvgW,
            height: sparkSvgH,
            viewBox: `0 0 ${sparkSvgW} ${sparkSvgH}`,
            style: { display: "block", width: "100%", height: "auto", marginTop: 2 },
            children: [
              /* @__PURE__ */ jsx15("defs", { children: /* @__PURE__ */ jsxs15("linearGradient", { id: gradId, x1: "0", y1: "0", x2: "0", y2: "1", children: [
                /* @__PURE__ */ jsx15("stop", { offset: "0%", stopColor: resolvedAccent, stopOpacity: 0.34 }),
                /* @__PURE__ */ jsx15("stop", { offset: "100%", stopColor: resolvedAccent, stopOpacity: 0 })
              ] }) }),
              /* @__PURE__ */ jsx15(
                "path",
                {
                  d: sparkGeom.areaD,
                  fill: `url(#${gradId})`,
                  opacity: sparkProgress
                }
              ),
              /* @__PURE__ */ jsx15(
                "path",
                {
                  d: sparkGeom.lineD,
                  fill: "none",
                  stroke: resolvedAccent,
                  strokeWidth: 3,
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  strokeDasharray: sparkGeom.length,
                  strokeDashoffset: sparkGeom.length * (1 - sparkProgress)
                }
              ),
              /* @__PURE__ */ jsx15(
                "circle",
                {
                  cx: sparkGeom.lastPt.x,
                  cy: sparkGeom.lastPt.y,
                  r: 5,
                  fill: resolvedAccent,
                  stroke: theme.colors.background,
                  strokeWidth: 2,
                  opacity: sparkProgress >= 0.9 ? 1 : 0
                }
              )
            ]
          }
        )
      ]
    }
  ) }) });
};

// src/libs/charts/StatSummaryPanel.tsx
import { interpolate as interpolate7 } from "remotion";
import {
  Latex,
  toRgba as toRgba2,
  useSafeFrame as useSafeFrame14,
  useVideoTheme as useVideoTheme16
} from "@lib/core";
import { jsx as jsx16, jsxs as jsxs16 } from "react/jsx-runtime";
var StatSummaryPanel = ({
  title = "T\xF3m t\u1EAFt Th\u1ED1ng k\xEA M\xF4 t\u1EA3",
  subtitle,
  metrics,
  columns = 3,
  staggerFrames = 6,
  delayFrames = 0,
  durationFrames = 18,
  style
}) => {
  const theme = useVideoTheme16();
  const frame = useSafeFrame14();
  return /* @__PURE__ */ jsxs16(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 16,
        padding: 22,
        borderRadius: theme.layout.radiusLg,
        backgroundColor: toRgba2(theme.colors.surfaceElevated, 0.92),
        border: `1.5px solid ${toRgba2(theme.colors.border, 0.85)}`,
        fontFamily: theme.typography.fontFamily,
        color: theme.colors.textPrimary,
        ...style
      },
      children: [
        /* @__PURE__ */ jsxs16("div", { children: [
          /* @__PURE__ */ jsx16("div", { style: { fontSize: 22, fontWeight: 700 }, children: title }),
          subtitle && /* @__PURE__ */ jsx16(
            "div",
            {
              style: {
                fontSize: 15,
                color: theme.colors.textSecondary,
                marginTop: 4
              },
              children: subtitle
            }
          )
        ] }),
        /* @__PURE__ */ jsx16(
          "div",
          {
            style: {
              display: "grid",
              gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
              gap: 12
            },
            children: metrics.map((m, idx) => {
              const local = frame - (delayFrames + idx * staggerFrames);
              const p = durationFrames > 0 ? interpolate7(local, [0, durationFrames], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp"
              }) : local >= 0 ? 1 : 0;
              const toneColor = m.tone === "warning" ? theme.colors.warning : m.tone === "success" ? theme.colors.success : m.tone === "accent" ? theme.colors.accent : theme.colors.textSecondary;
              return /* @__PURE__ */ jsxs16(
                "div",
                {
                  style: {
                    padding: "12px 14px",
                    borderRadius: theme.layout.radiusMd,
                    backgroundColor: toRgba2(theme.colors.surface, 0.8),
                    border: `1px solid ${toRgba2(toneColor, 0.35)}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    opacity: p,
                    transform: `translateY(${((1 - p) * 10).toFixed(2)}px)`
                  },
                  children: [
                    /* @__PURE__ */ jsxs16(
                      "div",
                      {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 8
                        },
                        children: [
                          /* @__PURE__ */ jsx16(
                            "span",
                            {
                              style: {
                                fontSize: 14,
                                fontWeight: 600,
                                color: theme.colors.textSecondary
                              },
                              children: m.label
                            }
                          ),
                          m.symbolLatex && /* @__PURE__ */ jsx16(
                            Latex,
                            {
                              latex: m.symbolLatex,
                              fontSize: 16,
                              color: toneColor
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsx16(
                      "div",
                      {
                        style: {
                          fontSize: 26,
                          fontWeight: 700,
                          fontFamily: theme.typography.monoFamily,
                          color: m.tone && m.tone !== "default" ? toneColor : theme.colors.textPrimary
                        },
                        children: m.value
                      }
                    ),
                    m.note && /* @__PURE__ */ jsx16("div", { style: { fontSize: 12, color: theme.colors.textMuted }, children: m.note })
                  ]
                },
                `${m.label}-${idx}`
              );
            })
          }
        )
      ]
    }
  );
};

// src/libs/charts/DiscretePMFChart.tsx
import { interpolate as interpolate8 } from "remotion";
import {
  SvgLatex as SvgLatex8,
  toRgba as toRgba3,
  useSafeFrame as useSafeFrame15,
  useVideoTheme as useVideoTheme17
} from "@lib/core";
import { jsx as jsx17, jsxs as jsxs17 } from "react/jsx-runtime";
var DiscretePMFChart = ({
  outcomes,
  title = "Ph\xE2n ph\u1ED1i X\xE1c su\u1EA5t R\u1EDDi r\u1EA1c P(X = x)",
  expectedValue,
  highlightIndices = [],
  width = 880,
  height = 500,
  color,
  delayFrames = 0,
  durationFrames = 36,
  style
}) => {
  const theme = useVideoTheme17();
  const resolvedColor = color ?? theme.colors.accent;
  const frame = useSafeFrame15();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate8(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const padLeft = 80;
  const padRight = 40;
  const padTop = 72;
  const padBottom = 76;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const maxP = Math.max(0.1, ...outcomes.map((o) => o.p)) * 1.15;
  const n = Math.max(1, outcomes.length);
  const slotW = plotW / n;
  const barW = Math.min(54, slotW * 0.56);
  const hiSet = new Set(highlightIndices);
  const numericXs = outcomes.map((o) => Number(o.x)).filter(Number.isFinite);
  const expXPos = expectedValue !== void 0 && numericXs.length === outcomes.length && numericXs.length >= 2 ? (() => {
    const minX = numericXs[0];
    const maxX = numericXs[numericXs.length - 1];
    if (maxX === minX) return null;
    const ratio = (expectedValue - minX) / (maxX - minX);
    return padLeft + slotW / 2 + ratio * (plotW - slotW);
  })() : null;
  return /* @__PURE__ */ jsxs17(
    "svg",
    {
      viewBox: `0 0 ${width} ${height}`,
      width,
      height,
      role: "img",
      "aria-label": title,
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        ...style
      },
      children: [
        /* @__PURE__ */ jsx17(
          "text",
          {
            x: padLeft,
            y: 36,
            fill: theme.colors.textPrimary,
            fontSize: 22,
            fontWeight: 700,
            fontFamily: theme.typography.fontFamily,
            children: title
          }
        ),
        [0, 0.25, 0.5, 0.75, 1].map((t) => {
          const val = maxP * t;
          const y = padTop + plotH * (1 - t);
          return /* @__PURE__ */ jsxs17("g", { children: [
            /* @__PURE__ */ jsx17(
              "line",
              {
                x1: padLeft,
                y1: y,
                x2: width - padRight,
                y2: y,
                stroke: t === 0 ? theme.colors.axis : toRgba3(theme.colors.grid, 0.45),
                strokeWidth: t === 0 ? 2 : 1
              }
            ),
            /* @__PURE__ */ jsx17(
              "text",
              {
                x: padLeft - 12,
                y: y + 5,
                textAnchor: "end",
                fill: theme.colors.textMuted,
                fontSize: 13,
                fontFamily: theme.typography.monoFamily,
                children: val.toFixed(2)
              }
            )
          ] }, `grid-${t}`);
        }),
        outcomes.map((item, idx) => {
          const cx = padLeft + slotW * (idx + 0.5);
          const h = item.p / maxP * plotH * progress;
          const yTop = padTop + plotH - h;
          const isHi = hiSet.has(idx);
          const barTone = isHi ? theme.colors.warning : resolvedColor;
          return /* @__PURE__ */ jsxs17("g", { children: [
            /* @__PURE__ */ jsx17(
              "rect",
              {
                x: cx - barW / 2,
                y: yTop,
                width: barW,
                height: Math.max(0, h),
                rx: 6,
                fill: toRgba3(barTone, isHi ? 0.55 : 0.35),
                stroke: barTone,
                strokeWidth: 2
              }
            ),
            progress > 0.5 && /* @__PURE__ */ jsx17(
              "text",
              {
                x: cx,
                y: yTop - 8,
                textAnchor: "middle",
                fill: barTone,
                fontSize: 14,
                fontWeight: 600,
                fontFamily: theme.typography.monoFamily,
                opacity: Math.min(1, (progress - 0.5) * 2),
                children: item.p.toFixed(3).replace(/0+$/, "").replace(/\.$/, "")
              }
            ),
            /* @__PURE__ */ jsx17(
              SvgLatex8,
              {
                latex: item.label ?? String(item.x),
                x: cx,
                y: padTop + plotH + 26,
                fontSize: 18,
                color: theme.colors.textPrimary
              }
            )
          ] }, `pmf-${idx}`);
        }),
        expXPos !== null && progress > 0.6 && /* @__PURE__ */ jsxs17("g", { opacity: Math.min(1, (progress - 0.6) * 2.5), children: [
          /* @__PURE__ */ jsx17(
            "line",
            {
              x1: expXPos,
              y1: padTop,
              x2: expXPos,
              y2: padTop + plotH,
              stroke: theme.colors.success,
              strokeWidth: 2.4,
              strokeDasharray: "6 4"
            }
          ),
          /* @__PURE__ */ jsx17(
            SvgLatex8,
            {
              latex: `E[X] = ${expectedValue}`,
              x: expXPos,
              y: padTop - 14,
              fontSize: 18,
              color: theme.colors.success
            }
          )
        ] })
      ]
    }
  );
};

// src/libs/charts/ContingencyTableView.tsx
import { interpolate as interpolate9 } from "remotion";
import {
  toRgba as toRgba4,
  useSafeFrame as useSafeFrame16,
  useVideoTheme as useVideoTheme18
} from "@lib/core";
import { jsx as jsx18, jsxs as jsxs18 } from "react/jsx-runtime";
var ContingencyTableView = ({
  title = "B\u1EA3ng ch\xE9o T\u1EA7n s\u1ED1 (Contingency Table)",
  rowLabels,
  colLabels,
  observed,
  expected,
  highlightCell,
  delayFrames = 0,
  durationFrames = 24,
  style
}) => {
  const theme = useVideoTheme18();
  const frame = useSafeFrame16();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate9(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const rowTotals = observed.map(
    (row) => row.reduce((sum, val) => sum + val, 0)
  );
  const colTotals = colLabels.map(
    (_, cIdx) => observed.reduce((sum, row) => sum + (row[cIdx] ?? 0), 0)
  );
  const grandTotal = rowTotals.reduce((sum, val) => sum + val, 0);
  return /* @__PURE__ */ jsxs18(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 14,
        padding: 20,
        borderRadius: theme.layout.radiusLg,
        backgroundColor: toRgba4(theme.colors.surfaceElevated, 0.92),
        border: `1.5px solid ${toRgba4(theme.colors.border, 0.85)}`,
        fontFamily: theme.typography.fontFamily,
        color: theme.colors.textPrimary,
        opacity: progress,
        ...style
      },
      children: [
        /* @__PURE__ */ jsx18("div", { style: { fontSize: 20, fontWeight: 700 }, children: title }),
        /* @__PURE__ */ jsxs18(
          "table",
          {
            style: {
              width: "100%",
              borderCollapse: "collapse",
              fontSize: 16
            },
            children: [
              /* @__PURE__ */ jsx18("thead", { children: /* @__PURE__ */ jsxs18(
                "tr",
                {
                  style: {
                    borderBottom: `1.5px solid ${toRgba4(theme.colors.border, 0.9)}`
                  },
                  children: [
                    /* @__PURE__ */ jsx18("th", { style: { padding: "10px 14px", textAlign: "left" } }),
                    colLabels.map((col) => /* @__PURE__ */ jsx18(
                      "th",
                      {
                        style: {
                          padding: "10px 14px",
                          textAlign: "center",
                          color: theme.colors.accent,
                          fontWeight: 700
                        },
                        children: col
                      },
                      col
                    )),
                    /* @__PURE__ */ jsx18(
                      "th",
                      {
                        style: {
                          padding: "10px 14px",
                          textAlign: "center",
                          color: theme.colors.textSecondary
                        },
                        children: "T\u1ED5ng h\xE0ng"
                      }
                    )
                  ]
                }
              ) }),
              /* @__PURE__ */ jsx18("tbody", { children: rowLabels.map((rowLabel, rIdx) => /* @__PURE__ */ jsxs18(
                "tr",
                {
                  style: {
                    borderBottom: `1px solid ${toRgba4(theme.colors.border, 0.45)}`
                  },
                  children: [
                    /* @__PURE__ */ jsx18(
                      "td",
                      {
                        style: {
                          padding: "10px 14px",
                          fontWeight: 700,
                          color: theme.colors.textSecondary
                        },
                        children: rowLabel
                      }
                    ),
                    colLabels.map((_, cIdx) => {
                      const obs = observed[rIdx]?.[cIdx] ?? 0;
                      const exp = expected?.[rIdx]?.[cIdx];
                      const isHi = highlightCell?.[0] === rIdx && highlightCell?.[1] === cIdx;
                      return /* @__PURE__ */ jsxs18(
                        "td",
                        {
                          style: {
                            padding: "10px 14px",
                            textAlign: "center",
                            backgroundColor: isHi ? toRgba4(theme.colors.warning, 0.18) : void 0
                          },
                          children: [
                            /* @__PURE__ */ jsx18(
                              "div",
                              {
                                style: {
                                  fontFamily: theme.typography.monoFamily,
                                  fontWeight: 700,
                                  fontSize: 18,
                                  color: isHi ? theme.colors.warning : theme.colors.textPrimary
                                },
                                children: obs
                              }
                            ),
                            exp !== void 0 && /* @__PURE__ */ jsxs18(
                              "div",
                              {
                                style: {
                                  fontFamily: theme.typography.monoFamily,
                                  fontSize: 12,
                                  color: theme.colors.textMuted
                                },
                                children: [
                                  "E: ",
                                  exp.toFixed(1)
                                ]
                              }
                            )
                          ]
                        },
                        `cell-${rIdx}-${cIdx}`
                      );
                    }),
                    /* @__PURE__ */ jsx18(
                      "td",
                      {
                        style: {
                          padding: "10px 14px",
                          textAlign: "center",
                          fontFamily: theme.typography.monoFamily,
                          fontWeight: 600,
                          color: theme.colors.textSecondary
                        },
                        children: rowTotals[rIdx]
                      }
                    )
                  ]
                },
                rowLabel
              )) }),
              /* @__PURE__ */ jsx18("tfoot", { children: /* @__PURE__ */ jsxs18("tr", { children: [
                /* @__PURE__ */ jsx18(
                  "td",
                  {
                    style: {
                      padding: "10px 14px",
                      fontWeight: 700,
                      color: theme.colors.textSecondary
                    },
                    children: "T\u1ED5ng c\u1ED9t"
                  }
                ),
                colTotals.map((tot, cIdx) => /* @__PURE__ */ jsx18(
                  "td",
                  {
                    style: {
                      padding: "10px 14px",
                      textAlign: "center",
                      fontFamily: theme.typography.monoFamily,
                      fontWeight: 600,
                      color: theme.colors.textSecondary
                    },
                    children: tot
                  },
                  `ctot-${cIdx}`
                )),
                /* @__PURE__ */ jsx18(
                  "td",
                  {
                    style: {
                      padding: "10px 14px",
                      textAlign: "center",
                      fontFamily: theme.typography.monoFamily,
                      fontWeight: 700,
                      color: theme.colors.success
                    },
                    children: grandTotal
                  }
                )
              ] }) })
            ]
          }
        )
      ]
    }
  );
};

// src/libs/charts/HypothesisTestStage.tsx
import { useMemo as useMemo11 } from "react";
import { interpolate as interpolate10 } from "remotion";
import {
  SvgLatex as SvgLatex9,
  toRgba as toRgba5,
  useSafeFrame as useSafeFrame17,
  useVideoTheme as useVideoTheme19
} from "@lib/core";
import { jsx as jsx19, jsxs as jsxs19 } from "react/jsx-runtime";
var stdNormalPdf = (z) => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
var HypothesisTestStage = ({
  title = "Ki\u1EC3m \u0111\u1ECBnh Gi\u1EA3 thuy\u1EBFt Th\u1ED1ng k\xEA",
  tailMode = "two-tailed",
  criticalValue = 1.96,
  observedStat,
  pValue = 0.014,
  alpha = 0.05,
  width = 880,
  height = 500,
  delayFrames = 0,
  durationFrames = 45,
  style
}) => {
  const theme = useVideoTheme19();
  const frame = useSafeFrame17();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate10(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const padLeft = 60;
  const padRight = 60;
  const padTop = 76;
  const padBottom = 86;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const zMin = -4;
  const zMax = 4;
  const yMax = 0.44;
  const toX = (z) => padLeft + (z - zMin) / (zMax - zMin) * plotW;
  const toY = (y) => padTop + plotH - y / yMax * plotH;
  const { curveD, rejectionPaths } = useMemo11(() => {
    const steps = 160;
    const cmds = [];
    for (let i = 0; i <= steps; i++) {
      const z = zMin + (zMax - zMin) * i / steps;
      cmds.push(
        `${i === 0 ? "M" : "L"} ${toX(z).toFixed(2)} ${toY(stdNormalPdf(z)).toFixed(2)}`
      );
    }
    const buildTail = (fromZ, toZ) => {
      const n = 48;
      const pts = [`M ${toX(fromZ).toFixed(2)} ${toY(0).toFixed(2)}`];
      for (let i = 0; i <= n; i++) {
        const z = fromZ + (toZ - fromZ) * i / n;
        pts.push(
          `L ${toX(z).toFixed(2)} ${toY(stdNormalPdf(z)).toFixed(2)}`
        );
      }
      pts.push(`L ${toX(toZ).toFixed(2)} ${toY(0).toFixed(2)} Z`);
      return pts.join(" ");
    };
    const tails = [];
    const crit = Math.abs(criticalValue);
    if (tailMode === "two-tailed") {
      tails.push(buildTail(zMin, -crit), buildTail(crit, zMax));
    } else if (tailMode === "right-tailed") {
      tails.push(buildTail(criticalValue, zMax));
    } else {
      tails.push(buildTail(zMin, criticalValue));
    }
    return { curveD: cmds.join(" "), rejectionPaths: tails };
  }, [tailMode, criticalValue, plotW, plotH]);
  const rejectNull = tailMode === "two-tailed" ? Math.abs(observedStat) >= Math.abs(criticalValue) : tailMode === "right-tailed" ? observedStat >= criticalValue : observedStat <= criticalValue;
  const pCurve = Math.min(1, progress * 2);
  const pStat = Math.max(0, Math.min(1, (progress - 0.35) * 1.55));
  const clampedObs = Math.max(zMin + 0.1, Math.min(zMax - 0.1, observedStat));
  const obsX = toX(clampedObs);
  const badgeTone = rejectNull ? theme.colors.danger : theme.colors.success;
  return /* @__PURE__ */ jsxs19(
    "svg",
    {
      viewBox: `0 0 ${width} ${height}`,
      width,
      height,
      role: "img",
      "aria-label": title,
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        ...style
      },
      children: [
        /* @__PURE__ */ jsx19(
          "text",
          {
            x: padLeft,
            y: 36,
            fill: theme.colors.textPrimary,
            fontSize: 22,
            fontWeight: 700,
            fontFamily: theme.typography.fontFamily,
            children: title
          }
        ),
        pCurve > 0.2 && rejectionPaths.map((d, idx) => /* @__PURE__ */ jsx19(
          "path",
          {
            d,
            fill: toRgba5(theme.colors.danger, 0.28 * pCurve),
            stroke: "none"
          },
          `tail-${idx}`
        )),
        /* @__PURE__ */ jsx19(
          "line",
          {
            x1: padLeft,
            y1: toY(0),
            x2: width - padRight,
            y2: toY(0),
            stroke: theme.colors.axis,
            strokeWidth: 2
          }
        ),
        /* @__PURE__ */ jsx19(
          "path",
          {
            d: curveD,
            fill: "none",
            stroke: theme.colors.accent,
            strokeWidth: 3,
            opacity: pCurve
          }
        ),
        pStat > 0 && /* @__PURE__ */ jsxs19("g", { opacity: pStat, children: [
          /* @__PURE__ */ jsx19(
            "line",
            {
              x1: obsX,
              y1: toY(0),
              x2: obsX,
              y2: padTop + 18,
              stroke: theme.colors.warning,
              strokeWidth: 2.8,
              strokeDasharray: "6 4"
            }
          ),
          /* @__PURE__ */ jsx19(
            "circle",
            {
              cx: obsX,
              cy: toY(0),
              r: 5.5,
              fill: theme.colors.warning
            }
          ),
          /* @__PURE__ */ jsx19(
            SvgLatex9,
            {
              latex: `z_{\\text{obs}} = ${observedStat.toFixed(2)}`,
              x: obsX,
              y: toY(0) + 30,
              fontSize: 18,
              color: theme.colors.warning
            }
          )
        ] }),
        pStat > 0.7 && /* @__PURE__ */ jsxs19("g", { opacity: Math.min(1, (pStat - 0.7) * 3.33), children: [
          /* @__PURE__ */ jsx19(
            "rect",
            {
              x: width - padRight - 270,
              y: 18,
              width: 270,
              height: 38,
              rx: 10,
              fill: toRgba5(badgeTone, 0.16),
              stroke: badgeTone,
              strokeWidth: 1.6
            }
          ),
          /* @__PURE__ */ jsxs19(
            "text",
            {
              x: width - padRight - 135,
              y: 42,
              textAnchor: "middle",
              fill: badgeTone,
              fontSize: 14,
              fontWeight: 700,
              fontFamily: theme.typography.fontFamily,
              children: [
                rejectNull ? "B\xE1c b\u1ECF H\u2080" : "Ch\u01B0a b\xE1c b\u1ECF H\u2080",
                " \xB7 p=",
                pValue.toFixed(3),
                " (\u03B1=",
                alpha,
                ")"
              ]
            }
          )
        ] })
      ]
    }
  );
};

// src/libs/charts/ConfidenceIntervalPlot.tsx
import { interpolate as interpolate11 } from "remotion";
import {
  toRgba as toRgba6,
  useSafeFrame as useSafeFrame18,
  useVideoTheme as useVideoTheme20
} from "@lib/core";
import { jsx as jsx20, jsxs as jsxs20 } from "react/jsx-runtime";
var ConfidenceIntervalPlot = ({
  title = "Bi\u1EC3u \u0111\u1ED3 Kho\u1EA3ng Tin c\u1EADy (Forest Plot)",
  intervals,
  referenceValue,
  domain,
  width = 880,
  height = 480,
  delayFrames = 0,
  durationFrames = 36,
  style
}) => {
  const theme = useVideoTheme20();
  const frame = useSafeFrame18();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate11(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const allVals = intervals.flatMap((iv) => [iv.lower, iv.upper, iv.estimate]);
  if (referenceValue !== void 0) allVals.push(referenceValue);
  const rawMin = allVals.length > 0 ? Math.min(...allVals) : 0;
  const rawMax = allVals.length > 0 ? Math.max(...allVals) : 10;
  const span = Math.max(1, rawMax - rawMin);
  const xMin = domain ? domain[0] : rawMin - span * 0.15;
  const xMax = domain ? domain[1] : rawMax + span * 0.15;
  const padLeft = 170;
  const padRight = 50;
  const padTop = 74;
  const padBottom = 56;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const toX = (val) => padLeft + (val - xMin) / Math.max(1e-6, xMax - xMin) * plotW;
  const n = Math.max(1, intervals.length);
  const rowStep = plotH / n;
  return /* @__PURE__ */ jsxs20(
    "svg",
    {
      viewBox: `0 0 ${width} ${height}`,
      width,
      height,
      role: "img",
      "aria-label": title,
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        ...style
      },
      children: [
        /* @__PURE__ */ jsx20(
          "text",
          {
            x: 36,
            y: 36,
            fill: theme.colors.textPrimary,
            fontSize: 22,
            fontWeight: 700,
            fontFamily: theme.typography.fontFamily,
            children: title
          }
        ),
        referenceValue !== void 0 && /* @__PURE__ */ jsxs20("g", { children: [
          /* @__PURE__ */ jsx20(
            "line",
            {
              x1: toX(referenceValue),
              y1: padTop,
              x2: toX(referenceValue),
              y2: padTop + plotH,
              stroke: theme.colors.warning,
              strokeWidth: 2,
              strokeDasharray: "6 5"
            }
          ),
          /* @__PURE__ */ jsxs20(
            "text",
            {
              x: toX(referenceValue),
              y: padTop - 10,
              textAnchor: "middle",
              fill: theme.colors.warning,
              fontSize: 14,
              fontWeight: 700,
              fontFamily: theme.typography.monoFamily,
              children: [
                "\u03B8\u2080 = ",
                referenceValue
              ]
            }
          )
        ] }),
        intervals.map((iv, idx) => {
          const cy = padTop + rowStep * (idx + 0.5);
          const cx = toX(iv.estimate);
          const curLo = iv.estimate + (iv.lower - iv.estimate) * progress;
          const curHi = iv.estimate + (iv.upper - iv.estimate) * progress;
          const x1 = toX(curLo);
          const x2 = toX(curHi);
          const capturesRef = referenceValue === void 0 || iv.lower <= referenceValue && referenceValue <= iv.upper;
          const tone = capturesRef ? theme.colors.success : theme.colors.danger;
          return /* @__PURE__ */ jsxs20("g", { children: [
            /* @__PURE__ */ jsx20(
              "line",
              {
                x1: padLeft,
                y1: cy,
                x2: width - padRight,
                y2: cy,
                stroke: toRgba6(theme.colors.grid, 0.35),
                strokeWidth: 1
              }
            ),
            /* @__PURE__ */ jsx20(
              "text",
              {
                x: padLeft - 14,
                y: cy + 5,
                textAnchor: "end",
                fill: theme.colors.textSecondary,
                fontSize: 15,
                fontWeight: 600,
                fontFamily: theme.typography.fontFamily,
                children: iv.label
              }
            ),
            /* @__PURE__ */ jsx20(
              "line",
              {
                x1,
                y1: cy,
                x2,
                y2: cy,
                stroke: tone,
                strokeWidth: 3.2,
                strokeLinecap: "round"
              }
            ),
            /* @__PURE__ */ jsx20(
              "line",
              {
                x1,
                y1: cy - 8,
                x2: x1,
                y2: cy + 8,
                stroke: tone,
                strokeWidth: 2.4
              }
            ),
            /* @__PURE__ */ jsx20(
              "line",
              {
                x1: x2,
                y1: cy - 8,
                x2,
                y2: cy + 8,
                stroke: tone,
                strokeWidth: 2.4
              }
            ),
            /* @__PURE__ */ jsx20(
              "circle",
              {
                cx,
                cy,
                r: 5.5,
                fill: tone,
                stroke: theme.colors.background,
                strokeWidth: 1.8
              }
            )
          ] }, `${iv.label}-${idx}`);
        })
      ]
    }
  );
};

// src/libs/charts/MarkovChainView.tsx
import { useMemo as useMemo12 } from "react";
import {
  toRgba as toRgba7,
  useSafeFrame as useSafeFrame19,
  useVideoTheme as useVideoTheme21
} from "@lib/core";
import { jsx as jsx21, jsxs as jsxs21 } from "react/jsx-runtime";
var MarkovChainView = ({
  title = "X\xEDch Markov & Ph\xE2n ph\u1ED1i D\u1EEBng",
  states,
  matrix,
  initialDistribution,
  maxSteps = 8,
  stepFrames = 12,
  delayFrames = 0,
  style
}) => {
  const theme = useVideoTheme21();
  const frame = useSafeFrame19();
  const history = useMemo12(() => {
    const n = states.length;
    if (n === 0) return [];
    let cur = initialDistribution && initialDistribution.length === n ? [...initialDistribution] : states.map((_, idx) => idx === 0 ? 1 : 0);
    const out = [cur];
    for (let s = 0; s < maxSteps; s++) {
      const next = new Array(n).fill(0);
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          next[j] += cur[i] * (matrix[i]?.[j] ?? 0);
        }
      }
      cur = next;
      out.push(cur);
    }
    return out;
  }, [states, matrix, initialDistribution, maxSteps]);
  const localFrame = Math.max(0, frame - delayFrames);
  const stepIdx = history.length > 0 ? Math.min(history.length - 1, Math.floor(localFrame / Math.max(1, stepFrames))) : 0;
  const dist = history[stepIdx] ?? [];
  return /* @__PURE__ */ jsxs21(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 18,
        padding: 22,
        borderRadius: theme.layout.radiusLg,
        backgroundColor: toRgba7(theme.colors.surfaceElevated, 0.92),
        border: `1.5px solid ${toRgba7(theme.colors.border, 0.85)}`,
        fontFamily: theme.typography.fontFamily,
        color: theme.colors.textPrimary,
        ...style
      },
      children: [
        /* @__PURE__ */ jsxs21(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12
            },
            children: [
              /* @__PURE__ */ jsx21("span", { style: { fontSize: 20, fontWeight: 700 }, children: title }),
              /* @__PURE__ */ jsxs21(
                "span",
                {
                  style: {
                    padding: "4px 12px",
                    borderRadius: 999,
                    backgroundColor: toRgba7(theme.colors.accent, 0.16),
                    border: `1px solid ${toRgba7(theme.colors.accent, 0.45)}`,
                    fontFamily: theme.typography.monoFamily,
                    fontSize: 14,
                    fontWeight: 700,
                    color: theme.colors.accent
                  },
                  children: [
                    "B\u01B0\u1EDBc n = ",
                    stepIdx
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsx21("div", { style: { display: "flex", flexDirection: "column", gap: 10 }, children: states.map((st, idx) => {
          const prob = dist[idx] ?? 0;
          const tone = theme.colors.seriesPalette[idx % theme.colors.seriesPalette.length];
          return /* @__PURE__ */ jsxs21(
            "div",
            {
              style: {
                display: "grid",
                gridTemplateColumns: "110px 1fr 72px",
                alignItems: "center",
                gap: 12
              },
              children: [
                /* @__PURE__ */ jsx21(
                  "span",
                  {
                    style: {
                      fontSize: 15,
                      fontWeight: 600,
                      color: theme.colors.textSecondary
                    },
                    children: st
                  }
                ),
                /* @__PURE__ */ jsx21(
                  "div",
                  {
                    style: {
                      height: 22,
                      borderRadius: 6,
                      backgroundColor: toRgba7(theme.colors.surface, 0.85),
                      border: `1px solid ${toRgba7(theme.colors.border, 0.6)}`,
                      overflow: "hidden"
                    },
                    children: /* @__PURE__ */ jsx21(
                      "div",
                      {
                        style: {
                          width: `${Math.max(0, Math.min(100, prob * 100)).toFixed(1)}%`,
                          height: "100%",
                          backgroundColor: tone
                        }
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxs21(
                  "span",
                  {
                    style: {
                      textAlign: "right",
                      fontFamily: theme.typography.monoFamily,
                      fontSize: 15,
                      fontWeight: 700,
                      color: tone
                    },
                    children: [
                      (prob * 100).toFixed(1),
                      "%"
                    ]
                  }
                )
              ]
            },
            st
          );
        }) })
      ]
    }
  );
};

// src/libs/charts/MonteCarloConvergence.tsx
import { interpolate as interpolate12 } from "remotion";
import {
  toRgba as toRgba8,
  useSafeFrame as useSafeFrame20,
  useVideoTheme as useVideoTheme22
} from "@lib/core";
import { jsx as jsx22, jsxs as jsxs22 } from "react/jsx-runtime";
var MonteCarloConvergence = ({
  title = "H\u1ED9i t\u1EE5 Th\u1EF1c nghi\u1EC7m Monte Carlo",
  estimates,
  theoreticalValue,
  theoreticalLabel = "L\xFD thuy\u1EBFt",
  width = 880,
  height = 480,
  delayFrames = 0,
  durationFrames = 48,
  style
}) => {
  const theme = useVideoTheme22();
  const frame = useSafeFrame20();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate12(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const padLeft = 80;
  const padRight = 50;
  const padTop = 74;
  const padBottom = 64;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const allY = [...estimates.map((e) => e.value), theoreticalValue];
  const minY = Math.min(...allY);
  const maxY = Math.max(...allY);
  const spanY = Math.max(0.05, maxY - minY);
  const y0 = minY - spanY * 0.2;
  const y1 = maxY + spanY * 0.2;
  const toX = (idx) => padLeft + (estimates.length <= 1 ? 0.5 : idx / (estimates.length - 1)) * plotW;
  const toY = (val) => padTop + plotH - (val - y0) / (y1 - y0) * plotH;
  const visibleCount = progress <= 2e-3 ? 0 : Math.max(1, Math.ceil(estimates.length * progress));
  const visible = estimates.slice(0, visibleCount);
  const pathD = visible.map(
    (pt, idx) => `${idx === 0 ? "M" : "L"} ${toX(idx).toFixed(2)} ${toY(pt.value).toFixed(2)}`
  ).join(" ");
  const latest = visible[visible.length - 1];
  const refY = toY(theoreticalValue);
  return /* @__PURE__ */ jsxs22(
    "svg",
    {
      viewBox: `0 0 ${width} ${height}`,
      width,
      height,
      role: "img",
      "aria-label": title,
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        ...style
      },
      children: [
        /* @__PURE__ */ jsx22(
          "text",
          {
            x: padLeft,
            y: 36,
            fill: theme.colors.textPrimary,
            fontSize: 22,
            fontWeight: 700,
            fontFamily: theme.typography.fontFamily,
            children: title
          }
        ),
        /* @__PURE__ */ jsx22(
          "line",
          {
            x1: padLeft,
            y1: padTop + plotH,
            x2: width - padRight,
            y2: padTop + plotH,
            stroke: theme.colors.axis,
            strokeWidth: 2
          }
        ),
        /* @__PURE__ */ jsx22(
          "line",
          {
            x1: padLeft,
            y1: padTop,
            x2: padLeft,
            y2: padTop + plotH,
            stroke: theme.colors.axis,
            strokeWidth: 2
          }
        ),
        /* @__PURE__ */ jsx22(
          "line",
          {
            x1: padLeft,
            y1: refY,
            x2: width - padRight,
            y2: refY,
            stroke: theme.colors.success,
            strokeWidth: 2.2,
            strokeDasharray: "7 5"
          }
        ),
        /* @__PURE__ */ jsxs22(
          "text",
          {
            x: width - padRight,
            y: refY - 10,
            textAnchor: "end",
            fill: theme.colors.success,
            fontSize: 14,
            fontWeight: 700,
            fontFamily: theme.typography.monoFamily,
            children: [
              theoreticalLabel,
              ": ",
              theoreticalValue
            ]
          }
        ),
        pathD && /* @__PURE__ */ jsx22(
          "path",
          {
            d: pathD,
            fill: "none",
            stroke: theme.colors.accent,
            strokeWidth: 3,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        ),
        latest && /* @__PURE__ */ jsxs22("g", { children: [
          /* @__PURE__ */ jsx22(
            "circle",
            {
              cx: toX(visible.length - 1),
              cy: toY(latest.value),
              r: 5.5,
              fill: theme.colors.warning,
              stroke: theme.colors.background,
              strokeWidth: 2
            }
          ),
          /* @__PURE__ */ jsx22(
            "rect",
            {
              x: padLeft,
              y: padTop + plotH + 16,
              width: 240,
              height: 28,
              rx: 6,
              fill: toRgba8(theme.colors.surfaceElevated, 0.9),
              stroke: toRgba8(theme.colors.border, 0.8)
            }
          ),
          /* @__PURE__ */ jsxs22(
            "text",
            {
              x: padLeft + 12,
              y: padTop + plotH + 35,
              fill: theme.colors.textPrimary,
              fontSize: 13,
              fontFamily: theme.typography.monoFamily,
              children: [
                "N = ",
                latest.n,
                " \xB7 \u01AF\u1EDBc l\u01B0\u1EE3ng = ",
                latest.value.toFixed(4)
              ]
            }
          )
        ] })
      ]
    }
  );
};

// src/libs/charts/GrowthRateChart.tsx
import { interpolate as interpolate13 } from "remotion";
import {
  toRgba as toRgba9,
  useSafeFrame as useSafeFrame21,
  useVideoTheme as useVideoTheme23
} from "@lib/core";
import { jsx as jsx23, jsxs as jsxs23 } from "react/jsx-runtime";
var GrowthRateChart = ({
  title = "T\u0103ng tr\u01B0\u1EDFng Chu\u1ED7i Th\u1EDDi gian",
  points,
  cagrLabel,
  width = 880,
  height = 480,
  delayFrames = 0,
  durationFrames = 42,
  style
}) => {
  const theme = useVideoTheme23();
  const frame = useSafeFrame21();
  const localFrame = frame - delayFrames;
  const progress = durationFrames > 0 ? interpolate13(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const padLeft = 72;
  const padRight = 48;
  const padTop = 78;
  const padBottom = 68;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const vals = points.map((p) => p.value);
  const minV = vals.length > 0 ? Math.min(...vals) * 0.85 : 0;
  const maxV = vals.length > 0 ? Math.max(...vals) * 1.15 : 100;
  const span = Math.max(1, maxV - minV);
  const toX = (idx) => padLeft + (points.length <= 1 ? 0.5 : idx / (points.length - 1)) * plotW;
  const toY = (v) => padTop + plotH - (v - minV) / span * plotH;
  const visibleCount = progress <= 2e-3 ? 0 : Math.max(1, Math.ceil(points.length * progress));
  const visible = points.slice(0, visibleCount);
  const lineD = visible.map(
    (pt, idx) => `${idx === 0 ? "M" : "L"} ${toX(idx).toFixed(2)} ${toY(pt.value).toFixed(2)}`
  ).join(" ");
  return /* @__PURE__ */ jsxs23(
    "svg",
    {
      viewBox: `0 0 ${width} ${height}`,
      width,
      height,
      role: "img",
      "aria-label": title,
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        ...style
      },
      children: [
        /* @__PURE__ */ jsx23(
          "text",
          {
            x: padLeft,
            y: 36,
            fill: theme.colors.textPrimary,
            fontSize: 22,
            fontWeight: 700,
            fontFamily: theme.typography.fontFamily,
            children: title
          }
        ),
        cagrLabel && /* @__PURE__ */ jsxs23("g", { children: [
          /* @__PURE__ */ jsx23(
            "rect",
            {
              x: width - padRight - 170,
              y: 18,
              width: 170,
              height: 32,
              rx: 8,
              fill: toRgba9(theme.colors.success, 0.16),
              stroke: theme.colors.success,
              strokeWidth: 1.5
            }
          ),
          /* @__PURE__ */ jsx23(
            "text",
            {
              x: width - padRight - 85,
              y: 39,
              textAnchor: "middle",
              fill: theme.colors.success,
              fontSize: 14,
              fontWeight: 700,
              fontFamily: theme.typography.monoFamily,
              children: cagrLabel
            }
          )
        ] }),
        /* @__PURE__ */ jsx23(
          "line",
          {
            x1: padLeft,
            y1: padTop + plotH,
            x2: width - padRight,
            y2: padTop + plotH,
            stroke: theme.colors.axis,
            strokeWidth: 2
          }
        ),
        lineD && /* @__PURE__ */ jsx23(
          "path",
          {
            d: lineD,
            fill: "none",
            stroke: theme.colors.accent,
            strokeWidth: 3.2,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        ),
        visible.map((pt, idx) => {
          const cx = toX(idx);
          const cy = toY(pt.value);
          const prev = idx > 0 ? visible[idx - 1] : null;
          const pct = prev && prev.value !== 0 ? (pt.value - prev.value) / Math.abs(prev.value) * 100 : null;
          return /* @__PURE__ */ jsxs23("g", { children: [
            /* @__PURE__ */ jsx23(
              "circle",
              {
                cx,
                cy,
                r: 5.5,
                fill: theme.colors.accent,
                stroke: theme.colors.background,
                strokeWidth: 2
              }
            ),
            /* @__PURE__ */ jsx23(
              "text",
              {
                x: cx,
                y: padTop + plotH + 26,
                textAnchor: "middle",
                fill: theme.colors.textSecondary,
                fontSize: 14,
                fontFamily: theme.typography.fontFamily,
                children: pt.label
              }
            ),
            pct !== null && /* @__PURE__ */ jsx23(
              "text",
              {
                x: (toX(idx - 1) + cx) / 2,
                y: (toY(prev.value) + cy) / 2 - 12,
                textAnchor: "middle",
                fill: pct >= 0 ? theme.colors.success : theme.colors.danger,
                fontSize: 13,
                fontWeight: 700,
                fontFamily: theme.typography.monoFamily,
                children: pct >= 0 ? `+${pct.toFixed(1)}%` : `${pct.toFixed(1)}%`
              }
            )
          ] }, `${pt.label}-${idx}`);
        })
      ]
    }
  );
};
export {
  BarChart,
  BoxPlotChart,
  ComboChart,
  ComparisonMatrix,
  ConfidenceIntervalPlot,
  ContingencyTableView,
  DataTable,
  DiscretePMFChart,
  FunnelChart,
  GrowthRateChart,
  HeatmapMatrix,
  HistogramChart,
  HypothesisTestStage,
  KpiStatCard,
  LineChart,
  MarkovChainView,
  MonteCarloConvergence,
  PieDonutChart,
  RadarChart,
  ScatterRegressionChart,
  StatSummaryPanel,
  TraceTruthTable,
  WaterfallChart
};
//# sourceMappingURL=index.js.map
