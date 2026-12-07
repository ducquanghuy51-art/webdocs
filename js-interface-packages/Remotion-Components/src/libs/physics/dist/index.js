// src/libs/physics/PhysicsContext.tsx
import { createContext, useContext } from "react";
var PhysicsContext = createContext(null);
var usePhysicsStage = () => {
  const ctx = useContext(PhysicsContext);
  if (!ctx) {
    throw new Error("Physics components must be rendered inside <PhysicsStage>.");
  }
  return ctx;
};

// src/libs/physics/PhysicsStage.tsx
import { useMemo } from "react";
import { niceTickValues, SvgLatex, useSvgId, useVideoTheme } from "@lib/core";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
var PhysicsStage = ({
  children,
  width = 1200,
  height = 720,
  pixelsPerMeter = 100,
  origin,
  showGrid = true,
  showAxes = true,
  showArrows = true,
  showOriginLabel = true,
  showTicks = false,
  unitScale,
  clipStage = true,
  groundY,
  wallX,
  timeScale = 1,
  xLabel = "x\\ (\\text{m})",
  yLabel = "y\\ (\\text{m})",
  ariaLabel = "Physics simulation stage",
  style
}) => {
  const theme = useVideoTheme();
  const stageClipId = useSvgId("physics-stage-clip");
  const hatchId = useSvgId("physics-ground-hatch");
  const resolvedOrigin = useMemo(
    () => origin ?? [width * 0.2, height * 0.78],
    [origin, width, height]
  );
  const contextValue = useMemo(() => {
    const [ox2, oy2] = resolvedOrigin;
    return {
      width,
      height,
      pixelsPerMeter,
      origin: resolvedOrigin,
      timeScale,
      stageClipId: clipStage ? stageClipId : void 0,
      toSvgX: (mx) => ox2 + mx * pixelsPerMeter,
      toSvgY: (my) => oy2 - my * pixelsPerMeter
    };
  }, [width, height, pixelsPerMeter, resolvedOrigin, timeScale, clipStage, stageClipId]);
  const { toSvgX, toSvgY } = contextValue;
  const [ox, oy] = resolvedOrigin;
  const minDomainX = -ox / pixelsPerMeter;
  const maxDomainX = (width - ox) / pixelsPerMeter;
  const minDomainY = -(height - oy) / pixelsPerMeter;
  const maxDomainY = oy / pixelsPerMeter;
  const xGridLines = useMemo(() => {
    if (unitScale && unitScale > 0) {
      const start = Math.ceil(minDomainX / unitScale) * unitScale;
      const out = [];
      for (let v = start; v <= maxDomainX + 1e-9 && out.length < 120; v += unitScale) {
        out.push(Number(v.toFixed(6)));
      }
      return out;
    }
    return niceTickValues([minDomainX, maxDomainX], Math.max(4, Math.round(width / 120)));
  }, [unitScale, minDomainX, maxDomainX, width]);
  const yGridLines = useMemo(() => {
    if (unitScale && unitScale > 0) {
      const start = Math.ceil(minDomainY / unitScale) * unitScale;
      const out = [];
      for (let v = start; v <= maxDomainY + 1e-9 && out.length < 120; v += unitScale) {
        out.push(Number(v.toFixed(6)));
      }
      return out;
    }
    return niceTickValues([minDomainY, maxDomainY], Math.max(4, Math.round(height / 120)));
  }, [unitScale, minDomainY, maxDomainY, height]);
  const axisOriginVisible = ox >= 24 && ox <= width - 24 && oy >= 24 && oy <= height - 24;
  return /* @__PURE__ */ jsx(PhysicsContext.Provider, { value: contextValue, children: /* @__PURE__ */ jsxs(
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
        /* @__PURE__ */ jsxs("defs", { children: [
          clipStage && /* @__PURE__ */ jsx("clipPath", { id: stageClipId, children: /* @__PURE__ */ jsx("rect", { x: 0, y: 0, width, height }) }),
          /* @__PURE__ */ jsx(
            "pattern",
            {
              id: hatchId,
              width: 12,
              height: 12,
              patternUnits: "userSpaceOnUse",
              patternTransform: "rotate(45)",
              children: /* @__PURE__ */ jsx("line", { x1: 0, y1: 0, x2: 0, y2: 12, stroke: theme.colors.textMuted, strokeWidth: 1.6, strokeOpacity: 0.45 })
            }
          )
        ] }),
        showGrid && xGridLines.map((gx) => /* @__PURE__ */ jsx(
          "line",
          {
            x1: toSvgX(gx),
            y1: 0,
            x2: toSvgX(gx),
            y2: height,
            stroke: theme.colors.grid,
            strokeWidth: 1.5
          },
          `pgx-${gx}`
        )),
        showGrid && yGridLines.map((gy) => /* @__PURE__ */ jsx(
          "line",
          {
            x1: 0,
            y1: toSvgY(gy),
            x2: width,
            y2: toSvgY(gy),
            stroke: theme.colors.grid,
            strokeWidth: 1.5
          },
          `pgy-${gy}`
        )),
        groundY !== void 0 && /* @__PURE__ */ jsxs("g", { children: [
          /* @__PURE__ */ jsx(
            "rect",
            {
              x: 0,
              y: toSvgY(groundY),
              width,
              height: 14,
              fill: `url(#${hatchId})`
            }
          ),
          /* @__PURE__ */ jsx(
            "line",
            {
              x1: 0,
              y1: toSvgY(groundY),
              x2: width,
              y2: toSvgY(groundY),
              stroke: theme.colors.textSecondary,
              strokeWidth: 3
            }
          )
        ] }),
        wallX !== void 0 && /* @__PURE__ */ jsxs("g", { children: [
          /* @__PURE__ */ jsx(
            "rect",
            {
              x: toSvgX(wallX) - 14,
              y: 0,
              width: 14,
              height,
              fill: `url(#${hatchId})`
            }
          ),
          /* @__PURE__ */ jsx(
            "line",
            {
              x1: toSvgX(wallX),
              y1: 0,
              x2: toSvgX(wallX),
              y2: height,
              stroke: theme.colors.textSecondary,
              strokeWidth: 3
            }
          )
        ] }),
        showAxes && /* @__PURE__ */ jsxs("g", { children: [
          /* @__PURE__ */ jsx(
            "line",
            {
              x1: 24,
              y1: oy,
              x2: width - 24,
              y2: oy,
              stroke: theme.colors.axis,
              strokeWidth: 2.5
            }
          ),
          /* @__PURE__ */ jsx(
            "line",
            {
              x1: ox,
              y1: height - 24,
              x2: ox,
              y2: 24,
              stroke: theme.colors.axis,
              strokeWidth: 2.5
            }
          ),
          showArrows && /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx(
              "polygon",
              {
                points: `${width - 14},${oy} ${width - 28},${oy - 7} ${width - 28},${oy + 7}`,
                fill: theme.colors.axis
              }
            ),
            /* @__PURE__ */ jsx(
              "polygon",
              {
                points: `${ox},14 ${ox - 7},28 ${ox + 7},28`,
                fill: theme.colors.axis
              }
            )
          ] }),
          showTicks && xGridLines.filter((v) => Math.abs(v) > 1e-6).map((gx) => {
            const sx = toSvgX(gx);
            if (sx < 40 || sx > width - 60) return null;
            return /* @__PURE__ */ jsxs("g", { children: [
              /* @__PURE__ */ jsx("line", { x1: sx, y1: oy - 5, x2: sx, y2: oy + 5, stroke: theme.colors.axis, strokeWidth: 2 }),
              /* @__PURE__ */ jsx(SvgLatex, { latex: String(gx), x: sx, y: oy + 22, fontSize: 18, color: theme.colors.textMuted, halo: true })
            ] }, `ptx-${gx}`);
          }),
          showTicks && yGridLines.filter((v) => Math.abs(v) > 1e-6).map((gy) => {
            const sy = toSvgY(gy);
            if (sy < 45 || sy > height - 35) return null;
            return /* @__PURE__ */ jsxs("g", { children: [
              /* @__PURE__ */ jsx("line", { x1: ox - 5, y1: sy, x2: ox + 5, y2: sy, stroke: theme.colors.axis, strokeWidth: 2 }),
              /* @__PURE__ */ jsx(SvgLatex, { latex: String(gy), x: ox - 16, y: sy, fontSize: 18, color: theme.colors.textMuted, anchor: "end", halo: true })
            ] }, `pty-${gy}`);
          }),
          showOriginLabel && axisOriginVisible && /* @__PURE__ */ jsx(
            SvgLatex,
            {
              latex: "O",
              x: ox - 14,
              y: oy + 20,
              fontSize: 20,
              color: theme.colors.textMuted,
              anchor: "end",
              halo: true
            }
          ),
          /* @__PURE__ */ jsx(
            SvgLatex,
            {
              latex: xLabel,
              x: width - 36,
              y: oy + 28,
              fontSize: 22,
              color: theme.colors.textMuted,
              anchor: "end",
              boxWidth: 140,
              halo: true
            }
          ),
          /* @__PURE__ */ jsx(
            SvgLatex,
            {
              latex: yLabel,
              x: ox + 16,
              y: 38,
              fontSize: 22,
              color: theme.colors.textMuted,
              anchor: "start",
              boxWidth: 140,
              halo: true
            }
          )
        ] }),
        /* @__PURE__ */ jsx("g", { clipPath: clipStage ? `url(#${stageClipId})` : void 0, children })
      ]
    }
  ) });
};

// src/libs/physics/ForceVector.tsx
import { spring } from "remotion";
import { SvgLatex as SvgLatex2, useSafeFrame, useSafeVideoConfig, useVideoTheme as useVideoTheme2 } from "@lib/core";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
var ForceVector = ({
  origin,
  fx,
  fy,
  originAt,
  vectorAt,
  anchorMode = "tail",
  scale = 1,
  label = "\\vec{F}",
  fxLabel = "F_x",
  fyLabel = "F_y",
  showAngleArc = false,
  angleRefDeg = 0,
  angleLabel = "\\alpha",
  halo = true,
  color,
  strokeWidth = 4.5,
  showComponents = false,
  delayFrames = 0
}) => {
  const theme = useVideoTheme2();
  const resolvedColor = color ?? theme.colors.accent;
  const frame = useSafeFrame();
  const { fps } = useSafeVideoConfig();
  const { timeScale, toSvgX, toSvgY } = usePhysicsStage();
  const localFrame = Math.max(0, frame - delayFrames);
  const t = localFrame / fps * timeScale;
  const progress = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 130 }
  });
  const [ox, oy] = originAt ? originAt(t) : origin;
  const [vx, vy] = vectorAt ? vectorAt(t) : [fx, fy];
  const anchorX = toSvgX(ox);
  const anchorY = toSvgY(oy);
  const vecEndX = toSvgX(ox + vx * scale);
  const vecEndY = toSvgY(oy + vy * scale);
  const dxFull = vecEndX - anchorX;
  const dyFull = vecEndY - anchorY;
  const x1 = anchorMode === "tip" ? anchorX - dxFull : anchorX;
  const y1 = anchorMode === "tip" ? anchorY - dyFull : anchorY;
  const targetX = anchorMode === "tip" ? anchorX : vecEndX;
  const targetY = anchorMode === "tip" ? anchorY : vecEndY;
  const x2 = x1 + (targetX - x1) * progress;
  const y2 = y1 + (targetY - y1) * progress;
  const angle = Math.atan2(targetY - y1, targetX - x1);
  const headSize = 14;
  const tipLeftX = x2 - headSize * Math.cos(angle - Math.PI / 6);
  const tipLeftY = y2 - headSize * Math.sin(angle - Math.PI / 6);
  const tipRightX = x2 - headSize * Math.cos(angle + Math.PI / 6);
  const tipRightY = y2 - headSize * Math.sin(angle + Math.PI / 6);
  const nx = -Math.sin(angle);
  const ny = Math.cos(angle);
  const labelX = (x1 + x2) / 2 + nx * 30;
  const labelY = (y1 + y2) / 2 + ny * 30;
  const renderAngleArc = () => {
    if (!showAngleArc || progress < 0.3) {
      return null;
    }
    const lenPx = Math.hypot(x2 - x1, y2 - y1);
    const r = Math.min(48, lenPx * 0.45);
    if (r < 12) return null;
    const refSvgRad = -angleRefDeg * Math.PI / 180;
    let delta = angle - refSvgRad;
    while (delta > Math.PI) delta -= 2 * Math.PI;
    while (delta < -Math.PI) delta += 2 * Math.PI;
    if (Math.abs(delta) < 0.04) return null;
    const pStart = { x: x1 + r * Math.cos(refSvgRad), y: y1 + r * Math.sin(refSvgRad) };
    const pEnd = { x: x1 + r * Math.cos(angle), y: y1 + r * Math.sin(angle) };
    const sweepFlag = delta >= 0 ? 1 : 0;
    const midAngle = refSvgRad + delta / 2;
    return /* @__PURE__ */ jsxs2("g", { opacity: progress, children: [
      /* @__PURE__ */ jsx2(
        "line",
        {
          x1,
          y1,
          x2: x1 + (r + 18) * Math.cos(refSvgRad),
          y2: y1 + (r + 18) * Math.sin(refSvgRad),
          stroke: theme.colors.textMuted,
          strokeWidth: 1.6,
          strokeDasharray: "5 4"
        }
      ),
      /* @__PURE__ */ jsx2(
        "path",
        {
          d: `M ${pStart.x.toFixed(2)} ${pStart.y.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 ${sweepFlag} ${pEnd.x.toFixed(2)} ${pEnd.y.toFixed(2)}`,
          fill: "none",
          stroke: resolvedColor,
          strokeWidth: 2
        }
      ),
      angleLabel && /* @__PURE__ */ jsx2(
        SvgLatex2,
        {
          latex: angleLabel,
          x: x1 + (r + 22) * Math.cos(midAngle),
          y: y1 + (r + 22) * Math.sin(midAngle),
          fontSize: 20,
          color: resolvedColor,
          halo
        }
      )
    ] });
  };
  return /* @__PURE__ */ jsxs2("g", { opacity: progress > 0.02 ? 1 : 0, children: [
    showComponents && /* @__PURE__ */ jsxs2("g", { opacity: progress, children: [
      /* @__PURE__ */ jsx2(
        "line",
        {
          x1,
          y1,
          x2,
          y2: y1,
          stroke: theme.colors.textMuted,
          strokeWidth: 2.5,
          strokeDasharray: "7 5"
        }
      ),
      /* @__PURE__ */ jsx2(
        "line",
        {
          x1: x2,
          y1,
          x2,
          y2,
          stroke: theme.colors.textMuted,
          strokeWidth: 2.5,
          strokeDasharray: "7 5"
        }
      ),
      /* @__PURE__ */ jsx2(
        SvgLatex2,
        {
          latex: fxLabel,
          x: (x1 + x2) / 2,
          y: y1 + (vy >= 0 ? 24 : -24),
          fontSize: 22,
          color: theme.colors.textMuted,
          anchor: "center",
          opacity: progress,
          halo
        }
      ),
      /* @__PURE__ */ jsx2(
        SvgLatex2,
        {
          latex: fyLabel,
          x: x2 + (vx >= 0 ? 26 : -26),
          y: (y1 + y2) / 2,
          fontSize: 22,
          color: theme.colors.textMuted,
          anchor: vx >= 0 ? "start" : "end",
          opacity: progress,
          halo
        }
      )
    ] }),
    renderAngleArc(),
    /* @__PURE__ */ jsx2(
      "line",
      {
        x1,
        y1,
        x2,
        y2,
        stroke: resolvedColor,
        strokeWidth,
        strokeLinecap: "round"
      }
    ),
    /* @__PURE__ */ jsx2(
      "polygon",
      {
        points: `${x2},${y2} ${tipLeftX},${tipLeftY} ${tipRightX},${tipRightY}`,
        fill: resolvedColor
      }
    ),
    label && /* @__PURE__ */ jsx2(
      SvgLatex2,
      {
        latex: label,
        x: labelX,
        y: labelY,
        fontSize: 26,
        color: resolvedColor,
        anchor: "center",
        opacity: progress,
        halo
      }
    )
  ] });
};

// src/libs/physics/VectorSumDiagram.tsx
import { useContext as useContext2 } from "react";
import { spring as spring2 } from "remotion";
import { SvgLatex as SvgLatex3, useSafeFrame as useSafeFrame2, useSafeVideoConfig as useSafeVideoConfig2, useVideoTheme as useVideoTheme3 } from "@lib/core";
import { Fragment as Fragment2, jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
var drawArrowSegment = (x1, y1, x2, y2, color, strokeWidth, headSize = 14) => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 2) {
    return null;
  }
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const actualHead = Math.min(headSize, len * 0.45);
  const tipLeftX = x2 - actualHead * Math.cos(angle - Math.PI / 6);
  const tipLeftY = y2 - actualHead * Math.sin(angle - Math.PI / 6);
  const tipRightX = x2 - actualHead * Math.cos(angle + Math.PI / 6);
  const tipRightY = y2 - actualHead * Math.sin(angle + Math.PI / 6);
  return /* @__PURE__ */ jsxs3(Fragment2, { children: [
    /* @__PURE__ */ jsx3(
      "line",
      {
        x1,
        y1,
        x2,
        y2,
        stroke: color,
        strokeWidth,
        strokeLinecap: "round"
      }
    ),
    /* @__PURE__ */ jsx3(
      "polygon",
      {
        points: `${x2},${y2} ${tipLeftX},${tipLeftY} ${tipRightX},${tipRightY}`,
        fill: color
      }
    )
  ] });
};
var VectorSumDiagram = ({
  origin = [0, 0],
  vectors,
  resultantLabel = "\\vec{F}_{hl}",
  resultantColor,
  mode = "parallelogram",
  scale = 1,
  showComponents = false,
  showResultant = true,
  halo = true,
  delayFrames = 0,
  staggerFrames = 14,
  width = 860,
  height = 580,
  pixelsPerMeter = 80,
  ariaLabel = "Force vector addition diagram",
  style
}) => {
  const theme = useVideoTheme3();
  const stageCtx = useContext2(PhysicsContext);
  const frame = useSafeFrame2();
  const { fps } = useSafeVideoConfig2();
  const effectivePpm = stageCtx ? stageCtx.pixelsPerMeter : pixelsPerMeter;
  const toSvgX = stageCtx ? stageCtx.toSvgX : (mx) => width * 0.28 + mx * effectivePpm;
  const toSvgY = stageCtx ? stageCtx.toSvgY : (my) => height * 0.66 - my * effectivePpm;
  const ox = toSvgX(origin[0]);
  const oy = toSvgY(origin[1]);
  const defaultPalette = [
    theme.colors.accent,
    theme.colors.warning,
    theme.colors.success,
    theme.colors.seriesPalette[1] ?? theme.colors.danger
  ];
  const resolvedResultantColor = resultantColor ?? theme.colors.danger;
  const totalFx = vectors.reduce((acc, v) => acc + v.fx, 0);
  const totalFy = vectors.reduce((acc, v) => acc + v.fy, 0);
  const resEndX = toSvgX(origin[0] + totalFx * scale);
  const resEndY = toSvgY(origin[1] + totalFy * scale);
  const guideDelay = delayFrames + vectors.length * staggerFrames;
  const guideProgress = spring2({
    frame: Math.max(0, frame - guideDelay),
    fps,
    config: { damping: 20, stiffness: 120 }
  });
  const resultantProgress = spring2({
    frame: Math.max(0, frame - (guideDelay + 10)),
    fps,
    config: { damping: 17, stiffness: 130 }
  });
  let accX = origin[0];
  let accY = origin[1];
  const polygonSteps = vectors.map((vec) => {
    const start = [accX, accY];
    accX += vec.fx * scale;
    accY += vec.fy * scale;
    const end = [accX, accY];
    return { start, end };
  });
  const resDx = resEndX - ox;
  const resDy = resEndY - oy;
  const resCurX = ox + resDx * resultantProgress;
  const resCurY = oy + resDy * resultantProgress;
  const resAngle = Math.atan2(resDy, resDx);
  const innerContent = /* @__PURE__ */ jsxs3("g", { style: stageCtx ? style : void 0, children: [
    showComponents && resultantProgress > 0.05 && /* @__PURE__ */ jsxs3("g", { opacity: resultantProgress * 0.85, children: [
      /* @__PURE__ */ jsx3(
        "line",
        {
          x1: ox,
          y1: oy,
          x2: resCurX,
          y2: oy,
          stroke: theme.colors.textMuted,
          strokeWidth: 2,
          strokeDasharray: "6 5"
        }
      ),
      /* @__PURE__ */ jsx3(
        "line",
        {
          x1: resCurX,
          y1: oy,
          x2: resCurX,
          y2: resCurY,
          stroke: theme.colors.textMuted,
          strokeWidth: 2,
          strokeDasharray: "6 5"
        }
      )
    ] }),
    mode === "parallelogram" && vectors.length >= 2 && guideProgress > 0.02 && /* @__PURE__ */ jsx3("g", { opacity: guideProgress * 0.85, children: vectors.map((vec, idx) => {
      const tipX = toSvgX(origin[0] + vec.fx * scale);
      const tipY = toSvgY(origin[1] + vec.fy * scale);
      const gx2 = tipX + (resEndX - tipX) * guideProgress;
      const gy2 = tipY + (resEndY - tipY) * guideProgress;
      return /* @__PURE__ */ jsx3(
        "line",
        {
          x1: tipX,
          y1: tipY,
          x2: gx2,
          y2: gy2,
          stroke: theme.colors.textMuted,
          strokeWidth: 2.2,
          strokeDasharray: "7 6"
        },
        `guide-${vec.id ?? idx}`
      );
    }) }),
    vectors.map((vec, idx) => {
      const vecProgress = spring2({
        frame: Math.max(0, frame - delayFrames - idx * staggerFrames),
        fps,
        config: { damping: 18, stiffness: 130 }
      });
      const color = vec.color ?? defaultPalette[idx % defaultPalette.length];
      const startM = mode === "polygon" ? polygonSteps[idx].start : origin;
      const endM = mode === "polygon" ? polygonSteps[idx].end : [origin[0] + vec.fx * scale, origin[1] + vec.fy * scale];
      const sx = toSvgX(startM[0]);
      const sy = toSvgY(startM[1]);
      const tx = toSvgX(endM[0]);
      const ty = toSvgY(endM[1]);
      const curX = sx + (tx - sx) * vecProgress;
      const curY = sy + (ty - sy) * vecProgress;
      const angle = Math.atan2(ty - sy, tx - sx);
      const nx = -Math.sin(angle);
      const ny = Math.cos(angle);
      const sideSign = idx % 2 === 0 ? -1 : 1;
      return /* @__PURE__ */ jsxs3("g", { opacity: vecProgress > 0.02 ? 1 : 0, children: [
        drawArrowSegment(sx, sy, curX, curY, color, 4, 13),
        vec.label && /* @__PURE__ */ jsx3(
          SvgLatex3,
          {
            latex: vec.label,
            x: (sx + curX) / 2 + nx * 26 * sideSign,
            y: (sy + curY) / 2 + ny * 26 * sideSign,
            fontSize: 24,
            color,
            opacity: vecProgress,
            halo
          }
        )
      ] }, `vec-${vec.id ?? idx}`);
    }),
    showResultant && vectors.length > 0 && resultantProgress > 0.02 && /* @__PURE__ */ jsxs3("g", { opacity: resultantProgress > 0.02 ? 1 : 0, children: [
      drawArrowSegment(ox, oy, resCurX, resCurY, resolvedResultantColor, 5.2, 16),
      resultantLabel && /* @__PURE__ */ jsx3(
        SvgLatex3,
        {
          latex: resultantLabel,
          x: resCurX + Math.cos(resAngle) * 28,
          y: resCurY + Math.sin(resAngle) * 28,
          fontSize: 26,
          color: resolvedResultantColor,
          opacity: resultantProgress,
          halo
        }
      )
    ] }),
    /* @__PURE__ */ jsx3(
      "circle",
      {
        cx: ox,
        cy: oy,
        r: 5.5,
        fill: theme.colors.background,
        stroke: theme.colors.textPrimary,
        strokeWidth: 2.5
      }
    )
  ] });
  if (stageCtx) {
    return innerContent;
  }
  return /* @__PURE__ */ jsx3(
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
      children: innerContent
    }
  );
};

// src/libs/physics/TrajectoryMotion.tsx
import { useMemo as useMemo2 } from "react";
import { SvgLatex as SvgLatex4, useSafeFrame as useSafeFrame3, useSafeVideoConfig as useSafeVideoConfig3, useVideoTheme as useVideoTheme4 } from "@lib/core";
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
var renderSmallArrow = (x1, y1, x2, y2, color, latex) => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 6) {
    return null;
  }
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = 11;
  const lx = x2 - head * Math.cos(angle - Math.PI / 6);
  const ly = y2 - head * Math.sin(angle - Math.PI / 6);
  const rx = x2 - head * Math.cos(angle + Math.PI / 6);
  const ry = y2 - head * Math.sin(angle + Math.PI / 6);
  return /* @__PURE__ */ jsxs4("g", { children: [
    /* @__PURE__ */ jsx4("line", { x1, y1, x2, y2, stroke: color, strokeWidth: 3, strokeLinecap: "round" }),
    /* @__PURE__ */ jsx4("polygon", { points: `${x2},${y2} ${lx},${ly} ${rx},${ry}`, fill: color }),
    /* @__PURE__ */ jsx4(
      SvgLatex4,
      {
        latex,
        x: x2 + Math.cos(angle) * 18,
        y: y2 + Math.sin(angle) * 18,
        fontSize: 21,
        color,
        halo: true
      }
    )
  ] });
};
var TrajectoryMotion = ({
  positionAt,
  velocityAt,
  accelerationAt,
  maxTimeSec,
  maxTime,
  samples = 80,
  showTrail = true,
  showGuidePath = true,
  showVelocity = false,
  showAcceleration = false,
  vectorScale = 0.22,
  strobeInterval,
  showProjections = false,
  objectRadius = 14,
  color,
  label,
  delayFrames = 0
}) => {
  const effMaxTime = maxTimeSec ?? maxTime ?? 3;
  const theme = useVideoTheme4();
  const resolvedColor = color ?? theme.colors.warning;
  const frame = useSafeFrame3();
  const { fps } = useSafeVideoConfig3();
  const { timeScale, toSvgX, toSvgY } = usePhysicsStage();
  const t = Math.min(effMaxTime, Math.max(0, frame - delayFrames) / fps * timeScale);
  const guidePath = useMemo2(() => {
    const pts = [];
    const safeSamples = Math.max(2, samples);
    for (let i = 0; i <= safeSamples; i++) {
      const sampleT = effMaxTime * i / safeSamples;
      const [px, py] = positionAt(sampleT);
      pts.push({ x: toSvgX(px), y: toSvgY(py) });
    }
    return pts.map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`).join(" ");
  }, [positionAt, effMaxTime, samples, toSvgX, toSvgY]);
  const trailPath = useMemo2(() => {
    if (t <= 0) {
      return "";
    }
    const pts = [];
    const trailSteps = Math.max(2, Math.round(t / Math.max(0.01, effMaxTime) * samples));
    for (let i = 0; i <= trailSteps; i++) {
      const sampleT = t * i / trailSteps;
      const [px, py] = positionAt(sampleT);
      pts.push({ x: toSvgX(px), y: toSvgY(py) });
    }
    return pts.map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`).join(" ");
  }, [positionAt, t, effMaxTime, samples, toSvgX, toSvgY]);
  const strobeDots = useMemo2(() => {
    if (!strobeInterval || strobeInterval <= 0) {
      return [];
    }
    const dots = [];
    for (let st = 0; st < t - 1e-4 && dots.length < 80; st += strobeInterval) {
      const [px, py] = positionAt(st);
      dots.push({
        x: toSvgX(px),
        y: toSvgY(py),
        opacity: 0.25 + 0.45 * (st / Math.max(0.01, t))
      });
    }
    return dots;
  }, [strobeInterval, t, positionAt, toSvgX, toSvgY]);
  const [currX, currY] = positionAt(t);
  const svgX = toSvgX(currX);
  const svgY = toSvgY(currY);
  const dt = 0.01;
  const [vx, vy] = useMemo2(() => {
    if (!showVelocity) return [0, 0];
    if (velocityAt) return velocityAt(t);
    const t0 = Math.max(0, t - dt);
    const t1 = Math.min(effMaxTime, t + dt);
    const span = Math.max(1e-5, t1 - t0);
    const [x0, y0] = positionAt(t0);
    const [x1, y1] = positionAt(t1);
    return [(x1 - x0) / span, (y1 - y0) / span];
  }, [showVelocity, velocityAt, positionAt, t, effMaxTime]);
  const [ax, ay] = useMemo2(() => {
    if (!showAcceleration) return [0, 0];
    if (accelerationAt) return accelerationAt(t);
    const t0 = Math.max(0, t - dt);
    const t1 = Math.min(effMaxTime, t + dt);
    const span = Math.max(1e-5, t1 - t0);
    const [x0, y0] = positionAt(t0);
    const [xm, ym] = positionAt(t);
    const [x1, y1] = positionAt(t1);
    return [
      (x1 - 2 * xm + x0) / (0.25 * span * span),
      (y1 - 2 * ym + y0) / (0.25 * span * span)
    ];
  }, [showAcceleration, accelerationAt, positionAt, t, effMaxTime]);
  const zeroX = toSvgX(0);
  const zeroY = toSvgY(0);
  return /* @__PURE__ */ jsxs4("g", { children: [
    showGuidePath && /* @__PURE__ */ jsx4(
      "path",
      {
        d: guidePath,
        fill: "none",
        stroke: theme.colors.border,
        strokeWidth: 2,
        strokeDasharray: "6 6"
      }
    ),
    showTrail && trailPath && /* @__PURE__ */ jsx4(
      "path",
      {
        d: trailPath,
        fill: "none",
        stroke: resolvedColor,
        strokeWidth: 4,
        strokeLinecap: "round"
      }
    ),
    showProjections && /* @__PURE__ */ jsxs4("g", { opacity: 0.65, children: [
      /* @__PURE__ */ jsx4("line", { x1: svgX, y1: svgY, x2: svgX, y2: zeroY, stroke: theme.colors.textMuted, strokeWidth: 1.8, strokeDasharray: "5 5" }),
      /* @__PURE__ */ jsx4("line", { x1: svgX, y1: svgY, x2: zeroX, y2: svgY, stroke: theme.colors.textMuted, strokeWidth: 1.8, strokeDasharray: "5 5" })
    ] }),
    strobeDots.map((d, idx) => /* @__PURE__ */ jsx4(
      "circle",
      {
        cx: d.x,
        cy: d.y,
        r: Math.max(5, objectRadius * 0.6),
        fill: resolvedColor,
        opacity: d.opacity
      },
      `st-${idx}`
    )),
    /* @__PURE__ */ jsx4("circle", { cx: svgX, cy: svgY, r: objectRadius, fill: resolvedColor }),
    /* @__PURE__ */ jsx4("circle", { cx: svgX, cy: svgY, r: objectRadius + 6, fill: "none", stroke: resolvedColor, opacity: 0.35, strokeWidth: 2 }),
    showVelocity && renderSmallArrow(
      svgX,
      svgY,
      toSvgX(currX + vx * vectorScale),
      toSvgY(currY + vy * vectorScale),
      theme.colors.success,
      "\\vec{v}"
    ),
    showAcceleration && renderSmallArrow(
      svgX,
      svgY,
      toSvgX(currX + ax * vectorScale),
      toSvgY(currY + ay * vectorScale),
      theme.colors.danger,
      "\\vec{a}"
    ),
    label && /* @__PURE__ */ jsx4(
      SvgLatex4,
      {
        latex: label,
        x: svgX,
        y: svgY - objectRadius - 24,
        fontSize: 24,
        color: resolvedColor,
        anchor: "center",
        halo: true
      }
    )
  ] });
};

// src/libs/physics/InclinedPlaneRig.tsx
import { useContext as useContext3 } from "react";
import { spring as spring3 } from "remotion";
import { SvgLatex as SvgLatex5, useSafeFrame as useSafeFrame4, useSafeVideoConfig as useSafeVideoConfig4, useSvgId as useSvgId2, useVideoTheme as useVideoTheme5 } from "@lib/core";
import { Fragment as Fragment3, jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";
var renderVector = (x1, y1, x2, y2, color, strokeWidth = 3.5, headSize = 12) => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 3) return null;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const head = Math.min(headSize, len * 0.45);
  return /* @__PURE__ */ jsxs5(Fragment3, { children: [
    /* @__PURE__ */ jsx5(
      "line",
      {
        x1,
        y1,
        x2,
        y2,
        stroke: color,
        strokeWidth,
        strokeLinecap: "round"
      }
    ),
    /* @__PURE__ */ jsx5(
      "polygon",
      {
        points: `${x2},${y2} ${x2 - head * Math.cos(ang - Math.PI / 6)},${y2 - head * Math.sin(ang - Math.PI / 6)} ${x2 - head * Math.cos(ang + Math.PI / 6)},${y2 - head * Math.sin(ang + Math.PI / 6)}`,
        fill: color
      }
    )
  ] });
};
var InclinedPlaneRig = ({
  angleDeg,
  baseLength = 5.4,
  baseOrigin = [0, 0],
  massPosition = 0.56,
  blockSize = 58,
  blockLabel = "m",
  showForceDiagram = true,
  frictionCoeff,
  pulleyAtTop = false,
  hangingMassLabel = "m_2",
  tensionLabel = "\\vec{T}",
  angleLabel = "\\alpha",
  color,
  halo = true,
  delayFrames = 0,
  width = 1040,
  height = 660,
  pixelsPerMeter = 105,
  ariaLabel = "Inclined plane mechanics diagram",
  style
}) => {
  const theme = useVideoTheme5();
  const stageCtx = useContext3(PhysicsContext);
  const frame = useSafeFrame4();
  const { fps } = useSafeVideoConfig4();
  const hatchId = useSvgId2("incline-hatch");
  const effectivePpm = stageCtx ? stageCtx.pixelsPerMeter : pixelsPerMeter;
  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const toSvgX = stageCtx ? stageCtx.toSvgX : (mx) => width * 0.16 + mx * effectivePpm;
  const toSvgY = stageCtx ? stageCtx.toSvgY : (my) => height * 0.8 - my * effectivePpm;
  const clampedDeg = Math.max(8, Math.min(72, angleDeg));
  const alpha = clampedDeg * Math.PI / 180;
  const basePx = baseLength * effectivePpm;
  const heightPx = basePx * Math.tan(alpha);
  const slopePx = basePx / Math.cos(alpha);
  const ax = toSvgX(baseOrigin[0]);
  const ay = toSvgY(baseOrigin[1]);
  const bx = ax + basePx;
  const by = ay;
  const cx = bx;
  const cy = by - heightPx;
  const tx = Math.cos(alpha);
  const ty = -Math.sin(alpha);
  const nx = -Math.sin(alpha);
  const ny = -Math.cos(alpha);
  const localFrame = Math.max(0, frame - delayFrames);
  const t = localFrame / fps * timeScale;
  const forceProgress = spring3({
    frame: Math.max(0, localFrame - 8),
    fps,
    config: { damping: 18, stiffness: 130 }
  });
  const sRaw = typeof massPosition === "function" ? massPosition(t) : massPosition;
  const sRatio = Math.max(0.14, Math.min(0.84, sRaw));
  const sDist = sRatio * slopePx;
  const contactX = ax + tx * sDist;
  const contactY = ay + ty * sDist;
  const blockCx = contactX + nx * (blockSize / 2);
  const blockCy = contactY + ny * (blockSize / 2);
  const blockColor = color ?? theme.colors.accent;
  const pLen = 120 * forceProgress;
  const pxLen = pLen * Math.sin(alpha);
  const pyLen = pLen * Math.cos(alpha);
  const pTip = { x: blockCx, y: blockCy + pLen };
  const pxTip = { x: blockCx - tx * pxLen, y: blockCy - ty * pxLen };
  const pyTip = { x: blockCx - nx * pyLen, y: blockCy - ny * pyLen };
  const nTip = { x: blockCx + nx * pyLen, y: blockCy + ny * pyLen };
  const mu = frictionCoeff ?? 0;
  const fmsLen = mu > 0 ? Math.min(pLen * 0.9, pyLen * mu * 1.45) : 0;
  const fmsTip = { x: blockCx + tx * fmsLen, y: blockCy + ty * fmsLen };
  const pulleyR = 20;
  const pulleyCenter = {
    x: cx + nx * (pulleyR * 0.72) + tx * 8,
    y: cy + ny * (pulleyR * 0.72) + ty * 8
  };
  const ropeSlopeAttach = {
    x: blockCx + tx * (blockSize / 2),
    y: blockCy + ty * (blockSize / 2)
  };
  const pulleySlopeRim = {
    x: pulleyCenter.x + nx * pulleyR,
    y: pulleyCenter.y + ny * pulleyR
  };
  const pulleyRightRim = {
    x: pulleyCenter.x + pulleyR,
    y: pulleyCenter.y
  };
  const hangDropPx = Math.max(85, heightPx * 0.42 + (0.6 - sRatio) * slopePx * 0.45);
  const hangSize = 46;
  const hangTopY = pulleyRightRim.y + hangDropPx;
  const angleArcR = Math.min(62, slopePx * 0.22);
  const arcEndX = ax + angleArcR * Math.cos(alpha);
  const arcEndY = ay - angleArcR * Math.sin(alpha);
  const midAlpha = alpha / 2;
  const innerContent = /* @__PURE__ */ jsxs5("g", { style: stageCtx ? style : void 0, children: [
    /* @__PURE__ */ jsx5("defs", { children: /* @__PURE__ */ jsx5(
      "pattern",
      {
        id: hatchId,
        width: 10,
        height: 10,
        patternUnits: "userSpaceOnUse",
        patternTransform: "rotate(45)",
        children: /* @__PURE__ */ jsx5(
          "line",
          {
            x1: 0,
            y1: 0,
            x2: 0,
            y2: 10,
            stroke: theme.colors.textMuted,
            strokeWidth: 1.5,
            strokeOpacity: 0.45
          }
        )
      }
    ) }),
    /* @__PURE__ */ jsx5("rect", { x: ax - 32, y: by, width: basePx + 110, height: 12, fill: `url(#${hatchId})` }),
    /* @__PURE__ */ jsx5(
      "line",
      {
        x1: ax - 32,
        y1: by,
        x2: ax + basePx + 78,
        y2: by,
        stroke: theme.colors.textSecondary,
        strokeWidth: 2.5
      }
    ),
    /* @__PURE__ */ jsx5(
      "polygon",
      {
        points: `${ax},${ay} ${bx},${by} ${cx},${cy}`,
        fill: theme.colors.surfaceElevated,
        fillOpacity: 0.85,
        stroke: theme.colors.textSecondary,
        strokeWidth: 3.2,
        strokeLinejoin: "round"
      }
    ),
    /* @__PURE__ */ jsx5(
      "polyline",
      {
        points: `${bx - 16},${by} ${bx - 16},${by - 16} ${bx},${by - 16}`,
        fill: "none",
        stroke: theme.colors.textMuted,
        strokeWidth: 1.8
      }
    ),
    /* @__PURE__ */ jsx5(
      "path",
      {
        d: `M ${ax + angleArcR} ${ay} A ${angleArcR} ${angleArcR} 0 0 0 ${arcEndX.toFixed(2)} ${arcEndY.toFixed(2)}`,
        fill: "none",
        stroke: theme.colors.accent,
        strokeWidth: 2.2
      }
    ),
    angleLabel && /* @__PURE__ */ jsx5(
      SvgLatex5,
      {
        latex: angleLabel,
        x: ax + (angleArcR + 22) * Math.cos(midAlpha),
        y: ay - (angleArcR + 22) * Math.sin(midAlpha),
        fontSize: 22,
        color: theme.colors.accent,
        halo
      }
    ),
    pulleyAtTop && /* @__PURE__ */ jsxs5("g", { children: [
      /* @__PURE__ */ jsx5(
        "line",
        {
          x1: cx,
          y1: cy,
          x2: pulleyCenter.x,
          y2: pulleyCenter.y,
          stroke: theme.colors.textSecondary,
          strokeWidth: 4,
          strokeLinecap: "round"
        }
      ),
      /* @__PURE__ */ jsx5(
        "line",
        {
          x1: ropeSlopeAttach.x,
          y1: ropeSlopeAttach.y,
          x2: pulleySlopeRim.x,
          y2: pulleySlopeRim.y,
          stroke: theme.colors.textPrimary,
          strokeWidth: 2.4
        }
      ),
      /* @__PURE__ */ jsx5(
        "line",
        {
          x1: pulleyRightRim.x,
          y1: pulleyRightRim.y,
          x2: pulleyRightRim.x,
          y2: hangTopY,
          stroke: theme.colors.textPrimary,
          strokeWidth: 2.4
        }
      ),
      /* @__PURE__ */ jsx5(
        "circle",
        {
          cx: pulleyCenter.x,
          cy: pulleyCenter.y,
          r: pulleyR,
          fill: theme.colors.background,
          stroke: theme.colors.textSecondary,
          strokeWidth: 3.5
        }
      ),
      /* @__PURE__ */ jsx5("circle", { cx: pulleyCenter.x, cy: pulleyCenter.y, r: 4, fill: theme.colors.accent }),
      /* @__PURE__ */ jsx5(
        "rect",
        {
          x: pulleyRightRim.x - hangSize / 2,
          y: hangTopY,
          width: hangSize,
          height: hangSize,
          rx: 6,
          fill: theme.colors.warning
        }
      ),
      hangingMassLabel && /* @__PURE__ */ jsx5(
        SvgLatex5,
        {
          latex: hangingMassLabel,
          x: pulleyRightRim.x,
          y: hangTopY + hangSize / 2,
          fontSize: 21,
          color: theme.colors.textOnAccent,
          boxWidth: hangSize,
          boxHeight: hangSize
        }
      )
    ] }),
    /* @__PURE__ */ jsx5("g", { transform: `rotate(${-clampedDeg} ${blockCx} ${blockCy})`, children: /* @__PURE__ */ jsx5(
      "rect",
      {
        x: blockCx - blockSize / 2,
        y: blockCy - blockSize / 2,
        width: blockSize,
        height: blockSize,
        rx: 7,
        fill: blockColor
      }
    ) }),
    blockLabel && /* @__PURE__ */ jsx5(
      SvgLatex5,
      {
        latex: blockLabel,
        x: blockCx,
        y: blockCy,
        fontSize: 23,
        color: theme.colors.textOnAccent,
        boxWidth: blockSize,
        boxHeight: blockSize
      }
    ),
    showForceDiagram && forceProgress > 0.05 && /* @__PURE__ */ jsxs5("g", { opacity: forceProgress, children: [
      /* @__PURE__ */ jsx5(
        "line",
        {
          x1: pTip.x,
          y1: pTip.y,
          x2: pxTip.x,
          y2: pxTip.y,
          stroke: theme.colors.textMuted,
          strokeWidth: 2,
          strokeDasharray: "6 5"
        }
      ),
      /* @__PURE__ */ jsx5(
        "line",
        {
          x1: pTip.x,
          y1: pTip.y,
          x2: pyTip.x,
          y2: pyTip.y,
          stroke: theme.colors.textMuted,
          strokeWidth: 2,
          strokeDasharray: "6 5"
        }
      ),
      renderVector(blockCx, blockCy, pxTip.x, pxTip.y, theme.colors.warning, 3.2, 11),
      /* @__PURE__ */ jsx5(
        SvgLatex5,
        {
          latex: "\\vec{P}_x",
          x: pxTip.x - tx * 22 + nx * 16,
          y: pxTip.y - ty * 22 + ny * 16,
          fontSize: 20,
          color: theme.colors.warning,
          halo
        }
      ),
      renderVector(blockCx, blockCy, pyTip.x, pyTip.y, theme.colors.warning, 3.2, 11),
      /* @__PURE__ */ jsx5(
        SvgLatex5,
        {
          latex: "\\vec{P}_y",
          x: pyTip.x - nx * 22 + tx * 20,
          y: pyTip.y - ny * 22 + ty * 20,
          fontSize: 20,
          color: theme.colors.warning,
          halo
        }
      ),
      renderVector(blockCx, blockCy, pTip.x, pTip.y, theme.colors.danger, 4.2, 13),
      /* @__PURE__ */ jsx5(
        SvgLatex5,
        {
          latex: "\\vec{P}",
          x: pTip.x + 18,
          y: pTip.y + 8,
          fontSize: 24,
          color: theme.colors.danger,
          halo
        }
      ),
      renderVector(blockCx, blockCy, nTip.x, nTip.y, theme.colors.success, 4.2, 13),
      /* @__PURE__ */ jsx5(
        SvgLatex5,
        {
          latex: "\\vec{N}",
          x: nTip.x + nx * 24 - 14,
          y: nTip.y + ny * 24,
          fontSize: 24,
          color: theme.colors.success,
          halo
        }
      ),
      mu > 0 && fmsLen > 8 && /* @__PURE__ */ jsxs5(Fragment3, { children: [
        renderVector(blockCx, blockCy, fmsTip.x, fmsTip.y, theme.colors.seriesPalette[1] ?? theme.colors.accent, 3.8, 12),
        /* @__PURE__ */ jsx5(
          SvgLatex5,
          {
            latex: "\\vec{F}_{ms}",
            x: fmsTip.x + tx * 20 + nx * 18,
            y: fmsTip.y + ty * 20 + ny * 18,
            fontSize: 21,
            color: theme.colors.seriesPalette[1] ?? theme.colors.accent,
            halo
          }
        )
      ] }),
      pulleyAtTop && /* @__PURE__ */ jsxs5(Fragment3, { children: [
        renderVector(
          blockCx,
          blockCy,
          blockCx + tx * (pLen * 0.72),
          blockCy + ty * (pLen * 0.72),
          theme.colors.accent,
          3.8,
          12
        ),
        /* @__PURE__ */ jsx5(
          SvgLatex5,
          {
            latex: tensionLabel,
            x: blockCx + tx * (pLen * 0.72) + nx * 20,
            y: blockCy + ty * (pLen * 0.72) + ny * 20,
            fontSize: 22,
            color: theme.colors.accent,
            halo
          }
        )
      ] })
    ] })
  ] });
  if (stageCtx) {
    return innerContent;
  }
  return /* @__PURE__ */ jsx5(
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
      children: innerContent
    }
  );
};

// src/libs/physics/SpringOscillator.tsx
import {
  buildSpringCoilPath,
  SvgLatex as SvgLatex6,
  useSafeFrame as useSafeFrame5,
  useSafeVideoConfig as useSafeVideoConfig5,
  useVideoTheme as useVideoTheme6
} from "@lib/core";
import { jsx as jsx6, jsxs as jsxs6 } from "react/jsx-runtime";
var SpringOscillator = ({
  anchor,
  restLength,
  amplitude,
  omega,
  phase = 0,
  coils = 10,
  coilRadius = 18,
  direction = "horizontal",
  angleDeg,
  equilibriumOffset = 0,
  showVectors = false,
  massSize = 56,
  massLabel = "m",
  color,
  delayFrames = 0
}) => {
  const theme = useVideoTheme6();
  const resolvedColor = color ?? theme.colors.accent;
  const frame = useSafeFrame5();
  const { fps } = useSafeVideoConfig5();
  const { timeScale, pixelsPerMeter, toSvgX, toSvgY } = usePhysicsStage();
  const t = Math.max(0, frame - delayFrames) / fps * timeScale;
  const thetaPhase = omega * t + phase;
  const displacement = amplitude * Math.cos(thetaPhase);
  const velScalar = -amplitude * omega * Math.sin(thetaPhase);
  const currentLength = Math.max(0.25, restLength + displacement);
  const resolvedAngleDeg = angleDeg ?? (direction === "vertical" ? -90 : 0);
  const angleRad = resolvedAngleDeg * Math.PI / 180;
  const ux = Math.cos(angleRad);
  const uy = -Math.sin(angleRad);
  const nx = -uy;
  const ny = ux;
  const ax = toSvgX(anchor[0]);
  const ay = toSvgY(anchor[1]);
  const lengthPx = currentLength * pixelsPerMeter;
  const eqPx = restLength * pixelsPerMeter;
  const naturalPx = Math.max(12, (restLength - equilibriumOffset) * pixelsPerMeter);
  const springEnd = {
    x: ax + ux * lengthPx,
    y: ay + uy * lengthPx
  };
  const springPath = buildSpringCoilPath({ x: ax, y: ay }, springEnd, coils, coilRadius, 18);
  const massCenterX = springEnd.x + ux * (massSize / 2);
  const massCenterY = springEnd.y + uy * (massSize / 2);
  const eqCenterX = ax + ux * (eqPx + massSize / 2);
  const eqCenterY = ay + uy * (eqPx + massSize / 2);
  const naturalCenterX = ax + ux * (naturalPx + massSize / 2);
  const naturalCenterY = ay + uy * (naturalPx + massSize / 2);
  const renderDirArrow = (cx, cy, signedMagPx, vecColor, latex, perpOffset) => {
    if (Math.abs(signedMagPx) < 8) return null;
    const ox = cx + nx * perpOffset;
    const oy = cy + ny * perpOffset;
    const ex = ox + ux * signedMagPx;
    const ey = oy + uy * signedMagPx;
    const dirAngle = Math.atan2(ey - oy, ex - ox);
    const head = 11;
    return /* @__PURE__ */ jsxs6("g", { children: [
      /* @__PURE__ */ jsx6("line", { x1: ox, y1: oy, x2: ex, y2: ey, stroke: vecColor, strokeWidth: 3, strokeLinecap: "round" }),
      /* @__PURE__ */ jsx6(
        "polygon",
        {
          points: `${ex},${ey} ${ex - head * Math.cos(dirAngle - Math.PI / 6)},${ey - head * Math.sin(dirAngle - Math.PI / 6)} ${ex - head * Math.cos(dirAngle + Math.PI / 6)},${ey - head * Math.sin(dirAngle + Math.PI / 6)}`,
          fill: vecColor
        }
      ),
      /* @__PURE__ */ jsx6(
        SvgLatex6,
        {
          latex,
          x: ex + nx * (perpOffset >= 0 ? 16 : -16),
          y: ey + ny * (perpOffset >= 0 ? 16 : -16),
          fontSize: 20,
          color: vecColor,
          halo: true
        }
      )
    ] });
  };
  return /* @__PURE__ */ jsxs6("g", { children: [
    Math.abs(equilibriumOffset) > 1e-3 && /* @__PURE__ */ jsxs6("g", { opacity: 0.8, children: [
      /* @__PURE__ */ jsx6(
        "line",
        {
          x1: naturalCenterX - nx * massSize * 0.75,
          y1: naturalCenterY - ny * massSize * 0.75,
          x2: naturalCenterX + nx * massSize * 0.75,
          y2: naturalCenterY + ny * massSize * 0.75,
          stroke: theme.colors.warning,
          strokeWidth: 2,
          strokeDasharray: "4 4"
        }
      ),
      /* @__PURE__ */ jsx6(
        SvgLatex6,
        {
          latex: "\\ell_0",
          x: naturalCenterX + nx * (massSize * 0.92),
          y: naturalCenterY + ny * (massSize * 0.92),
          fontSize: 19,
          color: theme.colors.warning,
          halo: true
        }
      )
    ] }),
    /* @__PURE__ */ jsx6(
      "line",
      {
        x1: eqCenterX - nx * massSize,
        y1: eqCenterY - ny * massSize,
        x2: eqCenterX + nx * massSize,
        y2: eqCenterY + ny * massSize,
        stroke: theme.colors.textMuted,
        strokeWidth: 2,
        strokeDasharray: "6 6"
      }
    ),
    /* @__PURE__ */ jsx6(
      SvgLatex6,
      {
        latex: "O",
        x: eqCenterX + nx * (massSize + 18),
        y: eqCenterY + ny * (massSize + 18),
        fontSize: 20,
        color: theme.colors.textMuted,
        halo: true
      }
    ),
    /* @__PURE__ */ jsx6(
      "line",
      {
        x1: ax - nx * 42,
        y1: ay - ny * 42,
        x2: ax + nx * 42,
        y2: ay + ny * 42,
        stroke: theme.colors.textSecondary,
        strokeWidth: 5
      }
    ),
    /* @__PURE__ */ jsx6(
      "path",
      {
        d: springPath,
        fill: "none",
        stroke: theme.colors.textSecondary,
        strokeWidth: 3.5,
        strokeLinejoin: "round"
      }
    ),
    /* @__PURE__ */ jsx6("g", { transform: `rotate(${-resolvedAngleDeg} ${massCenterX} ${massCenterY})`, children: /* @__PURE__ */ jsx6(
      "rect",
      {
        x: massCenterX - massSize / 2,
        y: massCenterY - massSize / 2,
        width: massSize,
        height: massSize,
        rx: 8,
        fill: resolvedColor
      }
    ) }),
    massLabel && /* @__PURE__ */ jsx6(
      SvgLatex6,
      {
        latex: massLabel,
        x: massCenterX,
        y: massCenterY,
        fontSize: 24,
        color: theme.colors.textOnAccent,
        anchor: "center",
        boxWidth: massSize,
        boxHeight: massSize
      }
    ),
    showVectors && /* @__PURE__ */ jsxs6("g", { children: [
      renderDirArrow(
        massCenterX,
        massCenterY,
        -displacement * pixelsPerMeter * 0.9,
        theme.colors.danger,
        "\\vec{F}_{kv}",
        -massSize * 0.72
      ),
      renderDirArrow(
        massCenterX,
        massCenterY,
        velScalar / Math.max(0.1, omega) * pixelsPerMeter * 0.75,
        theme.colors.success,
        "\\vec{v}",
        massSize * 0.72
      )
    ] })
  ] });
};

// src/libs/physics/PendulumRig.tsx
import { SvgLatex as SvgLatex7, useSafeFrame as useSafeFrame6, useSafeVideoConfig as useSafeVideoConfig6, useVideoTheme as useVideoTheme7 } from "@lib/core";
import { jsx as jsx7, jsxs as jsxs7 } from "react/jsx-runtime";
var PendulumRig = ({
  pivot,
  length,
  maxAngleRad,
  omega,
  phase = 0,
  pegDistanceBelowPivot,
  showForces = false,
  bobRadius = 22,
  color,
  angleLabel = "\\theta(t)",
  lengthLabel = "L",
  delayFrames = 0
}) => {
  const theme = useVideoTheme7();
  const resolvedColor = color ?? theme.colors.accent;
  const frame = useSafeFrame6();
  const { fps } = useSafeVideoConfig6();
  const { timeScale, pixelsPerMeter, toSvgX, toSvgY } = usePhysicsStage();
  const t = Math.max(0, frame - delayFrames) / fps * timeScale;
  const px = toSvgX(pivot[0]);
  const py = toSvgY(pivot[1]);
  const lenPx = length * pixelsPerMeter;
  const hasPeg = pegDistanceBelowPivot !== void 0 && pegDistanceBelowPivot > 0 && pegDistanceBelowPivot < length - 0.15;
  let theta = maxAngleRad * Math.cos(omega * t + phase);
  let activePivotX = px;
  let activePivotY = py;
  let activeLenPx = lenPx;
  let isPegged = false;
  if (hasPeg && pegDistanceBelowPivot !== void 0) {
    const l1 = length;
    const l2 = Math.max(0.15, length - pegDistanceBelowPivot);
    const omega2 = omega * Math.sqrt(l1 / l2);
    const T1 = 2 * Math.PI / omega;
    const T2 = 2 * Math.PI / omega2;
    const Ttot = (T1 + T2) / 2;
    const cosTheta2 = Math.max(-0.98, 1 - l1 / l2 * (1 - Math.cos(maxAngleRad)));
    const theta2Max = Math.acos(cosTheta2);
    const tShift = ((t + phase / omega) % Ttot + Ttot) % Ttot;
    if (tShift < T1 / 4) {
      theta = maxAngleRad * Math.cos(omega * tShift);
    } else if (tShift < T1 / 4 + T2 / 2) {
      isPegged = true;
      theta = -theta2Max * Math.sin(omega2 * (tShift - T1 / 4));
      activePivotY = py + pegDistanceBelowPivot * pixelsPerMeter;
      activeLenPx = l2 * pixelsPerMeter;
    } else {
      theta = maxAngleRad * Math.sin(omega * (tShift - T1 / 4 - T2 / 2));
    }
  }
  const bobX = activePivotX + activeLenPx * Math.sin(theta);
  const bobY = activePivotY + activeLenPx * Math.cos(theta);
  const arcRadius = Math.min(84, activeLenPx * 0.35);
  const arcEndX = activePivotX + arcRadius * Math.sin(theta);
  const arcEndY = activePivotY + arcRadius * Math.cos(theta);
  const sweepFlag = theta >= 0 ? 0 : 1;
  const gPx = 68;
  const tensionMagPx = gPx * Math.max(0.3, 3 * Math.cos(theta) - 2 * Math.cos(maxAngleRad));
  const uxUp = (activePivotX - bobX) / Math.max(1, activeLenPx);
  const uyUp = (activePivotY - bobY) / Math.max(1, activeLenPx);
  const tx = bobX + uxUp * tensionMagPx;
  const ty = bobY + uyUp * tensionMagPx;
  const tAngle = Math.atan2(ty - bobY, tx - bobX);
  return /* @__PURE__ */ jsxs7("g", { children: [
    /* @__PURE__ */ jsx7("line", { x1: px - 48, y1: py, x2: px + 48, y2: py, stroke: theme.colors.textSecondary, strokeWidth: 5 }),
    /* @__PURE__ */ jsx7(
      "line",
      {
        x1: px,
        y1: py,
        x2: px,
        y2: py + lenPx + bobRadius + 14,
        stroke: theme.colors.textMuted,
        strokeWidth: 2,
        strokeDasharray: "6 6"
      }
    ),
    Math.abs(theta) > 0.02 && /* @__PURE__ */ jsx7(
      "path",
      {
        d: `M ${activePivotX} ${activePivotY + arcRadius} A ${arcRadius} ${arcRadius} 0 0 ${sweepFlag} ${arcEndX.toFixed(2)} ${arcEndY.toFixed(2)}`,
        fill: "none",
        stroke: theme.colors.warning,
        strokeWidth: 2.5
      }
    ),
    isPegged ? /* @__PURE__ */ jsx7(
      "polyline",
      {
        points: `${px},${py} ${activePivotX},${activePivotY} ${bobX},${bobY}`,
        fill: "none",
        stroke: theme.colors.textPrimary,
        strokeWidth: 3.5,
        strokeLinejoin: "round"
      }
    ) : /* @__PURE__ */ jsx7("line", { x1: px, y1: py, x2: bobX, y2: bobY, stroke: theme.colors.textPrimary, strokeWidth: 3.5 }),
    hasPeg && pegDistanceBelowPivot !== void 0 && /* @__PURE__ */ jsxs7("g", { children: [
      /* @__PURE__ */ jsx7(
        "circle",
        {
          cx: px,
          cy: py + pegDistanceBelowPivot * pixelsPerMeter,
          r: 6.5,
          fill: theme.colors.warning,
          stroke: theme.colors.background,
          strokeWidth: 2
        }
      ),
      /* @__PURE__ */ jsx7(
        SvgLatex7,
        {
          latex: "O'",
          x: px + 18,
          y: py + pegDistanceBelowPivot * pixelsPerMeter,
          fontSize: 19,
          color: theme.colors.warning,
          halo: true
        }
      )
    ] }),
    /* @__PURE__ */ jsx7("circle", { cx: px, cy: py, r: 6, fill: theme.colors.textPrimary }),
    /* @__PURE__ */ jsx7("circle", { cx: bobX, cy: bobY, r: bobRadius, fill: resolvedColor }),
    showForces && /* @__PURE__ */ jsxs7("g", { children: [
      /* @__PURE__ */ jsx7("line", { x1: bobX, y1: bobY, x2: bobX, y2: bobY + gPx, stroke: theme.colors.danger, strokeWidth: 3.2, strokeLinecap: "round" }),
      /* @__PURE__ */ jsx7(
        "polygon",
        {
          points: `${bobX},${bobY + gPx} ${bobX - 6},${bobY + gPx - 11} ${bobX + 6},${bobY + gPx - 11}`,
          fill: theme.colors.danger
        }
      ),
      /* @__PURE__ */ jsx7(SvgLatex7, { latex: "\\vec{P}", x: bobX + 20, y: bobY + gPx - 6, fontSize: 22, color: theme.colors.danger, halo: true }),
      /* @__PURE__ */ jsx7("line", { x1: bobX, y1: bobY, x2: tx, y2: ty, stroke: theme.colors.success, strokeWidth: 3.2, strokeLinecap: "round" }),
      /* @__PURE__ */ jsx7(
        "polygon",
        {
          points: `${tx},${ty} ${tx - 11 * Math.cos(tAngle - Math.PI / 6)},${ty - 11 * Math.sin(tAngle - Math.PI / 6)} ${tx - 11 * Math.cos(tAngle + Math.PI / 6)},${ty - 11 * Math.sin(tAngle + Math.PI / 6)}`,
          fill: theme.colors.success
        }
      ),
      /* @__PURE__ */ jsx7(SvgLatex7, { latex: "\\vec{T}", x: tx - 22, y: ty, fontSize: 22, color: theme.colors.success, halo: true })
    ] }),
    angleLabel && /* @__PURE__ */ jsx7(
      SvgLatex7,
      {
        latex: angleLabel,
        x: activePivotX + (theta >= 0 ? 34 : -34),
        y: activePivotY + arcRadius + 24,
        fontSize: 22,
        color: theme.colors.warning,
        anchor: "center",
        halo: true
      }
    ),
    lengthLabel && /* @__PURE__ */ jsx7(
      SvgLatex7,
      {
        latex: lengthLabel,
        x: (activePivotX + bobX) / 2 + (theta >= 0 ? 22 : -22),
        y: (activePivotY + bobY) / 2,
        fontSize: 22,
        color: theme.colors.textSecondary,
        anchor: "center",
        halo: true
      }
    )
  ] });
};

// src/libs/physics/PhasorDiagram.tsx
import { useContext as useContext4 } from "react";
import { SvgLatex as SvgLatex8, useSafeFrame as useSafeFrame7, useSafeVideoConfig as useSafeVideoConfig7, useVideoTheme as useVideoTheme8 } from "@lib/core";
import { Fragment as Fragment4, jsx as jsx8, jsxs as jsxs8 } from "react/jsx-runtime";
var renderPhasorArrow = (x1, y1, x2, y2, color, strokeWidth) => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 3) return null;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const head = Math.min(14, len * 0.35);
  return /* @__PURE__ */ jsxs8(Fragment4, { children: [
    /* @__PURE__ */ jsx8(
      "line",
      {
        x1,
        y1,
        x2,
        y2,
        stroke: color,
        strokeWidth,
        strokeLinecap: "round"
      }
    ),
    /* @__PURE__ */ jsx8(
      "polygon",
      {
        points: `${x2},${y2} ${x2 - head * Math.cos(ang - Math.PI / 6)},${y2 - head * Math.sin(ang - Math.PI / 6)} ${x2 - head * Math.cos(ang + Math.PI / 6)},${y2 - head * Math.sin(ang + Math.PI / 6)}`,
        fill: color
      }
    )
  ] });
};
var PhasorDiagram = ({
  phasors,
  showResultant = false,
  resultantLabel = "A",
  resultantColor,
  showProjectionAxis = true,
  axisLabel = "x",
  highlightSector,
  radiusPx = 175,
  cx,
  cy,
  halo = true,
  delayFrames = 0,
  width = 620,
  height = 540,
  ariaLabel = "Fresnel phasor diagram",
  style
}) => {
  const theme = useVideoTheme8();
  const stageCtx = useContext4(PhysicsContext);
  const frame = useSafeFrame7();
  const { fps } = useSafeVideoConfig7();
  const resolvedCx = cx ?? (stageCtx ? stageCtx.origin[0] : width / 2);
  const resolvedCy = cy ?? (stageCtx ? stageCtx.origin[1] : height / 2);
  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = Math.max(0, frame - delayFrames) / fps * timeScale;
  const palette = [
    theme.colors.accent,
    theme.colors.warning,
    theme.colors.success,
    theme.colors.seriesPalette[1] ?? theme.colors.danger
  ];
  const resolvedResColor = resultantColor ?? theme.colors.danger;
  const phasorStates = phasors.map((p, idx) => {
    const angle = p.omega * t + p.phase0;
    return {
      ...p,
      angle,
      color: p.color ?? palette[idx % palette.length]
    };
  });
  const sumXUnit = phasorStates.reduce((acc, p) => acc + p.amplitude * Math.cos(p.angle), 0);
  const sumYUnit = phasorStates.reduce((acc, p) => acc + p.amplitude * Math.sin(p.angle), 0);
  const resAmplitude = Math.hypot(sumXUnit, sumYUnit);
  const maxAmp = Math.max(
    1e-6,
    ...phasorStates.map((p) => p.amplitude),
    showResultant ? resAmplitude : 0
  );
  const renderSector = () => {
    if (!highlightSector) return null;
    const [a1, a2] = highlightSector;
    let sweep = a2 - a1;
    while (sweep < 0) sweep += 2 * Math.PI;
    while (sweep > 2 * Math.PI) sweep -= 2 * Math.PI;
    if (sweep < 0.01) return null;
    const r = radiusPx;
    const x1 = resolvedCx + r * Math.cos(a1);
    const y1 = resolvedCy - r * Math.sin(a1);
    const x2 = resolvedCx + r * Math.cos(a1 + sweep);
    const y2 = resolvedCy - r * Math.sin(a1 + sweep);
    const largeArc = sweep > Math.PI ? 1 : 0;
    const d = `M ${resolvedCx} ${resolvedCy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
    return /* @__PURE__ */ jsx8(
      "path",
      {
        d,
        fill: theme.colors.accent,
        fillOpacity: 0.16,
        stroke: theme.colors.accent,
        strokeOpacity: 0.45,
        strokeWidth: 1.6
      }
    );
  };
  const axisExtent = radiusPx + 56;
  const resTipX = resolvedCx + sumXUnit / maxAmp * radiusPx;
  const resTipY = resolvedCy - sumYUnit / maxAmp * radiusPx;
  const innerContent = /* @__PURE__ */ jsxs8("g", { style: stageCtx ? style : void 0, children: [
    renderSector(),
    /* @__PURE__ */ jsx8(
      "circle",
      {
        cx: resolvedCx,
        cy: resolvedCy,
        r: radiusPx,
        fill: "none",
        stroke: theme.colors.border,
        strokeWidth: 2.5
      }
    ),
    phasorStates.map((p) => {
      const r = p.amplitude / maxAmp * radiusPx;
      if (Math.abs(r - radiusPx) < 6 || r < 14) return null;
      return /* @__PURE__ */ jsx8(
        "circle",
        {
          cx: resolvedCx,
          cy: resolvedCy,
          r,
          fill: "none",
          stroke: p.color,
          strokeOpacity: 0.25,
          strokeWidth: 1.5,
          strokeDasharray: "4 4"
        },
        `circle-${p.id}`
      );
    }),
    /* @__PURE__ */ jsx8(
      "line",
      {
        x1: resolvedCx,
        y1: resolvedCy + radiusPx + 24,
        x2: resolvedCx,
        y2: resolvedCy - radiusPx - 28,
        stroke: theme.colors.grid,
        strokeWidth: 1.8,
        strokeDasharray: "5 5"
      }
    ),
    /* @__PURE__ */ jsx8(
      "line",
      {
        x1: resolvedCx - axisExtent,
        y1: resolvedCy,
        x2: resolvedCx + axisExtent,
        y2: resolvedCy,
        stroke: theme.colors.axis,
        strokeWidth: 2.5
      }
    ),
    /* @__PURE__ */ jsx8(
      "polygon",
      {
        points: `${resolvedCx + axisExtent + 10},${resolvedCy} ${resolvedCx + axisExtent - 4},${resolvedCy - 6} ${resolvedCx + axisExtent - 4},${resolvedCy + 6}`,
        fill: theme.colors.axis
      }
    ),
    /* @__PURE__ */ jsx8(
      SvgLatex8,
      {
        latex: "O",
        x: resolvedCx - 16,
        y: resolvedCy + 20,
        fontSize: 20,
        color: theme.colors.textMuted,
        halo
      }
    ),
    /* @__PURE__ */ jsx8(
      SvgLatex8,
      {
        latex: "-A",
        x: resolvedCx - radiusPx - 20,
        y: resolvedCy + 22,
        fontSize: 19,
        color: theme.colors.textMuted,
        halo
      }
    ),
    /* @__PURE__ */ jsx8(
      SvgLatex8,
      {
        latex: "A",
        x: resolvedCx + radiusPx + 14,
        y: resolvedCy + 22,
        fontSize: 19,
        color: theme.colors.textMuted,
        halo
      }
    ),
    axisLabel && /* @__PURE__ */ jsx8(
      SvgLatex8,
      {
        latex: axisLabel,
        x: resolvedCx + axisExtent + 22,
        y: resolvedCy + 4,
        fontSize: 23,
        color: theme.colors.textPrimary,
        halo
      }
    ),
    showResultant && phasorStates.length === 2 && /* @__PURE__ */ jsx8("g", { opacity: 0.75, children: phasorStates.map((p) => {
      const r = p.amplitude / maxAmp * radiusPx;
      const px = resolvedCx + r * Math.cos(p.angle);
      const py = resolvedCy - r * Math.sin(p.angle);
      return /* @__PURE__ */ jsx8(
        "line",
        {
          x1: px,
          y1: py,
          x2: resTipX,
          y2: resTipY,
          stroke: theme.colors.textMuted,
          strokeWidth: 1.8,
          strokeDasharray: "6 5"
        },
        `p-guide-${p.id}`
      );
    }) }),
    phasorStates.map((p) => {
      const r = p.amplitude / maxAmp * radiusPx;
      const tipX = resolvedCx + r * Math.cos(p.angle);
      const tipY = resolvedCy - r * Math.sin(p.angle);
      const labelR = r + 24;
      const labelX = resolvedCx + labelR * Math.cos(p.angle);
      const labelY = resolvedCy - labelR * Math.sin(p.angle);
      return /* @__PURE__ */ jsxs8("g", { children: [
        showProjectionAxis && /* @__PURE__ */ jsxs8(Fragment4, { children: [
          /* @__PURE__ */ jsx8(
            "line",
            {
              x1: tipX,
              y1: tipY,
              x2: tipX,
              y2: resolvedCy,
              stroke: p.color,
              strokeOpacity: 0.7,
              strokeWidth: 2,
              strokeDasharray: "5 5"
            }
          ),
          /* @__PURE__ */ jsx8(
            "circle",
            {
              cx: tipX,
              cy: resolvedCy,
              r: 6,
              fill: p.color,
              stroke: theme.colors.background,
              strokeWidth: 2
            }
          )
        ] }),
        renderPhasorArrow(resolvedCx, resolvedCy, tipX, tipY, p.color, 3.8),
        p.label && /* @__PURE__ */ jsx8(
          SvgLatex8,
          {
            latex: p.label,
            x: labelX,
            y: labelY,
            fontSize: 22,
            color: p.color,
            halo
          }
        )
      ] }, `phasor-${p.id}`);
    }),
    showResultant && phasorStates.length >= 2 && resAmplitude > 1e-4 && /* @__PURE__ */ jsxs8("g", { children: [
      showProjectionAxis && /* @__PURE__ */ jsxs8(Fragment4, { children: [
        /* @__PURE__ */ jsx8(
          "line",
          {
            x1: resTipX,
            y1: resTipY,
            x2: resTipX,
            y2: resolvedCy,
            stroke: resolvedResColor,
            strokeWidth: 2.2,
            strokeDasharray: "6 5"
          }
        ),
        /* @__PURE__ */ jsx8(
          "circle",
          {
            cx: resTipX,
            cy: resolvedCy,
            r: 7,
            fill: resolvedResColor,
            stroke: theme.colors.background,
            strokeWidth: 2
          }
        )
      ] }),
      renderPhasorArrow(resolvedCx, resolvedCy, resTipX, resTipY, resolvedResColor, 4.6),
      resultantLabel && /* @__PURE__ */ jsx8(
        SvgLatex8,
        {
          latex: resultantLabel,
          x: resolvedCx + sumXUnit / maxAmp * radiusPx * 1.15,
          y: resolvedCy - sumYUnit / maxAmp * radiusPx * 1.15,
          fontSize: 24,
          color: resolvedResColor,
          halo
        }
      )
    ] }),
    /* @__PURE__ */ jsx8("circle", { cx: resolvedCx, cy: resolvedCy, r: 5, fill: theme.colors.textPrimary })
  ] });
  if (stageCtx) {
    return innerContent;
  }
  return /* @__PURE__ */ jsx8(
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
      children: innerContent
    }
  );
};

// src/libs/physics/EnergyBarGauge.tsx
import { useContext as useContext5 } from "react";
import { SvgLatex as SvgLatex9, useSafeFrame as useSafeFrame8, useSafeVideoConfig as useSafeVideoConfig8, useVideoTheme as useVideoTheme9 } from "@lib/core";
import { jsx as jsx9, jsxs as jsxs9 } from "react/jsx-runtime";
var EnergyBarGauge = ({
  omega = Math.PI,
  amplitude = 1,
  phase = 0,
  kineticFn,
  potentialFn,
  maxEnergy,
  x = 0,
  y = 0,
  width = 230,
  height = 250,
  title = "C\u01A1 n\u0103ng",
  kineticLabel = "W_{\\text{\u0111}}",
  potentialLabel = "W_t",
  totalLabel = "W",
  delayFrames = 0,
  ariaLabel = "Mechanical energy bar gauge",
  style
}) => {
  const theme = useVideoTheme9();
  const stageCtx = useContext5(PhysicsContext);
  const frame = useSafeFrame8();
  const { fps } = useSafeVideoConfig8();
  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = Math.max(0, frame - delayFrames) / fps * timeScale;
  let kinetic = 0;
  let potential = 0;
  if (kineticFn || potentialFn) {
    kinetic = Math.max(0, kineticFn ? kineticFn(t) : 0);
    potential = Math.max(0, potentialFn ? potentialFn(t) : 0);
  } else {
    const theta = omega * t + phase;
    const totalNorm = Math.max(1e-6, 0.5 * Math.pow(omega * amplitude, 2));
    potential = totalNorm * Math.pow(Math.cos(theta), 2);
    kinetic = totalNorm * Math.pow(Math.sin(theta), 2);
  }
  const total = kinetic + potential;
  const scaleMax = Math.max(1e-6, maxEnergy ?? total);
  const headerH = title ? 36 : 16;
  const footerH = 44;
  const padX = 24;
  const plotH = Math.max(60, height - headerH - footerH - 12);
  const baseY = headerH + plotH;
  const innerW = width - padX * 2;
  const barW = Math.min(34, innerW / 4.2);
  const gap = (innerW - barW * 3) / 2;
  const bars = [
    { key: "ke", value: kinetic, label: kineticLabel, color: theme.colors.success },
    { key: "pe", value: potential, label: potentialLabel, color: theme.colors.warning },
    { key: "tot", value: total, label: totalLabel, color: theme.colors.accent }
  ];
  const gaugeContent = /* @__PURE__ */ jsxs9("g", { transform: stageCtx ? `translate(${x}, ${y})` : void 0, style: stageCtx ? style : void 0, children: [
    /* @__PURE__ */ jsx9(
      "rect",
      {
        x: 0,
        y: 0,
        width,
        height,
        rx: 12,
        fill: theme.colors.surfaceOverlay,
        stroke: theme.colors.border,
        strokeWidth: 1.8
      }
    ),
    title && /* @__PURE__ */ jsx9(
      "text",
      {
        x: width / 2,
        y: 24,
        textAnchor: "middle",
        fill: theme.colors.textSecondary,
        fontSize: 16,
        fontWeight: 600,
        fontFamily: theme.typography.fontFamily,
        children: title
      }
    ),
    /* @__PURE__ */ jsx9(
      "line",
      {
        x1: padX - 6,
        y1: baseY,
        x2: width - padX + 6,
        y2: baseY,
        stroke: theme.colors.axis,
        strokeWidth: 2
      }
    ),
    bars.map((bar, idx) => {
      const bx = padX + idx * (barW + gap);
      const ratio = Math.max(0, Math.min(1, bar.value / scaleMax));
      const bh = ratio * plotH;
      const by = baseY - bh;
      return /* @__PURE__ */ jsxs9("g", { children: [
        /* @__PURE__ */ jsx9(
          "rect",
          {
            x: bx,
            y: headerH,
            width: barW,
            height: plotH,
            rx: 5,
            fill: theme.colors.grid,
            fillOpacity: 0.4
          }
        ),
        bh > 1 && /* @__PURE__ */ jsx9(
          "rect",
          {
            x: bx,
            y: by,
            width: barW,
            height: bh,
            rx: 5,
            fill: bar.color
          }
        ),
        /* @__PURE__ */ jsx9(
          SvgLatex9,
          {
            latex: bar.label,
            x: bx + barW / 2,
            y: baseY + 23,
            fontSize: 19,
            color: bar.color
          }
        )
      ] }, bar.key);
    })
  ] });
  if (stageCtx) {
    return gaugeContent;
  }
  return /* @__PURE__ */ jsx9(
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
      children: gaugeContent
    }
  );
};

// src/libs/physics/WaveVisualizer.tsx
import { useMemo as useMemo3 } from "react";
import { SvgLatex as SvgLatex10, useSafeFrame as useSafeFrame9, useSafeVideoConfig as useSafeVideoConfig9, useVideoTheme as useVideoTheme10 } from "@lib/core";
import { jsx as jsx10, jsxs as jsxs10 } from "react/jsx-runtime";
var WaveVisualizer = ({
  amplitude,
  wavelength,
  frequency,
  xRange,
  yOffset = 0,
  samples = 140,
  showParticles = true,
  particleCount = 15,
  color,
  label,
  delayFrames = 0
}) => {
  const theme = useVideoTheme10();
  const resolvedColor = color ?? theme.colors.accent;
  const frame = useSafeFrame9();
  const { fps } = useSafeVideoConfig9();
  const { timeScale, toSvgX, toSvgY } = usePhysicsStage();
  const t = Math.max(0, frame - delayFrames) / fps * timeScale;
  const k = 2 * Math.PI / wavelength;
  const omega = 2 * Math.PI * frequency;
  const wavePath = useMemo3(() => {
    const pts = [];
    const safeSamples = Math.max(4, samples);
    const [xMin, xMax] = xRange;
    for (let i = 0; i <= safeSamples; i++) {
      const x = xMin + (xMax - xMin) * i / safeSamples;
      const y = yOffset + amplitude * Math.sin(k * x - omega * t);
      pts.push({ x: toSvgX(x), y: toSvgY(y) });
    }
    return pts.map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`).join(" ");
  }, [xRange, samples, yOffset, amplitude, k, omega, t, toSvgX, toSvgY]);
  const particles = useMemo3(() => {
    if (!showParticles) {
      return [];
    }
    const items = [];
    const [xMin, xMax] = xRange;
    const count = Math.max(2, particleCount);
    for (let i = 0; i < count; i++) {
      const x = xMin + (xMax - xMin) * i / (count - 1);
      const y = yOffset + amplitude * Math.sin(k * x - omega * t);
      items.push({ x: toSvgX(x), y: toSvgY(y) });
    }
    return items;
  }, [showParticles, xRange, particleCount, yOffset, amplitude, k, omega, t, toSvgX, toSvgY]);
  return /* @__PURE__ */ jsxs10("g", { children: [
    /* @__PURE__ */ jsx10(
      "line",
      {
        x1: toSvgX(xRange[0]),
        y1: toSvgY(yOffset),
        x2: toSvgX(xRange[1]),
        y2: toSvgY(yOffset),
        stroke: theme.colors.border,
        strokeWidth: 2,
        strokeDasharray: "6 6"
      }
    ),
    /* @__PURE__ */ jsx10("path", { d: wavePath, fill: "none", stroke: resolvedColor, strokeWidth: 4, strokeLinecap: "round" }),
    particles.map((pt, idx) => /* @__PURE__ */ jsx10("circle", { cx: pt.x, cy: pt.y, r: 6, fill: theme.colors.warning }, `wp-${idx}`)),
    label && /* @__PURE__ */ jsx10(
      SvgLatex10,
      {
        latex: label,
        x: toSvgX(xRange[0]),
        y: toSvgY(yOffset + amplitude) - 34,
        fontSize: 26,
        color: resolvedColor,
        anchor: "start",
        boxWidth: 480
      }
    )
  ] });
};

// src/libs/physics/StandingWave.tsx
import { useContext as useContext6, useMemo as useMemo4 } from "react";
import { SvgLatex as SvgLatex11, useSafeFrame as useSafeFrame10, useSafeVideoConfig as useSafeVideoConfig10, useVideoTheme as useVideoTheme11 } from "@lib/core";
import { jsx as jsx11, jsxs as jsxs11 } from "react/jsx-runtime";
var StandingWave = ({
  boundary = "fixed-fixed",
  harmonics = 3,
  amplitude = 1.2,
  omega = 4,
  length = 8.4,
  origin = [0, 0],
  showEnvelope = true,
  showNodes = true,
  showWavelengthMarkers = true,
  samples = 160,
  color,
  label,
  halo = true,
  delayFrames = 0,
  width = 1040,
  height = 560,
  pixelsPerMeter = 100,
  ariaLabel = "Standing wave simulation",
  style
}) => {
  const theme = useVideoTheme11();
  const stageCtx = useContext6(PhysicsContext);
  const frame = useSafeFrame10();
  const { fps } = useSafeVideoConfig10();
  const resolvedColor = color ?? theme.colors.accent;
  const effectivePpm = stageCtx ? stageCtx.pixelsPerMeter : pixelsPerMeter;
  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const toSvgX = stageCtx ? stageCtx.toSvgX : (mx) => (width - length * effectivePpm) / 2 + mx * effectivePpm;
  const toSvgY = stageCtx ? stageCtx.toSvgY : (my) => height * 0.5 - my * effectivePpm;
  const t = Math.max(0, frame - delayFrames) / fps * timeScale;
  const kOrder = Math.max(1, Math.round(harmonics));
  const quarterCount = boundary === "fixed-fixed" ? kOrder * 2 : kOrder * 2 - 1;
  const kappa = quarterCount * Math.PI / (2 * length);
  const cosTime = Math.cos(omega * t);
  const [ox, oy] = origin;
  const { wavePath, envelopeTopPath, envelopeBottomPath, envelopeFillPath } = useMemo4(() => {
    const safeSamples = Math.max(24, samples);
    const wavePts = [];
    const envTopPts = [];
    const envBotPts = [];
    const envBotRevPts = [];
    for (let i = 0; i <= safeSamples; i++) {
      const s = length * i / safeSamples;
      const sx = toSvgX(ox + s);
      const spatial = Math.sin(kappa * s);
      const yWave = oy + amplitude * spatial * cosTime;
      const syWave = toSvgY(yWave);
      wavePts.push(`${i === 0 ? "M" : "L"} ${sx.toFixed(2)} ${syWave.toFixed(2)}`);
      const envMag = amplitude * Math.abs(spatial);
      const syTop = toSvgY(oy + envMag);
      const syBot = toSvgY(oy - envMag);
      envTopPts.push(`${i === 0 ? "M" : "L"} ${sx.toFixed(2)} ${syTop.toFixed(2)}`);
      envBotPts.push(`${i === 0 ? "M" : "L"} ${sx.toFixed(2)} ${syBot.toFixed(2)}`);
      envBotRevPts.unshift(`L ${sx.toFixed(2)} ${syBot.toFixed(2)}`);
    }
    return {
      wavePath: wavePts.join(" "),
      envelopeTopPath: envTopPts.join(" "),
      envelopeBottomPath: envBotPts.join(" "),
      envelopeFillPath: `${envTopPts.join(" ")} ${envBotRevPts.join(" ")} Z`
    };
  }, [samples, length, kappa, ox, oy, amplitude, cosTime, toSvgX, toSvgY]);
  const nodes = useMemo4(() => {
    const out = [];
    for (let q = 0; q <= quarterCount; q += 2) {
      out.push(q / quarterCount * length);
    }
    return out;
  }, [quarterCount, length]);
  const antinodes = useMemo4(() => {
    const out = [];
    for (let q = 1; q <= quarterCount; q += 2) {
      out.push(q / quarterCount * length);
    }
    return out;
  }, [quarterCount, length]);
  const startX = toSvgX(ox);
  const endX = toSvgX(ox + length);
  const baseY = toSvgY(oy);
  const freeEndY = toSvgY(oy + amplitude * Math.sin(kappa * length) * cosTime);
  const markerY = toSvgY(oy - amplitude) + 46;
  const firstNodeX = toSvgX(ox + (nodes[0] ?? 0));
  const secondNodeX = nodes.length > 1 ? toSvgX(ox + nodes[1]) : null;
  const firstAntiX = antinodes.length > 0 ? toSvgX(ox + antinodes[0]) : null;
  const innerContent = /* @__PURE__ */ jsxs11("g", { style: stageCtx ? style : void 0, children: [
    /* @__PURE__ */ jsx11(
      "line",
      {
        x1: startX,
        y1: baseY,
        x2: endX,
        y2: baseY,
        stroke: theme.colors.border,
        strokeWidth: 2,
        strokeDasharray: "6 6"
      }
    ),
    showEnvelope && /* @__PURE__ */ jsxs11("g", { children: [
      /* @__PURE__ */ jsx11("path", { d: envelopeFillPath, fill: resolvedColor, fillOpacity: 0.08, stroke: "none" }),
      /* @__PURE__ */ jsx11(
        "path",
        {
          d: envelopeTopPath,
          fill: "none",
          stroke: resolvedColor,
          strokeOpacity: 0.45,
          strokeWidth: 2.2,
          strokeDasharray: "7 6"
        }
      ),
      /* @__PURE__ */ jsx11(
        "path",
        {
          d: envelopeBottomPath,
          fill: "none",
          stroke: resolvedColor,
          strokeOpacity: 0.45,
          strokeWidth: 2.2,
          strokeDasharray: "7 6"
        }
      )
    ] }),
    /* @__PURE__ */ jsx11(
      "path",
      {
        d: wavePath,
        fill: "none",
        stroke: resolvedColor,
        strokeWidth: 4.2,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    ),
    /* @__PURE__ */ jsx11(
      "line",
      {
        x1: startX,
        y1: toSvgY(oy + amplitude) - 22,
        x2: startX,
        y2: toSvgY(oy - amplitude) + 22,
        stroke: theme.colors.textSecondary,
        strokeWidth: 5,
        strokeLinecap: "round"
      }
    ),
    boundary === "fixed-fixed" ? /* @__PURE__ */ jsx11(
      "line",
      {
        x1: endX,
        y1: toSvgY(oy + amplitude) - 22,
        x2: endX,
        y2: toSvgY(oy - amplitude) + 22,
        stroke: theme.colors.textSecondary,
        strokeWidth: 5,
        strokeLinecap: "round"
      }
    ) : /* @__PURE__ */ jsxs11("g", { children: [
      /* @__PURE__ */ jsx11(
        "line",
        {
          x1: endX,
          y1: toSvgY(oy + amplitude) - 26,
          x2: endX,
          y2: toSvgY(oy - amplitude) + 26,
          stroke: theme.colors.textMuted,
          strokeWidth: 2.5
        }
      ),
      /* @__PURE__ */ jsx11(
        "circle",
        {
          cx: endX,
          cy: freeEndY,
          r: 8,
          fill: theme.colors.background,
          stroke: theme.colors.warning,
          strokeWidth: 3.5
        }
      )
    ] }),
    showNodes && antinodes.map((s, idx) => {
      const ax = toSvgX(ox + s);
      const ayTop = toSvgY(oy + amplitude);
      const ayCur = toSvgY(oy + amplitude * Math.sin(kappa * s) * cosTime);
      return /* @__PURE__ */ jsxs11("g", { children: [
        /* @__PURE__ */ jsx11(
          "line",
          {
            x1: ax,
            y1: toSvgY(oy - amplitude),
            x2: ax,
            y2: ayTop,
            stroke: theme.colors.warning,
            strokeOpacity: 0.32,
            strokeWidth: 1.6,
            strokeDasharray: "4 4"
          }
        ),
        /* @__PURE__ */ jsx11("circle", { cx: ax, cy: ayCur, r: 6.5, fill: theme.colors.warning }),
        idx === 0 && /* @__PURE__ */ jsx11(
          SvgLatex11,
          {
            latex: "B",
            x: ax,
            y: ayTop - 22,
            fontSize: 20,
            color: theme.colors.warning,
            halo
          }
        )
      ] }, `anti-${idx}`);
    }),
    showNodes && nodes.map((s, idx) => {
      const nx = toSvgX(ox + s);
      return /* @__PURE__ */ jsxs11("g", { children: [
        /* @__PURE__ */ jsx11(
          "circle",
          {
            cx: nx,
            cy: baseY,
            r: 6.5,
            fill: theme.colors.background,
            stroke: theme.colors.danger,
            strokeWidth: 3
          }
        ),
        idx > 0 && idx < nodes.length && /* @__PURE__ */ jsx11(
          SvgLatex11,
          {
            latex: `N_${idx}`,
            x: nx,
            y: baseY + 24,
            fontSize: 18,
            color: theme.colors.danger,
            halo
          }
        )
      ] }, `node-${idx}`);
    }),
    showWavelengthMarkers && secondNodeX !== null && /* @__PURE__ */ jsxs11("g", { children: [
      /* @__PURE__ */ jsx11(
        "line",
        {
          x1: firstNodeX,
          y1: markerY,
          x2: secondNodeX,
          y2: markerY,
          stroke: theme.colors.textSecondary,
          strokeWidth: 2
        }
      ),
      /* @__PURE__ */ jsx11(
        "line",
        {
          x1: firstNodeX,
          y1: markerY - 8,
          x2: firstNodeX,
          y2: markerY + 8,
          stroke: theme.colors.textSecondary,
          strokeWidth: 2
        }
      ),
      /* @__PURE__ */ jsx11(
        "line",
        {
          x1: secondNodeX,
          y1: markerY - 8,
          x2: secondNodeX,
          y2: markerY + 8,
          stroke: theme.colors.textSecondary,
          strokeWidth: 2
        }
      ),
      /* @__PURE__ */ jsx11(
        SvgLatex11,
        {
          latex: "\\frac{\\lambda}{2}",
          x: (firstNodeX + secondNodeX) / 2,
          y: markerY + 24,
          fontSize: 22,
          color: theme.colors.textPrimary,
          halo
        }
      )
    ] }),
    showWavelengthMarkers && secondNodeX === null && firstAntiX !== null && /* @__PURE__ */ jsxs11("g", { children: [
      /* @__PURE__ */ jsx11(
        "line",
        {
          x1: firstNodeX,
          y1: markerY,
          x2: firstAntiX,
          y2: markerY,
          stroke: theme.colors.textSecondary,
          strokeWidth: 2
        }
      ),
      /* @__PURE__ */ jsx11(
        "line",
        {
          x1: firstNodeX,
          y1: markerY - 8,
          x2: firstNodeX,
          y2: markerY + 8,
          stroke: theme.colors.textSecondary,
          strokeWidth: 2
        }
      ),
      /* @__PURE__ */ jsx11(
        "line",
        {
          x1: firstAntiX,
          y1: markerY - 8,
          x2: firstAntiX,
          y2: markerY + 8,
          stroke: theme.colors.textSecondary,
          strokeWidth: 2
        }
      ),
      /* @__PURE__ */ jsx11(
        SvgLatex11,
        {
          latex: "\\frac{\\lambda}{4}",
          x: (firstNodeX + firstAntiX) / 2,
          y: markerY + 24,
          fontSize: 22,
          color: theme.colors.textPrimary,
          halo
        }
      )
    ] }),
    label && /* @__PURE__ */ jsx11(
      SvgLatex11,
      {
        latex: label,
        x: (startX + endX) / 2,
        y: toSvgY(oy + amplitude) - 48,
        fontSize: 25,
        color: resolvedColor,
        halo
      }
    )
  ] });
  if (stageCtx) {
    return innerContent;
  }
  return /* @__PURE__ */ jsx11(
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
      children: innerContent
    }
  );
};

// src/libs/physics/WaveInterference2D.tsx
import { useContext as useContext7, useMemo as useMemo5 } from "react";
import { SvgLatex as SvgLatex12, useSafeFrame as useSafeFrame11, useSafeVideoConfig as useSafeVideoConfig11, useSvgId as useSvgId3, useVideoTheme as useVideoTheme12 } from "@lib/core";
import { jsx as jsx12, jsxs as jsxs12 } from "react/jsx-runtime";
var WaveInterference2D = ({
  sourceDistance = 4.4,
  wavelength = 1,
  frequency = 0.75,
  phaseDiffRad = 0,
  maxRadius = 4.8,
  showHyperbolas = true,
  showWavefronts = true,
  probePoint,
  probeLabel = "M",
  sourceLabels = ["S_1", "S_2"],
  halo = true,
  delayFrames = 0,
  width = 1040,
  height = 660,
  pixelsPerMeter = 86,
  ariaLabel = "2D two-source wave interference diagram",
  style
}) => {
  const theme = useVideoTheme12();
  const stageCtx = useContext7(PhysicsContext);
  const frame = useSafeFrame11();
  const { fps } = useSafeVideoConfig11();
  const clipId = useSvgId3("interference-clip");
  const effectivePpm = stageCtx ? stageCtx.pixelsPerMeter : pixelsPerMeter;
  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const toSvgX = stageCtx ? stageCtx.toSvgX : (mx) => width * 0.5 + mx * effectivePpm;
  const toSvgY = stageCtx ? stageCtx.toSvgY : (my) => height * 0.52 - my * effectivePpm;
  const t = Math.max(0, frame - delayFrames) / fps * timeScale;
  const a = Math.max(0.2, sourceDistance / 2);
  const lambda = Math.max(0.15, wavelength);
  const omega = 2 * Math.PI * frequency;
  const s1x = -a;
  const s2x = a;
  const fieldW = stageCtx ? stageCtx.width : width;
  const fieldH = stageCtx ? stageCtx.height : height;
  const hyperbolas = useMemo5(() => {
    if (!showHyperbolas) return { maxima: [], minima: [] };
    const phaseCycles = phaseDiffRad / (2 * Math.PI);
    const maxK = Math.floor(sourceDistance / lambda) + 1;
    const maxima = [];
    const minima = [];
    const buildBranch = (delta) => {
      if (Math.abs(delta) >= sourceDistance - 0.04) return null;
      if (Math.abs(delta) < 1e-4) {
        const x0 = toSvgX(0);
        return `M ${x0.toFixed(2)} ${toSvgY(maxRadius).toFixed(2)} L ${x0.toFixed(2)} ${toSvgY(-maxRadius).toFixed(2)}`;
      }
      const ah = Math.abs(delta) / 2;
      const bh = Math.sqrt(Math.max(1e-6, a * a - ah * ah));
      const sign = delta < 0 ? -1 : 1;
      const uMax = Math.acosh(Math.max(1, (maxRadius + a) / ah));
      const steps = 42;
      const pts = [];
      for (let i = 0; i <= steps; i++) {
        const u = -uMax + 2 * uMax * i / steps;
        const x = sign * ah * Math.cosh(u);
        const y = bh * Math.sinh(u);
        pts.push(`${i === 0 ? "M" : "L"} ${toSvgX(x).toFixed(2)} ${toSvgY(y).toFixed(2)}`);
      }
      return pts.join(" ");
    };
    for (let k = -maxK; k <= maxK; k++) {
      const maxPath = buildBranch((k + phaseCycles) * lambda);
      if (maxPath) maxima.push(maxPath);
      const minPath = buildBranch((k + 0.5 + phaseCycles) * lambda);
      if (minPath) minima.push(minPath);
    }
    return { maxima, minima };
  }, [showHyperbolas, phaseDiffRad, sourceDistance, lambda, a, maxRadius, toSvgX, toSvgY]);
  const ringCount = Math.ceil(maxRadius / lambda) + 1;
  const phaseFrac1 = (omega * t / (2 * Math.PI) % 1 + 1) % 1;
  const phaseFrac2 = ((omega * t + phaseDiffRad) / (2 * Math.PI) % 1 + 1) % 1;
  const s1Svg = { x: toSvgX(s1x), y: toSvgY(0) };
  const s2Svg = { x: toSvgX(s2x), y: toSvgY(0) };
  const probeSvg = probePoint ? { x: toSvgX(probePoint[0]), y: toSvgY(probePoint[1]) } : null;
  const innerContent = /* @__PURE__ */ jsxs12("g", { style: stageCtx ? style : void 0, children: [
    /* @__PURE__ */ jsx12("defs", { children: /* @__PURE__ */ jsx12("clipPath", { id: clipId, children: /* @__PURE__ */ jsx12("rect", { x: 16, y: 16, width: fieldW - 32, height: fieldH - 32, rx: 14 }) }) }),
    /* @__PURE__ */ jsx12(
      "rect",
      {
        x: 16,
        y: 16,
        width: fieldW - 32,
        height: fieldH - 32,
        rx: 14,
        fill: theme.colors.surface,
        fillOpacity: 0.45,
        stroke: theme.colors.border,
        strokeWidth: 2
      }
    ),
    /* @__PURE__ */ jsxs12("g", { clipPath: `url(#${clipId})`, children: [
      showWavefronts && Array.from({ length: ringCount }, (_, n) => {
        const r1 = (n + phaseFrac1) * lambda * effectivePpm;
        const r2 = (n + phaseFrac2) * lambda * effectivePpm;
        const rt1 = (n + (phaseFrac1 + 0.5) % 1) * lambda * effectivePpm;
        const rt2 = (n + (phaseFrac2 + 0.5) % 1) * lambda * effectivePpm;
        return /* @__PURE__ */ jsxs12("g", { children: [
          /* @__PURE__ */ jsx12(
            "circle",
            {
              cx: s1Svg.x,
              cy: s1Svg.y,
              r: r1,
              fill: "none",
              stroke: theme.colors.accent,
              strokeOpacity: 0.34,
              strokeWidth: 2
            }
          ),
          /* @__PURE__ */ jsx12(
            "circle",
            {
              cx: s2Svg.x,
              cy: s2Svg.y,
              r: r2,
              fill: "none",
              stroke: theme.colors.accent,
              strokeOpacity: 0.34,
              strokeWidth: 2
            }
          ),
          /* @__PURE__ */ jsx12(
            "circle",
            {
              cx: s1Svg.x,
              cy: s1Svg.y,
              r: rt1,
              fill: "none",
              stroke: theme.colors.textMuted,
              strokeOpacity: 0.2,
              strokeWidth: 1.3,
              strokeDasharray: "4 5"
            }
          ),
          /* @__PURE__ */ jsx12(
            "circle",
            {
              cx: s2Svg.x,
              cy: s2Svg.y,
              r: rt2,
              fill: "none",
              stroke: theme.colors.textMuted,
              strokeOpacity: 0.2,
              strokeWidth: 1.3,
              strokeDasharray: "4 5"
            }
          )
        ] }, `wf-${n}`);
      }),
      hyperbolas.minima.map((d, idx) => /* @__PURE__ */ jsx12(
        "path",
        {
          d,
          fill: "none",
          stroke: theme.colors.warning,
          strokeOpacity: 0.65,
          strokeWidth: 2,
          strokeDasharray: "7 6"
        },
        `hyp-min-${idx}`
      )),
      hyperbolas.maxima.map((d, idx) => /* @__PURE__ */ jsx12(
        "path",
        {
          d,
          fill: "none",
          stroke: theme.colors.danger,
          strokeOpacity: 0.85,
          strokeWidth: 2.6
        },
        `hyp-max-${idx}`
      ))
    ] }),
    /* @__PURE__ */ jsx12(
      "line",
      {
        x1: s1Svg.x,
        y1: s1Svg.y,
        x2: s2Svg.x,
        y2: s2Svg.y,
        stroke: theme.colors.textSecondary,
        strokeWidth: 2.2
      }
    ),
    probeSvg && /* @__PURE__ */ jsxs12("g", { children: [
      /* @__PURE__ */ jsx12(
        "line",
        {
          x1: s1Svg.x,
          y1: s1Svg.y,
          x2: probeSvg.x,
          y2: probeSvg.y,
          stroke: theme.colors.success,
          strokeWidth: 2.5,
          strokeDasharray: "6 4"
        }
      ),
      /* @__PURE__ */ jsx12(
        "line",
        {
          x1: s2Svg.x,
          y1: s2Svg.y,
          x2: probeSvg.x,
          y2: probeSvg.y,
          stroke: theme.colors.success,
          strokeWidth: 2.5,
          strokeDasharray: "6 4"
        }
      ),
      /* @__PURE__ */ jsx12(
        SvgLatex12,
        {
          latex: "d_1",
          x: (s1Svg.x + probeSvg.x) / 2 - 16,
          y: (s1Svg.y + probeSvg.y) / 2,
          fontSize: 20,
          color: theme.colors.success,
          halo
        }
      ),
      /* @__PURE__ */ jsx12(
        SvgLatex12,
        {
          latex: "d_2",
          x: (s2Svg.x + probeSvg.x) / 2 + 16,
          y: (s2Svg.y + probeSvg.y) / 2,
          fontSize: 20,
          color: theme.colors.success,
          halo
        }
      ),
      /* @__PURE__ */ jsx12(
        "circle",
        {
          cx: probeSvg.x,
          cy: probeSvg.y,
          r: 7,
          fill: theme.colors.success,
          stroke: theme.colors.background,
          strokeWidth: 2
        }
      ),
      /* @__PURE__ */ jsx12(
        SvgLatex12,
        {
          latex: probeLabel,
          x: probeSvg.x,
          y: probeSvg.y - 24,
          fontSize: 22,
          color: theme.colors.success,
          halo
        }
      )
    ] }),
    /* @__PURE__ */ jsx12(
      "circle",
      {
        cx: s1Svg.x,
        cy: s1Svg.y,
        r: 8,
        fill: theme.colors.accent,
        stroke: theme.colors.background,
        strokeWidth: 2.5
      }
    ),
    /* @__PURE__ */ jsx12(
      SvgLatex12,
      {
        latex: sourceLabels[0],
        x: s1Svg.x - 12,
        y: s1Svg.y + 28,
        fontSize: 22,
        color: theme.colors.textPrimary,
        halo
      }
    ),
    /* @__PURE__ */ jsx12(
      "circle",
      {
        cx: s2Svg.x,
        cy: s2Svg.y,
        r: 8,
        fill: theme.colors.accent,
        stroke: theme.colors.background,
        strokeWidth: 2.5
      }
    ),
    /* @__PURE__ */ jsx12(
      SvgLatex12,
      {
        latex: sourceLabels[1],
        x: s2Svg.x + 12,
        y: s2Svg.y + 28,
        fontSize: 22,
        color: theme.colors.textPrimary,
        halo
      }
    )
  ] });
  if (stageCtx) {
    return innerContent;
  }
  return /* @__PURE__ */ jsx12(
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
      children: innerContent
    }
  );
};

// src/libs/physics/ElectricCircuit.tsx
import { useContext as useContext8, useMemo as useMemo6 } from "react";
import { SvgLatex as SvgLatex13, useSafeFrame as useSafeFrame12, useSafeVideoConfig as useSafeVideoConfig12, useVideoTheme as useVideoTheme13 } from "@lib/core";
import { Fragment as Fragment5, jsx as jsx13, jsxs as jsxs13 } from "react/jsx-runtime";
var ElectricCircuit = ({
  branches,
  cellSize = 160,
  resistorStyle = "iec",
  showChargeFlow = true,
  showJunctions = true,
  halo = true,
  delayFrames = 0,
  width = 1040,
  height = 640,
  ariaLabel = "Electrical circuit schematic",
  style
}) => {
  const theme = useVideoTheme13();
  const stageCtx = useContext8(PhysicsContext);
  const frame = useSafeFrame12();
  const { fps } = useSafeVideoConfig12();
  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = Math.max(0, frame - delayFrames) / fps * timeScale;
  const { mapX, mapY } = useMemo6(() => {
    if (stageCtx) {
      return { mapX: stageCtx.toSvgX, mapY: stageCtx.toSvgY };
    }
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const b of branches) {
      minX = Math.min(minX, b.from[0], b.to[0]);
      maxX = Math.max(maxX, b.from[0], b.to[0]);
      minY = Math.min(minY, b.from[1], b.to[1]);
      maxY = Math.max(maxY, b.from[1], b.to[1]);
    }
    if (!Number.isFinite(minX)) {
      return { mapX: (x) => width / 2 + x * cellSize, mapY: (y) => height / 2 - y * cellSize };
    }
    const spanX = Math.max(1, maxX - minX);
    const spanY = Math.max(1, maxY - minY);
    const scale = Math.min((width - 240) / spanX, (height - 200) / spanY, cellSize);
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;
    return {
      mapX: (x) => width / 2 + (x - midX) * scale,
      mapY: (y) => height / 2 - (y - midY) * scale
    };
  }, [stageCtx, branches, width, height, cellSize]);
  const junctions = useMemo6(() => {
    const counts = /* @__PURE__ */ new Map();
    for (const b of branches) {
      for (const pt of [b.from, b.to]) {
        const key = `${pt[0].toFixed(3)},${pt[1].toFixed(3)}`;
        const entry = counts.get(key);
        if (entry) {
          entry.count += 1;
        } else {
          counts.set(key, { coord: pt, count: 1 });
        }
      }
    }
    return Array.from(counts.values()).filter((item) => item.count >= 3);
  }, [branches]);
  const computeFlowPhase = (cur) => {
    if (cur === void 0) return { val: 0, phase: 0 };
    if (typeof cur === "number") {
      return { val: cur, phase: cur * t * 0.35 };
    }
    const curVal = cur(t);
    const steps = 20;
    const dt = t / steps;
    let integral = 0;
    for (let i = 0; i < steps; i++) {
      integral += cur((i + 0.5) * dt) * dt;
    }
    return { val: curVal, phase: integral * 0.35 };
  };
  const innerContent = /* @__PURE__ */ jsxs13("g", { style: stageCtx ? style : void 0, children: [
    branches.map((b) => {
      const x1 = mapX(b.from[0]);
      const y1 = mapY(b.from[1]);
      const x2 = mapX(b.to[0]);
      const y2 = mapY(b.to[1]);
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy);
      if (len < 2) return null;
      const ux = dx / len;
      const uy = dy / len;
      const nx = -uy;
      const ny = ux;
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      const angleDeg = Math.atan2(dy, dx) * 180 / Math.PI;
      const wireColor = b.color ?? theme.colors.textPrimary;
      const gap = b.type === "wire" ? 0 : Math.min(58, len * 0.44);
      const halfGap = gap / 2;
      const leftEnd = { x: mx - ux * halfGap, y: my - uy * halfGap };
      const rightStart = { x: mx + ux * halfGap, y: my + uy * halfGap };
      const isClosed = b.type === "switch" ? typeof b.switchClosed === "function" ? b.switchClosed(t) : b.switchClosed ?? true : true;
      const { val: curVal, phase: flowPhase } = computeFlowPhase(b.current);
      const effResStyle = b.resistorStyle ?? resistorStyle;
      const dotCount = Math.max(2, Math.floor(len / 48));
      const normalizedShift = (flowPhase % 1 + 1) % 1;
      const renderElementBody = () => {
        switch (b.type) {
          case "wire":
            return null;
          case "battery":
            return /* @__PURE__ */ jsxs13(Fragment5, { children: [
              /* @__PURE__ */ jsx13("line", { x1: -halfGap, y1: 0, x2: -8, y2: 0, stroke: wireColor, strokeWidth: 3 }),
              /* @__PURE__ */ jsx13("line", { x1: 8, y1: 0, x2: halfGap, y2: 0, stroke: wireColor, strokeWidth: 3 }),
              /* @__PURE__ */ jsx13("line", { x1: -8, y1: -22, x2: -8, y2: 22, stroke: theme.colors.danger, strokeWidth: 3 }),
              /* @__PURE__ */ jsx13("line", { x1: 8, y1: -12, x2: 8, y2: 12, stroke: wireColor, strokeWidth: 5.5 }),
              /* @__PURE__ */ jsx13(
                "text",
                {
                  x: -18,
                  y: -15,
                  textAnchor: "middle",
                  fill: theme.colors.danger,
                  fontSize: 14,
                  fontWeight: 700,
                  children: "+"
                }
              )
            ] });
          case "ac-source":
            return /* @__PURE__ */ jsxs13(Fragment5, { children: [
              /* @__PURE__ */ jsx13(
                "circle",
                {
                  cx: 0,
                  cy: 0,
                  r: 22,
                  fill: theme.colors.background,
                  stroke: wireColor,
                  strokeWidth: 3
                }
              ),
              /* @__PURE__ */ jsx13(
                "path",
                {
                  d: "M -11 0 Q -5.5 -10 0 0 T 11 0",
                  fill: "none",
                  stroke: theme.colors.accent,
                  strokeWidth: 2.5,
                  strokeLinecap: "round"
                }
              )
            ] });
          case "resistor":
            if (effResStyle === "zigzag") {
              return /* @__PURE__ */ jsx13(
                "path",
                {
                  d: `M ${-halfGap} 0 L -21 0 L -15 -11 L -5 11 L 5 -11 L 15 11 L 21 0 L ${halfGap} 0`,
                  fill: "none",
                  stroke: wireColor,
                  strokeWidth: 3,
                  strokeLinejoin: "round"
                }
              );
            }
            return /* @__PURE__ */ jsx13(
              "rect",
              {
                x: -26,
                y: -11,
                width: 52,
                height: 22,
                rx: 2,
                fill: theme.colors.background,
                stroke: wireColor,
                strokeWidth: 3
              }
            );
          case "capacitor":
            return /* @__PURE__ */ jsxs13(Fragment5, { children: [
              /* @__PURE__ */ jsx13("line", { x1: -halfGap, y1: 0, x2: -7, y2: 0, stroke: wireColor, strokeWidth: 3 }),
              /* @__PURE__ */ jsx13("line", { x1: 7, y1: 0, x2: halfGap, y2: 0, stroke: wireColor, strokeWidth: 3 }),
              /* @__PURE__ */ jsx13("line", { x1: -7, y1: -20, x2: -7, y2: 20, stroke: theme.colors.accent, strokeWidth: 3.5 }),
              /* @__PURE__ */ jsx13("line", { x1: 7, y1: -20, x2: 7, y2: 20, stroke: theme.colors.accent, strokeWidth: 3.5 })
            ] });
          case "inductor":
            return /* @__PURE__ */ jsx13(
              "path",
              {
                d: `M ${-halfGap} 0 L -24 0 A 6 9 0 0 1 -12 0 A 6 9 0 0 1 0 0 A 6 9 0 0 1 12 0 A 6 9 0 0 1 24 0 L ${halfGap} 0`,
                fill: "none",
                stroke: wireColor,
                strokeWidth: 3
              }
            );
          case "ammeter":
          case "voltmeter":
            return /* @__PURE__ */ jsxs13(Fragment5, { children: [
              /* @__PURE__ */ jsx13(
                "circle",
                {
                  cx: 0,
                  cy: 0,
                  r: 21,
                  fill: theme.colors.background,
                  stroke: b.type === "ammeter" ? theme.colors.success : theme.colors.warning,
                  strokeWidth: 3
                }
              ),
              /* @__PURE__ */ jsx13("g", { transform: `rotate(${-angleDeg})`, children: /* @__PURE__ */ jsx13(
                "text",
                {
                  x: 0,
                  y: 6,
                  textAnchor: "middle",
                  fill: b.type === "ammeter" ? theme.colors.success : theme.colors.warning,
                  fontSize: 20,
                  fontWeight: 700,
                  fontFamily: theme.typography.fontFamily,
                  children: b.type === "ammeter" ? "A" : "V"
                }
              ) })
            ] });
          case "bulb": {
            const glow = Math.min(1, Math.abs(curVal) / 1.2);
            return /* @__PURE__ */ jsxs13(Fragment5, { children: [
              glow > 0.05 && /* @__PURE__ */ jsx13(
                "circle",
                {
                  cx: 0,
                  cy: 0,
                  r: 32,
                  fill: theme.colors.warning,
                  fillOpacity: 0.28 * glow
                }
              ),
              /* @__PURE__ */ jsx13(
                "circle",
                {
                  cx: 0,
                  cy: 0,
                  r: 20,
                  fill: glow > 0.1 ? theme.colors.warning : theme.colors.background,
                  fillOpacity: glow > 0.1 ? 0.2 + 0.55 * glow : 1,
                  stroke: wireColor,
                  strokeWidth: 3
                }
              ),
              /* @__PURE__ */ jsx13("line", { x1: -12, y1: -12, x2: 12, y2: 12, stroke: wireColor, strokeWidth: 2.4 }),
              /* @__PURE__ */ jsx13("line", { x1: -12, y1: 12, x2: 12, y2: -12, stroke: wireColor, strokeWidth: 2.4 })
            ] });
          }
          case "switch":
            return /* @__PURE__ */ jsxs13(Fragment5, { children: [
              /* @__PURE__ */ jsx13("circle", { cx: -20, cy: 0, r: 4.5, fill: wireColor }),
              /* @__PURE__ */ jsx13("circle", { cx: 20, cy: 0, r: 4.5, fill: wireColor }),
              /* @__PURE__ */ jsx13(
                "line",
                {
                  x1: -20,
                  y1: 0,
                  x2: isClosed ? 20 : 16,
                  y2: isClosed ? 0 : -20,
                  stroke: isClosed ? theme.colors.success : theme.colors.danger,
                  strokeWidth: 3.5,
                  strokeLinecap: "round"
                }
              )
            ] });
        }
      };
      const labelOffsetDist = b.type === "wire" ? 24 : 42;
      const labelX = mx + nx * labelOffsetDist;
      const labelY = my + ny * labelOffsetDist;
      return /* @__PURE__ */ jsxs13("g", { children: [
        b.type === "wire" ? /* @__PURE__ */ jsx13(
          "line",
          {
            x1,
            y1,
            x2,
            y2,
            stroke: wireColor,
            strokeWidth: 3,
            strokeLinecap: "round"
          }
        ) : /* @__PURE__ */ jsxs13(Fragment5, { children: [
          /* @__PURE__ */ jsx13(
            "line",
            {
              x1,
              y1,
              x2: leftEnd.x,
              y2: leftEnd.y,
              stroke: wireColor,
              strokeWidth: 3,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ jsx13(
            "line",
            {
              x1: rightStart.x,
              y1: rightStart.y,
              x2,
              y2,
              stroke: wireColor,
              strokeWidth: 3,
              strokeLinecap: "round"
            }
          )
        ] }),
        showChargeFlow && isClosed && Math.abs(curVal) > 1e-4 && Array.from({ length: dotCount }, (_, i) => {
          const sNorm = ((i / dotCount + normalizedShift) % 1 + 1) % 1;
          const dist = sNorm * len;
          if (b.type !== "wire" && Math.abs(dist - len / 2) < halfGap + 4) {
            return null;
          }
          return /* @__PURE__ */ jsx13(
            "circle",
            {
              cx: x1 + ux * dist,
              cy: y1 + uy * dist,
              r: 4.2,
              fill: theme.colors.accent
            },
            `q-${b.id}-${i}`
          );
        }),
        b.type !== "wire" && /* @__PURE__ */ jsx13("g", { transform: `translate(${mx}, ${my}) rotate(${angleDeg})`, children: renderElementBody() }),
        b.label && /* @__PURE__ */ jsx13(
          SvgLatex13,
          {
            latex: b.label,
            x: labelX,
            y: labelY,
            fontSize: 22,
            color: theme.colors.textPrimary,
            halo
          }
        ),
        b.meterReading && /* @__PURE__ */ jsx13(
          "text",
          {
            x: mx - nx * 36,
            y: my - ny * 36 + 5,
            textAnchor: "middle",
            fill: theme.colors.accent,
            fontSize: 16,
            fontWeight: 600,
            fontFamily: theme.typography.monoFamily,
            children: b.meterReading
          }
        )
      ] }, b.id);
    }),
    showJunctions && junctions.map((j, idx) => /* @__PURE__ */ jsx13(
      "circle",
      {
        cx: mapX(j.coord[0]),
        cy: mapY(j.coord[1]),
        r: 5.5,
        fill: theme.colors.textPrimary
      },
      `j-${idx}`
    ))
  ] });
  if (stageCtx) {
    return innerContent;
  }
  return /* @__PURE__ */ jsx13(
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
      children: innerContent
    }
  );
};

// src/libs/physics/RlcPhasor.tsx
import { useContext as useContext9 } from "react";
import { SvgLatex as SvgLatex14, useSafeFrame as useSafeFrame13, useSafeVideoConfig as useSafeVideoConfig13, useVideoTheme as useVideoTheme14 } from "@lib/core";
import { Fragment as Fragment6, jsx as jsx14, jsxs as jsxs14 } from "react/jsx-runtime";
var drawRlcArrow = (x1, y1, x2, y2, color, strokeWidth = 3.8, headSize = 13) => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 3) return null;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const head = Math.min(headSize, len * 0.42);
  return /* @__PURE__ */ jsxs14(Fragment6, { children: [
    /* @__PURE__ */ jsx14(
      "line",
      {
        x1,
        y1,
        x2,
        y2,
        stroke: color,
        strokeWidth,
        strokeLinecap: "round"
      }
    ),
    /* @__PURE__ */ jsx14(
      "polygon",
      {
        points: `${x2},${y2} ${x2 - head * Math.cos(ang - Math.PI / 6)},${y2 - head * Math.sin(ang - Math.PI / 6)} ${x2 - head * Math.cos(ang + Math.PI / 6)},${y2 - head * Math.sin(ang + Math.PI / 6)}`,
        fill: color
      }
    )
  ] });
};
var RlcPhasor = ({
  ur,
  ul,
  uc,
  mode = "origin",
  currentLabel = "\\vec{I}",
  urLabel = "\\vec{U}_R",
  ulLabel = "\\vec{U}_L",
  ucLabel = "\\vec{U}_C",
  uTotalLabel = "\\vec{U}",
  phaseLabel = "\\varphi",
  showResonanceBadge = true,
  showProjections = true,
  scalePxPerUnit = 2.4,
  origin,
  halo = true,
  delayFrames = 0,
  width = 860,
  height = 600,
  ariaLabel = "AC RLC phasor diagram",
  style
}) => {
  const theme = useVideoTheme14();
  const stageCtx = useContext9(PhysicsContext);
  const frame = useSafeFrame13();
  const { fps } = useSafeVideoConfig13();
  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = Math.max(0, frame - delayFrames) / fps * timeScale;
  const evalVal = (v) => Math.max(0, typeof v === "function" ? v(t) : v);
  const urVal = evalVal(ur);
  const ulVal = evalVal(ul);
  const ucVal = evalVal(uc);
  const ulcVal = ulVal - ucVal;
  const uTotal = Math.hypot(urVal, ulcVal);
  const ox = origin ? origin[0] : stageCtx ? stageCtx.origin[0] : width * 0.24;
  const oy = origin ? origin[1] : stageCtx ? stageCtx.origin[1] : height * 0.52;
  const urPx = urVal * scalePxPerUnit;
  const ulPx = ulVal * scalePxPerUnit;
  const ucPx = ucVal * scalePxPerUnit;
  const ulcPx = ulcVal * scalePxPerUnit;
  const resEndX = ox + urPx;
  const resEndY = oy - ulcPx;
  const iAxisEndX = ox + Math.max(urPx + 95, 220);
  const isResonance = showResonanceBadge && Math.abs(ulcVal) <= Math.max(2, uTotal * 0.03);
  const phiRad = Math.atan2(ulcPx, Math.max(1e-4, urPx));
  const arcR = Math.min(72, Math.max(28, urPx * 0.42));
  const arcEndX = ox + arcR * Math.cos(phiRad);
  const arcEndY = oy - arcR * Math.sin(phiRad);
  const sweepFlag = phiRad >= 0 ? 0 : 1;
  const innerContent = /* @__PURE__ */ jsxs14("g", { style: stageCtx ? style : void 0, children: [
    /* @__PURE__ */ jsx14(
      "line",
      {
        x1: ox - 36,
        y1: oy,
        x2: iAxisEndX,
        y2: oy,
        stroke: theme.colors.axis,
        strokeWidth: 2.2,
        strokeDasharray: "6 5"
      }
    ),
    drawRlcArrow(ox, oy, ox + Math.max(urPx * 0.52, 84), oy, theme.colors.textSecondary, 3.2, 11),
    /* @__PURE__ */ jsx14(
      SvgLatex14,
      {
        latex: currentLabel,
        x: iAxisEndX + 18,
        y: oy,
        fontSize: 24,
        color: theme.colors.textSecondary,
        halo
      }
    ),
    /* @__PURE__ */ jsx14(
      "line",
      {
        x1: ox,
        y1: oy + Math.max(ucPx + 50, 140),
        x2: ox,
        y2: oy - Math.max(ulPx + 50, 140),
        stroke: theme.colors.grid,
        strokeWidth: 1.8,
        strokeDasharray: "5 5"
      }
    ),
    mode === "origin" ? /* @__PURE__ */ jsxs14(Fragment6, { children: [
      drawRlcArrow(ox, oy, ox + urPx, oy, theme.colors.success, 4.2),
      /* @__PURE__ */ jsx14(
        SvgLatex14,
        {
          latex: urLabel,
          x: ox + urPx * 0.56,
          y: oy + 26,
          fontSize: 22,
          color: theme.colors.success,
          halo
        }
      ),
      drawRlcArrow(ox, oy, ox, oy - ulPx, theme.colors.accent, 4),
      /* @__PURE__ */ jsx14(
        SvgLatex14,
        {
          latex: ulLabel,
          x: ox - 32,
          y: oy - ulPx * 0.65,
          fontSize: 22,
          color: theme.colors.accent,
          halo
        }
      ),
      drawRlcArrow(ox, oy, ox, oy + ucPx, theme.colors.warning, 4),
      /* @__PURE__ */ jsx14(
        SvgLatex14,
        {
          latex: ucLabel,
          x: ox - 32,
          y: oy + ucPx * 0.65,
          fontSize: 22,
          color: theme.colors.warning,
          halo
        }
      ),
      Math.abs(ulcPx) > 8 && /* @__PURE__ */ jsxs14(Fragment6, { children: [
        drawRlcArrow(ox, oy, ox, oy - ulcPx, theme.colors.seriesPalette[1] ?? theme.colors.accent, 3.4, 11),
        /* @__PURE__ */ jsx14(
          SvgLatex14,
          {
            latex: "\\vec{U}_{LC}",
            x: ox - 40,
            y: oy - ulcPx * 0.5,
            fontSize: 19,
            color: theme.colors.seriesPalette[1] ?? theme.colors.accent,
            halo
          }
        )
      ] }),
      showProjections && Math.abs(ulcPx) > 4 && /* @__PURE__ */ jsxs14(Fragment6, { children: [
        /* @__PURE__ */ jsx14(
          "line",
          {
            x1: ox + urPx,
            y1: oy,
            x2: resEndX,
            y2: resEndY,
            stroke: theme.colors.textMuted,
            strokeWidth: 2,
            strokeDasharray: "6 5"
          }
        ),
        /* @__PURE__ */ jsx14(
          "line",
          {
            x1: ox,
            y1: oy - ulcPx,
            x2: resEndX,
            y2: resEndY,
            stroke: theme.colors.textMuted,
            strokeWidth: 2,
            strokeDasharray: "6 5"
          }
        )
      ] })
    ] }) : /* @__PURE__ */ jsxs14(Fragment6, { children: [
      drawRlcArrow(ox, oy, ox + urPx, oy, theme.colors.success, 4.2),
      /* @__PURE__ */ jsx14(
        SvgLatex14,
        {
          latex: urLabel,
          x: ox + urPx * 0.5,
          y: oy + 26,
          fontSize: 22,
          color: theme.colors.success,
          halo
        }
      ),
      drawRlcArrow(ox + urPx, oy, ox + urPx, oy - ulPx, theme.colors.accent, 4),
      /* @__PURE__ */ jsx14(
        SvgLatex14,
        {
          latex: ulLabel,
          x: ox + urPx - 34,
          y: oy - ulPx * 0.55,
          fontSize: 22,
          color: theme.colors.accent,
          halo
        }
      ),
      drawRlcArrow(ox + urPx + 8, oy - ulPx, ox + urPx + 8, resEndY, theme.colors.warning, 4),
      /* @__PURE__ */ jsx14(
        SvgLatex14,
        {
          latex: ucLabel,
          x: ox + urPx + 42,
          y: (oy - ulPx + resEndY) / 2,
          fontSize: 22,
          color: theme.colors.warning,
          halo
        }
      )
    ] }),
    Math.abs(phiRad) > 0.04 && /* @__PURE__ */ jsxs14("g", { children: [
      /* @__PURE__ */ jsx14(
        "path",
        {
          d: `M ${ox + arcR} ${oy} A ${arcR} ${arcR} 0 0 ${sweepFlag} ${arcEndX.toFixed(2)} ${arcEndY.toFixed(2)}`,
          fill: "none",
          stroke: theme.colors.danger,
          strokeWidth: 2.2
        }
      ),
      /* @__PURE__ */ jsx14(
        SvgLatex14,
        {
          latex: phaseLabel,
          x: ox + (arcR + 22) * Math.cos(phiRad / 2),
          y: oy - (arcR + 22) * Math.sin(phiRad / 2),
          fontSize: 21,
          color: theme.colors.danger,
          halo
        }
      )
    ] }),
    drawRlcArrow(ox, oy, resEndX, resEndY, theme.colors.danger, 4.8, 15),
    /* @__PURE__ */ jsx14(
      SvgLatex14,
      {
        latex: uTotalLabel,
        x: (ox + resEndX) / 2 - Math.sin(phiRad) * 28,
        y: (oy + resEndY) / 2 - Math.cos(phiRad) * 24,
        fontSize: 25,
        color: theme.colors.danger,
        halo
      }
    ),
    /* @__PURE__ */ jsx14(
      "circle",
      {
        cx: ox,
        cy: oy,
        r: 5,
        fill: theme.colors.background,
        stroke: theme.colors.textPrimary,
        strokeWidth: 2.5
      }
    ),
    isResonance && /* @__PURE__ */ jsxs14("g", { transform: `translate(${ox + urPx + 30}, ${oy - 44})`, children: [
      /* @__PURE__ */ jsx14(
        "rect",
        {
          x: 0,
          y: 0,
          width: 205,
          height: 38,
          rx: 8,
          fill: theme.colors.success,
          fillOpacity: 0.18,
          stroke: theme.colors.success,
          strokeWidth: 1.8
        }
      ),
      /* @__PURE__ */ jsx14(
        "text",
        {
          x: 102,
          y: 24,
          textAnchor: "middle",
          fill: theme.colors.success,
          fontSize: 15,
          fontWeight: 600,
          fontFamily: theme.typography.fontFamily,
          children: "C\u1ED9ng h\u01B0\u1EDFng (\u03C6 = 0)"
        }
      )
    ] })
  ] });
  if (stageCtx) {
    return innerContent;
  }
  return /* @__PURE__ */ jsx14(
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
      children: innerContent
    }
  );
};

// src/libs/physics/FieldLines2D.tsx
import { useContext as useContext10, useMemo as useMemo7 } from "react";
import { spring as spring4 } from "remotion";
import {
  SvgLatex as SvgLatex15,
  traceStreamline2D,
  useSafeFrame as useSafeFrame14,
  useSafeVideoConfig as useSafeVideoConfig14,
  useSvgId as useSvgId4,
  useVideoTheme as useVideoTheme15
} from "@lib/core";
import { Fragment as Fragment7, jsx as jsx15, jsxs as jsxs15 } from "react/jsx-runtime";
var FieldLines2D = ({
  mode = "electrostatic",
  charges = [
    { id: "q1", x: -1.6, y: 0, q: 1, label: "+q" },
    { id: "q2", x: 1.6, y: 0, q: -1, label: "-q" }
  ],
  linesPerCharge = 12,
  magneticDirection = "cross",
  magneticStrengthB = 1.5,
  magneticLabel = "\\vec{B}",
  particles = [
    { id: "e1", x0: 0, y0: -1.4, vx0: 2.2, vy0: 0, q: 1, m: 1, label: "q > 0" }
  ],
  showLorentzForces = true,
  domainX = [-4.2, 4.2],
  domainY = [-2.7, 2.7],
  halo = true,
  delayFrames = 0,
  width = 1e3,
  height = 640,
  ariaLabel = "2D electromagnetic field lines simulation",
  style
}) => {
  const theme = useVideoTheme15();
  const stageCtx = useContext10(PhysicsContext);
  const frame = useSafeFrame14();
  const { fps } = useSafeVideoConfig14();
  const clipId = useSvgId4("fieldlines-clip");
  const w = stageCtx ? stageCtx.width : width;
  const h = stageCtx ? stageCtx.height : height;
  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const { toSvgX, toSvgY } = useMemo7(() => {
    if (stageCtx) {
      return { toSvgX: stageCtx.toSvgX, toSvgY: stageCtx.toSvgY };
    }
    const padX = 48;
    const padY = 48;
    const spanX = Math.max(1e-3, domainX[1] - domainX[0]);
    const spanY = Math.max(1e-3, domainY[1] - domainY[0]);
    const scale = Math.min((w - padX * 2) / spanX, (h - padY * 2) / spanY);
    const midX = (domainX[0] + domainX[1]) / 2;
    const midY = (domainY[0] + domainY[1]) / 2;
    return {
      toSvgX: (mx) => w / 2 + (mx - midX) * scale,
      toSvgY: (my) => h / 2 - (my - midY) * scale
    };
  }, [stageCtx, domainX, domainY, w, h]);
  const localFrame = Math.max(0, frame - delayFrames);
  const t = localFrame / fps * timeScale;
  const reveal = spring4({
    frame: localFrame,
    fps,
    config: { damping: 22, stiffness: 90 }
  });
  const streamlines = useMemo7(() => {
    if (mode !== "electrostatic" || charges.length === 0) {
      return [];
    }
    const fieldFn = (x, y) => {
      let ex = 0;
      let ey = 0;
      for (const c of charges) {
        const dx = x - c.x;
        const dy = y - c.y;
        const r2 = dx * dx + dy * dy + 8e-3;
        const invR3 = 1 / (r2 * Math.sqrt(r2));
        ex += c.q * dx * invR3;
        ey += c.q * dy * invR3;
      }
      return { x: ex, y: ey };
    };
    const bounds = {
      minX: domainX[0] - 0.1,
      maxX: domainX[1] + 0.1,
      minY: domainY[0] - 0.1,
      maxY: domainY[1] + 0.1
    };
    const posCharges = charges.filter((c) => c.q > 0);
    const negCharges = charges.filter((c) => c.q < 0);
    const allStops = charges.map((c) => ({ x: c.x, y: c.y }));
    const seedR = 0.22;
    const stopR = 0.19;
    const count = Math.max(4, linesPerCharge);
    const rawPaths = [];
    for (const c of posCharges) {
      for (let i = 0; i < count; i++) {
        const ang = 2 * Math.PI * i / count + 1e-3;
        const seed = { x: c.x + seedR * Math.cos(ang), y: c.y + seedR * Math.sin(ang) };
        const pts = traceStreamline2D(fieldFn, seed, 0.08, 180, bounds, allStops, stopR);
        if (pts.length >= 2) {
          rawPaths.push(pts);
        }
      }
    }
    for (const c of negCharges) {
      for (let i = 0; i < count; i++) {
        const ang = 2 * Math.PI * i / count + 1e-3;
        const seed = { x: c.x + seedR * Math.cos(ang), y: c.y + seedR * Math.sin(ang) };
        const pts = traceStreamline2D(fieldFn, seed, -0.08, 180, bounds, allStops, stopR);
        const endPt = pts[pts.length - 1];
        const endedAtPos = posCharges.some((p) => Math.hypot(endPt.x - p.x, endPt.y - p.y) <= stopR + 0.08);
        if (pts.length >= 2 && (!endedAtPos || posCharges.length === 0)) {
          rawPaths.push([...pts].reverse());
        }
      }
    }
    return rawPaths.map((pts) => {
      const svgPts = pts.map((pt) => ({ x: toSvgX(pt.x), y: toSvgY(pt.y) }));
      const d = svgPts.map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`).join(" ");
      const midIdx = Math.min(svgPts.length - 2, Math.max(0, Math.floor(svgPts.length * 0.48)));
      const pA = svgPts[midIdx];
      const pB = svgPts[midIdx + 1];
      const angleDeg = Math.atan2(pB.y - pA.y, pB.x - pA.x) * 180 / Math.PI;
      return { d, arrow: { x: (pA.x + pB.x) / 2, y: (pA.y + pB.y) / 2, angleDeg } };
    });
  }, [mode, charges, linesPerCharge, domainX, domainY, toSvgX, toSvgY]);
  const magSymbols = useMemo7(() => {
    if (mode !== "magnetic-uniform") return [];
    const cols = 9;
    const rows = 6;
    const out = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const mx = domainX[0] + (domainX[1] - domainX[0]) * (c + 0.5) / cols;
        const my = domainY[0] + (domainY[1] - domainY[0]) * (r + 0.5) / rows;
        out.push({ x: toSvgX(mx), y: toSvgY(my) });
      }
    }
    return out;
  }, [mode, domainX, domainY, toSvgX, toSvgY]);
  const boxLeft = toSvgX(domainX[0]);
  const boxRight = toSvgX(domainX[1]);
  const boxTop = toSvgY(domainY[1]);
  const boxBottom = toSvgY(domainY[0]);
  const boxW = Math.max(40, boxRight - boxLeft);
  const boxH = Math.max(40, boxBottom - boxTop);
  const bz = (magneticDirection === "dot" ? 1 : -1) * magneticStrengthB;
  const innerContent = /* @__PURE__ */ jsxs15("g", { style: stageCtx ? style : void 0, children: [
    /* @__PURE__ */ jsx15("defs", { children: /* @__PURE__ */ jsx15("clipPath", { id: clipId, children: /* @__PURE__ */ jsx15("rect", { x: boxLeft, y: boxTop, width: boxW, height: boxH, rx: 12 }) }) }),
    /* @__PURE__ */ jsx15(
      "rect",
      {
        x: boxLeft,
        y: boxTop,
        width: boxW,
        height: boxH,
        rx: 12,
        fill: theme.colors.surface,
        fillOpacity: 0.38,
        stroke: theme.colors.border,
        strokeWidth: 2
      }
    ),
    mode === "electrostatic" && /* @__PURE__ */ jsxs15("g", { clipPath: `url(#${clipId})`, opacity: 0.25 + 0.75 * reveal, children: [
      streamlines.map((s, idx) => /* @__PURE__ */ jsxs15("g", { children: [
        /* @__PURE__ */ jsx15(
          "path",
          {
            d: s.d,
            fill: "none",
            stroke: theme.colors.accent,
            strokeOpacity: 0.78,
            strokeWidth: 2.2,
            strokeLinecap: "round"
          }
        ),
        /* @__PURE__ */ jsx15(
          "polygon",
          {
            points: "8,0 -6,-4.8 -6,4.8",
            fill: theme.colors.accent,
            transform: `translate(${s.arrow.x.toFixed(1)}, ${s.arrow.y.toFixed(1)}) rotate(${s.arrow.angleDeg.toFixed(1)})`
          }
        )
      ] }, `ef-${idx}`)),
      charges.map((c, idx) => {
        const cx = toSvgX(c.x);
        const cy = toSvgY(c.y);
        const isPos = c.q >= 0;
        const cColor = isPos ? theme.colors.danger : theme.colors.accent;
        return /* @__PURE__ */ jsxs15("g", { children: [
          /* @__PURE__ */ jsx15(
            "circle",
            {
              cx,
              cy,
              r: 18,
              fill: cColor,
              stroke: theme.colors.background,
              strokeWidth: 2.5
            }
          ),
          /* @__PURE__ */ jsx15(
            "text",
            {
              x: cx,
              y: cy + 7,
              textAnchor: "middle",
              fill: theme.colors.textOnAccent,
              fontSize: 22,
              fontWeight: 700,
              children: isPos ? "+" : "\u2212"
            }
          ),
          c.label && /* @__PURE__ */ jsx15(
            SvgLatex15,
            {
              latex: c.label,
              x: cx,
              y: cy - 32,
              fontSize: 21,
              color: cColor,
              halo
            }
          )
        ] }, `chg-${c.id ?? idx}`);
      })
    ] }),
    mode === "magnetic-uniform" && /* @__PURE__ */ jsxs15("g", { clipPath: `url(#${clipId})`, children: [
      magSymbols.map((pt, idx) => /* @__PURE__ */ jsxs15("g", { opacity: 0.42, children: [
        /* @__PURE__ */ jsx15(
          "circle",
          {
            cx: pt.x,
            cy: pt.y,
            r: 10,
            fill: "none",
            stroke: theme.colors.textMuted,
            strokeWidth: 1.6
          }
        ),
        magneticDirection === "dot" ? /* @__PURE__ */ jsx15("circle", { cx: pt.x, cy: pt.y, r: 3.2, fill: theme.colors.textMuted }) : /* @__PURE__ */ jsxs15(Fragment7, { children: [
          /* @__PURE__ */ jsx15(
            "line",
            {
              x1: pt.x - 5.5,
              y1: pt.y - 5.5,
              x2: pt.x + 5.5,
              y2: pt.y + 5.5,
              stroke: theme.colors.textMuted,
              strokeWidth: 1.6
            }
          ),
          /* @__PURE__ */ jsx15(
            "line",
            {
              x1: pt.x + 5.5,
              y1: pt.y - 5.5,
              x2: pt.x - 5.5,
              y2: pt.y + 5.5,
              stroke: theme.colors.textMuted,
              strokeWidth: 1.6
            }
          )
        ] })
      ] }, `b-${idx}`)),
      magneticLabel && /* @__PURE__ */ jsx15(
        SvgLatex15,
        {
          latex: magneticLabel,
          x: boxRight - 36,
          y: boxTop + 32,
          fontSize: 24,
          color: theme.colors.textPrimary,
          halo
        }
      ),
      particles.map((p, idx) => {
        const pColor = p.color ?? (p.q >= 0 ? theme.colors.warning : theme.colors.accent);
        const omegaC = p.q * bz / Math.max(1e-4, p.m);
        const speed = Math.hypot(p.vx0, p.vy0);
        if (Math.abs(omegaC) < 1e-4 || speed < 1e-4) {
          const px = toSvgX(p.x0 + p.vx0 * t);
          const py = toSvgY(p.y0 + p.vy0 * t);
          return /* @__PURE__ */ jsx15("circle", { cx: px, cy: py, r: 9, fill: pColor }, `part-${idx}`);
        }
        const posAt = (tau) => {
          const th2 = omegaC * tau;
          return [
            p.x0 + (p.vy0 * (1 - Math.cos(th2)) + p.vx0 * Math.sin(th2)) / omegaC,
            p.y0 + (p.vy0 * Math.sin(th2) - p.vx0 * (1 - Math.cos(th2))) / omegaC
          ];
        };
        const centerM = [p.x0 + p.vy0 / omegaC, p.y0 - p.vx0 / omegaC];
        const radiusM = speed / Math.abs(omegaC);
        const centerSvg = { x: toSvgX(centerM[0]), y: toSvgY(centerM[1]) };
        const radiusPx = Math.abs(toSvgX(centerM[0] + radiusM) - centerSvg.x);
        const [curX, curY] = posAt(t);
        const curSvg = { x: toSvgX(curX), y: toSvgY(curY) };
        const th = omegaC * t;
        const vx = p.vx0 * Math.cos(th) + p.vy0 * Math.sin(th);
        const vy = p.vy0 * Math.cos(th) - p.vx0 * Math.sin(th);
        const dxCenter = centerSvg.x - curSvg.x;
        const dyCenter = centerSvg.y - curSvg.y;
        const dLen = Math.max(1e-4, Math.hypot(dxCenter, dyCenter));
        const fxEnd = {
          x: curSvg.x + dxCenter / dLen * 58,
          y: curSvg.y + dyCenter / dLen * 58
        };
        const vSvgLen = Math.hypot(toSvgX(curX + vx * 0.45) - curSvg.x, toSvgY(curY + vy * 0.45) - curSvg.y);
        const vEnd = {
          x: toSvgX(curX + vx * (64 / Math.max(24, vSvgLen)) * 0.45),
          y: toSvgY(curY + vy * (64 / Math.max(24, vSvgLen)) * 0.45)
        };
        const vAng = Math.atan2(vEnd.y - curSvg.y, vEnd.x - curSvg.x);
        const fAng = Math.atan2(fxEnd.y - curSvg.y, fxEnd.x - curSvg.x);
        const trailSteps = 36;
        const maxSpan = Math.min(t, 2 * Math.PI / Math.abs(omegaC));
        const trailPts = [];
        for (let s = 0; s <= trailSteps; s++) {
          const tau = t - maxSpan * (1 - s / trailSteps);
          const [tx, ty] = posAt(Math.max(0, tau));
          trailPts.push(`${s === 0 ? "M" : "L"} ${toSvgX(tx).toFixed(2)} ${toSvgY(ty).toFixed(2)}`);
        }
        return /* @__PURE__ */ jsxs15("g", { children: [
          /* @__PURE__ */ jsx15(
            "circle",
            {
              cx: centerSvg.x,
              cy: centerSvg.y,
              r: radiusPx,
              fill: "none",
              stroke: pColor,
              strokeOpacity: 0.28,
              strokeWidth: 2,
              strokeDasharray: "6 6"
            }
          ),
          t > 0.01 && /* @__PURE__ */ jsx15(
            "path",
            {
              d: trailPts.join(" "),
              fill: "none",
              stroke: pColor,
              strokeWidth: 3.2,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ jsx15(
            "line",
            {
              x1: curSvg.x,
              y1: curSvg.y,
              x2: vEnd.x,
              y2: vEnd.y,
              stroke: theme.colors.success,
              strokeWidth: 3.2,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ jsx15(
            "polygon",
            {
              points: `${vEnd.x},${vEnd.y} ${vEnd.x - 10 * Math.cos(vAng - Math.PI / 6)},${vEnd.y - 10 * Math.sin(vAng - Math.PI / 6)} ${vEnd.x - 10 * Math.cos(vAng + Math.PI / 6)},${vEnd.y - 10 * Math.sin(vAng + Math.PI / 6)}`,
              fill: theme.colors.success
            }
          ),
          /* @__PURE__ */ jsx15(
            SvgLatex15,
            {
              latex: "\\vec{v}",
              x: vEnd.x + Math.cos(vAng) * 16,
              y: vEnd.y + Math.sin(vAng) * 16,
              fontSize: 20,
              color: theme.colors.success,
              halo
            }
          ),
          showLorentzForces && /* @__PURE__ */ jsxs15(Fragment7, { children: [
            /* @__PURE__ */ jsx15(
              "line",
              {
                x1: curSvg.x,
                y1: curSvg.y,
                x2: fxEnd.x,
                y2: fxEnd.y,
                stroke: theme.colors.danger,
                strokeWidth: 3.2,
                strokeLinecap: "round"
              }
            ),
            /* @__PURE__ */ jsx15(
              "polygon",
              {
                points: `${fxEnd.x},${fxEnd.y} ${fxEnd.x - 10 * Math.cos(fAng - Math.PI / 6)},${fxEnd.y - 10 * Math.sin(fAng - Math.PI / 6)} ${fxEnd.x - 10 * Math.cos(fAng + Math.PI / 6)},${fxEnd.y - 10 * Math.sin(fAng + Math.PI / 6)}`,
                fill: theme.colors.danger
              }
            ),
            /* @__PURE__ */ jsx15(
              SvgLatex15,
              {
                latex: "\\vec{F}_L",
                x: fxEnd.x + Math.cos(fAng) * 20,
                y: fxEnd.y + Math.sin(fAng) * 20,
                fontSize: 20,
                color: theme.colors.danger,
                halo
              }
            )
          ] }),
          /* @__PURE__ */ jsx15(
            "circle",
            {
              cx: curSvg.x,
              cy: curSvg.y,
              r: 10,
              fill: pColor,
              stroke: theme.colors.background,
              strokeWidth: 2.5
            }
          ),
          p.label && /* @__PURE__ */ jsx15(
            SvgLatex15,
            {
              latex: p.label,
              x: curSvg.x,
              y: curSvg.y - 24,
              fontSize: 20,
              color: pColor,
              halo
            }
          )
        ] }, `mp-${p.id ?? idx}`);
      })
    ] })
  ] });
  if (stageCtx) {
    return innerContent;
  }
  return /* @__PURE__ */ jsx15(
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
      children: innerContent
    }
  );
};

// src/libs/physics/GasPistonChamber.tsx
import { useContext as useContext11, useMemo as useMemo8 } from "react";
import { random } from "remotion";
import { SvgLatex as SvgLatex16, useSafeFrame as useSafeFrame15, useSafeVideoConfig as useSafeVideoConfig15, useSvgId as useSvgId5, useVideoTheme as useVideoTheme16 } from "@lib/core";
import { Fragment as Fragment8, jsx as jsx16, jsxs as jsxs16 } from "react/jsx-runtime";
var pingPong = (val, span) => {
  if (span <= 1e-6) return 0;
  const period = 2 * span;
  const mod = (val % period + period) % period;
  return mod <= span ? mod : period - mod;
};
var GasPistonChamber = ({
  volumeAt = (t) => 0.72 - 0.24 * Math.sin(1.3 * t),
  temperatureAt = 320,
  pressureAt,
  moleculeCount = 26,
  thermalWall = "conductive",
  heatFlux = "none",
  showGauges = true,
  seed = "gas-chamber",
  x = 0,
  y = 0,
  width = 860,
  height = 620,
  delayFrames = 0,
  ariaLabel = "Ideal gas cylinder and piston simulation",
  style
}) => {
  const theme = useVideoTheme16();
  const stageCtx = useContext11(PhysicsContext);
  const frame = useSafeFrame15();
  const { fps } = useSafeVideoConfig15();
  const hatchId = useSvgId5("piston-hatch");
  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = Math.max(0, frame - delayFrames) / fps * timeScale;
  const volRaw = typeof volumeAt === "function" ? volumeAt(t) : volumeAt;
  const volume = Math.max(0.28, Math.min(1, volRaw));
  const tempRaw = typeof temperatureAt === "function" ? temperatureAt(t) : temperatureAt;
  const tempK = Math.max(100, tempRaw);
  const pressure = pressureAt ? pressureAt(t, volume, tempK) : tempK / 300 * (0.72 / volume);
  const wallW = 14;
  const chamberInnerW = 290;
  const chamberMaxH = 340;
  const chamberLeft = showGauges ? width * 0.2 : (width - chamberInnerW) / 2;
  const chamberBottom = height * 0.78;
  const chamberTop = chamberBottom - chamberMaxH;
  const gasHeight = volume * chamberMaxH;
  const pistonBottomY = chamberBottom - gasHeight;
  const pistonThickness = 28;
  const molecules = useMemo8(() => {
    const count = Math.max(4, Math.min(60, Math.round(moleculeCount)));
    const out = [];
    for (let i = 0; i < count; i++) {
      const ang = random(`${seed}-ang-${i}`) * Math.PI * 2;
      const spd = 0.75 + 0.55 * random(`${seed}-spd-${i}`);
      out.push({
        u0: random(`${seed}-u-${i}`),
        v0: random(`${seed}-v-${i}`),
        vx: Math.cos(ang) * spd * 150,
        vy: Math.sin(ang) * spd * 150,
        hot: random(`${seed}-hot-${i}`) > 0.5
      });
    }
    return out;
  }, [moleculeCount, seed]);
  const speedBoost = Math.sqrt(tempK / 300);
  const molR = 6.5;
  const usableW = Math.max(20, chamberInnerW - molR * 2 - 4);
  const usableH = Math.max(20, gasHeight - molR * 2 - 4);
  const warmth = Math.max(0, Math.min(1, (tempK - 260) / 340));
  const gasTint = warmth > 0.55 ? theme.colors.danger : warmth > 0.3 ? theme.colors.warning : theme.colors.accent;
  const content = /* @__PURE__ */ jsxs16("g", { transform: stageCtx ? `translate(${x}, ${y})` : void 0, style: stageCtx ? style : void 0, children: [
    /* @__PURE__ */ jsx16("defs", { children: /* @__PURE__ */ jsx16(
      "pattern",
      {
        id: hatchId,
        width: 10,
        height: 10,
        patternUnits: "userSpaceOnUse",
        patternTransform: "rotate(45)",
        children: /* @__PURE__ */ jsx16(
          "line",
          {
            x1: 0,
            y1: 0,
            x2: 0,
            y2: 10,
            stroke: theme.colors.textMuted,
            strokeWidth: 1.6,
            strokeOpacity: 0.5
          }
        )
      }
    ) }),
    /* @__PURE__ */ jsx16(
      "rect",
      {
        x: chamberLeft,
        y: pistonBottomY,
        width: chamberInnerW,
        height: gasHeight,
        fill: gasTint,
        fillOpacity: 0.1 + 0.1 * warmth
      }
    ),
    molecules.map((m, idx) => {
      const px = chamberLeft + molR + 2 + pingPong(m.u0 * usableW + m.vx * speedBoost * t, usableW);
      const py = pistonBottomY + molR + 2 + pingPong(m.v0 * usableH + m.vy * speedBoost * t, usableH);
      return /* @__PURE__ */ jsx16(
        "circle",
        {
          cx: px,
          cy: py,
          r: molR,
          fill: m.hot ? theme.colors.warning : theme.colors.accent,
          fillOpacity: 0.92
        },
        `mol-${idx}`
      );
    }),
    thermalWall === "adiabatic" ? /* @__PURE__ */ jsxs16(Fragment8, { children: [
      /* @__PURE__ */ jsx16(
        "rect",
        {
          x: chamberLeft - wallW,
          y: chamberTop - 16,
          width: wallW,
          height: chamberMaxH + wallW + 16,
          fill: `url(#${hatchId})`,
          stroke: theme.colors.textSecondary,
          strokeWidth: 2.2
        }
      ),
      /* @__PURE__ */ jsx16(
        "rect",
        {
          x: chamberLeft + chamberInnerW,
          y: chamberTop - 16,
          width: wallW,
          height: chamberMaxH + wallW + 16,
          fill: `url(#${hatchId})`,
          stroke: theme.colors.textSecondary,
          strokeWidth: 2.2
        }
      ),
      /* @__PURE__ */ jsx16(
        "rect",
        {
          x: chamberLeft,
          y: chamberBottom,
          width: chamberInnerW,
          height: wallW,
          fill: `url(#${hatchId})`,
          stroke: theme.colors.textSecondary,
          strokeWidth: 2.2
        }
      )
    ] }) : /* @__PURE__ */ jsx16(
      "polyline",
      {
        points: `${chamberLeft},${chamberTop - 16} ${chamberLeft},${chamberBottom} ${chamberLeft + chamberInnerW},${chamberBottom} ${chamberLeft + chamberInnerW},${chamberTop - 16}`,
        fill: "none",
        stroke: theme.colors.textPrimary,
        strokeWidth: 5,
        strokeLinejoin: "round",
        strokeLinecap: "round"
      }
    ),
    /* @__PURE__ */ jsx16(
      "rect",
      {
        x: chamberLeft + 2,
        y: pistonBottomY - pistonThickness,
        width: chamberInnerW - 4,
        height: pistonThickness,
        rx: 3,
        fill: theme.colors.surfaceElevated,
        stroke: theme.colors.textSecondary,
        strokeWidth: 2.5
      }
    ),
    /* @__PURE__ */ jsx16(
      "rect",
      {
        x: chamberLeft + chamberInnerW / 2 - 12,
        y: chamberTop - 68,
        width: 24,
        height: Math.max(12, pistonBottomY - pistonThickness - (chamberTop - 68)),
        fill: theme.colors.textMuted,
        fillOpacity: 0.65,
        stroke: theme.colors.textSecondary,
        strokeWidth: 2
      }
    ),
    /* @__PURE__ */ jsx16(
      "rect",
      {
        x: chamberLeft + chamberInnerW / 2 - 42,
        y: chamberTop - 78,
        width: 84,
        height: 12,
        rx: 4,
        fill: theme.colors.textSecondary
      }
    ),
    heatFlux !== "none" && /* @__PURE__ */ jsxs16("g", { children: [
      [-45, 0, 45].map((dx, i) => {
        const hx = chamberLeft + chamberInnerW / 2 + dx;
        const yBase = chamberBottom + (thermalWall === "adiabatic" ? wallW + 16 : 16);
        const isHeating = heatFlux === "heating";
        const arrowColor = isHeating ? theme.colors.danger : theme.colors.accent;
        const y1 = isHeating ? yBase + 34 : yBase;
        const y2 = isHeating ? yBase : yBase + 34;
        return /* @__PURE__ */ jsxs16("g", { children: [
          /* @__PURE__ */ jsx16(
            "line",
            {
              x1: hx,
              y1,
              x2: hx,
              y2,
              stroke: arrowColor,
              strokeWidth: 3,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ jsx16(
            "polygon",
            {
              points: isHeating ? `${hx},${y2} ${hx - 6},${y2 + 9} ${hx + 6},${y2 + 9}` : `${hx},${y2} ${hx - 6},${y2 - 9} ${hx + 6},${y2 - 9}`,
              fill: arrowColor
            }
          )
        ] }, `hf-${i}`);
      }),
      /* @__PURE__ */ jsx16(
        SvgLatex16,
        {
          latex: heatFlux === "heating" ? "Q > 0" : "Q < 0",
          x: chamberLeft + chamberInnerW / 2,
          y: chamberBottom + 74,
          fontSize: 21,
          color: heatFlux === "heating" ? theme.colors.danger : theme.colors.accent
        }
      )
    ] }),
    showGauges && /* @__PURE__ */ jsxs16("g", { transform: `translate(${chamberLeft + chamberInnerW + 58}, ${chamberTop + 26})`, children: [
      /* @__PURE__ */ jsx16(
        "rect",
        {
          x: 0,
          y: 0,
          width: 280,
          height: 230,
          rx: 14,
          fill: theme.colors.surfaceOverlay,
          stroke: theme.colors.border,
          strokeWidth: 2
        }
      ),
      /* @__PURE__ */ jsx16(
        "text",
        {
          x: 140,
          y: 34,
          textAnchor: "middle",
          fill: theme.colors.textSecondary,
          fontSize: 18,
          fontWeight: 600,
          fontFamily: theme.typography.fontFamily,
          children: "Tr\u1EA1ng th\xE1i kh\xED l\xFD t\u01B0\u1EDFng"
        }
      ),
      /* @__PURE__ */ jsx16(
        "line",
        {
          x1: 22,
          y1: 48,
          x2: 258,
          y2: 48,
          stroke: theme.colors.borderSubtle,
          strokeWidth: 1.5
        }
      ),
      /* @__PURE__ */ jsx16(
        SvgLatex16,
        {
          latex: `p = ${pressure.toFixed(2)}\\,\\text{atm}`,
          x: 140,
          y: 86,
          fontSize: 23,
          color: theme.colors.danger
        }
      ),
      /* @__PURE__ */ jsx16(
        SvgLatex16,
        {
          latex: `V = ${(volume * 10).toFixed(2)}\\,\\text{l\xEDt}`,
          x: 140,
          y: 136,
          fontSize: 23,
          color: theme.colors.accent
        }
      ),
      /* @__PURE__ */ jsx16(
        SvgLatex16,
        {
          latex: `T = ${Math.round(tempK)}\\,\\text{K}`,
          x: 140,
          y: 186,
          fontSize: 23,
          color: theme.colors.warning
        }
      )
    ] })
  ] });
  if (stageCtx) {
    return content;
  }
  return /* @__PURE__ */ jsx16(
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
      children: content
    }
  );
};

// src/libs/physics/ThermoCycleDiagram.tsx
import { useContext as useContext12, useMemo as useMemo9 } from "react";
import {
  niceTickValues as niceTickValues2,
  SvgLatex as SvgLatex17,
  useSafeFrame as useSafeFrame16,
  useSafeVideoConfig as useSafeVideoConfig16,
  useVideoTheme as useVideoTheme17
} from "@lib/core";
import { jsx as jsx17, jsxs as jsxs17 } from "react/jsx-runtime";
var sampleProcessPoints = (s1, s2, kind, gamma = 1.4, samples = 36) => {
  if (kind === "isobaric" || kind === "isochoric" || kind === "linear") {
    const pts2 = [];
    for (let i = 0; i <= samples; i++) {
      const u = i / samples;
      pts2.push({
        x: s1.x + (s2.x - s1.x) * u,
        y: s1.y + (s2.y - s1.y) * u
      });
    }
    return pts2;
  }
  const power = kind === "adiabatic" ? gamma : 1;
  const invX1 = Math.pow(Math.max(1e-4, s1.x), -power);
  const invX2 = Math.pow(Math.max(1e-4, s2.x), -power);
  const denom = invX1 - invX2;
  const pts = [];
  if (Math.abs(denom) < 1e-6) {
    for (let i = 0; i <= samples; i++) {
      const u = i / samples;
      pts.push({ x: s1.x + (s2.x - s1.x) * u, y: s1.y + (s2.y - s1.y) * u });
    }
    return pts;
  }
  const a = (s1.y - s2.y) / denom;
  const b = s1.y - a * invX1;
  for (let i = 0; i <= samples; i++) {
    const u = i / samples;
    const x = s1.x + (s2.x - s1.x) * u;
    const y = a * Math.pow(Math.max(1e-4, x), -power) + b;
    pts.push({ x, y });
  }
  return pts;
};
var ThermoCycleDiagram = ({
  diagramType = "pV",
  states,
  processes,
  xDomain,
  yDomain,
  xLabel,
  yLabel,
  showWorkArea = true,
  workLabel = "A",
  animateTracer = true,
  cyclePeriodSec,
  cyclePeriodSeconds,
  halo = true,
  delayFrames = 0,
  width = 920,
  height = 620,
  ariaLabel = "Thermodynamic cycle diagram",
  style
}) => {
  const effCyclePeriodSec = cyclePeriodSec ?? cyclePeriodSeconds ?? 4;
  const theme = useVideoTheme17();
  const stageCtx = useContext12(PhysicsContext);
  const frame = useSafeFrame16();
  const { fps } = useSafeVideoConfig16();
  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = Math.max(0, frame - delayFrames) / fps * timeScale;
  const resolvedXLabel = xLabel ?? (diagramType === "pV" ? "V\\,(\\text{l\xEDt})" : "T\\,(\\text{K})");
  const resolvedYLabel = yLabel ?? (diagramType === "VT" ? "V\\,(\\text{l\xEDt})" : "p\\,(\\text{atm})");
  const padLeft = 104;
  const padRight = 64;
  const padTop = 58;
  const padBottom = 86;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const { effXDomain, effYDomain } = useMemo9(() => {
    const xs = states.map((s) => s.x);
    const ys = states.map((s) => s.y);
    const maxX = Math.max(1, ...xs) * 1.2;
    const maxY = Math.max(1, ...ys) * 1.2;
    return {
      effXDomain: xDomain ?? [0, Number(maxX.toFixed(2))],
      effYDomain: yDomain ?? [0, Number(maxY.toFixed(2))]
    };
  }, [states, xDomain, yDomain]);
  const toX = (mx) => padLeft + (mx - effXDomain[0]) / Math.max(1e-6, effXDomain[1] - effXDomain[0]) * plotW;
  const toY = (my) => padTop + plotH - (my - effYDomain[0]) / Math.max(1e-6, effYDomain[1] - effYDomain[0]) * plotH;
  const stateMap = useMemo9(() => new Map(states.map((s) => [s.id, s])), [states]);
  const palette = [
    theme.colors.danger,
    theme.colors.accent,
    theme.colors.warning,
    theme.colors.success
  ];
  const { edgesData, polygonPath, centroidSvg, allTracePts } = useMemo9(() => {
    const edges = [];
    const loopPts = [];
    processes.forEach((edge, idx) => {
      const s1 = stateMap.get(edge.from);
      const s2 = stateMap.get(edge.to);
      if (!s1 || !s2) return;
      const ptsDomain = sampleProcessPoints(s1, s2, edge.kind, edge.gamma ?? 1.4, 34);
      const ptsSvg = ptsDomain.map((pt) => ({ x: toX(pt.x), y: toY(pt.y) }));
      const d = ptsSvg.map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`).join(" ");
      const mid = Math.floor(ptsSvg.length / 2);
      const pA = ptsSvg[Math.max(0, mid - 1)];
      const pB = ptsSvg[Math.min(ptsSvg.length - 1, mid + 1)];
      const angleDeg = Math.atan2(pB.y - pA.y, pB.x - pA.x) * 180 / Math.PI;
      const color = edge.color ?? palette[idx % palette.length];
      edges.push({ edge, d, ptsSvg, arrow: { x: ptsSvg[mid].x, y: ptsSvg[mid].y, angleDeg }, color });
      loopPts.push(...ptsSvg.slice(0, -1));
    });
    const polyD = loopPts.length >= 3 ? `${loopPts.map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`).join(" ")} Z` : "";
    let cx = padLeft + plotW / 2;
    let cy = padTop + plotH / 2;
    if (loopPts.length > 0) {
      cx = loopPts.reduce((acc, p) => acc + p.x, 0) / loopPts.length;
      cy = loopPts.reduce((acc, p) => acc + p.y, 0) / loopPts.length;
    }
    return { edgesData: edges, polygonPath: polyD, centroidSvg: { x: cx, y: cy }, allTracePts: loopPts };
  }, [processes, stateMap, plotW, plotH, padLeft, padTop, effXDomain, effYDomain]);
  const xTicks = useMemo9(() => niceTickValues2(effXDomain, 5).filter((v) => v > effXDomain[0]), [effXDomain]);
  const yTicks = useMemo9(() => niceTickValues2(effYDomain, 5).filter((v) => v > effYDomain[0]), [effYDomain]);
  const ox = toX(effXDomain[0]);
  const oy = toY(effYDomain[0]);
  let tracerSvg = null;
  if (animateTracer && allTracePts.length > 1) {
    const cycleFrac = (t / Math.max(0.5, effCyclePeriodSec) % 1 + 1) % 1;
    const idxFloat = cycleFrac * allTracePts.length;
    const i0 = Math.floor(idxFloat) % allTracePts.length;
    const i1 = (i0 + 1) % allTracePts.length;
    const f = idxFloat - Math.floor(idxFloat);
    tracerSvg = {
      x: allTracePts[i0].x + (allTracePts[i1].x - allTracePts[i0].x) * f,
      y: allTracePts[i0].y + (allTracePts[i1].y - allTracePts[i0].y) * f
    };
  }
  return /* @__PURE__ */ jsxs17(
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
        xTicks.map((vx) => /* @__PURE__ */ jsx17(
          "line",
          {
            x1: toX(vx),
            y1: padTop,
            x2: toX(vx),
            y2: oy,
            stroke: theme.colors.grid,
            strokeWidth: 1.4
          },
          `tx-${vx}`
        )),
        yTicks.map((vy) => /* @__PURE__ */ jsx17(
          "line",
          {
            x1: ox,
            y1: toY(vy),
            x2: padLeft + plotW,
            y2: toY(vy),
            stroke: theme.colors.grid,
            strokeWidth: 1.4
          },
          `ty-${vy}`
        )),
        /* @__PURE__ */ jsx17("line", { x1: ox, y1: oy, x2: padLeft + plotW + 18, y2: oy, stroke: theme.colors.axis, strokeWidth: 2.6 }),
        /* @__PURE__ */ jsx17(
          "polygon",
          {
            points: `${padLeft + plotW + 28},${oy} ${padLeft + plotW + 14},${oy - 6.5} ${padLeft + plotW + 14},${oy + 6.5}`,
            fill: theme.colors.axis
          }
        ),
        /* @__PURE__ */ jsx17("line", { x1: ox, y1: oy, x2: ox, y2: padTop - 16, stroke: theme.colors.axis, strokeWidth: 2.6 }),
        /* @__PURE__ */ jsx17(
          "polygon",
          {
            points: `${ox},${padTop - 26} ${ox - 6.5},${padTop - 12} ${ox + 6.5},${padTop - 12}`,
            fill: theme.colors.axis
          }
        ),
        /* @__PURE__ */ jsx17(SvgLatex17, { latex: "O", x: ox - 16, y: oy + 22, fontSize: 20, color: theme.colors.textMuted }),
        /* @__PURE__ */ jsx17(
          SvgLatex17,
          {
            latex: resolvedXLabel,
            x: padLeft + plotW + 10,
            y: oy + 34,
            fontSize: 22,
            color: theme.colors.textPrimary,
            anchor: "end",
            boxWidth: 140
          }
        ),
        /* @__PURE__ */ jsx17(
          SvgLatex17,
          {
            latex: resolvedYLabel,
            x: ox + 18,
            y: padTop - 10,
            fontSize: 22,
            color: theme.colors.textPrimary,
            anchor: "start",
            boxWidth: 140
          }
        ),
        xTicks.map((vx) => /* @__PURE__ */ jsx17(
          SvgLatex17,
          {
            latex: String(vx),
            x: toX(vx),
            y: oy + 22,
            fontSize: 17,
            color: theme.colors.textMuted
          },
          `txl-${vx}`
        )),
        yTicks.map((vy) => /* @__PURE__ */ jsx17(
          SvgLatex17,
          {
            latex: String(vy),
            x: ox - 14,
            y: toY(vy),
            fontSize: 17,
            color: theme.colors.textMuted,
            anchor: "end"
          },
          `tyl-${vy}`
        )),
        showWorkArea && polygonPath && /* @__PURE__ */ jsxs17("g", { children: [
          /* @__PURE__ */ jsx17("path", { d: polygonPath, fill: theme.colors.accent, fillOpacity: 0.14 }),
          workLabel && /* @__PURE__ */ jsx17(
            SvgLatex17,
            {
              latex: workLabel,
              x: centroidSvg.x,
              y: centroidSvg.y,
              fontSize: 24,
              color: theme.colors.accent,
              halo
            }
          )
        ] }),
        states.map((st) => /* @__PURE__ */ jsxs17("g", { opacity: 0.45, children: [
          /* @__PURE__ */ jsx17(
            "line",
            {
              x1: toX(st.x),
              y1: toY(st.y),
              x2: toX(st.x),
              y2: oy,
              stroke: theme.colors.textMuted,
              strokeWidth: 1.4,
              strokeDasharray: "4 4"
            }
          ),
          /* @__PURE__ */ jsx17(
            "line",
            {
              x1: toX(st.x),
              y1: toY(st.y),
              x2: ox,
              y2: toY(st.y),
              stroke: theme.colors.textMuted,
              strokeWidth: 1.4,
              strokeDasharray: "4 4"
            }
          )
        ] }, `proj-${st.id}`)),
        edgesData.map((ed, idx) => /* @__PURE__ */ jsxs17("g", { children: [
          /* @__PURE__ */ jsx17(
            "path",
            {
              d: ed.d,
              fill: "none",
              stroke: ed.color,
              strokeWidth: 3.8,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ jsx17(
            "polygon",
            {
              points: "9,0 -6,-5.2 -6,5.2",
              fill: ed.color,
              transform: `translate(${ed.arrow.x.toFixed(1)}, ${ed.arrow.y.toFixed(1)}) rotate(${ed.arrow.angleDeg.toFixed(1)})`
            }
          ),
          ed.edge.label && /* @__PURE__ */ jsx17(
            SvgLatex17,
            {
              latex: ed.edge.label,
              x: ed.arrow.x + (ed.arrow.x >= centroidSvg.x ? 26 : -26),
              y: ed.arrow.y + (ed.arrow.y >= centroidSvg.y ? 22 : -22),
              fontSize: 19,
              color: ed.color,
              halo
            }
          )
        ] }, `edge-${idx}`)),
        states.map((st) => {
          const sx = toX(st.x);
          const sy = toY(st.y);
          const outDx = sx >= centroidSvg.x ? 18 : -18;
          const outDy = sy >= centroidSvg.y ? 20 : -20;
          return /* @__PURE__ */ jsxs17("g", { children: [
            /* @__PURE__ */ jsx17(
              "circle",
              {
                cx: sx,
                cy: sy,
                r: 6.5,
                fill: theme.colors.background,
                stroke: theme.colors.textPrimary,
                strokeWidth: 3
              }
            ),
            /* @__PURE__ */ jsx17(
              SvgLatex17,
              {
                latex: st.label,
                x: sx + outDx,
                y: sy + outDy,
                fontSize: 22,
                color: theme.colors.textPrimary,
                halo
              }
            )
          ] }, `st-${st.id}`);
        }),
        tracerSvg && /* @__PURE__ */ jsx17(
          "circle",
          {
            cx: tracerSvg.x,
            cy: tracerSvg.y,
            r: 7.5,
            fill: theme.colors.warning,
            stroke: theme.colors.background,
            strokeWidth: 2.5
          }
        )
      ]
    }
  );
};

// src/libs/physics/RayOpticsBench.tsx
import { useContext as useContext13 } from "react";
import { SvgLatex as SvgLatex18, useSafeFrame as useSafeFrame17, useSafeVideoConfig as useSafeVideoConfig17, useVideoTheme as useVideoTheme18 } from "@lib/core";
import { Fragment as Fragment9, jsx as jsx18, jsxs as jsxs18 } from "react/jsx-runtime";
var RayOpticsBench = ({
  lensType = "converging",
  focalLength = 2,
  objectDistance = 3.2,
  objectHeight = 1.35,
  objectLabels = ["A", "B"],
  imageLabels = ["A'", "B'"],
  showRays = true,
  showFocalLabels = true,
  halo = true,
  delayFrames = 0,
  width = 1040,
  height = 600,
  pixelsPerUnit = 92,
  ariaLabel = "Thin lens geometric ray optics bench",
  style
}) => {
  const theme = useVideoTheme18();
  const stageCtx = useContext13(PhysicsContext);
  const frame = useSafeFrame17();
  const { fps } = useSafeVideoConfig17();
  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = Math.max(0, frame - delayFrames) / fps * timeScale;
  const fMag = Math.max(0.4, Math.abs(focalLength));
  const fSigned = lensType === "converging" ? fMag : -fMag;
  const dRaw = typeof objectDistance === "function" ? objectDistance(t) : objectDistance;
  const d = Math.max(0.35, dRaw);
  const h = objectHeight;
  const ox = width * 0.5;
  const oy = height * 0.54;
  const toX = (ux) => ox + ux * pixelsPerUnit;
  const toY = (uy) => oy - uy * pixelsPerUnit;
  const objA = { x: -d, y: 0 };
  const objB = { x: -d, y: h };
  const denom = d - fSigned;
  const isAtFocus = Math.abs(denom) < 0.06;
  const dPrime = isAtFocus ? denom >= 0 ? 40 : -40 : d * fSigned / denom;
  const hPrime = -dPrime / d * h;
  const isVirtualImage = dPrime < 0;
  const fLeftX = -fMag;
  const fRightX = fMag;
  const lensHalfH = height * 0.36;
  const minDomainX = -(ox - 30) / pixelsPerUnit;
  const maxDomainX = (width - ox - 30) / pixelsPerUnit;
  const ray1Exit = {
    x1: 0,
    y1: h,
    x2: maxDomainX,
    y2: lensType === "converging" ? h + -h / fMag * maxDomainX : h + h / fMag * maxDomainX
  };
  const ray2Slope = -h / d;
  const ray2Exit = {
    x1: 0,
    y1: 0,
    x2: maxDomainX,
    y2: ray2Slope * maxDomainX
  };
  const ray3HitY = !isAtFocus ? hPrime : lensType === "converging" ? -h : h * (fMag / (d + fMag));
  const clampedRay3HitY = Math.max(-lensHalfH / pixelsPerUnit, Math.min(lensHalfH / pixelsPerUnit, ray3HitY));
  const renderMidArrow = (x1, y1, x2, y2, color) => {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    return /* @__PURE__ */ jsx18(
      "polygon",
      {
        points: "8,0 -6,-4.5 -6,4.5",
        fill: color,
        transform: `translate(${mx.toFixed(1)}, ${my.toFixed(1)}) rotate(${ang.toFixed(1)})`
      }
    );
  };
  return /* @__PURE__ */ jsxs18(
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
        /* @__PURE__ */ jsx18(
          "line",
          {
            x1: 28,
            y1: oy,
            x2: width - 28,
            y2: oy,
            stroke: theme.colors.axis,
            strokeWidth: 2.2
          }
        ),
        /* @__PURE__ */ jsx18(
          "polygon",
          {
            points: `${width - 18},${oy} ${width - 30},${oy - 6} ${width - 30},${oy + 6}`,
            fill: theme.colors.axis
          }
        ),
        /* @__PURE__ */ jsx18(
          SvgLatex18,
          {
            latex: "\\Delta",
            x: width - 34,
            y: oy + 24,
            fontSize: 21,
            color: theme.colors.textMuted
          }
        ),
        /* @__PURE__ */ jsx18(
          "line",
          {
            x1: ox,
            y1: oy - lensHalfH,
            x2: ox,
            y2: oy + lensHalfH,
            stroke: theme.colors.accent,
            strokeWidth: 4
          }
        ),
        lensType === "converging" ? /* @__PURE__ */ jsxs18(Fragment9, { children: [
          /* @__PURE__ */ jsx18(
            "polyline",
            {
              points: `${ox - 11},${oy - lensHalfH + 16} ${ox},${oy - lensHalfH} ${ox + 11},${oy - lensHalfH + 16}`,
              fill: "none",
              stroke: theme.colors.accent,
              strokeWidth: 3.5,
              strokeLinejoin: "round"
            }
          ),
          /* @__PURE__ */ jsx18(
            "polyline",
            {
              points: `${ox - 11},${oy + lensHalfH - 16} ${ox},${oy + lensHalfH} ${ox + 11},${oy + lensHalfH - 16}`,
              fill: "none",
              stroke: theme.colors.accent,
              strokeWidth: 3.5,
              strokeLinejoin: "round"
            }
          )
        ] }) : /* @__PURE__ */ jsxs18(Fragment9, { children: [
          /* @__PURE__ */ jsx18(
            "polyline",
            {
              points: `${ox - 12},${oy - lensHalfH - 10} ${ox},${oy - lensHalfH + 6} ${ox + 12},${oy - lensHalfH - 10}`,
              fill: "none",
              stroke: theme.colors.accent,
              strokeWidth: 3.5,
              strokeLinejoin: "round"
            }
          ),
          /* @__PURE__ */ jsx18(
            "polyline",
            {
              points: `${ox - 12},${oy + lensHalfH + 10} ${ox},${oy + lensHalfH - 6} ${ox + 12},${oy + lensHalfH + 10}`,
              fill: "none",
              stroke: theme.colors.accent,
              strokeWidth: 3.5,
              strokeLinejoin: "round"
            }
          )
        ] }),
        /* @__PURE__ */ jsx18("circle", { cx: ox, cy: oy, r: 4.5, fill: theme.colors.textPrimary }),
        /* @__PURE__ */ jsx18(SvgLatex18, { latex: "O", x: ox + 14, y: oy + 22, fontSize: 20, color: theme.colors.textMuted, halo }),
        /* @__PURE__ */ jsx18("circle", { cx: toX(fLeftX), cy: oy, r: 4.5, fill: theme.colors.accent }),
        /* @__PURE__ */ jsx18("circle", { cx: toX(fRightX), cy: oy, r: 4.5, fill: theme.colors.accent }),
        showFocalLabels && /* @__PURE__ */ jsxs18(Fragment9, { children: [
          /* @__PURE__ */ jsx18(
            SvgLatex18,
            {
              latex: lensType === "converging" ? "F" : "F'",
              x: toX(fLeftX),
              y: oy + 24,
              fontSize: 20,
              color: theme.colors.accent,
              halo
            }
          ),
          /* @__PURE__ */ jsx18(
            SvgLatex18,
            {
              latex: lensType === "converging" ? "F'" : "F",
              x: toX(fRightX),
              y: oy + 24,
              fontSize: 20,
              color: theme.colors.accent,
              halo
            }
          )
        ] }),
        showRays && /* @__PURE__ */ jsxs18("g", { children: [
          /* @__PURE__ */ jsx18(
            "line",
            {
              x1: toX(objB.x),
              y1: toY(objB.y),
              x2: ox,
              y2: toY(h),
              stroke: theme.colors.warning,
              strokeWidth: 2.5
            }
          ),
          renderMidArrow(toX(objB.x), toY(objB.y), ox, toY(h), theme.colors.warning),
          /* @__PURE__ */ jsx18(
            "line",
            {
              x1: ox,
              y1: toY(ray1Exit.y1),
              x2: toX(ray1Exit.x2),
              y2: toY(ray1Exit.y2),
              stroke: theme.colors.warning,
              strokeWidth: 2.5
            }
          ),
          renderMidArrow(ox, toY(ray1Exit.y1), toX(maxDomainX * 0.6), toY(h + (lensType === "converging" ? -h / fMag * maxDomainX * 0.6 : h / fMag * maxDomainX * 0.6)), theme.colors.warning),
          /* @__PURE__ */ jsx18(
            "line",
            {
              x1: toX(objB.x),
              y1: toY(objB.y),
              x2: toX(ray2Exit.x2),
              y2: toY(ray2Exit.y2),
              stroke: theme.colors.success,
              strokeWidth: 2.5
            }
          ),
          renderMidArrow(toX(objB.x), toY(objB.y), ox, oy, theme.colors.success),
          Math.abs(clampedRay3HitY) <= lensHalfH / pixelsPerUnit && !isAtFocus && /* @__PURE__ */ jsxs18(Fragment9, { children: [
            /* @__PURE__ */ jsx18(
              "line",
              {
                x1: toX(objB.x),
                y1: toY(objB.y),
                x2: ox,
                y2: toY(clampedRay3HitY),
                stroke: theme.colors.seriesPalette[1] ?? theme.colors.accent,
                strokeWidth: 2.3
              }
            ),
            /* @__PURE__ */ jsx18(
              "line",
              {
                x1: ox,
                y1: toY(clampedRay3HitY),
                x2: toX(maxDomainX),
                y2: toY(clampedRay3HitY),
                stroke: theme.colors.seriesPalette[1] ?? theme.colors.accent,
                strokeWidth: 2.3
              }
            )
          ] }),
          !isAtFocus && isVirtualImage && dPrime > minDomainX * 1.4 && /* @__PURE__ */ jsxs18("g", { opacity: 0.78, children: [
            /* @__PURE__ */ jsx18(
              "line",
              {
                x1: ox,
                y1: toY(h),
                x2: toX(dPrime),
                y2: toY(hPrime),
                stroke: theme.colors.warning,
                strokeWidth: 2,
                strokeDasharray: "6 5"
              }
            ),
            /* @__PURE__ */ jsx18(
              "line",
              {
                x1: ox,
                y1: oy,
                x2: toX(dPrime),
                y2: toY(hPrime),
                stroke: theme.colors.success,
                strokeWidth: 2,
                strokeDasharray: "6 5"
              }
            ),
            Math.abs(clampedRay3HitY) <= lensHalfH / pixelsPerUnit && /* @__PURE__ */ jsx18(
              "line",
              {
                x1: ox,
                y1: toY(clampedRay3HitY),
                x2: toX(dPrime),
                y2: toY(hPrime),
                stroke: theme.colors.seriesPalette[1] ?? theme.colors.accent,
                strokeWidth: 2,
                strokeDasharray: "6 5"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs18("g", { children: [
          /* @__PURE__ */ jsx18(
            "line",
            {
              x1: toX(objA.x),
              y1: oy,
              x2: toX(objB.x),
              y2: toY(objB.y),
              stroke: theme.colors.textPrimary,
              strokeWidth: 4.5,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ jsx18(
            "polygon",
            {
              points: `${toX(objB.x)},${toY(objB.y) - 6} ${toX(objB.x) - 7},${toY(objB.y) + 9} ${toX(objB.x) + 7},${toY(objB.y) + 9}`,
              fill: theme.colors.textPrimary
            }
          ),
          /* @__PURE__ */ jsx18(
            SvgLatex18,
            {
              latex: objectLabels[0],
              x: toX(objA.x),
              y: oy + 24,
              fontSize: 21,
              color: theme.colors.textPrimary,
              halo
            }
          ),
          /* @__PURE__ */ jsx18(
            SvgLatex18,
            {
              latex: objectLabels[1],
              x: toX(objB.x),
              y: toY(objB.y) - 24,
              fontSize: 21,
              color: theme.colors.textPrimary,
              halo
            }
          )
        ] }),
        !isAtFocus && dPrime >= minDomainX * 1.1 && dPrime <= maxDomainX * 1.1 && /* @__PURE__ */ jsxs18("g", { children: [
          /* @__PURE__ */ jsx18(
            "line",
            {
              x1: toX(dPrime),
              y1: oy,
              x2: toX(dPrime),
              y2: toY(hPrime),
              stroke: theme.colors.danger,
              strokeWidth: 4.5,
              strokeDasharray: isVirtualImage ? "7 5" : void 0,
              strokeLinecap: "round"
            }
          ),
          hPrime >= 0 ? /* @__PURE__ */ jsx18(
            "polygon",
            {
              points: `${toX(dPrime)},${toY(hPrime) - 6} ${toX(dPrime) - 7},${toY(hPrime) + 9} ${toX(dPrime) + 7},${toY(hPrime) + 9}`,
              fill: theme.colors.danger
            }
          ) : /* @__PURE__ */ jsx18(
            "polygon",
            {
              points: `${toX(dPrime)},${toY(hPrime) + 6} ${toX(dPrime) - 7},${toY(hPrime) - 9} ${toX(dPrime) + 7},${toY(hPrime) - 9}`,
              fill: theme.colors.danger
            }
          ),
          /* @__PURE__ */ jsx18(
            SvgLatex18,
            {
              latex: imageLabels[0],
              x: toX(dPrime),
              y: oy + (hPrime >= 0 ? 24 : -22),
              fontSize: 21,
              color: theme.colors.danger,
              halo
            }
          ),
          /* @__PURE__ */ jsx18(
            SvgLatex18,
            {
              latex: imageLabels[1],
              x: toX(dPrime),
              y: toY(hPrime) + (hPrime >= 0 ? -24 : 26),
              fontSize: 21,
              color: theme.colors.danger,
              halo
            }
          )
        ] })
      ]
    }
  );
};

// src/libs/physics/YoungSlitPattern.tsx
import { useMemo as useMemo10 } from "react";
import { SvgLatex as SvgLatex19, useSafeFrame as useSafeFrame18, useSafeVideoConfig as useSafeVideoConfig18, useVideoTheme as useVideoTheme19 } from "@lib/core";
import { jsx as jsx19, jsxs as jsxs19 } from "react/jsx-runtime";
var wavelengthToRgb = (nm) => {
  let r = 0;
  let g = 0;
  let b = 0;
  if (nm >= 380 && nm < 440) {
    r = -(nm - 440) / (440 - 380);
    b = 1;
  } else if (nm >= 440 && nm < 490) {
    g = (nm - 440) / (490 - 440);
    b = 1;
  } else if (nm >= 490 && nm < 510) {
    g = 1;
    b = -(nm - 510) / (510 - 490);
  } else if (nm >= 510 && nm < 580) {
    r = (nm - 510) / (580 - 510);
    g = 1;
  } else if (nm >= 580 && nm < 645) {
    r = 1;
    g = -(nm - 645) / (645 - 580);
  } else if (nm >= 645 && nm <= 760) {
    r = 1;
  }
  const factor = nm < 420 ? 0.4 + 0.6 * (nm - 380) / 40 : nm > 700 ? 0.4 + 0.6 * (760 - nm) / 60 : 1;
  return [
    Math.round(255 * Math.pow(r * factor, 0.85)),
    Math.round(255 * Math.pow(g * factor, 0.85)),
    Math.round(255 * Math.pow(b * factor, 0.85))
  ];
};
var WHITE_BANDS = [670, 610, 575, 532, 485, 450, 415];
var YoungSlitPattern = ({
  mode = "monochromatic",
  wavelengthNm = 632,
  slitSeparationMm = 1,
  screenDistanceM = 2,
  probeFringeOrder = 2,
  probeLabel = "M",
  showFormulaCard = true,
  halo = true,
  delayFrames = 0,
  width = 1040,
  height = 620,
  ariaLabel = "Young double-slit light interference pattern",
  style
}) => {
  const theme = useVideoTheme19();
  const frame = useSafeFrame18();
  const { fps } = useSafeVideoConfig18();
  const t = Math.max(0, frame - delayFrames) / fps;
  const slitX = width * 0.2;
  const screenX = width * 0.68;
  const midY = height * 0.5;
  const halfSlitPx = 68;
  const s1Y = midY - halfSlitPx;
  const s2Y = midY + halfSlitPx;
  const fringePx = 56;
  const probeOrder = typeof probeFringeOrder === "function" ? probeFringeOrder(t) : probeFringeOrder;
  const clampedOrder = Math.max(-3.2, Math.min(3.2, probeOrder));
  const probeY = midY - clampedOrder * fringePx;
  const bandLeft = screenX + 46;
  const bandW = 154;
  const bandTop = 64;
  const bandH = height - 128;
  const monoRgb = wavelengthToRgb(wavelengthNm);
  const strips = useMemo10(() => {
    const count = 92;
    const stepH = bandH / count;
    const refNm = Math.max(380, Math.min(750, wavelengthNm));
    const items = [];
    for (let i = 0; i < count; i++) {
      const cy = bandTop + (i + 0.5) * stepH;
      const orderCoord = (midY - cy) / fringePx;
      if (mode === "monochromatic") {
        const intensity = Math.pow(Math.cos(Math.PI * orderCoord), 2);
        const [r, g, b] = monoRgb;
        items.push({
          y: bandTop + i * stepH,
          h: stepH + 0.8,
          fill: `rgba(${r}, ${g}, ${b}, ${(0.06 + 0.92 * intensity).toFixed(3)})`
        });
      } else {
        let sumR = 0;
        let sumG = 0;
        let sumB = 0;
        for (const nm of WHITE_BANDS) {
          const localOrder = orderCoord * (550 / nm);
          const inten = Math.pow(Math.cos(Math.PI * localOrder), 2);
          const [r, g, b] = wavelengthToRgb(nm);
          sumR += r * inten;
          sumG += g * inten;
          sumB += b * inten;
        }
        const norm = 2.6;
        const rr = Math.min(255, Math.round(sumR / norm));
        const gg = Math.min(255, Math.round(sumG / norm));
        const bb = Math.min(255, Math.round(sumB / norm));
        items.push({
          y: bandTop + i * stepH,
          h: stepH + 0.8,
          fill: `rgb(${rr}, ${gg}, ${bb})`
        });
      }
    }
    return { items, refNm };
  }, [mode, wavelengthNm, monoRgb, bandTop, bandH, midY, fringePx]);
  const rayColor = mode === "monochromatic" ? `rgb(${monoRgb[0]}, ${monoRgb[1]}, ${monoRgb[2]})` : theme.colors.warning;
  const isBright = Math.abs(clampedOrder - Math.round(clampedOrder)) < 0.18;
  return /* @__PURE__ */ jsxs19(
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
        /* @__PURE__ */ jsx19(
          "line",
          {
            x1: slitX - 90,
            y1: midY,
            x2: screenX,
            y2: midY,
            stroke: theme.colors.border,
            strokeWidth: 2,
            strokeDasharray: "6 6"
          }
        ),
        /* @__PURE__ */ jsx19("line", { x1: slitX, y1: 72, x2: slitX, y2: s1Y - 11, stroke: theme.colors.textSecondary, strokeWidth: 6, strokeLinecap: "round" }),
        /* @__PURE__ */ jsx19("line", { x1: slitX, y1: s1Y + 11, x2: slitX, y2: s2Y - 11, stroke: theme.colors.textSecondary, strokeWidth: 6, strokeLinecap: "round" }),
        /* @__PURE__ */ jsx19("line", { x1: slitX, y1: s2Y + 11, x2: slitX, y2: height - 72, stroke: theme.colors.textSecondary, strokeWidth: 6, strokeLinecap: "round" }),
        /* @__PURE__ */ jsx19(SvgLatex19, { latex: "S_1", x: slitX - 28, y: s1Y, fontSize: 21, color: theme.colors.textPrimary, halo }),
        /* @__PURE__ */ jsx19(SvgLatex19, { latex: "S_2", x: slitX - 28, y: s2Y, fontSize: 21, color: theme.colors.textPrimary, halo }),
        /* @__PURE__ */ jsx19("line", { x1: slitX - 66, y1: s1Y, x2: slitX - 66, y2: s2Y, stroke: theme.colors.textMuted, strokeWidth: 1.8 }),
        /* @__PURE__ */ jsx19("line", { x1: slitX - 73, y1: s1Y, x2: slitX - 59, y2: s1Y, stroke: theme.colors.textMuted, strokeWidth: 1.8 }),
        /* @__PURE__ */ jsx19("line", { x1: slitX - 73, y1: s2Y, x2: slitX - 59, y2: s2Y, stroke: theme.colors.textMuted, strokeWidth: 1.8 }),
        /* @__PURE__ */ jsx19(SvgLatex19, { latex: "a", x: slitX - 84, y: midY, fontSize: 21, color: theme.colors.textSecondary, halo }),
        /* @__PURE__ */ jsx19("line", { x1: slitX, y1: height - 46, x2: screenX, y2: height - 46, stroke: theme.colors.textMuted, strokeWidth: 1.8 }),
        /* @__PURE__ */ jsx19("line", { x1: slitX, y1: height - 54, x2: slitX, y2: height - 38, stroke: theme.colors.textMuted, strokeWidth: 1.8 }),
        /* @__PURE__ */ jsx19("line", { x1: screenX, y1: height - 54, x2: screenX, y2: height - 38, stroke: theme.colors.textMuted, strokeWidth: 1.8 }),
        /* @__PURE__ */ jsx19(
          SvgLatex19,
          {
            latex: `D = ${screenDistanceM.toFixed(1)}\\,\\text{m}`,
            x: (slitX + screenX) / 2,
            y: height - 26,
            fontSize: 20,
            color: theme.colors.textSecondary,
            halo
          }
        ),
        /* @__PURE__ */ jsx19("line", { x1: screenX, y1: bandTop, x2: screenX, y2: bandTop + bandH, stroke: theme.colors.axis, strokeWidth: 3 }),
        /* @__PURE__ */ jsx19(SvgLatex19, { latex: "O", x: screenX - 18, y: midY + 20, fontSize: 20, color: theme.colors.textMuted, halo }),
        /* @__PURE__ */ jsx19(SvgLatex19, { latex: "E", x: screenX, y: bandTop - 22, fontSize: 22, color: theme.colors.textPrimary }),
        /* @__PURE__ */ jsx19("line", { x1: slitX, y1: s1Y, x2: screenX, y2: probeY, stroke: rayColor, strokeWidth: 2.5 }),
        /* @__PURE__ */ jsx19("line", { x1: slitX, y1: s2Y, x2: screenX, y2: probeY, stroke: rayColor, strokeWidth: 2.5 }),
        /* @__PURE__ */ jsx19(
          "line",
          {
            x1: screenX,
            y1: probeY,
            x2: bandLeft + bandW,
            y2: probeY,
            stroke: theme.colors.accent,
            strokeWidth: 1.8,
            strokeDasharray: "5 4"
          }
        ),
        /* @__PURE__ */ jsx19(
          "circle",
          {
            cx: screenX,
            cy: probeY,
            r: 6.5,
            fill: isBright ? theme.colors.success : theme.colors.warning,
            stroke: theme.colors.background,
            strokeWidth: 2
          }
        ),
        /* @__PURE__ */ jsx19(
          SvgLatex19,
          {
            latex: probeLabel,
            x: screenX - 22,
            y: probeY - 14,
            fontSize: 22,
            color: theme.colors.textPrimary,
            halo
          }
        ),
        /* @__PURE__ */ jsx19(
          "rect",
          {
            x: bandLeft,
            y: bandTop,
            width: bandW,
            height: bandH,
            rx: 8,
            fill: "#050811",
            stroke: theme.colors.border,
            strokeWidth: 2
          }
        ),
        strips.items.map((st, idx) => /* @__PURE__ */ jsx19("rect", { x: bandLeft + 2, y: st.y, width: bandW - 4, height: st.h, fill: st.fill }, `fr-${idx}`)),
        [-3, -2, -1, 0, 1, 2, 3].map((k) => {
          const yk = midY - k * fringePx;
          if (yk < bandTop + 12 || yk > bandTop + bandH - 12) return null;
          return /* @__PURE__ */ jsxs19("g", { children: [
            /* @__PURE__ */ jsx19(
              "line",
              {
                x1: bandLeft + bandW,
                y1: yk,
                x2: bandLeft + bandW + 10,
                y2: yk,
                stroke: theme.colors.textMuted,
                strokeWidth: 1.8
              }
            ),
            /* @__PURE__ */ jsx19(
              SvgLatex19,
              {
                latex: k === 0 ? "0" : `${k > 0 ? "+" : ""}${k}`,
                x: bandLeft + bandW + 28,
                y: yk,
                fontSize: 18,
                color: k === 0 ? theme.colors.textPrimary : theme.colors.textMuted
              }
            )
          ] }, `k-${k}`);
        }),
        showFormulaCard && /* @__PURE__ */ jsxs19("g", { transform: `translate(28, 28)`, children: [
          /* @__PURE__ */ jsx19(
            "rect",
            {
              x: 0,
              y: 0,
              width: 340,
              height: 92,
              rx: 10,
              fill: theme.colors.surfaceOverlay,
              stroke: theme.colors.border,
              strokeWidth: 1.6
            }
          ),
          /* @__PURE__ */ jsx19(
            SvgLatex19,
            {
              latex: `i = \\frac{\\lambda D}{a}\\quad(\\lambda = ${mode === "white-light" ? "\\text{tr\u1EAFng}" : `${wavelengthNm}\\,\\text{nm}`})`,
              x: 170,
              y: 30,
              fontSize: 19,
              color: theme.colors.textPrimary,
              boxWidth: 320
            }
          ),
          /* @__PURE__ */ jsx19(
            SvgLatex19,
            {
              latex: `a = ${slitSeparationMm.toFixed(1)}\\,\\text{mm},\\quad x_M = ${clampedOrder.toFixed(2)}\\,i`,
              x: 170,
              y: 66,
              fontSize: 18,
              color: theme.colors.accent,
              boxWidth: 320
            }
          )
        ] })
      ]
    }
  );
};

// src/libs/physics/ElectromagneticInduction.tsx
import { useContext as useContext14, useMemo as useMemo11 } from "react";
import { SvgLatex as SvgLatex20, useSafeFrame as useSafeFrame19, useSafeVideoConfig as useSafeVideoConfig19, useVideoTheme as useVideoTheme20 } from "@lib/core";
import { Fragment as Fragment10, jsx as jsx20, jsxs as jsxs20 } from "react/jsx-runtime";
var drawIndArrow = (x1, y1, x2, y2, color, strokeWidth = 3.5, headSize = 11) => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 3) return null;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const head = Math.min(headSize, len * 0.45);
  return /* @__PURE__ */ jsxs20(Fragment10, { children: [
    /* @__PURE__ */ jsx20("line", { x1, y1, x2, y2, stroke: color, strokeWidth, strokeLinecap: "round" }),
    /* @__PURE__ */ jsx20(
      "polygon",
      {
        points: `${x2},${y2} ${x2 - head * Math.cos(ang - Math.PI / 6)},${y2 - head * Math.sin(ang - Math.PI / 6)} ${x2 - head * Math.cos(ang + Math.PI / 6)},${y2 - head * Math.sin(ang + Math.PI / 6)}`,
        fill: color
      }
    )
  ] });
};
var ElectromagneticInduction = ({
  magneticDirection = "cross",
  magneticStrengthB = 0.8,
  railSeparationL = 0.5,
  resistanceR = 2,
  rodVelocity = 1.6,
  rodLabel = "MN",
  showReadoutCard = true,
  halo = true,
  delayFrames = 0,
  width = 1040,
  height = 620,
  ariaLabel = "Electromagnetic induction sliding conductor rail simulation",
  style
}) => {
  const theme = useVideoTheme20();
  const stageCtx = useContext14(PhysicsContext);
  const frame = useSafeFrame19();
  const { fps } = useSafeVideoConfig19();
  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = Math.max(0, frame - delayFrames) / fps * timeScale;
  const leftX = 160;
  const railLengthPx = 680;
  const rightX = leftX + railLengthPx;
  const midY = height * 0.44;
  const railHalfSepPx = 128;
  const topY = midY - railHalfSepPx;
  const botY = midY + railHalfSepPx;
  let v = 0;
  let dispMeters = 0.45;
  if (typeof rodVelocity === "number") {
    v = rodVelocity;
    dispMeters = 0.45 + v * t;
  } else {
    v = rodVelocity(t);
    const steps = 24;
    const dt = t / steps;
    for (let i = 0; i < steps; i++) {
      dispMeters += rodVelocity((i + 0.5) * dt) * dt;
    }
  }
  const usableTrack = 1.6;
  const wrappedFrac = (dispMeters / usableTrack % 1 + 1) % 1;
  const rodFrac = 0.24 + wrappedFrac * 0.64;
  const rodX = leftX + rodFrac * railLengthPx;
  const emf = magneticStrengthB * railSeparationL * v;
  const currentIc = emf / Math.max(0.1, resistanceR);
  const loopArea = railSeparationL * (rodFrac * usableTrack);
  const flux = magneticStrengthB * loopArea;
  const isCross = magneticDirection === "cross";
  const currentDirUpInRod = isCross ? v >= 0 ? 1 : -1 : v >= 0 ? -1 : 1;
  const hasCurrent = Math.abs(v) > 0.05;
  const bSymbols = useMemo11(() => {
    const out = [];
    const cols = 8;
    const rows = 4;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        out.push({
          x: leftX + 44 + c / (cols - 1) * (railLengthPx - 88),
          y: topY - 26 + r / (rows - 1) * (railHalfSepPx * 2 + 52)
        });
      }
    }
    return out;
  }, [leftX, railLengthPx, topY, railHalfSepPx]);
  const vArrowPx = Math.max(-95, Math.min(95, v * 46));
  const brakingPx = -Math.sign(v || 1) * Math.min(72, Math.abs(v) * 32);
  return /* @__PURE__ */ jsxs20(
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
        /* @__PURE__ */ jsx20(
          "rect",
          {
            x: leftX - 24,
            y: topY - 56,
            width: railLengthPx + 64,
            height: railHalfSepPx * 2 + 112,
            rx: 14,
            fill: theme.colors.surface,
            fillOpacity: 0.38,
            stroke: theme.colors.border,
            strokeWidth: 1.8
          }
        ),
        bSymbols.map((pt, idx) => /* @__PURE__ */ jsxs20("g", { opacity: 0.4, children: [
          /* @__PURE__ */ jsx20("circle", { cx: pt.x, cy: pt.y, r: 10, fill: "none", stroke: theme.colors.textMuted, strokeWidth: 1.6 }),
          isCross ? /* @__PURE__ */ jsxs20(Fragment10, { children: [
            /* @__PURE__ */ jsx20("line", { x1: pt.x - 5.5, y1: pt.y - 5.5, x2: pt.x + 5.5, y2: pt.y + 5.5, stroke: theme.colors.textMuted, strokeWidth: 1.6 }),
            /* @__PURE__ */ jsx20("line", { x1: pt.x + 5.5, y1: pt.y - 5.5, x2: pt.x - 5.5, y2: pt.y + 5.5, stroke: theme.colors.textMuted, strokeWidth: 1.6 })
          ] }) : /* @__PURE__ */ jsx20("circle", { cx: pt.x, cy: pt.y, r: 3.2, fill: theme.colors.textMuted })
        ] }, `bf-${idx}`)),
        /* @__PURE__ */ jsx20(
          SvgLatex20,
          {
            latex: "\\vec{B}",
            x: rightX - 10,
            y: topY - 32,
            fontSize: 24,
            color: theme.colors.textPrimary,
            halo
          }
        ),
        /* @__PURE__ */ jsx20(
          "rect",
          {
            x: leftX,
            y: topY,
            width: Math.max(4, rodX - leftX),
            height: railHalfSepPx * 2,
            fill: theme.colors.accent,
            fillOpacity: 0.11
          }
        ),
        /* @__PURE__ */ jsx20("line", { x1: leftX, y1: topY, x2: rightX, y2: topY, stroke: theme.colors.textPrimary, strokeWidth: 4, strokeLinecap: "round" }),
        /* @__PURE__ */ jsx20("line", { x1: leftX, y1: botY, x2: rightX, y2: botY, stroke: theme.colors.textPrimary, strokeWidth: 4, strokeLinecap: "round" }),
        /* @__PURE__ */ jsx20("line", { x1: leftX, y1: topY, x2: leftX, y2: midY - 26, stroke: theme.colors.textPrimary, strokeWidth: 3.5 }),
        /* @__PURE__ */ jsx20("line", { x1: leftX, y1: midY + 26, x2: leftX, y2: botY, stroke: theme.colors.textPrimary, strokeWidth: 3.5 }),
        /* @__PURE__ */ jsx20(
          "rect",
          {
            x: leftX - 12,
            y: midY - 26,
            width: 24,
            height: 52,
            rx: 2,
            fill: theme.colors.background,
            stroke: theme.colors.textPrimary,
            strokeWidth: 3
          }
        ),
        /* @__PURE__ */ jsx20(SvgLatex20, { latex: "R", x: leftX - 34, y: midY, fontSize: 22, color: theme.colors.textPrimary, halo }),
        /* @__PURE__ */ jsx20(
          "line",
          {
            x1: rodX,
            y1: topY - 12,
            x2: rodX,
            y2: botY + 12,
            stroke: theme.colors.warning,
            strokeWidth: 7,
            strokeLinecap: "round"
          }
        ),
        /* @__PURE__ */ jsx20(SvgLatex20, { latex: "M", x: rodX, y: topY - 28, fontSize: 21, color: theme.colors.warning, halo }),
        /* @__PURE__ */ jsx20(SvgLatex20, { latex: "N", x: rodX, y: botY + 30, fontSize: 21, color: theme.colors.warning, halo }),
        rodLabel && rodLabel !== "MN" && /* @__PURE__ */ jsx20(SvgLatex20, { latex: rodLabel, x: rodX + 26, y: midY, fontSize: 20, color: theme.colors.warning, halo }),
        hasCurrent && /* @__PURE__ */ jsxs20("g", { children: [
          drawIndArrow(
            rodX - 16,
            midY + currentDirUpInRod * 34,
            rodX - 16,
            midY - currentDirUpInRod * 34,
            theme.colors.accent,
            3.5,
            11
          ),
          /* @__PURE__ */ jsx20(
            SvgLatex20,
            {
              latex: "I_c",
              x: rodX - 34,
              y: midY,
              fontSize: 20,
              color: theme.colors.accent,
              halo
            }
          ),
          drawIndArrow(
            (leftX + rodX) / 2 + currentDirUpInRod * 32,
            topY - 14,
            (leftX + rodX) / 2 - currentDirUpInRod * 32,
            topY - 14,
            theme.colors.accent,
            3,
            10
          ),
          drawIndArrow(
            (leftX + rodX) / 2 - currentDirUpInRod * 32,
            botY + 14,
            (leftX + rodX) / 2 + currentDirUpInRod * 32,
            botY + 14,
            theme.colors.accent,
            3,
            10
          )
        ] }),
        Math.abs(vArrowPx) > 8 && /* @__PURE__ */ jsxs20("g", { children: [
          drawIndArrow(rodX + 6, midY - 24, rodX + 6 + vArrowPx, midY - 24, theme.colors.success, 4, 12),
          /* @__PURE__ */ jsx20(
            SvgLatex20,
            {
              latex: "\\vec{v}",
              x: rodX + 6 + vArrowPx + Math.sign(vArrowPx) * 16,
              y: midY - 24,
              fontSize: 22,
              color: theme.colors.success,
              halo
            }
          )
        ] }),
        hasCurrent && /* @__PURE__ */ jsxs20("g", { children: [
          drawIndArrow(rodX - 6, midY + 26, rodX - 6 + brakingPx, midY + 26, theme.colors.danger, 4, 12),
          /* @__PURE__ */ jsx20(
            SvgLatex20,
            {
              latex: "\\vec{F}_t",
              x: rodX - 6 + brakingPx + Math.sign(brakingPx) * 20,
              y: midY + 26,
              fontSize: 22,
              color: theme.colors.danger,
              halo
            }
          )
        ] }),
        showReadoutCard && /* @__PURE__ */ jsxs20("g", { transform: `translate(${leftX - 24}, ${botY + 72})`, children: [
          /* @__PURE__ */ jsx20(
            "rect",
            {
              x: 0,
              y: 0,
              width: railLengthPx + 64,
              height: 58,
              rx: 10,
              fill: theme.colors.surfaceOverlay,
              stroke: theme.colors.border,
              strokeWidth: 1.6
            }
          ),
          /* @__PURE__ */ jsx20(
            SvgLatex20,
            {
              latex: `\\Phi = ${flux.toFixed(2)}\\,\\text{Wb}\\qquad |e_c| = B\\ell v = ${Math.abs(emf).toFixed(2)}\\,\\text{V}\\qquad I_c = ${Math.abs(currentIc).toFixed(2)}\\,\\text{A}`,
              x: (railLengthPx + 64) / 2,
              y: 29,
              fontSize: 21,
              color: theme.colors.textPrimary,
              boxWidth: railLengthPx + 40
            }
          )
        ] })
      ]
    }
  );
};

// src/libs/physics/PulleySystem.tsx
import { useContext as useContext15 } from "react";
import { SvgLatex as SvgLatex21, useSafeFrame as useSafeFrame20, useSafeVideoConfig as useSafeVideoConfig20, useSvgId as useSvgId6, useVideoTheme as useVideoTheme21 } from "@lib/core";
import { Fragment as Fragment11, jsx as jsx21, jsxs as jsxs21 } from "react/jsx-runtime";
var renderPulleyWheel = (cx, cy, r, rotDeg, strokeColor, fillColor, axleColor) => /* @__PURE__ */ jsxs21("g", { transform: `translate(${cx}, ${cy})`, children: [
  /* @__PURE__ */ jsx21("circle", { cx: 0, cy: 0, r, fill: fillColor, stroke: strokeColor, strokeWidth: 3.5 }),
  /* @__PURE__ */ jsxs21("g", { transform: `rotate(${rotDeg.toFixed(1)})`, children: [
    /* @__PURE__ */ jsx21("line", { x1: -r + 5, y1: 0, x2: r - 5, y2: 0, stroke: strokeColor, strokeWidth: 1.8, strokeOpacity: 0.65 }),
    /* @__PURE__ */ jsx21("line", { x1: 0, y1: -r + 5, x2: 0, y2: r - 5, stroke: strokeColor, strokeWidth: 1.8, strokeOpacity: 0.65 })
  ] }),
  /* @__PURE__ */ jsx21("circle", { cx: 0, cy: 0, r: 5, fill: axleColor })
] });
var drawForceArrow = (x1, y1, x2, y2, color, strokeWidth = 3.2) => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 4) return null;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const head = 10;
  return /* @__PURE__ */ jsxs21(Fragment11, { children: [
    /* @__PURE__ */ jsx21("line", { x1, y1, x2, y2, stroke: color, strokeWidth, strokeLinecap: "round" }),
    /* @__PURE__ */ jsx21(
      "polygon",
      {
        points: `${x2},${y2} ${x2 - head * Math.cos(ang - Math.PI / 6)},${y2 - head * Math.sin(ang - Math.PI / 6)} ${x2 - head * Math.cos(ang + Math.PI / 6)},${y2 - head * Math.sin(ang + Math.PI / 6)}`,
        fill: color
      }
    )
  ] });
};
var PulleySystem = ({
  variant = "atwood",
  m1 = 2,
  m2 = 3.2,
  frictionCoeff = 0.15,
  massLabels = ["m_1", "m_2"],
  showForces = true,
  halo = true,
  delayFrames = 0,
  width = 960,
  height = 660,
  ariaLabel = "Pulley system mechanics simulation",
  style
}) => {
  const theme = useVideoTheme21();
  const stageCtx = useContext15(PhysicsContext);
  const frame = useSafeFrame20();
  const { fps } = useSafeVideoConfig20();
  const hatchId = useSvgId6("pulley-hatch");
  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = Math.max(0, frame - delayFrames) / fps * timeScale;
  const blockW = 64;
  const blockH = 56;
  const pulleyR = 32;
  const g = 9.81;
  if (variant === "atwood") {
    const aPhys = (m2 - m1) / Math.max(0.1, m1 + m2) * g;
    const maxShift = 105;
    const rawShift = 0.5 * aPhys * t * t * 28;
    const shift = Math.max(-maxShift, Math.min(maxShift, rawShift));
    const rotDeg = shift / pulleyR * (180 / Math.PI);
    const px = width / 2;
    const py = 135;
    const baseHang = 210;
    const m1Y = py + baseHang - shift;
    const m2Y = py + baseHang + shift;
    const leftX = px - pulleyR;
    const rightX = px + pulleyR;
    return /* @__PURE__ */ jsxs21(
      "svg",
      {
        width,
        height,
        viewBox: `0 0 ${width} ${height}`,
        "aria-label": ariaLabel,
        style: { display: "block", maxWidth: "100%", height: "auto", fontFamily: theme.typography.fontFamily, ...style },
        children: [
          /* @__PURE__ */ jsx21("defs", { children: /* @__PURE__ */ jsx21("pattern", { id: hatchId, width: 10, height: 10, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)", children: /* @__PURE__ */ jsx21("line", { x1: 0, y1: 0, x2: 0, y2: 10, stroke: theme.colors.textMuted, strokeWidth: 1.6, strokeOpacity: 0.45 }) }) }),
          /* @__PURE__ */ jsx21("rect", { x: px - 140, y: 40, width: 280, height: 14, fill: `url(#${hatchId})` }),
          /* @__PURE__ */ jsx21("line", { x1: px - 140, y1: 54, x2: px + 140, y2: 54, stroke: theme.colors.textSecondary, strokeWidth: 3 }),
          /* @__PURE__ */ jsx21("line", { x1: px, y1: 54, x2: px, y2: py, stroke: theme.colors.textSecondary, strokeWidth: 5 }),
          /* @__PURE__ */ jsx21("line", { x1: leftX, y1: py, x2: leftX, y2: m1Y, stroke: theme.colors.textPrimary, strokeWidth: 2.8 }),
          /* @__PURE__ */ jsx21("line", { x1: rightX, y1: py, x2: rightX, y2: m2Y, stroke: theme.colors.textPrimary, strokeWidth: 2.8 }),
          /* @__PURE__ */ jsx21(
            "path",
            {
              d: `M ${leftX} ${py} A ${pulleyR} ${pulleyR} 0 0 1 ${rightX} ${py}`,
              fill: "none",
              stroke: theme.colors.textPrimary,
              strokeWidth: 2.8
            }
          ),
          renderPulleyWheel(px, py, pulleyR, rotDeg, theme.colors.textSecondary, theme.colors.background, theme.colors.accent),
          /* @__PURE__ */ jsx21("rect", { x: leftX - blockW / 2, y: m1Y, width: blockW, height: blockH, rx: 8, fill: theme.colors.accent }),
          /* @__PURE__ */ jsx21(SvgLatex21, { latex: massLabels[0], x: leftX, y: m1Y + blockH / 2, fontSize: 23, color: theme.colors.textOnAccent }),
          /* @__PURE__ */ jsx21("rect", { x: rightX - blockW / 2, y: m2Y, width: blockW, height: blockH, rx: 8, fill: theme.colors.warning }),
          /* @__PURE__ */ jsx21(SvgLatex21, { latex: massLabels[1], x: rightX, y: m2Y + blockH / 2, fontSize: 23, color: theme.colors.textOnAccent }),
          showForces && /* @__PURE__ */ jsxs21("g", { children: [
            drawForceArrow(leftX, m1Y, leftX, m1Y - 64, theme.colors.success),
            /* @__PURE__ */ jsx21(SvgLatex21, { latex: "\\vec{T}", x: leftX - 24, y: m1Y - 46, fontSize: 20, color: theme.colors.success, halo }),
            drawForceArrow(leftX, m1Y + blockH, leftX, m1Y + blockH + 58, theme.colors.danger),
            /* @__PURE__ */ jsx21(SvgLatex21, { latex: "\\vec{P}_1", x: leftX - 24, y: m1Y + blockH + 42, fontSize: 20, color: theme.colors.danger, halo }),
            drawForceArrow(rightX, m2Y, rightX, m2Y - 64, theme.colors.success),
            /* @__PURE__ */ jsx21(SvgLatex21, { latex: "\\vec{T}", x: rightX + 24, y: m2Y - 46, fontSize: 20, color: theme.colors.success, halo }),
            drawForceArrow(rightX, m2Y + blockH, rightX, m2Y + blockH + 74, theme.colors.danger),
            /* @__PURE__ */ jsx21(SvgLatex21, { latex: "\\vec{P}_2", x: rightX + 24, y: m2Y + blockH + 52, fontSize: 20, color: theme.colors.danger, halo })
          ] })
        ]
      }
    );
  }
  if (variant === "movable") {
    const a1 = (2 * m2 - m1) / Math.max(0.1, m1 + 4 * m2) * g;
    const s1 = Math.max(-54, Math.min(54, 0.5 * a1 * t * t * 22));
    const s2 = 2 * s1;
    const anchorX = width * 0.34;
    const ceilY = 66;
    const movX = anchorX + pulleyR;
    const movY = 310 - s1;
    const fixX = movX + pulleyR * 2.2;
    const fixY = 148;
    const m1TopY2 = movY + pulleyR + 28;
    const m2TopY2 = fixY + 170 + s2;
    const m2X = fixX + pulleyR;
    return /* @__PURE__ */ jsxs21(
      "svg",
      {
        width,
        height,
        viewBox: `0 0 ${width} ${height}`,
        "aria-label": ariaLabel,
        style: { display: "block", maxWidth: "100%", height: "auto", fontFamily: theme.typography.fontFamily, ...style },
        children: [
          /* @__PURE__ */ jsx21("defs", { children: /* @__PURE__ */ jsx21("pattern", { id: hatchId, width: 10, height: 10, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)", children: /* @__PURE__ */ jsx21("line", { x1: 0, y1: 0, x2: 0, y2: 10, stroke: theme.colors.textMuted, strokeWidth: 1.6, strokeOpacity: 0.45 }) }) }),
          /* @__PURE__ */ jsx21("rect", { x: anchorX - 90, y: ceilY - 14, width: 440, height: 14, fill: `url(#${hatchId})` }),
          /* @__PURE__ */ jsx21("line", { x1: anchorX - 90, y1: ceilY, x2: anchorX + 350, y2: ceilY, stroke: theme.colors.textSecondary, strokeWidth: 3 }),
          /* @__PURE__ */ jsx21("line", { x1: fixX, y1: ceilY, x2: fixX, y2: fixY, stroke: theme.colors.textSecondary, strokeWidth: 5 }),
          /* @__PURE__ */ jsx21("line", { x1: anchorX, y1: ceilY, x2: anchorX, y2: movY, stroke: theme.colors.textPrimary, strokeWidth: 2.8 }),
          /* @__PURE__ */ jsx21(
            "path",
            {
              d: `M ${anchorX} ${movY} A ${pulleyR} ${pulleyR} 0 0 0 ${movX + pulleyR} ${movY}`,
              fill: "none",
              stroke: theme.colors.textPrimary,
              strokeWidth: 2.8
            }
          ),
          /* @__PURE__ */ jsx21("line", { x1: movX + pulleyR, y1: movY, x2: fixX - pulleyR, y2: fixY, stroke: theme.colors.textPrimary, strokeWidth: 2.8 }),
          /* @__PURE__ */ jsx21(
            "path",
            {
              d: `M ${fixX - pulleyR} ${fixY} A ${pulleyR} ${pulleyR} 0 0 1 ${m2X} ${fixY}`,
              fill: "none",
              stroke: theme.colors.textPrimary,
              strokeWidth: 2.8
            }
          ),
          /* @__PURE__ */ jsx21("line", { x1: m2X, y1: fixY, x2: m2X, y2: m2TopY2, stroke: theme.colors.textPrimary, strokeWidth: 2.8 }),
          /* @__PURE__ */ jsx21("line", { x1: movX, y1: movY, x2: movX, y2: m1TopY2, stroke: theme.colors.textSecondary, strokeWidth: 3.5 }),
          renderPulleyWheel(movX, movY, pulleyR, -s1 / pulleyR * (180 / Math.PI), theme.colors.textSecondary, theme.colors.background, theme.colors.accent),
          renderPulleyWheel(fixX, fixY, pulleyR, s2 / pulleyR * (180 / Math.PI), theme.colors.textSecondary, theme.colors.background, theme.colors.accent),
          /* @__PURE__ */ jsx21("rect", { x: movX - blockW / 2, y: m1TopY2, width: blockW, height: blockH, rx: 8, fill: theme.colors.accent }),
          /* @__PURE__ */ jsx21(SvgLatex21, { latex: massLabels[0], x: movX, y: m1TopY2 + blockH / 2, fontSize: 23, color: theme.colors.textOnAccent }),
          /* @__PURE__ */ jsx21("rect", { x: m2X - blockW / 2, y: m2TopY2, width: blockW, height: blockH, rx: 8, fill: theme.colors.warning }),
          /* @__PURE__ */ jsx21(SvgLatex21, { latex: massLabels[1], x: m2X, y: m2TopY2 + blockH / 2, fontSize: 23, color: theme.colors.textOnAccent }),
          showForces && /* @__PURE__ */ jsxs21("g", { children: [
            drawForceArrow(anchorX, movY - 26, anchorX, movY - 82, theme.colors.success),
            /* @__PURE__ */ jsx21(SvgLatex21, { latex: "\\vec{T}_1", x: anchorX - 24, y: movY - 62, fontSize: 19, color: theme.colors.success, halo }),
            drawForceArrow(m2X, m2TopY2, m2X, m2TopY2 - 60, theme.colors.success),
            /* @__PURE__ */ jsx21(SvgLatex21, { latex: "\\vec{T}_2", x: m2X + 24, y: m2TopY2 - 42, fontSize: 19, color: theme.colors.success, halo })
          ] })
        ]
      }
    );
  }
  const aTable = Math.max(0, (m2 - frictionCoeff * m1) / Math.max(0.1, m1 + m2) * g);
  const shiftT = Math.min(130, 0.5 * aTable * t * t * 28);
  const tableTopY = 260;
  const tableRightX = 630;
  const edgePulley = { x: tableRightX + 18, y: tableTopY - 18, r: 22 };
  const m1CenterX = 270 + shiftT;
  const m1TopY = tableTopY - blockH;
  const ropeY = m1TopY + blockH / 2;
  const m2CenterX = edgePulley.x + edgePulley.r;
  const m2TopY = tableTopY + 75 + shiftT;
  return /* @__PURE__ */ jsxs21(
    "svg",
    {
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      "aria-label": ariaLabel,
      style: { display: "block", maxWidth: "100%", height: "auto", fontFamily: theme.typography.fontFamily, ...style },
      children: [
        /* @__PURE__ */ jsx21("defs", { children: /* @__PURE__ */ jsx21("pattern", { id: hatchId, width: 10, height: 10, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)", children: /* @__PURE__ */ jsx21("line", { x1: 0, y1: 0, x2: 0, y2: 10, stroke: theme.colors.textMuted, strokeWidth: 1.6, strokeOpacity: 0.45 }) }) }),
        /* @__PURE__ */ jsx21("rect", { x: 110, y: tableTopY, width: tableRightX - 110, height: height - tableTopY - 60, fill: theme.colors.surfaceElevated, fillOpacity: 0.75, stroke: theme.colors.textSecondary, strokeWidth: 2.5 }),
        /* @__PURE__ */ jsx21("rect", { x: 110, y: tableTopY, width: tableRightX - 110, height: 12, fill: `url(#${hatchId})` }),
        /* @__PURE__ */ jsx21("line", { x1: tableRightX, y1: tableTopY, x2: edgePulley.x, y2: edgePulley.y, stroke: theme.colors.textSecondary, strokeWidth: 5 }),
        /* @__PURE__ */ jsx21("line", { x1: m1CenterX + blockW / 2, y1: ropeY, x2: edgePulley.x, y2: edgePulley.y - edgePulley.r, stroke: theme.colors.textPrimary, strokeWidth: 2.6 }),
        /* @__PURE__ */ jsx21("line", { x1: m2CenterX, y1: edgePulley.y, x2: m2CenterX, y2: m2TopY, stroke: theme.colors.textPrimary, strokeWidth: 2.6 }),
        renderPulleyWheel(edgePulley.x, edgePulley.y, edgePulley.r, shiftT / edgePulley.r * (180 / Math.PI), theme.colors.textSecondary, theme.colors.background, theme.colors.accent),
        /* @__PURE__ */ jsx21("rect", { x: m1CenterX - blockW / 2, y: m1TopY, width: blockW, height: blockH, rx: 8, fill: theme.colors.accent }),
        /* @__PURE__ */ jsx21(SvgLatex21, { latex: massLabels[0], x: m1CenterX, y: m1TopY + blockH / 2, fontSize: 23, color: theme.colors.textOnAccent }),
        /* @__PURE__ */ jsx21("rect", { x: m2CenterX - blockW / 2, y: m2TopY, width: blockW, height: blockH, rx: 8, fill: theme.colors.warning }),
        /* @__PURE__ */ jsx21(SvgLatex21, { latex: massLabels[1], x: m2CenterX, y: m2TopY + blockH / 2, fontSize: 23, color: theme.colors.textOnAccent }),
        showForces && /* @__PURE__ */ jsxs21("g", { children: [
          drawForceArrow(m1CenterX + blockW / 2, ropeY, m1CenterX + blockW / 2 + 64, ropeY, theme.colors.success),
          /* @__PURE__ */ jsx21(SvgLatex21, { latex: "\\vec{T}", x: m1CenterX + blockW / 2 + 42, y: ropeY - 22, fontSize: 20, color: theme.colors.success, halo }),
          frictionCoeff > 0 && /* @__PURE__ */ jsxs21(Fragment11, { children: [
            drawForceArrow(m1CenterX, tableTopY - 8, m1CenterX - 52, tableTopY - 8, theme.colors.seriesPalette[1] ?? theme.colors.accent),
            /* @__PURE__ */ jsx21(SvgLatex21, { latex: "\\vec{F}_{ms}", x: m1CenterX - 36, y: tableTopY + 24, fontSize: 19, color: theme.colors.seriesPalette[1] ?? theme.colors.accent, halo })
          ] }),
          drawForceArrow(m2CenterX, m2TopY, m2CenterX, m2TopY - 62, theme.colors.success),
          /* @__PURE__ */ jsx21(SvgLatex21, { latex: "\\vec{T}", x: m2CenterX + 24, y: m2TopY - 40, fontSize: 20, color: theme.colors.success, halo }),
          drawForceArrow(m2CenterX, m2TopY + blockH, m2CenterX, m2TopY + blockH + 68, theme.colors.danger),
          /* @__PURE__ */ jsx21(SvgLatex21, { latex: "\\vec{P}_2", x: m2CenterX + 24, y: m2TopY + blockH + 46, fontSize: 20, color: theme.colors.danger, halo })
        ] })
      ]
    }
  );
};

// src/libs/physics/CollisionTrack.tsx
import { useContext as useContext16 } from "react";
import { SvgLatex as SvgLatex22, useSafeFrame as useSafeFrame21, useSafeVideoConfig as useSafeVideoConfig21, useVideoTheme as useVideoTheme22 } from "@lib/core";
import { jsx as jsx22, jsxs as jsxs22 } from "react/jsx-runtime";
var drawVelArrow = (x1, y1, signedLenPx, color, latex, halo) => {
  if (Math.abs(signedLenPx) < 8) return null;
  const x2 = x1 + signedLenPx;
  const dir = Math.sign(signedLenPx);
  return /* @__PURE__ */ jsxs22("g", { children: [
    /* @__PURE__ */ jsx22("line", { x1, y1, x2, y2: y1, stroke: color, strokeWidth: 3.6, strokeLinecap: "round" }),
    /* @__PURE__ */ jsx22(
      "polygon",
      {
        points: `${x2},${y1} ${x2 - dir * 11},${y1 - 6} ${x2 - dir * 11},${y1 + 6}`,
        fill: color
      }
    ),
    /* @__PURE__ */ jsx22(
      SvgLatex22,
      {
        latex,
        x: (x1 + x2) / 2,
        y: y1 - 24,
        fontSize: 21,
        color,
        halo
      }
    )
  ] });
};
var CollisionTrack = ({
  collisionType = "elastic",
  m1 = 2,
  m2 = 1.2,
  v1 = 2.4,
  v2 = -1.2,
  x1Initial = -2.6,
  x2Initial = 2.2,
  massLabels = ["m_1", "m_2"],
  showMomentumBar = true,
  halo = true,
  delayFrames = 0,
  width = 1040,
  height = 580,
  pixelsPerMeter = 100,
  ariaLabel = "1D momentum conservation collision track",
  style
}) => {
  const theme = useVideoTheme22();
  const stageCtx = useContext16(PhysicsContext);
  const frame = useSafeFrame21();
  const { fps } = useSafeVideoConfig21();
  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = Math.max(0, frame - delayFrames) / fps * timeScale;
  const blockW1 = 72;
  const blockW2 = 64;
  const blockH = 60;
  const halfContactMeters = (blockW1 + blockW2) / (2 * pixelsPerMeter);
  const relApproach = v1 - v2;
  const initialGap = x2Initial - x1Initial - halfContactMeters;
  const hasCollision = relApproach > 1e-4 && initialGap > 0;
  const tCol = hasCollision ? initialGap / relApproach : Infinity;
  let v1After = v1;
  let v2After = v2;
  if (collisionType === "inelastic") {
    const vCommon = (m1 * v1 + m2 * v2) / Math.max(0.05, m1 + m2);
    v1After = vCommon;
    v2After = vCommon;
  } else {
    const sumM = Math.max(0.05, m1 + m2);
    v1After = ((m1 - m2) * v1 + 2 * m2 * v2) / sumM;
    v2After = ((m2 - m1) * v2 + 2 * m1 * v1) / sumM;
  }
  let x1 = x1Initial + v1 * t;
  let x2 = x2Initial + v2 * t;
  let curV1 = v1;
  let curV2 = v2;
  let afterCollision = false;
  if (t >= tCol) {
    afterCollision = true;
    const dt = t - tCol;
    const x1Col = x1Initial + v1 * tCol;
    const x2Col = x2Initial + v2 * tCol;
    x1 = x1Col + v1After * dt;
    x2 = x2Col + v2After * dt;
    curV1 = v1After;
    curV2 = v2After;
  }
  const trackY = height * 0.56;
  const ox = width * 0.5;
  const toX = (mx) => ox + mx * pixelsPerMeter;
  const x1Px = toX(x1);
  const x2Px = toX(x2);
  const pTotal = m1 * curV1 + m2 * curV2;
  const flashDt = t - tCol;
  const showFlash = afterCollision && flashDt >= 0 && flashDt < 0.28;
  return /* @__PURE__ */ jsxs22(
    "svg",
    {
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      "aria-label": ariaLabel,
      style: { display: "block", maxWidth: "100%", height: "auto", fontFamily: theme.typography.fontFamily, ...style },
      children: [
        /* @__PURE__ */ jsx22(
          "line",
          {
            x1: 48,
            y1: trackY,
            x2: width - 48,
            y2: trackY,
            stroke: theme.colors.textSecondary,
            strokeWidth: 4,
            strokeLinecap: "round"
          }
        ),
        /* @__PURE__ */ jsx22(
          "rect",
          {
            x: 48,
            y: trackY,
            width: width - 96,
            height: 12,
            rx: 4,
            fill: theme.colors.surfaceElevated
          }
        ),
        showFlash && /* @__PURE__ */ jsx22(
          "circle",
          {
            cx: (x1Px + x2Px) / 2,
            cy: trackY - blockH / 2,
            r: 18 + flashDt * 120,
            fill: "none",
            stroke: theme.colors.danger,
            strokeOpacity: Math.max(0, 1 - flashDt / 0.28),
            strokeWidth: 3.5
          }
        ),
        /* @__PURE__ */ jsx22(
          "rect",
          {
            x: x1Px - blockW1 / 2,
            y: trackY - blockH,
            width: blockW1,
            height: blockH,
            rx: 8,
            fill: theme.colors.accent
          }
        ),
        /* @__PURE__ */ jsx22(
          SvgLatex22,
          {
            latex: massLabels[0],
            x: x1Px,
            y: trackY - blockH / 2,
            fontSize: 23,
            color: theme.colors.textOnAccent
          }
        ),
        drawVelArrow(
          x1Px,
          trackY - blockH - 22,
          curV1 * 48,
          theme.colors.accent,
          afterCollision ? "\\vec{v}_1'" : "\\vec{v}_1",
          halo
        ),
        /* @__PURE__ */ jsx22(
          "rect",
          {
            x: x2Px - blockW2 / 2,
            y: trackY - blockH,
            width: blockW2,
            height: blockH,
            rx: 8,
            fill: theme.colors.warning
          }
        ),
        /* @__PURE__ */ jsx22(
          SvgLatex22,
          {
            latex: massLabels[1],
            x: x2Px,
            y: trackY - blockH / 2,
            fontSize: 23,
            color: theme.colors.textOnAccent
          }
        ),
        drawVelArrow(
          x2Px,
          trackY - blockH - 52,
          curV2 * 48,
          theme.colors.warning,
          afterCollision ? "\\vec{v}_2'" : "\\vec{v}_2",
          halo
        ),
        showMomentumBar && /* @__PURE__ */ jsxs22("g", { transform: `translate(${width / 2 - 330}, ${height - 132})`, children: [
          /* @__PURE__ */ jsx22(
            "rect",
            {
              x: 0,
              y: 0,
              width: 660,
              height: 78,
              rx: 12,
              fill: theme.colors.surfaceOverlay,
              stroke: theme.colors.border,
              strokeWidth: 1.8
            }
          ),
          /* @__PURE__ */ jsx22(
            SvgLatex22,
            {
              latex: `\\vec{p}_1 + \\vec{p}_2 = ${(m1 * curV1).toFixed(2)} + (${(m2 * curV2).toFixed(2)}) = ${pTotal.toFixed(2)}\\,\\text{kg}\\cdot\\text{m/s}`,
              x: 330,
              y: 39,
              fontSize: 21,
              color: afterCollision ? theme.colors.success : theme.colors.textPrimary,
              boxWidth: 620
            }
          )
        ] })
      ]
    }
  );
};

// src/libs/physics/RigidBodyPivot.tsx
import { useContext as useContext17 } from "react";
import { SvgLatex as SvgLatex23, useSafeFrame as useSafeFrame22, useSafeVideoConfig as useSafeVideoConfig22, useVideoTheme as useVideoTheme23 } from "@lib/core";
import { jsx as jsx23, jsxs as jsxs23 } from "react/jsx-runtime";
var RigidBodyPivot = ({
  beamLength = 6.2,
  forces,
  animateRotation = false,
  showLeverArms = true,
  showTorqueReadout = true,
  halo = true,
  delayFrames = 0,
  width = 1e3,
  height = 640,
  pixelsPerUnit = 95,
  ariaLabel = "Rigid body torque and lever arm diagram",
  style
}) => {
  const theme = useVideoTheme23();
  const stageCtx = useContext17(PhysicsContext);
  const frame = useSafeFrame22();
  const { fps } = useSafeVideoConfig22();
  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = Math.max(0, frame - delayFrames) / fps * timeScale;
  const ox = width * 0.5;
  const oy = height * 0.48;
  const halfBeamPx = beamLength / 2 * pixelsPerUnit;
  const netTorque = forces.reduce((acc, f) => {
    const mag = f.magnitude ?? 2;
    const rad = f.angleDeg * Math.PI / 180;
    return acc + f.r * mag * Math.sin(rad);
  }, 0);
  const beamAngleDeg = animateRotation ? Math.max(-24, Math.min(24, -netTorque * 3.5 * Math.sin(Math.min(1.57, t * 1.4)))) : 0;
  const beamRad = -beamAngleDeg * Math.PI / 180;
  const palette = [
    theme.colors.accent,
    theme.colors.warning,
    theme.colors.success,
    theme.colors.seriesPalette[1] ?? theme.colors.danger
  ];
  return /* @__PURE__ */ jsxs23(
    "svg",
    {
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      "aria-label": ariaLabel,
      style: { display: "block", maxWidth: "100%", height: "auto", fontFamily: theme.typography.fontFamily, ...style },
      children: [
        /* @__PURE__ */ jsx23(
          "polygon",
          {
            points: `${ox},${oy} ${ox - 24},${oy + 54} ${ox + 24},${oy + 54}`,
            fill: theme.colors.surfaceElevated,
            stroke: theme.colors.textSecondary,
            strokeWidth: 2.6
          }
        ),
        /* @__PURE__ */ jsx23(
          "line",
          {
            x1: ox - halfBeamPx * Math.cos(beamRad),
            y1: oy - halfBeamPx * Math.sin(beamRad),
            x2: ox + halfBeamPx * Math.cos(beamRad),
            y2: oy + halfBeamPx * Math.sin(beamRad),
            stroke: theme.colors.textSecondary,
            strokeWidth: 14,
            strokeLinecap: "round"
          }
        ),
        forces.map((f, idx) => {
          const fColor = f.color ?? palette[idx % palette.length];
          const mag = f.magnitude ?? 2.2;
          const fSvgRad = -f.angleDeg * Math.PI / 180;
          const rxPx = f.r * pixelsPerUnit * Math.cos(beamRad);
          const ryPx = f.r * pixelsPerUnit * Math.sin(beamRad);
          const px = ox + rxPx;
          const py = oy + ryPx;
          const ux = Math.cos(fSvgRad);
          const uy = Math.sin(fSvgRad);
          const vecLen = Math.max(54, Math.min(145, mag * 46));
          const tx = px + ux * vecLen;
          const ty = py + uy * vecLen;
          const head = 12;
          const proj = rxPx * ux + ryPx * uy;
          const hx = ox + (rxPx - proj * ux);
          const hy = oy + (ryPx - proj * uy);
          const leverLen = Math.hypot(hx - ox, hy - oy);
          const dUx = leverLen > 4 ? (hx - ox) / leverLen : 0;
          const dUy = leverLen > 4 ? (hy - oy) / leverLen : 0;
          const sq = 11;
          return /* @__PURE__ */ jsxs23("g", { children: [
            showLeverArms && leverLen > 8 && /* @__PURE__ */ jsxs23("g", { children: [
              /* @__PURE__ */ jsx23(
                "line",
                {
                  x1: hx - ux * 64,
                  y1: hy - uy * 64,
                  x2: px + ux * (vecLen + 26),
                  y2: py + uy * (vecLen + 26),
                  stroke: fColor,
                  strokeOpacity: 0.48,
                  strokeWidth: 1.8,
                  strokeDasharray: "6 5"
                }
              ),
              /* @__PURE__ */ jsx23(
                "line",
                {
                  x1: ox,
                  y1: oy,
                  x2: hx,
                  y2: hy,
                  stroke: theme.colors.danger,
                  strokeWidth: 2.5
                }
              ),
              /* @__PURE__ */ jsx23(
                "polyline",
                {
                  points: `${hx - dUx * sq},${hy - dUy * sq} ${hx - dUx * sq + Math.sign(proj || 1) * ux * sq},${hy - dUy * sq + Math.sign(proj || 1) * uy * sq} ${hx + Math.sign(proj || 1) * ux * sq},${hy + Math.sign(proj || 1) * uy * sq}`,
                  fill: "none",
                  stroke: theme.colors.danger,
                  strokeWidth: 1.8
                }
              ),
              /* @__PURE__ */ jsx23(
                SvgLatex23,
                {
                  latex: `d_${idx + 1}`,
                  x: (ox + hx) / 2 - dUy * 16,
                  y: (oy + hy) / 2 + dUx * 16,
                  fontSize: 19,
                  color: theme.colors.danger,
                  halo
                }
              )
            ] }),
            /* @__PURE__ */ jsx23(
              "line",
              {
                x1: px,
                y1: py,
                x2: tx,
                y2: ty,
                stroke: fColor,
                strokeWidth: 4,
                strokeLinecap: "round"
              }
            ),
            /* @__PURE__ */ jsx23(
              "polygon",
              {
                points: `${tx},${ty} ${tx - head * Math.cos(fSvgRad - Math.PI / 6)},${ty - head * Math.sin(fSvgRad - Math.PI / 6)} ${tx - head * Math.cos(fSvgRad + Math.PI / 6)},${ty - head * Math.sin(fSvgRad + Math.PI / 6)}`,
                fill: fColor
              }
            ),
            /* @__PURE__ */ jsx23("circle", { cx: px, cy: py, r: 4.5, fill: fColor }),
            f.label && /* @__PURE__ */ jsx23(
              SvgLatex23,
              {
                latex: f.label,
                x: tx + ux * 22,
                y: ty + uy * 22,
                fontSize: 22,
                color: fColor,
                halo
              }
            )
          ] }, `rb-${f.id ?? idx}`);
        }),
        /* @__PURE__ */ jsx23("circle", { cx: ox, cy: oy, r: 9, fill: theme.colors.background, stroke: theme.colors.textPrimary, strokeWidth: 3.2 }),
        /* @__PURE__ */ jsx23(SvgLatex23, { latex: "O", x: ox - 20, y: oy - 20, fontSize: 21, color: theme.colors.textPrimary, halo }),
        showTorqueReadout && /* @__PURE__ */ jsxs23("g", { transform: `translate(${width / 2 - 190}, 28)`, children: [
          /* @__PURE__ */ jsx23(
            "rect",
            {
              x: 0,
              y: 0,
              width: 380,
              height: 52,
              rx: 10,
              fill: theme.colors.surfaceOverlay,
              stroke: theme.colors.border,
              strokeWidth: 1.6
            }
          ),
          /* @__PURE__ */ jsx23(
            SvgLatex23,
            {
              latex: `\\sum M_O = ${netTorque.toFixed(2)}\\,\\text{N}\\cdot\\text{m}`,
              x: 190,
              y: 26,
              fontSize: 21,
              color: Math.abs(netTorque) < 0.05 ? theme.colors.success : theme.colors.textPrimary
            }
          )
        ] })
      ]
    }
  );
};

// src/libs/physics/CircularMotionRig.tsx
import { useContext as useContext18 } from "react";
import { SvgLatex as SvgLatex24, useSafeFrame as useSafeFrame23, useSafeVideoConfig as useSafeVideoConfig23, useVideoTheme as useVideoTheme24 } from "@lib/core";
import { Fragment as Fragment12, jsx as jsx24, jsxs as jsxs24 } from "react/jsx-runtime";
var renderCircArrow = (x1, y1, x2, y2, color, strokeWidth = 3.6) => {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 4) return null;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const head = 11;
  return /* @__PURE__ */ jsxs24(Fragment12, { children: [
    /* @__PURE__ */ jsx24("line", { x1, y1, x2, y2, stroke: color, strokeWidth, strokeLinecap: "round" }),
    /* @__PURE__ */ jsx24(
      "polygon",
      {
        points: `${x2},${y2} ${x2 - head * Math.cos(ang - Math.PI / 6)},${y2 - head * Math.sin(ang - Math.PI / 6)} ${x2 - head * Math.cos(ang + Math.PI / 6)},${y2 - head * Math.sin(ang + Math.PI / 6)}`,
        fill: color
      }
    )
  ] });
};
var CircularMotionRig = ({
  radiusPx = 195,
  omega0 = 1.6,
  angularAccel = 0,
  initialAngleRad = 0,
  showSweptArc = true,
  showVectors = true,
  massLabel = "m",
  halo = true,
  delayFrames = 0,
  width = 760,
  height = 600,
  ariaLabel = "Circular motion and centripetal acceleration simulation",
  style
}) => {
  const theme = useVideoTheme24();
  const stageCtx = useContext18(PhysicsContext);
  const frame = useSafeFrame23();
  const { fps } = useSafeVideoConfig23();
  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = Math.max(0, frame - delayFrames) / fps * timeScale;
  const cx = stageCtx ? stageCtx.origin[0] : width * 0.5;
  const cy = stageCtx ? stageCtx.origin[1] : height * 0.5;
  const theta = initialAngleRad + omega0 * t + 0.5 * angularAccel * t * t;
  const omega = omega0 + angularAccel * t;
  const mx = cx + radiusPx * Math.cos(theta);
  const my = cy - radiusPx * Math.sin(theta);
  const dirSign = omega >= 0 ? 1 : -1;
  const tx = -Math.sin(theta) * dirSign;
  const ty = -Math.cos(theta) * dirSign;
  const rx = (cx - mx) / Math.max(1, radiusPx);
  const ry = (cy - my) / Math.max(1, radiusPx);
  const vLen = Math.min(130, 52 + Math.abs(omega) * 24);
  const acLen = Math.min(120, 48 + Math.pow(Math.abs(omega), 1.4) * 18);
  const atLen = Math.abs(angularAccel) > 0.05 ? Math.min(95, Math.abs(angularAccel) * 48) : 0;
  const atSign = Math.sign(angularAccel) * dirSign;
  const sweptDelta = ((theta - initialAngleRad) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
  const sx1 = cx + radiusPx * Math.cos(initialAngleRad);
  const sy1 = cy - radiusPx * Math.sin(initialAngleRad);
  const largeArc = sweptDelta > Math.PI ? 1 : 0;
  const innerContent = /* @__PURE__ */ jsxs24("g", { style: stageCtx ? style : void 0, children: [
    showSweptArc && sweptDelta > 0.04 && sweptDelta < 2 * Math.PI - 0.04 && /* @__PURE__ */ jsx24(
      "path",
      {
        d: `M ${cx} ${cy} L ${sx1.toFixed(2)} ${sy1.toFixed(2)} A ${radiusPx} ${radiusPx} 0 ${largeArc} 0 ${mx.toFixed(2)} ${my.toFixed(2)} Z`,
        fill: theme.colors.accent,
        fillOpacity: 0.14
      }
    ),
    /* @__PURE__ */ jsx24(
      "circle",
      {
        cx,
        cy,
        r: radiusPx,
        fill: "none",
        stroke: theme.colors.border,
        strokeWidth: 3,
        strokeDasharray: "8 6"
      }
    ),
    /* @__PURE__ */ jsx24(
      "line",
      {
        x1: cx,
        y1: cy,
        x2: sx1,
        y2: sy1,
        stroke: theme.colors.textMuted,
        strokeOpacity: 0.5,
        strokeWidth: 1.8,
        strokeDasharray: "4 4"
      }
    ),
    /* @__PURE__ */ jsx24(
      "line",
      {
        x1: cx,
        y1: cy,
        x2: mx,
        y2: my,
        stroke: theme.colors.textSecondary,
        strokeWidth: 2.4
      }
    ),
    /* @__PURE__ */ jsx24(
      SvgLatex24,
      {
        latex: "R",
        x: (cx + mx) / 2 - ry * 18,
        y: (cy + my) / 2 + rx * 18,
        fontSize: 21,
        color: theme.colors.textSecondary,
        halo
      }
    ),
    showVectors && /* @__PURE__ */ jsxs24("g", { children: [
      renderCircArrow(mx, my, mx + rx * acLen, my + ry * acLen, theme.colors.danger),
      /* @__PURE__ */ jsx24(
        SvgLatex24,
        {
          latex: "\\vec{a}_{ht}",
          x: mx + rx * (acLen + 24),
          y: my + ry * (acLen + 24),
          fontSize: 21,
          color: theme.colors.danger,
          halo
        }
      ),
      renderCircArrow(mx, my, mx + tx * vLen, my + ty * vLen, theme.colors.success),
      /* @__PURE__ */ jsx24(
        SvgLatex24,
        {
          latex: "\\vec{v}",
          x: mx + tx * (vLen + 20),
          y: my + ty * (vLen + 20),
          fontSize: 22,
          color: theme.colors.success,
          halo
        }
      ),
      atLen > 8 && /* @__PURE__ */ jsxs24(Fragment12, { children: [
        renderCircArrow(mx, my, mx + tx * atSign * atLen, my + ty * atSign * atLen, theme.colors.warning),
        /* @__PURE__ */ jsx24(
          SvgLatex24,
          {
            latex: "\\vec{a}_t",
            x: mx + tx * atSign * (atLen + 22) - rx * 18,
            y: my + ty * atSign * (atLen + 22) - ry * 18,
            fontSize: 20,
            color: theme.colors.warning,
            halo
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsx24("circle", { cx, cy, r: 5.5, fill: theme.colors.textPrimary }),
    /* @__PURE__ */ jsx24(SvgLatex24, { latex: "O", x: cx - 18, y: cy + 20, fontSize: 20, color: theme.colors.textMuted, halo }),
    /* @__PURE__ */ jsx24(
      "circle",
      {
        cx: mx,
        cy: my,
        r: 15,
        fill: theme.colors.accent,
        stroke: theme.colors.background,
        strokeWidth: 2.5
      }
    ),
    massLabel && /* @__PURE__ */ jsx24(
      SvgLatex24,
      {
        latex: massLabel,
        x: mx,
        y: my,
        fontSize: 18,
        color: theme.colors.textOnAccent
      }
    )
  ] });
  if (stageCtx) {
    return innerContent;
  }
  return /* @__PURE__ */ jsx24(
    "svg",
    {
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      "aria-label": ariaLabel,
      style: { display: "block", maxWidth: "100%", height: "auto", fontFamily: theme.typography.fontFamily, ...style },
      children: innerContent
    }
  );
};

// src/libs/physics/KeplerOrbit.tsx
import { useMemo as useMemo12 } from "react";
import { SvgLatex as SvgLatex25, useSafeFrame as useSafeFrame24, useSafeVideoConfig as useSafeVideoConfig24, useSvgId as useSvgId7, useVideoTheme as useVideoTheme25 } from "@lib/core";
import { jsx as jsx25, jsxs as jsxs25 } from "react/jsx-runtime";
var solveKepler = (meanAnomaly, e) => {
  const twoPi = Math.PI * 2;
  let M = (meanAnomaly % twoPi + twoPi) % twoPi;
  if (M > Math.PI) M -= twoPi;
  let E = e > 0.65 ? M >= 0 ? Math.PI * 0.5 : -Math.PI * 0.5 : M + e * Math.sin(M);
  for (let i = 0; i < 6; i++) {
    const f = E - e * Math.sin(E) - M;
    const fp = 1 - e * Math.cos(E);
    E -= f / Math.max(1e-5, fp);
  }
  return E;
};
var KeplerOrbit = ({
  eccentricity = 0.52,
  semiMajorPx = 265,
  orbitalPeriodSec = 6,
  showEqualAreaSectors = true,
  showVelocity = true,
  showSecondFocus = true,
  sunLabel = "F_1",
  planetLabel = "m",
  halo = true,
  delayFrames = 0,
  width = 960,
  height = 620,
  ariaLabel = "Kepler elliptical orbit and equal-area law simulation",
  style
}) => {
  const theme = useVideoTheme25();
  const frame = useSafeFrame24();
  const { fps } = useSafeVideoConfig24();
  const sunGlowId = useSvgId7("kepler-sun");
  const e = Math.max(0.05, Math.min(0.78, eccentricity));
  const a = Math.max(120, Math.min(width * 0.42, semiMajorPx));
  const b = a * Math.sqrt(1 - e * e);
  const c = a * e;
  const T = Math.max(1, orbitalPeriodSec);
  const cx = width * 0.5;
  const cy = height * 0.53;
  const sunX = cx - c;
  const sunY = cy;
  const f2X = cx + c;
  const f2Y = cy;
  const t = Math.max(0, frame - delayFrames) / fps;
  const M = Math.PI * 2 / T * t;
  const E = solveKepler(M, e);
  const px = cx + a * Math.cos(E);
  const py = cy - b * Math.sin(E);
  const denom = Math.max(0.15, 1 - e * Math.cos(E));
  const vxRaw = -a * Math.sin(E) / denom;
  const vyRaw = -b * Math.cos(E) / denom;
  const vNormScale = 0.34;
  const vxPx = vxRaw * vNormScale;
  const vyPx = vyRaw * vNormScale;
  const vTipX = px + vxPx;
  const vTipY = py + vyPx;
  const vAngle = Math.atan2(vyPx, vxPx);
  const vLen = Math.hypot(vxPx, vyPx);
  const { periPath, aphPath, periMid, aphMid } = useMemo12(() => {
    const buildSector = (mStart, mEnd) => {
      const steps = 22;
      const pts = [];
      for (let i = 0; i <= steps; i++) {
        const mVal = mStart + (mEnd - mStart) * i / steps;
        const eVal = solveKepler(mVal, e);
        pts.push([cx + a * Math.cos(eVal), cy - b * Math.sin(eVal)]);
      }
      const d = `M ${sunX.toFixed(1)} ${sunY.toFixed(1)} ` + pts.map((pt) => `L ${pt[0].toFixed(1)} ${pt[1].toFixed(1)}`).join(" ") + " Z";
      const midE = solveKepler((mStart + mEnd) / 2, e);
      const mx = sunX + 0.62 * (cx + a * Math.cos(midE) - sunX);
      const my = sunY + 0.62 * (cy - b * Math.sin(midE) - sunY);
      return { d, mid: [mx, my] };
    };
    const halfSpan = 0.28;
    const peri = buildSector(-halfSpan, halfSpan);
    const aph = buildSector(Math.PI - halfSpan, Math.PI + halfSpan);
    return {
      periPath: peri.d,
      aphPath: aph.d,
      periMid: peri.mid,
      aphMid: aph.mid
    };
  }, [a, b, cx, cy, e, sunX, sunY]);
  const headSize = 11;
  return /* @__PURE__ */ jsxs25(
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
        /* @__PURE__ */ jsx25("defs", { children: /* @__PURE__ */ jsxs25("radialGradient", { id: sunGlowId, cx: "50%", cy: "50%", r: "50%", children: [
          /* @__PURE__ */ jsx25("stop", { offset: "0%", stopColor: theme.colors.warning, stopOpacity: 0.95 }),
          /* @__PURE__ */ jsx25("stop", { offset: "55%", stopColor: theme.colors.warning, stopOpacity: 0.35 }),
          /* @__PURE__ */ jsx25("stop", { offset: "100%", stopColor: theme.colors.warning, stopOpacity: 0 })
        ] }) }),
        /* @__PURE__ */ jsx25(
          "line",
          {
            x1: cx - a - 28,
            y1: cy,
            x2: cx + a + 28,
            y2: cy,
            stroke: theme.colors.borderSubtle,
            strokeWidth: 1.6,
            strokeDasharray: "6 6"
          }
        ),
        /* @__PURE__ */ jsx25(
          "line",
          {
            x1: cx,
            y1: cy - b - 24,
            x2: cx,
            y2: cy + b + 24,
            stroke: theme.colors.borderSubtle,
            strokeWidth: 1.6,
            strokeDasharray: "6 6"
          }
        ),
        showEqualAreaSectors && /* @__PURE__ */ jsxs25("g", { children: [
          /* @__PURE__ */ jsx25(
            "path",
            {
              d: periPath,
              fill: theme.colors.success,
              fillOpacity: 0.22,
              stroke: theme.colors.success,
              strokeOpacity: 0.65,
              strokeWidth: 1.8
            }
          ),
          /* @__PURE__ */ jsx25(
            "path",
            {
              d: aphPath,
              fill: theme.colors.accent,
              fillOpacity: 0.2,
              stroke: theme.colors.accent,
              strokeOpacity: 0.65,
              strokeWidth: 1.8
            }
          ),
          /* @__PURE__ */ jsx25(
            SvgLatex25,
            {
              latex: "S_1",
              x: periMid[0],
              y: periMid[1] - 14,
              fontSize: 20,
              color: theme.colors.success,
              halo
            }
          ),
          /* @__PURE__ */ jsx25(
            SvgLatex25,
            {
              latex: "S_2",
              x: aphMid[0],
              y: aphMid[1] - 14,
              fontSize: 20,
              color: theme.colors.accent,
              halo
            }
          )
        ] }),
        /* @__PURE__ */ jsx25(
          "ellipse",
          {
            cx,
            cy,
            rx: a,
            ry: b,
            fill: "none",
            stroke: theme.colors.textSecondary,
            strokeWidth: 2.5
          }
        ),
        /* @__PURE__ */ jsx25(
          "line",
          {
            x1: sunX,
            y1: sunY,
            x2: px,
            y2: py,
            stroke: theme.colors.warning,
            strokeWidth: 2.2,
            strokeDasharray: "5 5"
          }
        ),
        showSecondFocus && /* @__PURE__ */ jsxs25("g", { children: [
          /* @__PURE__ */ jsx25("circle", { cx: f2X, cy: f2Y, r: 4.5, fill: theme.colors.textMuted }),
          /* @__PURE__ */ jsx25(
            SvgLatex25,
            {
              latex: "F_2",
              x: f2X,
              y: f2Y + 24,
              fontSize: 19,
              color: theme.colors.textMuted,
              halo
            }
          )
        ] }),
        /* @__PURE__ */ jsx25("circle", { cx: sunX, cy: sunY, r: 34, fill: `url(#${sunGlowId})` }),
        /* @__PURE__ */ jsx25(
          "circle",
          {
            cx: sunX,
            cy: sunY,
            r: 14,
            fill: theme.colors.warning,
            stroke: theme.colors.background,
            strokeWidth: 2
          }
        ),
        /* @__PURE__ */ jsx25(
          SvgLatex25,
          {
            latex: sunLabel,
            x: sunX,
            y: sunY + 32,
            fontSize: 21,
            color: theme.colors.warning,
            halo
          }
        ),
        showVelocity && vLen > 6 && /* @__PURE__ */ jsxs25("g", { children: [
          /* @__PURE__ */ jsx25(
            "line",
            {
              x1: px,
              y1: py,
              x2: vTipX,
              y2: vTipY,
              stroke: theme.colors.danger,
              strokeWidth: 3.2,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ jsx25(
            "polygon",
            {
              points: `${vTipX},${vTipY} ${vTipX - headSize * Math.cos(vAngle - Math.PI / 6)},${vTipY - headSize * Math.sin(vAngle - Math.PI / 6)} ${vTipX - headSize * Math.cos(vAngle + Math.PI / 6)},${vTipY - headSize * Math.sin(vAngle + Math.PI / 6)}`,
              fill: theme.colors.danger
            }
          ),
          /* @__PURE__ */ jsx25(
            SvgLatex25,
            {
              latex: "\\vec{v}",
              x: vTipX + 20 * Math.cos(vAngle),
              y: vTipY + 20 * Math.sin(vAngle),
              fontSize: 21,
              color: theme.colors.danger,
              halo
            }
          )
        ] }),
        /* @__PURE__ */ jsx25(
          "circle",
          {
            cx: px,
            cy: py,
            r: 11,
            fill: theme.colors.accent,
            stroke: theme.colors.textPrimary,
            strokeWidth: 2
          }
        ),
        /* @__PURE__ */ jsx25(
          SvgLatex25,
          {
            latex: planetLabel,
            x: px + 18,
            y: py - 18,
            fontSize: 20,
            color: theme.colors.accent,
            halo
          }
        ),
        /* @__PURE__ */ jsxs25("g", { transform: "translate(26, 20)", children: [
          /* @__PURE__ */ jsx25(
            "rect",
            {
              x: 0,
              y: 0,
              width: 335,
              height: 64,
              rx: 12,
              fill: theme.colors.surfaceOverlay,
              stroke: theme.colors.border,
              strokeWidth: 1.8
            }
          ),
          /* @__PURE__ */ jsx25(
            SvgLatex25,
            {
              latex: `e = ${e.toFixed(2)},\\;\\; S_1 = S_2 \\; (\\Delta t_1 = \\Delta t_2)`,
              x: 167,
              y: 32,
              fontSize: 20,
              color: theme.colors.textPrimary
            }
          )
        ] })
      ]
    }
  );
};

// src/libs/physics/EnergyLevelDiagram.tsx
import { SvgLatex as SvgLatex26, useSafeFrame as useSafeFrame25, useSafeVideoConfig as useSafeVideoConfig25, useVideoTheme as useVideoTheme26 } from "@lib/core";
import { jsx as jsx26, jsxs as jsxs26 } from "react/jsx-runtime";
var DEFAULT_HYDROGEN_LEVELS = [
  { n: 1, label: "K", energyEv: -13.6 },
  { n: 2, label: "L", energyEv: -3.4 },
  { n: 3, label: "M", energyEv: -1.51 },
  { n: 4, label: "N", energyEv: -0.85 },
  { n: 5, label: "O", energyEv: -0.54 },
  { n: 6, label: "P", energyEv: -0.38 }
];
var DEFAULT_TRANSITIONS = [
  { id: "lyman-alpha", fromN: 2, toN: 1, label: "L_\\alpha", showPhoton: true },
  { id: "balmer-alpha", fromN: 3, toN: 2, label: "H_\\alpha", color: "#ef4444", showPhoton: true },
  { id: "balmer-beta", fromN: 4, toN: 2, label: "H_\\beta", color: "#06b6d4", showPhoton: true },
  { id: "paschen-alpha", fromN: 4, toN: 3, label: "P_\\alpha", color: "#f59e0b", showPhoton: true }
];
var defaultTransitionColor = (fromN, toN, accent, warning) => {
  if (toN > fromN) return accent;
  if (toN === 1) return "#a78bfa";
  if (toN === 2) {
    if (fromN === 3) return "#ef4444";
    if (fromN === 4) return "#06b6d4";
    return "#8b5cf6";
  }
  if (toN === 3) return warning;
  return accent;
};
var EnergyLevelDiagram = ({
  levels = DEFAULT_HYDROGEN_LEVELS,
  transitions = DEFAULT_TRANSITIONS,
  useVisualSpacing = true,
  halo = true,
  width = 920,
  height = 640,
  ariaLabel = "Bohr atomic energy levels and photon transition diagram",
  style
}) => {
  const theme = useVideoTheme26();
  const frame = useSafeFrame25();
  const { fps } = useSafeVideoConfig25();
  const sortedLevels = [...levels].sort((a, b) => a.n - b.n);
  const minEnergy = Math.min(...sortedLevels.map((l) => l.energyEv), -13.6);
  const topY = 92;
  const bottomY = height - 68;
  const spanY = bottomY - topY;
  const maxN = Math.max(...sortedLevels.map((l) => l.n), 2);
  const lineLeft = 175;
  const lineRight = width - 210;
  const lineW = lineRight - lineLeft;
  const getY = (level) => {
    if (useVisualSpacing) {
      const norm = Math.max(0, Math.min(1, (level.n - 1) / Math.max(1, maxN - 1)));
      const visualNorm = Math.pow(norm, 0.72);
      return bottomY - visualNorm * (spanY - 38);
    }
    const eNorm = (level.energyEv - minEnergy) / Math.max(0.1, 0 - minEnergy);
    return bottomY - eNorm * spanY;
  };
  const levelMap = /* @__PURE__ */ new Map();
  sortedLevels.forEach((lvl) => {
    levelMap.set(lvl.n, { y: getY(lvl), item: lvl });
  });
  const ionizationY = topY - 34;
  return /* @__PURE__ */ jsxs26(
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
        /* @__PURE__ */ jsx26(
          "line",
          {
            x1: lineLeft,
            y1: ionizationY,
            x2: lineRight,
            y2: ionizationY,
            stroke: theme.colors.textMuted,
            strokeWidth: 1.8,
            strokeDasharray: "7 6"
          }
        ),
        /* @__PURE__ */ jsx26(
          SvgLatex26,
          {
            latex: "n = \\infty",
            x: lineLeft - 68,
            y: ionizationY,
            fontSize: 18,
            color: theme.colors.textMuted,
            halo
          }
        ),
        /* @__PURE__ */ jsx26(
          SvgLatex26,
          {
            latex: "0\\;\\text{eV}",
            x: lineRight + 82,
            y: ionizationY,
            fontSize: 18,
            color: theme.colors.textMuted,
            halo
          }
        ),
        sortedLevels.map((lvl) => {
          const yPos = getY(lvl);
          const shell = lvl.label ? `${lvl.label}\\,(n=${lvl.n})` : `n=${lvl.n}`;
          return /* @__PURE__ */ jsxs26("g", { children: [
            /* @__PURE__ */ jsx26(
              "line",
              {
                x1: lineLeft,
                y1: yPos,
                x2: lineRight,
                y2: yPos,
                stroke: lvl.n === 1 ? theme.colors.textPrimary : theme.colors.textSecondary,
                strokeWidth: lvl.n === 1 ? 3.2 : 2.2
              }
            ),
            /* @__PURE__ */ jsx26(
              SvgLatex26,
              {
                latex: shell,
                x: lineLeft - 78,
                y: yPos,
                fontSize: 19,
                color: theme.colors.textPrimary,
                halo
              }
            ),
            /* @__PURE__ */ jsx26(
              SvgLatex26,
              {
                latex: `${lvl.energyEv.toFixed(2)}\\;\\text{eV}`,
                x: lineRight + 86,
                y: yPos,
                fontSize: 19,
                color: theme.colors.textSecondary,
                halo
              }
            )
          ] }, `lvl-${lvl.n}`);
        }),
        transitions.map((tr, idx) => {
          const fromEntry = levelMap.get(tr.fromN);
          const toEntry = levelMap.get(tr.toN);
          if (!fromEntry || !toEntry) return null;
          const y1 = fromEntry.y;
          const y2 = toEntry.y;
          const tDelay = tr.delayFrames ?? idx * 12;
          const localT = Math.max(0, frame - tDelay) / fps;
          const progress = Math.max(0.08, Math.min(1, localT / 0.65));
          const xPos = lineLeft + (idx + 1) / (transitions.length + 1) * (lineW - 90) + 25;
          const curY2 = y1 + (y2 - y1) * progress;
          const color = tr.color ?? defaultTransitionColor(tr.fromN, tr.toN, theme.colors.accent, theme.colors.warning);
          const isEmission = tr.toN < tr.fromN;
          const arrowDir = curY2 >= y1 ? 1 : -1;
          const head = 10;
          const midY = (y1 + y2) / 2;
          const photonProg = Math.max(0, Math.min(1, (localT - 0.3) / 0.7));
          const waveLen = 78 * photonProg;
          const waveAmp = 7.5;
          const wavePoints = [];
          if (tr.showPhoton !== false && waveLen > 8) {
            const steps = 28;
            for (let s = 0; s <= steps; s++) {
              const u = s / steps;
              const wx = xPos + 8 + u * waveLen;
              const wy = midY + Math.sin(u * Math.PI * 5 - localT * 12) * waveAmp;
              wavePoints.push(`${wx.toFixed(1)},${wy.toFixed(1)}`);
            }
          }
          const waveEndX = xPos + 8 + waveLen;
          return /* @__PURE__ */ jsxs26("g", { children: [
            /* @__PURE__ */ jsx26(
              "line",
              {
                x1: xPos,
                y1,
                x2: xPos,
                y2: curY2,
                stroke: color,
                strokeWidth: 3.4,
                strokeLinecap: "round"
              }
            ),
            /* @__PURE__ */ jsx26(
              "polygon",
              {
                points: `${xPos},${curY2} ${xPos - 6.5},${curY2 - arrowDir * head} ${xPos + 6.5},${curY2 - arrowDir * head}`,
                fill: color
              }
            ),
            tr.label && /* @__PURE__ */ jsx26(
              SvgLatex26,
              {
                latex: tr.label,
                x: xPos,
                y: isEmission ? y1 - 20 : y1 + 22,
                fontSize: 19,
                color,
                halo
              }
            ),
            tr.showPhoton !== false && wavePoints.length > 2 && /* @__PURE__ */ jsxs26("g", { children: [
              /* @__PURE__ */ jsx26(
                "polyline",
                {
                  points: wavePoints.join(" "),
                  fill: "none",
                  stroke: color,
                  strokeWidth: 2.4,
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                }
              ),
              /* @__PURE__ */ jsx26(
                "polygon",
                {
                  points: `${waveEndX + 8},${midY} ${waveEndX - 2},${midY - 5.5} ${waveEndX - 2},${midY + 5.5}`,
                  fill: color
                }
              ),
              photonProg > 0.55 && /* @__PURE__ */ jsx26(
                SvgLatex26,
                {
                  latex: "\\varepsilon=hf",
                  x: waveEndX + 38,
                  y: midY - 2,
                  fontSize: 16,
                  color,
                  halo
                }
              )
            ] })
          ] }, tr.id ?? `tr-${idx}`);
        })
      ]
    }
  );
};

// src/libs/physics/NuclearDecayView.tsx
import { useMemo as useMemo13 } from "react";
import { random as random2 } from "remotion";
import { SvgLatex as SvgLatex27, useSafeFrame as useSafeFrame26, useSafeVideoConfig as useSafeVideoConfig26, useVideoTheme as useVideoTheme27 } from "@lib/core";
import { jsx as jsx27, jsxs as jsxs27 } from "react/jsx-runtime";
var NuclearDecayView = ({
  rows = 8,
  cols = 12,
  halfLifeSec = 2.2,
  seed = "nuclear-decay",
  parentLabel = "\\text{M\u1EB9 } (N)",
  daughterLabel = "\\text{Con } (N_c)",
  showCurve = true,
  halo = true,
  delayFrames = 0,
  width = 1040,
  height = 620,
  ariaLabel = "Radioactive nuclear decay lattice and exponential curve",
  style
}) => {
  const theme = useVideoTheme27();
  const frame = useSafeFrame26();
  const { fps } = useSafeVideoConfig26();
  const safeRows = Math.max(2, Math.min(14, Math.round(rows)));
  const safeCols = Math.max(2, Math.min(18, Math.round(cols)));
  const N0 = safeRows * safeCols;
  const T = Math.max(0.4, halfLifeSec);
  const t = Math.max(0, frame - delayFrames) / fps;
  const decayTimes = useMemo13(() => {
    const arr = [];
    for (let i = 0; i < N0; i++) {
      const u = 0.015 + 0.98 * random2(`${seed}-decay-${i}`);
      arr.push(-T * Math.log2(u));
    }
    return arr;
  }, [N0, T, seed]);
  let remainingCount = 0;
  for (let i = 0; i < N0; i++) {
    if (t < decayTimes[i]) remainingCount++;
  }
  const decayedCount = N0 - remainingCount;
  const theoreticalRemaining = N0 * Math.pow(2, -t / T);
  const gridLeft = 58;
  const gridTop = 106;
  const gridW = showCurve ? 430 : width - 120;
  const gridH = 380;
  const cellW = gridW / safeCols;
  const cellH = gridH / safeRows;
  const nucR = Math.max(6, Math.min(15, Math.min(cellW, cellH) * 0.34));
  const plotLeft = 575;
  const plotTop = 108;
  const plotW = width - plotLeft - 52;
  const plotH = 372;
  const maxRatio = 3.2;
  const ratioNow = Math.min(maxRatio, t / T);
  const curvePts = [];
  const fillPts = [];
  const curveSteps = 64;
  for (let i = 0; i <= curveSteps; i++) {
    const tr = maxRatio * i / curveSteps;
    const nFrac = Math.pow(2, -tr);
    const x = plotLeft + tr / maxRatio * plotW;
    const y = plotTop + (1 - nFrac) * plotH;
    curvePts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    if (tr <= ratioNow) {
      fillPts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
  }
  const curPlotX = plotLeft + ratioNow / maxRatio * plotW;
  const curTheoryY = plotTop + (1 - Math.pow(2, -ratioNow)) * plotH;
  const curSampleY = plotTop + (1 - remainingCount / N0) * plotH;
  if (fillPts.length === 0) {
    fillPts.push(`${plotLeft.toFixed(1)},${plotTop.toFixed(1)}`);
  }
  const areaPath = `M ${plotLeft.toFixed(1)} ${(plotTop + plotH).toFixed(1)} L ${fillPts.map((p) => p.replace(",", " ")).join(" L ")} L ${curPlotX.toFixed(1)} ${curTheoryY.toFixed(1)} L ${curPlotX.toFixed(1)} ${(plotTop + plotH).toFixed(1)} Z`;
  return /* @__PURE__ */ jsxs27(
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
        /* @__PURE__ */ jsxs27("g", { transform: "translate(52, 22)", children: [
          /* @__PURE__ */ jsx27(
            "rect",
            {
              x: 0,
              y: 0,
              width: width - 104,
              height: 58,
              rx: 12,
              fill: theme.colors.surfaceOverlay,
              stroke: theme.colors.border,
              strokeWidth: 1.8
            }
          ),
          /* @__PURE__ */ jsx27(
            SvgLatex27,
            {
              latex: `t = ${t.toFixed(2)}\\,\\text{s} = ${(t / T).toFixed(2)}T`,
              x: 145,
              y: 29,
              fontSize: 21,
              color: theme.colors.textPrimary
            }
          ),
          /* @__PURE__ */ jsx27(
            SvgLatex27,
            {
              latex: `${parentLabel}:\\; ${remainingCount}/${N0}`,
              x: (width - 104) * 0.5,
              y: 29,
              fontSize: 21,
              color: theme.colors.accent
            }
          ),
          /* @__PURE__ */ jsx27(
            SvgLatex27,
            {
              latex: `${daughterLabel}:\\; ${decayedCount}`,
              x: width - 255,
              y: 29,
              fontSize: 21,
              color: theme.colors.warning
            }
          )
        ] }),
        /* @__PURE__ */ jsx27(
          "rect",
          {
            x: gridLeft - 14,
            y: gridTop - 12,
            width: gridW + 28,
            height: gridH + 24,
            rx: 14,
            fill: theme.colors.surfaceElevated,
            fillOpacity: 0.55,
            stroke: theme.colors.borderSubtle,
            strokeWidth: 1.8
          }
        ),
        decayTimes.map((tDec, idx) => {
          const r = Math.floor(idx / safeCols);
          const c = idx % safeCols;
          const cx = gridLeft + (c + 0.5) * cellW;
          const cy = gridTop + (r + 0.5) * cellH;
          const decayed = t >= tDec;
          const justDecayed = decayed && t - tDec < 0.25;
          return /* @__PURE__ */ jsxs27("g", { children: [
            justDecayed && /* @__PURE__ */ jsx27(
              "circle",
              {
                cx,
                cy,
                r: nucR + 6,
                fill: "none",
                stroke: theme.colors.warning,
                strokeWidth: 2.2,
                strokeOpacity: Math.max(0, 1 - (t - tDec) / 0.25)
              }
            ),
            /* @__PURE__ */ jsx27(
              "circle",
              {
                cx,
                cy,
                r: nucR,
                fill: decayed ? theme.colors.warning : theme.colors.accent,
                fillOpacity: decayed ? 0.85 : 0.95,
                stroke: theme.colors.background,
                strokeWidth: 1.5
              }
            )
          ] }, `nuc-${idx}`);
        }),
        /* @__PURE__ */ jsxs27("g", { transform: `translate(${gridLeft + 10}, ${gridTop + gridH + 46})`, children: [
          /* @__PURE__ */ jsx27("circle", { cx: 12, cy: 0, r: 9, fill: theme.colors.accent }),
          /* @__PURE__ */ jsx27(
            SvgLatex27,
            {
              latex: parentLabel,
              x: 90,
              y: 0,
              fontSize: 19,
              color: theme.colors.accent,
              halo
            }
          ),
          /* @__PURE__ */ jsx27("circle", { cx: 230, cy: 0, r: 9, fill: theme.colors.warning }),
          /* @__PURE__ */ jsx27(
            SvgLatex27,
            {
              latex: daughterLabel,
              x: 312,
              y: 0,
              fontSize: 19,
              color: theme.colors.warning,
              halo
            }
          )
        ] }),
        showCurve && /* @__PURE__ */ jsxs27("g", { children: [
          [1, 2, 3].map((k) => {
            const gx = plotLeft + k / maxRatio * plotW;
            const gy = plotTop + (1 - Math.pow(2, -k)) * plotH;
            return /* @__PURE__ */ jsxs27("g", { children: [
              /* @__PURE__ */ jsx27(
                "line",
                {
                  x1: gx,
                  y1: plotTop,
                  x2: gx,
                  y2: plotTop + plotH,
                  stroke: theme.colors.borderSubtle,
                  strokeWidth: 1.4,
                  strokeDasharray: "5 5"
                }
              ),
              /* @__PURE__ */ jsx27(
                "line",
                {
                  x1: plotLeft,
                  y1: gy,
                  x2: gx,
                  y2: gy,
                  stroke: theme.colors.borderSubtle,
                  strokeWidth: 1.4,
                  strokeDasharray: "5 5"
                }
              ),
              /* @__PURE__ */ jsx27(
                SvgLatex27,
                {
                  latex: k === 1 ? "T" : `${k}T`,
                  x: gx,
                  y: plotTop + plotH + 26,
                  fontSize: 18,
                  color: theme.colors.textMuted,
                  halo
                }
              ),
              /* @__PURE__ */ jsx27(
                SvgLatex27,
                {
                  latex: `\\frac{N_0}{${Math.pow(2, k)}}`,
                  x: plotLeft - 32,
                  y: gy,
                  fontSize: 17,
                  color: theme.colors.textMuted,
                  halo
                }
              )
            ] }, `hl-${k}`);
          }),
          /* @__PURE__ */ jsx27("path", { d: areaPath, fill: theme.colors.accent, fillOpacity: 0.14 }),
          /* @__PURE__ */ jsx27(
            "line",
            {
              x1: plotLeft,
              y1: plotTop + plotH,
              x2: plotLeft + plotW + 18,
              y2: plotTop + plotH,
              stroke: theme.colors.axis,
              strokeWidth: 2.5
            }
          ),
          /* @__PURE__ */ jsx27(
            "line",
            {
              x1: plotLeft,
              y1: plotTop + plotH,
              x2: plotLeft,
              y2: plotTop - 22,
              stroke: theme.colors.axis,
              strokeWidth: 2.5
            }
          ),
          /* @__PURE__ */ jsx27(
            SvgLatex27,
            {
              latex: "N_0",
              x: plotLeft - 28,
              y: plotTop,
              fontSize: 19,
              color: theme.colors.textPrimary,
              halo
            }
          ),
          /* @__PURE__ */ jsx27(
            SvgLatex27,
            {
              latex: "t",
              x: plotLeft + plotW + 24,
              y: plotTop + plotH + 4,
              fontSize: 20,
              color: theme.colors.textPrimary,
              halo
            }
          ),
          /* @__PURE__ */ jsx27(
            "polyline",
            {
              points: curvePts.join(" "),
              fill: "none",
              stroke: theme.colors.accent,
              strokeWidth: 3.4,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ jsx27(
            "line",
            {
              x1: curPlotX,
              y1: plotTop,
              x2: curPlotX,
              y2: plotTop + plotH,
              stroke: theme.colors.danger,
              strokeWidth: 1.8,
              strokeDasharray: "4 4"
            }
          ),
          /* @__PURE__ */ jsx27(
            "circle",
            {
              cx: curPlotX,
              cy: curTheoryY,
              r: 7,
              fill: theme.colors.accent,
              stroke: theme.colors.textPrimary,
              strokeWidth: 2
            }
          ),
          /* @__PURE__ */ jsx27(
            "circle",
            {
              cx: curPlotX,
              cy: curSampleY,
              r: 5.5,
              fill: theme.colors.success,
              stroke: theme.colors.background,
              strokeWidth: 1.5
            }
          ),
          /* @__PURE__ */ jsx27(
            SvgLatex27,
            {
              latex: `N(t)=N_0\\,2^{-t/T}\\approx ${theoreticalRemaining.toFixed(1)}`,
              x: plotLeft + plotW * 0.58,
              y: plotTop + 26,
              fontSize: 20,
              color: theme.colors.accent,
              halo
            }
          )
        ] })
      ]
    }
  );
};
export {
  CircularMotionRig,
  CollisionTrack,
  ElectricCircuit,
  ElectromagneticInduction,
  EnergyBarGauge,
  EnergyLevelDiagram,
  FieldLines2D,
  ForceVector,
  GasPistonChamber,
  InclinedPlaneRig,
  KeplerOrbit,
  NuclearDecayView,
  PendulumRig,
  PhasorDiagram,
  PhysicsContext,
  PhysicsStage,
  PulleySystem,
  RayOpticsBench,
  RigidBodyPivot,
  RlcPhasor,
  SpringOscillator,
  StandingWave,
  ThermoCycleDiagram,
  TrajectoryMotion,
  VectorSumDiagram,
  WaveInterference2D,
  WaveVisualizer,
  YoungSlitPattern,
  usePhysicsStage
};
//# sourceMappingURL=index.js.map
