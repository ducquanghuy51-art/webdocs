// src/libs/chemistry/MoleculeDiagram.tsx
import { interpolate, spring } from "remotion";
import { SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme } from "@lib/core";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
var MoleculeDiagram = ({
  atoms,
  bonds,
  aromaticRings,
  curvedArrows,
  width = 900,
  height = 600,
  atomRadius = 30,
  bondColor,
  backgroundColor,
  delayFrames = 0,
  staggerFrames = 4,
  ariaLabel = "2D molecular structure diagram",
  style
}) => {
  const theme = useVideoTheme();
  const resolvedBondColor = bondColor ?? theme.colors.textSecondary;
  const resolvedBgColor = backgroundColor ?? theme.colors.background;
  const frame = useSafeFrame();
  const { fps } = useSafeVideoConfig();
  const atomMap = /* @__PURE__ */ new Map();
  let cxSum = 0;
  let cySum = 0;
  for (const atom of atoms) {
    atomMap.set(atom.id, atom);
    cxSum += atom.x;
    cySum += atom.y;
  }
  const molCx = atoms.length > 0 ? cxSum / atoms.length : width / 2;
  const molCy = atoms.length > 0 ? cySum / atoms.length : height / 2;
  const resolveEndpoint = (ep) => {
    if (Array.isArray(ep)) return ep;
    const found = atomMap.get(ep);
    return found ? [found.x, found.y] : null;
  };
  return /* @__PURE__ */ jsxs(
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
        aromaticRings?.map((ring, rIdx) => {
          const pts = ring.atomIds.map((id) => atomMap.get(id)).filter((a) => Boolean(a));
          if (pts.length < 3) return null;
          const rcx = pts.reduce((acc, p) => acc + p.x, 0) / pts.length;
          const rcy = pts.reduce((acc, p) => acc + p.y, 0) / pts.length;
          const avgR = pts.reduce((acc, p) => acc + Math.hypot(p.x - rcx, p.y - rcy), 0) / pts.length;
          const circleR = ring.radius ?? avgR * 0.56;
          const ringProg = interpolate(frame - (delayFrames + rIdx * 6), [0, 18], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          });
          return /* @__PURE__ */ jsx(
            "circle",
            {
              cx: rcx,
              cy: rcy,
              r: circleR,
              fill: "none",
              stroke: resolvedBondColor,
              strokeWidth: 2.8,
              strokeDasharray: "6 4",
              opacity: ringProg
            },
            `arom-${rIdx}`
          );
        }),
        bonds.map((bond, idx) => {
          const a = atomMap.get(bond.from);
          const b = atomMap.get(bond.to);
          if (!a || !b) {
            return null;
          }
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const len = Math.hypot(dx, dy) || 1;
          const ux = dx / len;
          const uy = dy / len;
          const nx = -dy / len;
          const ny = dx / len;
          const order = bond.order ?? 1;
          const stereo = bond.stereo ?? "none";
          const kind = bond.kind ?? "covalent";
          const bondState = bond.state ?? "intact";
          const bondProgress = interpolate(
            frame - (delayFrames + idx * staggerFrames),
            [0, 14],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );
          const ex = a.x + dx * bondProgress;
          const ey = a.y + dy * bondProgress;
          const strokeCol = bondState === "breaking" ? theme.colors.danger : bondState === "forming" ? theme.colors.success : kind === "hbond" ? theme.colors.accent : resolvedBondColor;
          if (stereo === "wedge") {
            const halfBase = 9 * bondProgress;
            return /* @__PURE__ */ jsx(
              "polygon",
              {
                points: `${a.x.toFixed(1)},${a.y.toFixed(1)} ${(ex + nx * halfBase).toFixed(1)},${(ey + ny * halfBase).toFixed(1)} ${(ex - nx * halfBase).toFixed(1)},${(ey - ny * halfBase).toFixed(1)}`,
                fill: strokeCol,
                opacity: bondProgress > 0 ? 0.92 : 0
              },
              `bond-${bond.from}-${bond.to}-${idx}`
            );
          }
          if (stereo === "dash") {
            const rungs = 6;
            return /* @__PURE__ */ jsx("g", { opacity: bondProgress > 0 ? 1 : 0, children: Array.from({ length: rungs }, (_, rIdx) => {
              const frac = (rIdx + 1) / (rungs + 1);
              if (frac > bondProgress) return null;
              const px = a.x + dx * frac;
              const py = a.y + dy * frac;
              const halfRung = 2 + frac * 7.5;
              return /* @__PURE__ */ jsx(
                "line",
                {
                  x1: px - nx * halfRung,
                  y1: py - ny * halfRung,
                  x2: px + nx * halfRung,
                  y2: py + ny * halfRung,
                  stroke: strokeCol,
                  strokeWidth: 2.8,
                  strokeLinecap: "round"
                },
                `rung-${rIdx}`
              );
            }) }, `bond-${bond.from}-${bond.to}-${idx}`);
          }
          if (kind === "coordinate") {
            const trimEnd = b.skeletalCarbon ? 4 : Math.min(len * 0.35, atomRadius + 6);
            const ax2 = a.x + (dx - ux * trimEnd) * bondProgress;
            const ay2 = a.y + (dy - uy * trimEnd) * bondProgress;
            const ang = Math.atan2(dy, dx);
            const head = 11;
            return /* @__PURE__ */ jsxs("g", { opacity: bondProgress > 0 ? 1 : 0, children: [
              /* @__PURE__ */ jsx(
                "line",
                {
                  x1: a.x,
                  y1: a.y,
                  x2: ax2,
                  y2: ay2,
                  stroke: strokeCol,
                  strokeWidth: 3.2,
                  strokeLinecap: "round"
                }
              ),
              bondProgress > 0.6 && /* @__PURE__ */ jsx(
                "polygon",
                {
                  points: `${ax2},${ay2} ${ax2 - head * Math.cos(ang - Math.PI / 6)},${ay2 - head * Math.sin(ang - Math.PI / 6)} ${ax2 - head * Math.cos(ang + Math.PI / 6)},${ay2 - head * Math.sin(ang + Math.PI / 6)}`,
                  fill: strokeCol
                }
              )
            ] }, `bond-${bond.from}-${bond.to}-${idx}`);
          }
          const offsets = order === 1 ? [0] : order === 2 ? [-6, 6] : [-9, 0, 9];
          const dashArr = kind === "hbond" ? "4 6" : bondState !== "intact" ? "7 5" : void 0;
          return /* @__PURE__ */ jsxs("g", { opacity: bondProgress > 0 ? 1 : 0, children: [
            offsets.map((off, oIdx) => /* @__PURE__ */ jsx(
              "line",
              {
                x1: a.x + nx * off,
                y1: a.y + ny * off,
                x2: ex + nx * off,
                y2: ey + ny * off,
                stroke: strokeCol,
                strokeWidth: kind === "hbond" ? 2.6 : 3.5,
                strokeDasharray: dashArr,
                strokeLinecap: "round"
              },
              `bline-${oIdx}`
            )),
            bondState === "breaking" && bondProgress > 0.5 && /* @__PURE__ */ jsxs("g", { transform: `translate(${(a.x + b.x) / 2}, ${(a.y + b.y) / 2})`, children: [
              /* @__PURE__ */ jsx("line", { x1: -7, y1: -7, x2: 7, y2: 7, stroke: theme.colors.danger, strokeWidth: 2.5 }),
              /* @__PURE__ */ jsx("line", { x1: 7, y1: -7, x2: -7, y2: 7, stroke: theme.colors.danger, strokeWidth: 2.5 })
            ] })
          ] }, `bond-${bond.from}-${bond.to}-${idx}`);
        }),
        atoms.map((atom, idx) => {
          const localFrame = Math.max(0, frame - (delayFrames + idx * staggerFrames));
          const scale = spring({
            frame: localFrame,
            fps,
            config: { damping: 16, stiffness: 150 }
          });
          const highlightPulse = atom.highlight ? 1 + 0.08 * Math.sin(localFrame / fps * 4) : 1;
          const atomColor = atom.color ?? theme.colors.textPrimary;
          const odx = atom.x - molCx;
          const ody = atom.y - molCy;
          const olen = Math.hypot(odx, ody);
          const outAngle = olen > 2 ? Math.atan2(ody, odx) : -Math.PI / 2;
          return /* @__PURE__ */ jsxs(
            "g",
            {
              transform: `translate(${atom.x}, ${atom.y}) scale(${(scale * highlightPulse).toFixed(3)})`,
              children: [
                atom.highlight && /* @__PURE__ */ jsx(
                  "circle",
                  {
                    cx: 0,
                    cy: 0,
                    r: atom.skeletalCarbon ? 14 : atomRadius + 10,
                    fill: theme.colors.accentSoft,
                    stroke: theme.colors.accent,
                    strokeWidth: 2.5
                  }
                ),
                !atom.skeletalCarbon ? /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx("circle", { cx: 0, cy: 0, r: atomRadius, fill: resolvedBgColor }),
                  /* @__PURE__ */ jsx(
                    SvgLatex,
                    {
                      latex: atom.rawLatex ? atom.symbol : `\\text{${atom.symbol}}`,
                      x: 0,
                      y: 0,
                      fontSize: 28,
                      color: atomColor,
                      anchor: "center",
                      boxWidth: atomRadius * 2.4,
                      boxHeight: atomRadius * 2
                    }
                  )
                ] }) : /* @__PURE__ */ jsx("circle", { cx: 0, cy: 0, r: 4, fill: resolvedBondColor }),
                atom.lonePairs && atom.lonePairs > 0 && Array.from({ length: Math.min(3, atom.lonePairs) }, (_, lpIdx) => {
                  const spread = atom.lonePairs === 1 ? 0 : (lpIdx - (atom.lonePairs - 1) / 2) * 0.9;
                  const ang = outAngle + spread;
                  const pr = (atom.skeletalCarbon ? 10 : atomRadius) + 8;
                  const pcx = pr * Math.cos(ang);
                  const pcy = pr * Math.sin(ang);
                  const tx = -Math.sin(ang) * 4.5;
                  const ty = Math.cos(ang) * 4.5;
                  return /* @__PURE__ */ jsxs("g", { children: [
                    /* @__PURE__ */ jsx("circle", { cx: pcx - tx, cy: pcy - ty, r: 2.8, fill: theme.colors.warning }),
                    /* @__PURE__ */ jsx("circle", { cx: pcx + tx, cy: pcy + ty, r: 2.8, fill: theme.colors.warning })
                  ] }, `lp-${lpIdx}`);
                }),
                atom.formalCharge && /* @__PURE__ */ jsx(
                  SvgLatex,
                  {
                    latex: atom.formalCharge,
                    x: Math.cos(outAngle - 0.55) * (atomRadius + 14),
                    y: Math.sin(outAngle - 0.55) * (atomRadius + 14),
                    fontSize: 18,
                    color: atom.formalCharge.includes("-") ? theme.colors.danger : theme.colors.accent,
                    halo: true
                  }
                )
              ]
            },
            atom.id
          );
        }),
        curvedArrows?.map((ca, idx) => {
          const p1 = resolveEndpoint(ca.from);
          const p2 = resolveEndpoint(ca.to);
          if (!p1 || !p2) return null;
          const caDelay = ca.delayFrames ?? delayFrames + atoms.length * staggerFrames + idx * 10;
          const prog = interpolate(frame - caDelay, [0, 18], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          });
          if (prog <= 0.02) return null;
          const mx = (p1[0] + p2[0]) / 2;
          const my = (p1[1] + p2[1]) / 2;
          const dx = p2[0] - p1[0];
          const dy = p2[1] - p1[1];
          const len = Math.hypot(dx, dy) || 1;
          const nx = -dy / len;
          const ny = dx / len;
          const bend = ca.bendPx ?? -48;
          const cpx = mx + nx * bend;
          const cpy = my + ny * bend;
          const u = prog;
          const tipX = (1 - u) * (1 - u) * p1[0] + 2 * (1 - u) * u * cpx + u * u * p2[0];
          const tipY = (1 - u) * (1 - u) * p1[1] + 2 * (1 - u) * u * cpy + u * u * p2[1];
          const dtx = 2 * (1 - u) * (cpx - p1[0]) + 2 * u * (p2[0] - cpx);
          const dty = 2 * (1 - u) * (cpy - p1[1]) + 2 * u * (p2[1] - cpy);
          const ang = Math.atan2(dty, dtx);
          const col = ca.color ?? theme.colors.warning;
          const head = 11;
          const segs = 20;
          const pts = [];
          for (let s = 0; s <= segs; s++) {
            const ts = u * s / segs;
            const sx = (1 - ts) * (1 - ts) * p1[0] + 2 * (1 - ts) * ts * cpx + ts * ts * p2[0];
            const sy = (1 - ts) * (1 - ts) * p1[1] + 2 * (1 - ts) * ts * cpy + ts * ts * p2[1];
            pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
          }
          const isRadical = ca.electrons === 1;
          return /* @__PURE__ */ jsxs("g", { children: [
            /* @__PURE__ */ jsx(
              "polyline",
              {
                points: pts.join(" "),
                fill: "none",
                stroke: col,
                strokeWidth: 3,
                strokeLinecap: "round"
              }
            ),
            isRadical ? /* @__PURE__ */ jsx(
              "polygon",
              {
                points: `${tipX},${tipY} ${tipX - head * Math.cos(ang - Math.PI / 5)},${tipY - head * Math.sin(ang - Math.PI / 5)} ${tipX - head * 0.45 * Math.cos(ang)},${tipY - head * 0.45 * Math.sin(ang)}`,
                fill: col
              }
            ) : /* @__PURE__ */ jsx(
              "polygon",
              {
                points: `${tipX},${tipY} ${tipX - head * Math.cos(ang - Math.PI / 6)},${tipY - head * Math.sin(ang - Math.PI / 6)} ${tipX - head * Math.cos(ang + Math.PI / 6)},${tipY - head * Math.sin(ang + Math.PI / 6)}`,
                fill: col
              }
            )
          ] }, ca.id ?? `ca-${idx}`);
        })
      ]
    }
  );
};

// src/libs/chemistry/BohrAtom.tsx
import { interpolate as interpolate2, spring as spring2 } from "remotion";
import { SvgLatex as SvgLatex2, useSafeFrame as useSafeFrame2, useSafeVideoConfig as useSafeVideoConfig2, useVideoTheme as useVideoTheme2 } from "@lib/core";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
var BohrAtom = ({
  symbol,
  protons,
  shells,
  angularSpeed = 0.85,
  size = 640,
  nucleusColor,
  electronColor,
  delayFrames = 0,
  highlightValenceShell = false,
  ionCharge = 0,
  electronTransition,
  style
}) => {
  const theme = useVideoTheme2();
  const resolvedNucleusColor = nucleusColor ?? theme.colors.accent;
  const resolvedElectronColor = electronColor ?? theme.colors.warning;
  const frame = useSafeFrame2();
  const { fps } = useSafeVideoConfig2();
  const localFrame = Math.max(0, frame - delayFrames);
  const t = localFrame / fps;
  const cx = size / 2;
  const cy = size / 2;
  const nucleusRadius = Math.max(36, size * 0.085);
  const maxShellRadius = size * 0.43;
  const shellStep = shells.length > 0 ? (maxShellRadius - nucleusRadius - 24) / shells.length : 0;
  const enterScale = spring2({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 120 }
  });
  const getShellRadius = (idxZeroBased) => nucleusRadius + 24 + (idxZeroBased + 1) * shellStep;
  const ionProgress = ionCharge !== 0 ? interpolate2(localFrame, [15, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : 0;
  const chargeAbs = Math.abs(Math.round(ionCharge));
  const chargeSign = ionCharge > 0 ? "+" : "-";
  const showIonBadge = ionCharge !== 0 && ionProgress > 0.45;
  const nucleusSymbolLatex = showIonBadge ? `\\text{${symbol}}^{${chargeAbs > 1 ? chargeAbs : ""}${chargeSign}}` : `\\text{${symbol}}`;
  return /* @__PURE__ */ jsx2(
    "svg",
    {
      width: size,
      height: size,
      viewBox: `0 0 ${size} ${size}`,
      "aria-label": `Bohr model of ${symbol}`,
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        fontFamily: theme.typography.fontFamily,
        ...style
      },
      children: /* @__PURE__ */ jsxs2("g", { transform: `translate(${cx}, ${cy}) scale(${enterScale.toFixed(3)})`, children: [
        shells.map((electronCount, sIdx) => {
          const r = getShellRadius(sIdx);
          const isValence = highlightValenceShell && sIdx === shells.length - 1;
          const speed = angularSpeed / (1 + sIdx * 0.35);
          const direction = sIdx % 2 === 0 ? 1 : -1;
          const electrons = [];
          for (let eIdx = 0; eIdx < electronCount; eIdx++) {
            const baseAngle = 2 * Math.PI * eIdx / Math.max(1, electronCount);
            const angle = baseAngle + direction * speed * t;
            const isEjectedOuter = ionCharge > 0 && sIdx === shells.length - 1 && eIdx < Math.min(electronCount, Math.round(ionCharge));
            const radialBoost = isEjectedOuter ? ionProgress * (size * 0.16) : 0;
            const eRadius = r + radialBoost;
            const ex = eRadius * Math.cos(angle);
            const ey = eRadius * Math.sin(angle);
            const eOpacity = isEjectedOuter ? Math.max(0.22, 1 - ionProgress * 0.75) : 1;
            electrons.push(
              /* @__PURE__ */ jsxs2("g", { opacity: eOpacity, children: [
                /* @__PURE__ */ jsx2(
                  "circle",
                  {
                    cx: ex,
                    cy: ey,
                    r: isValence ? 10.5 : 9,
                    fill: isValence ? theme.colors.accent : resolvedElectronColor
                  }
                ),
                /* @__PURE__ */ jsx2(
                  "circle",
                  {
                    cx: ex,
                    cy: ey,
                    r: isValence ? 16 : 14,
                    fill: "none",
                    stroke: isValence ? theme.colors.accent : resolvedElectronColor,
                    opacity: isValence ? 0.55 : 0.35,
                    strokeWidth: 2
                  }
                )
              ] }, `e-${sIdx}-${eIdx}`)
            );
          }
          return /* @__PURE__ */ jsxs2("g", { children: [
            /* @__PURE__ */ jsx2(
              "circle",
              {
                cx: 0,
                cy: 0,
                r,
                fill: "none",
                stroke: isValence ? theme.colors.accent : theme.colors.border,
                strokeWidth: isValence ? 2.8 : 2,
                strokeDasharray: isValence ? void 0 : "6 6",
                strokeOpacity: isValence ? 0.85 : 1
              }
            ),
            electrons
          ] }, `shell-${sIdx}`);
        }),
        ionCharge < 0 && shells.length > 0 && Array.from({ length: Math.min(3, Math.abs(Math.round(ionCharge))) }, (_, k) => {
          const targetR = getShellRadius(shells.length - 1);
          const rNow = targetR + (1 - ionProgress) * (size * 0.17);
          const ang = -Math.PI / 4 + k * 0.45 + 0.5 * t;
          return /* @__PURE__ */ jsxs2("g", { opacity: 0.35 + 0.65 * ionProgress, children: [
            /* @__PURE__ */ jsx2("circle", { cx: rNow * Math.cos(ang), cy: rNow * Math.sin(ang), r: 10, fill: theme.colors.success }),
            /* @__PURE__ */ jsx2(
              "circle",
              {
                cx: rNow * Math.cos(ang),
                cy: rNow * Math.sin(ang),
                r: 15,
                fill: "none",
                stroke: theme.colors.success,
                strokeWidth: 2
              }
            )
          ] }, `cap-${k}`);
        }),
        electronTransition && electronTransition.fromShell >= 1 && electronTransition.toShell >= 1 && electronTransition.fromShell <= shells.length && electronTransition.toShell <= shells.length && (() => {
          const rFrom = getShellRadius(electronTransition.fromShell - 1);
          const rTo = getShellRadius(electronTransition.toShell - 1);
          const tDelay = electronTransition.delayFrames ?? 18;
          const jumpProg = interpolate2(localFrame - tDelay, [0, 24], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          });
          const jAng = -Math.PI / 6;
          const rCur = rFrom + (rTo - rFrom) * jumpProg;
          const jx = rCur * Math.cos(jAng);
          const jy = rCur * Math.sin(jAng);
          const photonProg = interpolate2(localFrame - (tDelay + 14), [0, 28], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          });
          const wavePts = [];
          if (photonProg > 0.05) {
            const steps = 20;
            const startX = rTo * Math.cos(jAng) + 12;
            const startY = rTo * Math.sin(jAng) - 8;
            const len = 72 * photonProg;
            for (let s = 0; s <= steps; s++) {
              const u = s / steps;
              wavePts.push(
                `${(startX + u * len).toFixed(1)},${(startY + Math.sin(u * Math.PI * 4) * 6).toFixed(1)}`
              );
            }
          }
          return /* @__PURE__ */ jsxs2("g", { children: [
            /* @__PURE__ */ jsx2(
              "line",
              {
                x1: rFrom * Math.cos(jAng),
                y1: rFrom * Math.sin(jAng),
                x2: jx,
                y2: jy,
                stroke: theme.colors.danger,
                strokeWidth: 2.5,
                strokeDasharray: "4 4"
              }
            ),
            /* @__PURE__ */ jsx2("circle", { cx: jx, cy: jy, r: 10, fill: theme.colors.danger }),
            wavePts.length > 2 && /* @__PURE__ */ jsxs2("g", { children: [
              /* @__PURE__ */ jsx2(
                "polyline",
                {
                  points: wavePts.join(" "),
                  fill: "none",
                  stroke: theme.colors.danger,
                  strokeWidth: 2.4
                }
              ),
              photonProg > 0.6 && /* @__PURE__ */ jsx2(
                SvgLatex2,
                {
                  latex: "hf",
                  x: rTo * Math.cos(jAng) + 104,
                  y: rTo * Math.sin(jAng) - 10,
                  fontSize: 18,
                  color: theme.colors.danger,
                  halo: true
                }
              )
            ] })
          ] });
        })(),
        /* @__PURE__ */ jsx2("circle", { cx: 0, cy: 0, r: nucleusRadius, fill: resolvedNucleusColor }),
        /* @__PURE__ */ jsx2(
          SvgLatex2,
          {
            latex: nucleusSymbolLatex,
            x: 0,
            y: protons !== void 0 ? -10 : 0,
            fontSize: 30,
            color: theme.colors.textOnAccent,
            anchor: "center",
            boxWidth: nucleusRadius * 2.2,
            boxHeight: 40
          }
        ),
        protons !== void 0 && /* @__PURE__ */ jsx2(
          SvgLatex2,
          {
            latex: `${protons}p^+`,
            x: 0,
            y: 18,
            fontSize: 18,
            color: theme.colors.textOnAccent,
            anchor: "center",
            boxWidth: nucleusRadius * 2,
            boxHeight: 32
          }
        )
      ] })
    }
  );
};

// src/libs/chemistry/ReactionEquation.tsx
import React from "react";
import { spring as spring3 } from "remotion";
import { ClipWipe, Fade, Latex, useSafeFrame as useSafeFrame3, useSafeVideoConfig as useSafeVideoConfig3, useVideoTheme as useVideoTheme3 } from "@lib/core";
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
var ReactionEquation = ({
  reactants,
  products,
  conditionLatex,
  arrowType = "forward",
  enthalpyLatex,
  oxidationSteps,
  showBalancing = false,
  fontSize = 52,
  accentColor,
  delayFrames = 0,
  style
}) => {
  const theme = useVideoTheme3();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const frame = useSafeFrame3();
  const { fps } = useSafeVideoConfig3();
  const localFrame = Math.max(0, frame - delayFrames);
  const coeffScale = showBalancing ? spring3({
    frame: Math.max(0, localFrame - 24),
    fps,
    config: { damping: 14, stiffness: 150 }
  }) : 1;
  const isExothermic = Boolean(enthalpyLatex && enthalpyLatex.includes("-"));
  const rowStyle = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 20,
    fontFamily: theme.typography.fontFamily,
    ...style
  };
  const renderSpeciesList = (items, prefix) => items.map((item, idx) => /* @__PURE__ */ jsxs3(React.Fragment, { children: [
    idx > 0 && /* @__PURE__ */ jsx3(
      Latex,
      {
        latex: "+",
        fontSize: fontSize * 0.85,
        color: theme.colors.textMuted
      }
    ),
    /* @__PURE__ */ jsxs3(
      "span",
      {
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2
        },
        children: [
          item.oxidationNumber && /* @__PURE__ */ jsx3(Fade, { delayFrames: delayFrames + 8, inFrames: 12, children: /* @__PURE__ */ jsx3(
            Latex,
            {
              latex: item.oxidationNumber,
              fontSize: Math.round(fontSize * 0.46),
              color: theme.colors.warning
            }
          ) }),
          /* @__PURE__ */ jsxs3("span", { style: { display: "inline-flex", alignItems: "baseline", gap: 5 }, children: [
            item.coeff && /* @__PURE__ */ jsx3(
              "span",
              {
                style: {
                  display: "inline-block",
                  transform: `scale(${(0.85 + 0.15 * coeffScale).toFixed(3)})`
                },
                children: /* @__PURE__ */ jsx3(
                  Latex,
                  {
                    latex: item.coeff,
                    fontSize,
                    color: showBalancing ? resolvedAccent : theme.colors.textPrimary
                  }
                )
              }
            ),
            /* @__PURE__ */ jsx3(
              Latex,
              {
                latex: item.latex,
                fontSize,
                color: theme.colors.textPrimary
              }
            ),
            item.state && /* @__PURE__ */ jsx3(
              Latex,
              {
                latex: `(${item.state})`,
                fontSize: Math.round(fontSize * 0.56),
                color: theme.colors.textSecondary
              }
            ),
            item.precipitate && /* @__PURE__ */ jsx3(
              Latex,
              {
                latex: "\\downarrow",
                fontSize: Math.round(fontSize * 0.72),
                color: theme.colors.warning
              }
            ),
            item.gas && /* @__PURE__ */ jsx3(
              Latex,
              {
                latex: "\\uparrow",
                fontSize: Math.round(fontSize * 0.72),
                color: theme.colors.success
              }
            )
          ] })
        ]
      }
    )
  ] }, `${prefix}-${idx}`));
  const renderArrow = () => {
    if (arrowType === "reversible" || arrowType === "equilibrium") {
      return /* @__PURE__ */ jsxs3(
        "svg",
        {
          width: 116,
          height: 34,
          viewBox: "0 0 116 34",
          "aria-label": "Reversible reaction arrow",
          style: { display: "block", maxWidth: "100%", height: "auto" },
          children: [
            /* @__PURE__ */ jsx3("line", { x1: 6, y1: 12, x2: 106, y2: 12, stroke: resolvedAccent, strokeWidth: 3.2, strokeLinecap: "round" }),
            /* @__PURE__ */ jsx3("polygon", { points: "110,12 93,4 93,12", fill: resolvedAccent }),
            /* @__PURE__ */ jsx3("line", { x1: 10, y1: 22, x2: 110, y2: 22, stroke: resolvedAccent, strokeWidth: 3.2, strokeLinecap: "round" }),
            /* @__PURE__ */ jsx3("polygon", { points: "6,22 23,30 23,22", fill: resolvedAccent })
          ]
        }
      );
    }
    if (arrowType === "resonance") {
      return /* @__PURE__ */ jsxs3(
        "svg",
        {
          width: 116,
          height: 28,
          viewBox: "0 0 116 28",
          "aria-label": "Resonance arrow",
          style: { display: "block", maxWidth: "100%", height: "auto" },
          children: [
            /* @__PURE__ */ jsx3("line", { x1: 14, y1: 14, x2: 102, y2: 14, stroke: resolvedAccent, strokeWidth: 3.6, strokeLinecap: "round" }),
            /* @__PURE__ */ jsx3("polygon", { points: "112,14 96,6 96,22", fill: resolvedAccent }),
            /* @__PURE__ */ jsx3("polygon", { points: "4,14 20,6 20,22", fill: resolvedAccent })
          ]
        }
      );
    }
    return /* @__PURE__ */ jsxs3(
      "svg",
      {
        width: 110,
        height: 28,
        viewBox: "0 0 110 28",
        "aria-label": "Reaction arrow",
        style: { display: "block", maxWidth: "100%", height: "auto" },
        children: [
          /* @__PURE__ */ jsx3(
            "line",
            {
              x1: 4,
              y1: 14,
              x2: 94,
              y2: 14,
              stroke: resolvedAccent,
              strokeWidth: 4,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ jsx3("polygon", { points: "106,14 88,5 88,23", fill: resolvedAccent })
        ]
      }
    );
  };
  return /* @__PURE__ */ jsx3(Fade, { delayFrames, inFrames: 16, children: /* @__PURE__ */ jsxs3("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }, children: [
    /* @__PURE__ */ jsxs3("div", { style: rowStyle, children: [
      renderSpeciesList(reactants, "r"),
      /* @__PURE__ */ jsxs3(
        "div",
        {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
            margin: "0 8px"
          },
          children: [
            conditionLatex && /* @__PURE__ */ jsx3(Fade, { delayFrames: delayFrames + 14, inFrames: 14, children: /* @__PURE__ */ jsx3(
              Latex,
              {
                latex: conditionLatex,
                fontSize: Math.round(fontSize * 0.55),
                color: theme.colors.warning
              }
            ) }),
            /* @__PURE__ */ jsx3(ClipWipe, { direction: "ltr", delayFrames: delayFrames + 10, durationFrames: 22, children: renderArrow() })
          ]
        }
      ),
      renderSpeciesList(products, "p"),
      enthalpyLatex && /* @__PURE__ */ jsx3(Fade, { delayFrames: delayFrames + 22, inFrames: 14, children: /* @__PURE__ */ jsx3(
        "div",
        {
          style: {
            marginLeft: 10,
            padding: "6px 14px",
            borderRadius: 10,
            backgroundColor: theme.colors.surfaceElevated,
            border: `1.5px solid ${isExothermic ? theme.colors.danger : theme.colors.accent}`
          },
          children: /* @__PURE__ */ jsx3(
            Latex,
            {
              latex: enthalpyLatex,
              fontSize: Math.round(fontSize * 0.58),
              color: isExothermic ? theme.colors.danger : theme.colors.accent
            }
          )
        }
      ) })
    ] }),
    oxidationSteps && oxidationSteps.length > 0 && /* @__PURE__ */ jsx3(Fade, { delayFrames: delayFrames + 24, inFrames: 16, children: /* @__PURE__ */ jsx3(
      "div",
      {
        style: {
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 16,
          padding: "10px 18px",
          borderRadius: 12,
          backgroundColor: theme.colors.surfaceOverlay,
          border: `1.5px solid ${theme.colors.border}`
        },
        children: oxidationSteps.map((st, sIdx) => {
          const fromSp = reactants[st.fromSpeciesIdx];
          const toSp = products[st.toSpeciesIdx];
          if (!fromSp || !toSp) return null;
          const isOxidation = st.electronDeltaLabel.includes("-");
          const stepCol = isOxidation ? theme.colors.danger : theme.colors.success;
          return /* @__PURE__ */ jsxs3(
            "div",
            {
              style: { display: "flex", alignItems: "center", gap: 10 },
              children: [
                /* @__PURE__ */ jsx3(
                  Latex,
                  {
                    latex: `${fromSp.latex} \\xrightarrow{\\;${st.electronDeltaLabel}\\;} ${toSp.latex}`,
                    fontSize: Math.round(fontSize * 0.48),
                    color: stepCol
                  }
                ),
                st.multiplier && /* @__PURE__ */ jsx3(
                  Latex,
                  {
                    latex: `(${st.multiplier})`,
                    fontSize: Math.round(fontSize * 0.45),
                    color: theme.colors.warning
                  }
                )
              ]
            },
            `ox-${sIdx}`
          );
        })
      }
    ) })
  ] }) });
};

// src/libs/chemistry/EnergyProfile.tsx
import { useMemo } from "react";
import { interpolate as interpolate3 } from "remotion";
import {
  computePolylineLength,
  mapDomainToSvg,
  SvgLatex as SvgLatex3,
  useSafeFrame as useSafeFrame4,
  useVideoTheme as useVideoTheme4
} from "@lib/core";
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
var buildMultiNodeCurve = (nodes, toX, toY) => {
  const samples = 120;
  const pts = [];
  for (let i = 0; i <= samples; i++) {
    const u = i / samples;
    let segIdx = 0;
    while (segIdx < nodes.length - 2 && u > nodes[segIdx + 1].u) {
      segIdx++;
    }
    const n0 = nodes[segIdx];
    const n1 = nodes[segIdx + 1];
    const localU = n1.u > n0.u ? Math.max(0, Math.min(1, (u - n0.u) / (n1.u - n0.u))) : 0;
    const ease = 0.5 - 0.5 * Math.cos(Math.PI * localU);
    const e = n0.e + (n1.e - n0.e) * ease;
    pts.push({ x: toX(u), y: toY(e) });
  }
  const pathData = pts.map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`).join(" ");
  return { pathData, length: computePolylineLength(pts) };
};
var EnergyProfile = ({
  reactantEnergy,
  activationPeak,
  productEnergy,
  catalystActivationPeak,
  catalystLabel = "E_a'",
  intermediates,
  unit = "kJ/mol",
  width = 960,
  height = 640,
  durationFrames,
  drawDuration = 45,
  showLabels = true,
  labels,
  delayFrames = 0,
  curveColor,
  style
}) => {
  const resolvedDuration = durationFrames ?? drawDuration;
  const theme = useVideoTheme4();
  const resolvedCurveColor = curveColor ?? theme.colors.accent;
  const resolvedLabels = {
    yAxis: labels?.yAxis ?? "Potential Energy",
    xAxis: labels?.xAxis ?? "Reaction Coordinate",
    reactants: labels?.reactants ?? "Reactants",
    products: labels?.products ?? "Products"
  };
  const labelFontSize = Math.round(theme.typography.bodySize * 0.786);
  const frame = useSafeFrame4();
  const padLeft = 120;
  const padRight = 70;
  const padTop = 76;
  const padBottom = 90;
  const extraEnergies = [
    reactantEnergy,
    activationPeak,
    productEnergy,
    ...catalystActivationPeak !== void 0 ? [catalystActivationPeak] : [],
    ...intermediates?.flatMap((s) => [s.energy, s.peakBefore]) ?? []
  ];
  const minE = Math.min(...extraEnergies) - 20;
  const maxE = Math.max(...extraEnergies) + 22;
  const toX = (u) => mapDomainToSvg(u, [0, 1], [padLeft, width - padRight]);
  const toY = (e) => mapDomainToSvg(e, [minE, maxE], [height - padBottom, padTop]);
  const { pathData, length, peakX, peakY, catPath, intermediateMarkers } = useMemo(() => {
    const hasIntermediates = Boolean(intermediates && intermediates.length > 0);
    if (!hasIntermediates) {
      const pts = [];
      const samples = 100;
      const peakCenter = 0.48;
      const sigma = 0.14;
      for (let i = 0; i <= samples; i++) {
        const u = i / samples;
        const sigmoid = 1 / (1 + Math.exp(-(u - peakCenter) / 0.08));
        const base = reactantEnergy + (productEnergy - reactantEnergy) * sigmoid;
        const baseAtPeak = reactantEnergy + (productEnergy - reactantEnergy) * 0.5;
        const bumpHeight = activationPeak - baseAtPeak;
        const bump = bumpHeight * Math.exp(-Math.pow((u - peakCenter) / sigma, 2));
        pts.push({ x: toX(u), y: toY(base + bump) });
      }
      const d = pts.map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`).join(" ");
      let catD = null;
      if (catalystActivationPeak !== void 0) {
        const cPts = [];
        for (let i = 0; i <= samples; i++) {
          const u = i / samples;
          const sigmoid = 1 / (1 + Math.exp(-(u - peakCenter) / 0.08));
          const base = reactantEnergy + (productEnergy - reactantEnergy) * sigmoid;
          const baseAtPeak = reactantEnergy + (productEnergy - reactantEnergy) * 0.5;
          const bumpHeight = catalystActivationPeak - baseAtPeak;
          const bump = bumpHeight * Math.exp(-Math.pow((u - peakCenter) / sigma, 2));
          cPts.push({ x: toX(u), y: toY(base + bump) });
        }
        catD = cPts.map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`).join(" ");
      }
      return {
        pathData: d,
        length: computePolylineLength(pts),
        peakX: toX(peakCenter),
        peakY: toY(activationPeak),
        catPath: catD,
        intermediateMarkers: []
      };
    }
    const stepCount = intermediates.length + 1;
    const nodes = [{ u: 0, e: reactantEnergy }, { u: 0.12, e: reactantEnergy }];
    const markers = [];
    const spanU = 0.76;
    const segSpan = spanU / stepCount;
    intermediates.forEach((item, idx) => {
      const peakU = 0.12 + idx * segSpan + segSpan * 0.45;
      const valleyU = 0.12 + (idx + 1) * segSpan;
      nodes.push({ u: peakU, e: item.peakBefore });
      nodes.push({ u: valleyU, e: item.energy });
      markers.push({
        x: toX(valleyU),
        y: toY(item.energy),
        label: item.label ?? `I_${idx + 1}`
      });
    });
    const lastPeakU = 0.12 + (stepCount - 1) * segSpan + segSpan * 0.45;
    nodes.push({ u: lastPeakU, e: activationPeak });
    nodes.push({ u: 0.88, e: productEnergy });
    nodes.push({ u: 1, e: productEnergy });
    const built = buildMultiNodeCurve(nodes, toX, toY);
    let catBuiltPath = null;
    if (catalystActivationPeak !== void 0) {
      const catNodes = nodes.map(
        (nd, nIdx) => nIdx === nodes.length - 3 ? { ...nd, e: catalystActivationPeak } : nd
      );
      catBuiltPath = buildMultiNodeCurve(catNodes, toX, toY).pathData;
    }
    return {
      pathData: built.pathData,
      length: built.length,
      peakX: toX(lastPeakU),
      peakY: toY(activationPeak),
      catPath: catBuiltPath,
      intermediateMarkers: markers
    };
  }, [
    reactantEnergy,
    activationPeak,
    productEnergy,
    catalystActivationPeak,
    intermediates,
    width,
    height,
    minE,
    maxE
  ]);
  const localFrame = frame - delayFrames;
  const curveProgress = resolvedDuration > 0 ? interpolate3(localFrame, [0, resolvedDuration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  }) : localFrame >= 0 ? 1 : 0;
  const labelOpacity = interpolate3(localFrame, [resolvedDuration, resolvedDuration + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const yR = toY(reactantEnergy);
  const yP = toY(productEnergy);
  const xStart = toX(0);
  const xEnd = toX(1);
  const deltaH = productEnergy - reactantEnergy;
  const eaVal = activationPeak - reactantEnergy;
  return /* @__PURE__ */ jsxs4(
    "svg",
    {
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      "aria-label": "Reaction energy profile diagram",
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        fontFamily: theme.typography.fontFamily,
        ...style
      },
      children: [
        /* @__PURE__ */ jsx4(
          "line",
          {
            x1: padLeft,
            y1: padTop - 20,
            x2: padLeft,
            y2: height - padBottom,
            stroke: theme.colors.axis,
            strokeWidth: 3
          }
        ),
        /* @__PURE__ */ jsx4(
          "line",
          {
            x1: padLeft,
            y1: height - padBottom,
            x2: width - padRight + 20,
            y2: height - padBottom,
            stroke: theme.colors.axis,
            strokeWidth: 3
          }
        ),
        /* @__PURE__ */ jsx4(
          "text",
          {
            x: padLeft - 14,
            y: padTop - 32,
            fontSize: labelFontSize,
            fontWeight: 600,
            fontFamily: theme.typography.fontFamily,
            fill: theme.colors.textMuted,
            textAnchor: "start",
            children: resolvedLabels.yAxis
          }
        ),
        /* @__PURE__ */ jsx4(
          "text",
          {
            x: (xStart + xEnd) / 2,
            y: height - padBottom + 46,
            fontSize: labelFontSize,
            fontWeight: 600,
            fontFamily: theme.typography.fontFamily,
            fill: theme.colors.textMuted,
            textAnchor: "middle",
            children: resolvedLabels.xAxis
          }
        ),
        /* @__PURE__ */ jsx4(
          "line",
          {
            x1: xStart,
            y1: yR,
            x2: peakX + 60,
            y2: yR,
            stroke: theme.colors.textMuted,
            strokeWidth: 2,
            strokeDasharray: "6 6",
            opacity: labelOpacity
          }
        ),
        /* @__PURE__ */ jsx4(
          "line",
          {
            x1: peakX - 40,
            y1: peakY,
            x2: peakX + 60,
            y2: peakY,
            stroke: theme.colors.textMuted,
            strokeWidth: 2,
            strokeDasharray: "6 6",
            opacity: labelOpacity
          }
        ),
        /* @__PURE__ */ jsx4(
          "line",
          {
            x1: xStart + (xEnd - xStart) * 0.56,
            y1: yP,
            x2: xEnd,
            y2: yP,
            stroke: theme.colors.textMuted,
            strokeWidth: 2,
            strokeDasharray: "6 6",
            opacity: labelOpacity
          }
        ),
        catPath && /* @__PURE__ */ jsx4(
          "path",
          {
            d: catPath,
            fill: "none",
            stroke: theme.colors.success,
            strokeWidth: 3.5,
            strokeDasharray: "9 7",
            opacity: labelOpacity * 0.92
          }
        ),
        /* @__PURE__ */ jsx4(
          "path",
          {
            d: pathData,
            fill: "none",
            stroke: resolvedCurveColor,
            strokeWidth: 5,
            strokeLinecap: "round",
            strokeDasharray: length,
            strokeDashoffset: length * (1 - curveProgress)
          }
        ),
        intermediateMarkers.map((im, iIdx) => /* @__PURE__ */ jsxs4("g", { opacity: labelOpacity, children: [
          /* @__PURE__ */ jsx4("circle", { cx: im.x, cy: im.y, r: 5.5, fill: theme.colors.warning }),
          /* @__PURE__ */ jsx4(
            SvgLatex3,
            {
              latex: im.label,
              x: im.x,
              y: im.y + 24,
              fontSize: 20,
              color: theme.colors.warning,
              halo: true
            }
          )
        ] }, `im-${iIdx}`)),
        showLabels && /* @__PURE__ */ jsxs4("g", { opacity: labelOpacity, children: [
          /* @__PURE__ */ jsx4(
            "line",
            {
              x1: peakX + 36,
              y1: peakY,
              x2: peakX + 36,
              y2: yR,
              stroke: theme.colors.warning,
              strokeWidth: 2.5
            }
          ),
          /* @__PURE__ */ jsx4(
            SvgLatex3,
            {
              latex: `E_a = ${eaVal.toFixed(0)}\\;\\text{${unit}}`,
              x: peakX + 48,
              y: (peakY + yR) / 2,
              fontSize: 21,
              color: theme.colors.warning,
              anchor: "start",
              halo: true
            }
          ),
          catalystActivationPeak !== void 0 && /* @__PURE__ */ jsxs4("g", { children: [
            /* @__PURE__ */ jsx4(
              "line",
              {
                x1: peakX - 32,
                y1: toY(catalystActivationPeak),
                x2: peakX - 32,
                y2: yR,
                stroke: theme.colors.success,
                strokeWidth: 2.4
              }
            ),
            /* @__PURE__ */ jsx4(
              SvgLatex3,
              {
                latex: `${catalystLabel} = ${(catalystActivationPeak - reactantEnergy).toFixed(0)}`,
                x: peakX - 42,
                y: (toY(catalystActivationPeak) + yR) / 2,
                fontSize: 20,
                color: theme.colors.success,
                anchor: "end",
                halo: true
              }
            )
          ] }),
          /* @__PURE__ */ jsx4(
            "line",
            {
              x1: xEnd - 44,
              y1: yR,
              x2: xEnd - 44,
              y2: yP,
              stroke: deltaH < 0 ? theme.colors.danger : theme.colors.accent,
              strokeWidth: 2.5
            }
          ),
          /* @__PURE__ */ jsx4(
            SvgLatex3,
            {
              latex: `\\Delta H = ${deltaH >= 0 ? "+" : ""}${deltaH.toFixed(0)}\\;\\text{${unit}}`,
              x: xEnd - 58,
              y: (yR + yP) / 2,
              fontSize: 21,
              color: deltaH < 0 ? theme.colors.danger : theme.colors.accent,
              anchor: "end",
              halo: true
            }
          ),
          /* @__PURE__ */ jsx4(
            "text",
            {
              x: xStart + 20,
              y: yR - 18,
              fontSize: labelFontSize,
              fontWeight: 600,
              fontFamily: theme.typography.fontFamily,
              fill: theme.colors.textPrimary,
              textAnchor: "start",
              children: resolvedLabels.reactants
            }
          ),
          /* @__PURE__ */ jsx4(
            "text",
            {
              x: xEnd - 16,
              y: yP - 18,
              fontSize: labelFontSize,
              fontWeight: 600,
              fontFamily: theme.typography.fontFamily,
              fill: theme.colors.textPrimary,
              textAnchor: "end",
              children: resolvedLabels.products
            }
          )
        ] })
      ]
    }
  );
};

// src/libs/chemistry/BeakerVessel.tsx
import { useMemo as useMemo2 } from "react";
import { interpolate as interpolate4, interpolateColors, random } from "remotion";
import { SvgLatex as SvgLatex4, useSafeFrame as useSafeFrame5, useSafeVideoConfig as useSafeVideoConfig4, useSvgId, useVideoTheme as useVideoTheme5 } from "@lib/core";
import { jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";
var BeakerVessel = ({
  fillLevel = 0.65,
  startColor,
  endColor = "#ec4899",
  colorTransitionFrames = [20, 65],
  labelLatex,
  effervescence = false,
  bubbleColor,
  seed = "beaker",
  precipitate,
  electrodeStrip,
  heating = false,
  width = 360,
  height = 420,
  style
}) => {
  const theme = useVideoTheme5();
  const resolvedStartColor = startColor ?? theme.colors.accent;
  const resolvedBubbleColor = bubbleColor ?? theme.colors.textPrimary;
  const frame = useSafeFrame5();
  const { fps } = useSafeVideoConfig4();
  const clipId = useSvgId("beaker-clip");
  const t = frame / fps;
  const clampedFill = Math.min(0.92, Math.max(0.08, fillLevel));
  const liquidColor = interpolateColors(frame, colorTransitionFrames, [
    resolvedStartColor,
    endColor
  ]);
  const innerLeft = 72;
  const innerRight = 288;
  const innerTop = 74;
  const innerBottom = heating ? 308 : 340;
  const innerHeight = innerBottom - innerTop;
  const liquidTop = innerBottom - innerHeight * clampedFill;
  const bubbles = useMemo2(() => {
    const out = [];
    for (let i = 0; i < 16; i++) {
      out.push({
        xFrac: 0.1 + 0.8 * random(`${seed}-bx-${i}`),
        phase: random(`${seed}-bp-${i}`),
        speed: 0.35 + 0.45 * random(`${seed}-bs-${i}`),
        r: 3 + 4 * random(`${seed}-br-${i}`)
      });
    }
    return out;
  }, [seed]);
  const reactionProg = interpolate4(frame, [10, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  return /* @__PURE__ */ jsxs5(
    "svg",
    {
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      "aria-label": "Laboratory beaker vessel",
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        fontFamily: theme.typography.fontFamily,
        ...style
      },
      children: [
        /* @__PURE__ */ jsx5("defs", { children: /* @__PURE__ */ jsx5("clipPath", { id: clipId, children: /* @__PURE__ */ jsx5(
          "path",
          {
            d: `M ${innerLeft} ${innerTop} L ${innerLeft} ${innerBottom - 16} Q ${innerLeft} ${innerBottom} ${innerLeft + 16} ${innerBottom} L ${innerRight - 16} ${innerBottom} Q ${innerRight} ${innerBottom} ${innerRight} ${innerBottom - 16} L ${innerRight} ${innerTop} Z`
          }
        ) }) }),
        /* @__PURE__ */ jsxs5("g", { clipPath: `url(#${clipId})`, children: [
          /* @__PURE__ */ jsx5(
            "rect",
            {
              x: innerLeft,
              y: liquidTop,
              width: innerRight - innerLeft,
              height: innerBottom - liquidTop + 4,
              fill: liquidColor,
              opacity: 0.78
            }
          ),
          /* @__PURE__ */ jsx5(
            "ellipse",
            {
              cx: (innerLeft + innerRight) / 2,
              cy: liquidTop,
              rx: (innerRight - innerLeft) / 2,
              ry: 8,
              fill: liquidColor
            }
          ),
          electrodeStrip && /* @__PURE__ */ jsxs5("g", { children: [
            /* @__PURE__ */ jsx5(
              "line",
              {
                x1: innerLeft + 56,
                y1: innerTop - 10,
                x2: innerLeft + 114,
                y2: innerBottom - 20,
                stroke: electrodeStrip.color ?? theme.colors.textMuted,
                strokeWidth: 18,
                strokeLinecap: "round"
              }
            ),
            electrodeStrip.coatingColor && /* @__PURE__ */ jsx5(
              "line",
              {
                x1: innerLeft + 86,
                y1: (liquidTop + innerBottom) / 2 - 14,
                x2: innerLeft + 114,
                y2: innerBottom - 20,
                stroke: electrodeStrip.coatingColor,
                strokeWidth: 19,
                strokeLinecap: "round",
                opacity: 0.25 + 0.75 * reactionProg
              }
            )
          ] }),
          effervescence && bubbles.map((b, idx) => {
            const travelSpan = Math.max(24, innerBottom - liquidTop - 12);
            const yProg = (b.phase + t * b.speed) % 1;
            const bx = innerLeft + b.xFrac * (innerRight - innerLeft);
            const by = innerBottom - 8 - yProg * travelSpan;
            return /* @__PURE__ */ jsx5(
              "circle",
              {
                cx: bx,
                cy: by,
                r: b.r,
                fill: resolvedBubbleColor,
                fillOpacity: 0.35,
                stroke: resolvedBubbleColor,
                strokeOpacity: 0.7,
                strokeWidth: 1.2
              },
              `bub-${idx}`
            );
          }),
          precipitate && /* @__PURE__ */ jsx5(
            "rect",
            {
              x: innerLeft,
              y: innerBottom - innerHeight * Math.min(0.35, precipitate.heightRatio ?? 0.14) * reactionProg,
              width: innerRight - innerLeft,
              height: innerHeight * Math.min(0.35, precipitate.heightRatio ?? 0.14) * reactionProg + 4,
              fill: precipitate.color,
              opacity: 0.94
            }
          )
        ] }),
        electrodeStrip && /* @__PURE__ */ jsxs5("g", { children: [
          /* @__PURE__ */ jsx5(
            "line",
            {
              x1: innerLeft + 48,
              y1: innerTop - 32,
              x2: innerLeft + 62,
              y2: innerTop + 10,
              stroke: electrodeStrip.color ?? theme.colors.textMuted,
              strokeWidth: 18,
              strokeLinecap: "round"
            }
          ),
          electrodeStrip.label && /* @__PURE__ */ jsx5(
            SvgLatex4,
            {
              latex: electrodeStrip.label,
              x: innerLeft + 34,
              y: innerTop - 44,
              fontSize: 19,
              color: theme.colors.textPrimary,
              halo: true
            }
          )
        ] }),
        /* @__PURE__ */ jsx5(
          "path",
          {
            d: `M ${innerLeft - 14} ${innerTop - 12} L ${innerLeft} ${innerTop} L ${innerLeft} ${innerBottom - 16} Q ${innerLeft} ${innerBottom} ${innerLeft + 16} ${innerBottom} L ${innerRight - 16} ${innerBottom} Q ${innerRight} ${innerBottom} ${innerRight} ${innerBottom - 16} L ${innerRight} ${innerTop} L ${innerRight + 8} ${innerTop - 12}`,
            fill: "none",
            stroke: theme.colors.textSecondary,
            strokeWidth: 4,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        ),
        [0.25, 0.5, 0.75].map((ratio) => {
          const ty = innerBottom - innerHeight * ratio;
          return /* @__PURE__ */ jsx5(
            "line",
            {
              x1: innerLeft + 14,
              y1: ty,
              x2: innerLeft + 44,
              y2: ty,
              stroke: theme.colors.border,
              strokeWidth: 2.5
            },
            `tick-${ratio}`
          );
        }),
        heating && /* @__PURE__ */ jsxs5("g", { transform: `translate(${(innerLeft + innerRight) / 2}, ${innerBottom + 18})`, children: [
          /* @__PURE__ */ jsx5(
            "path",
            {
              d: `M 0 ${-4 + Math.sin(t * 9) * 2} C 12 8, 10 24, 0 26 C -10 24, -12 8, 0 ${-4 + Math.sin(t * 9) * 2} Z`,
              fill: theme.colors.warning
            }
          ),
          /* @__PURE__ */ jsx5(
            "path",
            {
              d: "M 0 6 C 6 12, 5 22, 0 24 C -5 22, -6 12, 0 6 Z",
              fill: theme.colors.danger
            }
          ),
          /* @__PURE__ */ jsx5("rect", { x: -26, y: 26, width: 52, height: 14, rx: 5, fill: theme.colors.surfaceElevated, stroke: theme.colors.border, strokeWidth: 1.6 })
        ] }),
        precipitate?.label && /* @__PURE__ */ jsx5(
          SvgLatex4,
          {
            latex: precipitate.label,
            x: innerRight + 16,
            y: innerBottom - 16,
            fontSize: 18,
            color: theme.colors.textSecondary,
            anchor: "start",
            halo: true
          }
        ),
        labelLatex && /* @__PURE__ */ jsx5(
          SvgLatex4,
          {
            latex: labelLatex,
            x: width / 2,
            y: height - 24,
            fontSize: 23,
            color: theme.colors.textPrimary,
            anchor: "center",
            boxWidth: width
          }
        )
      ]
    }
  );
};

// src/libs/chemistry/OrganicStructureBuilder.tsx
import { useMemo as useMemo3 } from "react";
import { interpolate as interpolate5 } from "remotion";
import { generatePolygonVertices, SvgLatex as SvgLatex5, useSafeFrame as useSafeFrame6, useVideoTheme as useVideoTheme6 } from "@lib/core";
import { Fragment as Fragment2, jsx as jsx6, jsxs as jsxs6 } from "react/jsx-runtime";
var OrganicStructureBuilder = ({
  template = "benzene",
  chainLength = 5,
  substituents = [],
  doubleBonds = [],
  tripleBonds = [],
  showNumbering = false,
  skeletal = true,
  bondLength = 96,
  delayFrames = 0,
  width = 860,
  height = 560,
  ariaLabel = "Automated organic molecular structure diagram",
  style
}) => {
  const theme = useVideoTheme6();
  const frame = useSafeFrame6();
  const graph = useMemo3(() => {
    const cx = width * 0.5;
    const cy = height * 0.5;
    if (template === "benzene" || template === "cyclohexane" || template === "cyclopentane") {
      const sides = template === "cyclopentane" ? 5 : 6;
      const radius = bondLength / (2 * Math.sin(Math.PI / sides));
      const vertices2 = generatePolygonVertices(cx, cy, sides, radius, -90);
      const edges2 = [];
      for (let i = 0; i < sides; i++) {
        edges2.push([i, (i + 1) % sides]);
      }
      const ringCenters = template === "benzene" ? [{ x: cx, y: cy, r: radius * 0.58 }] : [];
      return { vertices: vertices2, edges: edges2, ringCenters };
    }
    if (template === "naphthalene") {
      const r = bondLength;
      const dx = Math.sqrt(3) / 2 * r;
      const leftRing = generatePolygonVertices(cx - dx, cy, 6, r, -90);
      const rightRing = generatePolygonVertices(cx + dx, cy, 6, r, -90);
      const vertices2 = [
        leftRing[0],
        // 1 (idx 0)
        leftRing[1],
        // 2 (idx 1 - top bridge)
        rightRing[0],
        // 3 (idx 2)
        rightRing[1],
        // 4 (idx 3)
        rightRing[2],
        // 5 (idx 4)
        rightRing[3],
        // 6 (idx 5)
        rightRing[4],
        // 7 (idx 6 - bottom bridge)
        leftRing[3],
        // 8 (idx 7)
        leftRing[4],
        // 9 (idx 8)
        leftRing[5]
        // 10 (idx 9)
      ];
      const edges2 = [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 5],
        [5, 6],
        [6, 7],
        [7, 8],
        [8, 9],
        [9, 0],
        [1, 6]
        // bridge bond
      ];
      return {
        vertices: vertices2,
        edges: edges2,
        ringCenters: [
          { x: cx - dx, y: cy, r: r * 0.56 },
          { x: cx + dx, y: cy, r: r * 0.56 }
        ]
      };
    }
    const safeLen = Math.max(2, Math.min(12, Math.round(chainLength)));
    const stepX = bondLength * Math.cos(Math.PI / 6);
    const stepY = bondLength * Math.sin(Math.PI / 6);
    const totalW = (safeLen - 1) * stepX;
    const startX = cx - totalW / 2;
    const vertices = [];
    const edges = [];
    for (let i = 0; i < safeLen; i++) {
      const yOff = i % 2 === 0 ? stepY * 0.5 : -stepY * 0.5;
      vertices.push({ x: startX + i * stepX, y: cy + yOff });
      if (i > 0) {
        edges.push([i - 1, i]);
      }
    }
    return { vertices, edges, ringCenters: [] };
  }, [template, chainLength, bondLength, width, height]);
  const localFrame = Math.max(0, frame - delayFrames);
  const drawProg = interpolate5(localFrame, [0, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const centroid = useMemo3(() => {
    const n = graph.vertices.length || 1;
    return {
      x: graph.vertices.reduce((s, p) => s + p.x, 0) / n,
      y: graph.vertices.reduce((s, p) => s + p.y, 0) / n
    };
  }, [graph.vertices]);
  const getOutwardDir = (vIdx) => {
    const v = graph.vertices[vIdx];
    if (template === "zigzag-chain") {
      if (vIdx === 0) return { x: -Math.cos(Math.PI / 6), y: 0.5 };
      if (vIdx === graph.vertices.length - 1) {
        return { x: Math.cos(Math.PI / 6), y: vIdx % 2 === 0 ? 0.5 : -0.5 };
      }
      return vIdx % 2 === 0 ? { x: 0, y: 1 } : { x: 0, y: -1 };
    }
    const dx = v.x - centroid.x;
    const dy = v.y - centroid.y;
    const d = Math.hypot(dx, dy) || 1;
    return { x: dx / d, y: dy / d };
  };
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
        graph.ringCenters.map((rc, idx) => /* @__PURE__ */ jsx6(
          "circle",
          {
            cx: rc.x,
            cy: rc.y,
            r: rc.r,
            fill: "none",
            stroke: theme.colors.accent,
            strokeWidth: 2.8,
            strokeDasharray: "6 4",
            opacity: drawProg
          },
          `ring-${idx}`
        )),
        graph.edges.map(([iA, iB], eIdx) => {
          const a = graph.vertices[iA];
          const b = graph.vertices[iB];
          const bondNum = eIdx + 1;
          const order = tripleBonds.includes(bondNum) ? 3 : doubleBonds.includes(bondNum) ? 2 : 1;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const len = Math.hypot(dx, dy) || 1;
          const nx = -dy / len;
          const ny = dx / len;
          const offsets = order === 1 ? [0] : order === 2 ? [-5.5, 5.5] : [-8.5, 0, 8.5];
          const ex = a.x + dx * drawProg;
          const ey = a.y + dy * drawProg;
          return /* @__PURE__ */ jsx6("g", { children: offsets.map((off, oIdx) => /* @__PURE__ */ jsx6(
            "line",
            {
              x1: a.x + nx * off,
              y1: a.y + ny * off,
              x2: ex + nx * off,
              y2: ey + ny * off,
              stroke: theme.colors.textSecondary,
              strokeWidth: 3.6,
              strokeLinecap: "round"
            },
            `ebl-${oIdx}`
          )) }, `eb-${eIdx}`);
        }),
        substituents.map((sub, sIdx) => {
          const vIdx = sub.position - 1;
          const v = graph.vertices[vIdx];
          if (!v) return null;
          const dir = getOutwardDir(vIdx);
          const subLen = bondLength * 0.85;
          const sx = v.x + dir.x * subLen * drawProg;
          const sy = v.y + dir.y * subLen * drawProg;
          const nx = -dir.y;
          const ny = dir.x;
          const col = sub.color ?? (sub.highlight ? theme.colors.accent : theme.colors.textPrimary);
          const order = sub.bondOrder ?? 1;
          const offsets = order === 1 ? [0] : order === 2 ? [-5, 5] : [-8, 0, 8];
          const labelX = v.x + dir.x * (subLen + 28);
          const labelY = v.y + dir.y * (subLen + 26);
          return /* @__PURE__ */ jsxs6("g", { children: [
            sub.stereo === "wedge" ? /* @__PURE__ */ jsx6(
              "polygon",
              {
                points: `${v.x},${v.y} ${sx + nx * 7},${sy + ny * 7} ${sx - nx * 7},${sy - ny * 7}`,
                fill: col
              }
            ) : sub.stereo === "dash" ? Array.from({ length: 5 }, (_, rIdx) => {
              const f = (rIdx + 1) / 6;
              const rx = v.x + (sx - v.x) * f;
              const ry = v.y + (sy - v.y) * f;
              const w = 2 + f * 6;
              return /* @__PURE__ */ jsx6(
                "line",
                {
                  x1: rx - nx * w,
                  y1: ry - ny * w,
                  x2: rx + nx * w,
                  y2: ry + ny * w,
                  stroke: col,
                  strokeWidth: 2.4
                },
                `sd-${rIdx}`
              );
            }) : offsets.map((off, oIdx) => /* @__PURE__ */ jsx6(
              "line",
              {
                x1: v.x + nx * off,
                y1: v.y + ny * off,
                x2: sx + nx * off,
                y2: sy + ny * off,
                stroke: sub.highlight ? theme.colors.accent : theme.colors.textSecondary,
                strokeWidth: 3.2,
                strokeLinecap: "round"
              },
              `sl-${oIdx}`
            )),
            sub.highlight && /* @__PURE__ */ jsx6(
              "circle",
              {
                cx: labelX,
                cy: labelY,
                r: 26,
                fill: theme.colors.accentSoft,
                stroke: theme.colors.accent,
                strokeWidth: 2
              }
            ),
            /* @__PURE__ */ jsx6(
              SvgLatex5,
              {
                latex: sub.groupLatex,
                x: labelX,
                y: labelY,
                fontSize: 24,
                color: col,
                halo: true
              }
            )
          ] }, `sub-${sIdx}-${sub.position}`);
        }),
        graph.vertices.map((v, idx) => /* @__PURE__ */ jsxs6("g", { children: [
          !skeletal ? /* @__PURE__ */ jsxs6(Fragment2, { children: [
            /* @__PURE__ */ jsx6("circle", { cx: v.x, cy: v.y, r: 18, fill: theme.colors.background }),
            /* @__PURE__ */ jsx6(
              SvgLatex5,
              {
                latex: "\\text{C}",
                x: v.x,
                y: v.y,
                fontSize: 22,
                color: theme.colors.textPrimary
              }
            )
          ] }) : /* @__PURE__ */ jsx6("circle", { cx: v.x, cy: v.y, r: 4.2, fill: theme.colors.textSecondary }),
          showNumbering && /* @__PURE__ */ jsx6(
            SvgLatex5,
            {
              latex: `${idx + 1}`,
              x: v.x + (v.x - centroid.x) * 0.16,
              y: v.y + (v.y - centroid.y) * 0.16 - (template === "zigzag-chain" ? 18 : 0),
              fontSize: 16,
              color: theme.colors.warning,
              halo: true
            }
          )
        ] }, `vx-${idx}`))
      ]
    }
  );
};

// src/libs/chemistry/OrbitalDiagram.tsx
import { interpolate as interpolate6 } from "remotion";
import { SvgLatex as SvgLatex6, useSafeFrame as useSafeFrame7, useVideoTheme as useVideoTheme7 } from "@lib/core";
import { Fragment as Fragment3, jsx as jsx7, jsxs as jsxs7 } from "react/jsx-runtime";
var DEFAULT_SUBSHELLS = [
  { label: "1s", boxes: ["paired"] },
  { label: "2s", boxes: ["paired"] },
  { label: "2p", boxes: ["up", "up", "up"], highlight: true }
];
var renderSpinArrow = (x, yCenter, dir, color, progress) => {
  if (progress <= 0.05) return null;
  const h = 24 * progress;
  const y1 = dir === "up" ? yCenter + h / 2 : yCenter - h / 2;
  const y2 = dir === "up" ? yCenter - h / 2 : yCenter + h / 2;
  const tipDir = dir === "up" ? -1 : 1;
  return /* @__PURE__ */ jsxs7("g", { opacity: progress, children: [
    /* @__PURE__ */ jsx7("line", { x1: x, y1, x2: x, y2, stroke: color, strokeWidth: 2.8, strokeLinecap: "round" }),
    /* @__PURE__ */ jsx7(
      "polyline",
      {
        points: `${x - 4.5},${y2 - tipDir * 6} ${x},${y2} ${x + 4.5},${y2 - tipDir * 6}`,
        fill: "none",
        stroke: color,
        strokeWidth: 2.4,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    )
  ] });
};
var OrbitalDiagram = ({
  mode = "both",
  subshells = DEFAULT_SUBSHELLS,
  aoShape = "pz",
  elementLabel = "_{7}\\text{N}:\\; 1s^2\\,2s^2\\,2p^3",
  showRulesCheck = true,
  delayFrames = 0,
  width = 980,
  height = 560,
  ariaLabel = "Atomic orbital box diagram and wavefunction shape",
  style
}) => {
  const theme = useVideoTheme7();
  const frame = useSafeFrame7();
  const localFrame = Math.max(0, frame - delayFrames);
  const boxSize = 48;
  const boxGap = 6;
  const subshellGap = 28;
  const showBoxes = mode === "boxes" || mode === "both";
  const showShapes = mode === "shapes" || mode === "both";
  const totalBoxesWidth = subshells.reduce(
    (acc, sh, idx) => acc + sh.boxes.length * (boxSize + boxGap) - boxGap + (idx > 0 ? subshellGap : 0),
    0
  );
  const boxesCenterX = showShapes ? width * 0.34 : width * 0.5;
  const boxesStartX = Math.max(36, boxesCenterX - totalBoxesWidth / 2);
  const boxesY = height * 0.44;
  let cursorX = boxesStartX;
  let slotCounter = 0;
  const shapeCx = showBoxes ? width * 0.78 : width * 0.5;
  const shapeCy = height * 0.52;
  const shapeScale = interpolate6(localFrame, [6, 30], [0.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const renderAoShape = () => {
    const plusCol = theme.colors.accent;
    const minusCol = theme.colors.warning;
    const axisLen = 128;
    return /* @__PURE__ */ jsxs7("g", { transform: `translate(${shapeCx}, ${shapeCy})`, children: [
      /* @__PURE__ */ jsx7("line", { x1: -axisLen * 0.75, y1: axisLen * 0.45, x2: axisLen * 0.75, y2: -axisLen * 0.45, stroke: theme.colors.border, strokeWidth: 1.8 }),
      /* @__PURE__ */ jsx7("line", { x1: -axisLen, y1: 0, x2: axisLen, y2: 0, stroke: theme.colors.border, strokeWidth: 1.8 }),
      /* @__PURE__ */ jsx7("line", { x1: 0, y1: axisLen, x2: 0, y2: -axisLen, stroke: theme.colors.border, strokeWidth: 1.8 }),
      /* @__PURE__ */ jsx7(SvgLatex6, { latex: "z", x: 12, y: -axisLen + 4, fontSize: 18, color: theme.colors.textMuted, halo: true }),
      /* @__PURE__ */ jsx7(SvgLatex6, { latex: "y", x: axisLen + 10, y: -8, fontSize: 18, color: theme.colors.textMuted, halo: true }),
      /* @__PURE__ */ jsx7(SvgLatex6, { latex: "x", x: -axisLen * 0.75 - 12, y: axisLen * 0.45 + 14, fontSize: 18, color: theme.colors.textMuted, halo: true }),
      /* @__PURE__ */ jsxs7("g", { transform: `scale(${shapeScale.toFixed(3)})`, children: [
        aoShape === "s" && /* @__PURE__ */ jsxs7(Fragment3, { children: [
          /* @__PURE__ */ jsx7("circle", { cx: 0, cy: 0, r: 76, fill: plusCol, fillOpacity: 0.34, stroke: plusCol, strokeWidth: 3 }),
          /* @__PURE__ */ jsx7(SvgLatex6, { latex: "+", x: 0, y: -24, fontSize: 22, color: theme.colors.textPrimary })
        ] }),
        (aoShape === "pz" || aoShape === "py" || aoShape === "px") && (() => {
          const rot = aoShape === "pz" ? 0 : aoShape === "py" ? 90 : -120;
          return /* @__PURE__ */ jsxs7("g", { transform: `rotate(${rot})`, children: [
            /* @__PURE__ */ jsx7(
              "path",
              {
                d: "M 0 0 C -44 -34, -46 -104, 0 -106 C 46 -104, 44 -34, 0 0 Z",
                fill: plusCol,
                fillOpacity: 0.38,
                stroke: plusCol,
                strokeWidth: 2.8
              }
            ),
            /* @__PURE__ */ jsx7(
              "path",
              {
                d: "M 0 0 C -44 34, -46 104, 0 106 C 46 104, 44 34, 0 0 Z",
                fill: minusCol,
                fillOpacity: 0.34,
                stroke: minusCol,
                strokeWidth: 2.8
              }
            ),
            /* @__PURE__ */ jsx7(SvgLatex6, { latex: "+", x: 0, y: -58, fontSize: 22, color: theme.colors.textPrimary }),
            /* @__PURE__ */ jsx7(SvgLatex6, { latex: "-", x: 0, y: 58, fontSize: 22, color: theme.colors.textPrimary })
          ] });
        })(),
        aoShape === "dz2" && /* @__PURE__ */ jsxs7("g", { children: [
          /* @__PURE__ */ jsx7("ellipse", { cx: 0, cy: 0, rx: 68, ry: 22, fill: minusCol, fillOpacity: 0.28, stroke: minusCol, strokeWidth: 2.6 }),
          /* @__PURE__ */ jsx7(
            "path",
            {
              d: "M 0 0 C -36 -30, -38 -98, 0 -102 C 38 -98, 36 -30, 0 0 Z",
              fill: plusCol,
              fillOpacity: 0.42,
              stroke: plusCol,
              strokeWidth: 2.8
            }
          ),
          /* @__PURE__ */ jsx7(
            "path",
            {
              d: "M 0 0 C -36 30, -38 98, 0 102 C 38 98, 36 30, 0 0 Z",
              fill: plusCol,
              fillOpacity: 0.42,
              stroke: plusCol,
              strokeWidth: 2.8
            }
          )
        ] }),
        aoShape === "dx2y2" && /* @__PURE__ */ jsxs7("g", { children: [
          [0, 180].map((deg) => /* @__PURE__ */ jsx7(
            "path",
            {
              transform: `rotate(${deg})`,
              d: "M 0 0 C -30 -32, -32 -92, 0 -96 C 32 -92, 30 -32, 0 0 Z",
              fill: plusCol,
              fillOpacity: 0.38,
              stroke: plusCol,
              strokeWidth: 2.6
            },
            `dp-${deg}`
          )),
          [90, 270].map((deg) => /* @__PURE__ */ jsx7(
            "path",
            {
              transform: `rotate(${deg})`,
              d: "M 0 0 C -30 -32, -32 -92, 0 -96 C 32 -92, 30 -32, 0 0 Z",
              fill: minusCol,
              fillOpacity: 0.34,
              stroke: minusCol,
              strokeWidth: 2.6
            },
            `dm-${deg}`
          ))
        ] })
      ] }),
      /* @__PURE__ */ jsx7(
        SvgLatex6,
        {
          latex: `\\text{AO } ${aoShape === "dz2" ? "d_{z^2}" : aoShape === "dx2y2" ? "d_{x^2-y^2}" : aoShape.length === 2 ? `${aoShape[0]}_${aoShape[1]}` : aoShape}`,
          x: 0,
          y: axisLen + 36,
          fontSize: 22,
          color: theme.colors.textPrimary,
          halo: true
        }
      )
    ] });
  };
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
        elementLabel && /* @__PURE__ */ jsxs7("g", { transform: `translate(${width / 2}, 52)`, children: [
          /* @__PURE__ */ jsx7(
            "rect",
            {
              x: -250,
              y: -28,
              width: 500,
              height: 56,
              rx: 12,
              fill: theme.colors.surfaceOverlay,
              stroke: theme.colors.border,
              strokeWidth: 1.8
            }
          ),
          /* @__PURE__ */ jsx7(
            SvgLatex6,
            {
              latex: elementLabel,
              x: 0,
              y: 0,
              fontSize: 26,
              color: theme.colors.textPrimary
            }
          )
        ] }),
        showBoxes && /* @__PURE__ */ jsxs7("g", { children: [
          subshells.map((sh, sIdx) => {
            const groupStart = cursorX;
            const groupWidth = sh.boxes.length * (boxSize + boxGap) - boxGap;
            cursorX += groupWidth + subshellGap;
            return /* @__PURE__ */ jsxs7("g", { children: [
              sh.boxes.map((state, bIdx) => {
                const bx = groupStart + bIdx * (boxSize + boxGap);
                const by = boxesY;
                const slotIdx = slotCounter++;
                const spinUpProg = interpolate6(
                  localFrame - slotIdx * 5,
                  [0, 12],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                );
                const spinDownProg = interpolate6(
                  localFrame - (slotIdx * 5 + 8),
                  [0, 12],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                );
                return /* @__PURE__ */ jsxs7("g", { children: [
                  /* @__PURE__ */ jsx7(
                    "rect",
                    {
                      x: bx,
                      y: by,
                      width: boxSize,
                      height: boxSize,
                      rx: 6,
                      fill: sh.highlight ? theme.colors.accentSoft : theme.colors.surfaceElevated,
                      stroke: sh.highlight ? theme.colors.accent : theme.colors.border,
                      strokeWidth: sh.highlight ? 2.6 : 2
                    }
                  ),
                  (state === "up" || state === "paired") && renderSpinArrow(
                    bx + (state === "paired" ? boxSize * 0.34 : boxSize * 0.5),
                    by + boxSize / 2,
                    "up",
                    theme.colors.accent,
                    spinUpProg
                  ),
                  (state === "down" || state === "paired") && renderSpinArrow(
                    bx + (state === "paired" ? boxSize * 0.66 : boxSize * 0.5),
                    by + boxSize / 2,
                    "down",
                    theme.colors.warning,
                    spinDownProg
                  )
                ] }, `box-${sIdx}-${bIdx}`);
              }),
              /* @__PURE__ */ jsx7(
                SvgLatex6,
                {
                  latex: sh.label,
                  x: groupStart + groupWidth / 2,
                  y: boxesY + boxSize + 28,
                  fontSize: 22,
                  color: sh.highlight ? theme.colors.accent : theme.colors.textSecondary
                }
              )
            ] }, `sub-${sIdx}`);
          }),
          showRulesCheck && /* @__PURE__ */ jsxs7("g", { transform: `translate(${boxesCenterX - 210}, ${boxesY + boxSize + 72})`, children: [
            /* @__PURE__ */ jsx7(
              "rect",
              {
                x: 0,
                y: 0,
                width: 420,
                height: 52,
                rx: 10,
                fill: theme.colors.surfaceOverlay,
                stroke: theme.colors.borderSubtle,
                strokeWidth: 1.6
              }
            ),
            /* @__PURE__ */ jsx7(
              "text",
              {
                x: 210,
                y: 32,
                textAnchor: "middle",
                fill: theme.colors.success,
                fontSize: 18,
                fontWeight: 600,
                fontFamily: theme.typography.fontFamily,
                children: "Hund & Pauli: Ph\xE2n b\u1ED1 \u0111\u1EC1u spin c\xF9ng chi\u1EC1u tr\u01B0\u1EDBc khi gh\xE9p \u0111\xF4i"
              }
            )
          ] })
        ] }),
        showShapes && renderAoShape()
      ]
    }
  );
};

// src/libs/chemistry/PeriodicTableHighlight.tsx
import { spring as spring4 } from "remotion";
import { SvgLatex as SvgLatex7, useSafeFrame as useSafeFrame8, useSafeVideoConfig as useSafeVideoConfig5, useVideoTheme as useVideoTheme8 } from "@lib/core";
import { jsx as jsx8, jsxs as jsxs8 } from "react/jsx-runtime";
var ELEMENTS = [
  { z: 1, symbol: "H", name: "Hydrogen", mass: "1.008", en: "2.20", config: "1s^1", period: 1, group: 1 },
  { z: 2, symbol: "He", name: "Helium", mass: "4.003", en: "\u2014", config: "1s^2", period: 1, group: 18 },
  { z: 3, symbol: "Li", name: "Lithium", mass: "6.94", en: "0.98", config: "[He]\\,2s^1", period: 2, group: 1 },
  { z: 4, symbol: "Be", name: "Beryllium", mass: "9.01", en: "1.57", config: "[He]\\,2s^2", period: 2, group: 2 },
  { z: 5, symbol: "B", name: "Boron", mass: "10.81", en: "2.04", config: "[He]\\,2s^2 2p^1", period: 2, group: 13 },
  { z: 6, symbol: "C", name: "Carbon", mass: "12.01", en: "2.55", config: "[He]\\,2s^2 2p^2", period: 2, group: 14 },
  { z: 7, symbol: "N", name: "Nitrogen", mass: "14.01", en: "3.04", config: "[He]\\,2s^2 2p^3", period: 2, group: 15 },
  { z: 8, symbol: "O", name: "Oxygen", mass: "16.00", en: "3.44", config: "[He]\\,2s^2 2p^4", period: 2, group: 16 },
  { z: 9, symbol: "F", name: "Fluorine", mass: "19.00", en: "3.98", config: "[He]\\,2s^2 2p^5", period: 2, group: 17 },
  { z: 10, symbol: "Ne", name: "Neon", mass: "20.18", en: "\u2014", config: "[He]\\,2s^2 2p^6", period: 2, group: 18 },
  { z: 11, symbol: "Na", name: "Sodium", mass: "22.99", en: "0.93", config: "[Ne]\\,3s^1", period: 3, group: 1 },
  { z: 12, symbol: "Mg", name: "Magnesium", mass: "24.31", en: "1.31", config: "[Ne]\\,3s^2", period: 3, group: 2 },
  { z: 13, symbol: "Al", name: "Aluminium", mass: "26.98", en: "1.61", config: "[Ne]\\,3s^2 3p^1", period: 3, group: 13 },
  { z: 14, symbol: "Si", name: "Silicon", mass: "28.09", en: "1.90", config: "[Ne]\\,3s^2 3p^2", period: 3, group: 14 },
  { z: 15, symbol: "P", name: "Phosphorus", mass: "30.97", en: "2.19", config: "[Ne]\\,3s^2 3p^3", period: 3, group: 15 },
  { z: 16, symbol: "S", name: "Sulfur", mass: "32.06", en: "2.58", config: "[Ne]\\,3s^2 3p^4", period: 3, group: 16 },
  { z: 17, symbol: "Cl", name: "Chlorine", mass: "35.45", en: "3.16", config: "[Ne]\\,3s^2 3p^5", period: 3, group: 17 },
  { z: 18, symbol: "Ar", name: "Argon", mass: "39.95", en: "\u2014", config: "[Ne]\\,3s^2 3p^6", period: 3, group: 18 },
  { z: 19, symbol: "K", name: "Potassium", mass: "39.10", en: "0.82", config: "[Ar]\\,4s^1", period: 4, group: 1 },
  { z: 20, symbol: "Ca", name: "Calcium", mass: "40.08", en: "1.00", config: "[Ar]\\,4s^2", period: 4, group: 2 },
  { z: 21, symbol: "Sc", name: "Scandium", mass: "44.96", en: "1.36", config: "[Ar]\\,3d^1 4s^2", period: 4, group: 3 },
  { z: 22, symbol: "Ti", name: "Titanium", mass: "47.87", en: "1.54", config: "[Ar]\\,3d^2 4s^2", period: 4, group: 4 },
  { z: 23, symbol: "V", name: "Vanadium", mass: "50.94", en: "1.63", config: "[Ar]\\,3d^3 4s^2", period: 4, group: 5 },
  { z: 24, symbol: "Cr", name: "Chromium", mass: "52.00", en: "1.66", config: "[Ar]\\,3d^5 4s^1", period: 4, group: 6 },
  { z: 25, symbol: "Mn", name: "Manganese", mass: "54.94", en: "1.55", config: "[Ar]\\,3d^5 4s^2", period: 4, group: 7 },
  { z: 26, symbol: "Fe", name: "Iron", mass: "55.85", en: "1.83", config: "[Ar]\\,3d^6 4s^2", period: 4, group: 8 },
  { z: 27, symbol: "Co", name: "Cobalt", mass: "58.93", en: "1.88", config: "[Ar]\\,3d^7 4s^2", period: 4, group: 9 },
  { z: 28, symbol: "Ni", name: "Nickel", mass: "58.69", en: "1.91", config: "[Ar]\\,3d^8 4s^2", period: 4, group: 10 },
  { z: 29, symbol: "Cu", name: "Copper", mass: "63.55", en: "1.90", config: "[Ar]\\,3d^{10} 4s^1", period: 4, group: 11 },
  { z: 30, symbol: "Zn", name: "Zinc", mass: "65.38", en: "1.65", config: "[Ar]\\,3d^{10} 4s^2", period: 4, group: 12 },
  { z: 31, symbol: "Ga", name: "Gallium", mass: "69.72", en: "1.81", config: "[Ar]\\,3d^{10} 4s^2 4p^1", period: 4, group: 13 },
  { z: 32, symbol: "Ge", name: "Germanium", mass: "72.63", en: "2.01", config: "[Ar]\\,3d^{10} 4s^2 4p^2", period: 4, group: 14 },
  { z: 33, symbol: "As", name: "Arsenic", mass: "74.92", en: "2.18", config: "[Ar]\\,3d^{10} 4s^2 4p^3", period: 4, group: 15 },
  { z: 34, symbol: "Se", name: "Selenium", mass: "78.97", en: "2.55", config: "[Ar]\\,3d^{10} 4s^2 4p^4", period: 4, group: 16 },
  { z: 35, symbol: "Br", name: "Bromine", mass: "79.90", en: "2.96", config: "[Ar]\\,3d^{10} 4s^2 4p^5", period: 4, group: 17 },
  { z: 36, symbol: "Kr", name: "Krypton", mass: "83.80", en: "3.00", config: "[Ar]\\,3d^{10} 4s^2 4p^6", period: 4, group: 18 },
  { z: 37, symbol: "Rb", name: "Rubidium", mass: "85.47", en: "0.82", config: "[Kr]\\,5s^1", period: 5, group: 1 },
  { z: 38, symbol: "Sr", name: "Strontium", mass: "87.62", en: "0.95", config: "[Kr]\\,5s^2", period: 5, group: 2 },
  { z: 47, symbol: "Ag", name: "Silver", mass: "107.87", en: "1.93", config: "[Kr]\\,4d^{10} 5s^1", period: 5, group: 11 },
  { z: 53, symbol: "I", name: "Iodine", mass: "126.90", en: "2.66", config: "[Kr]\\,4d^{10} 5s^2 5p^5", period: 5, group: 17 },
  { z: 54, symbol: "Xe", name: "Xenon", mass: "131.29", en: "2.60", config: "[Kr]\\,4d^{10} 5s^2 5p^6", period: 5, group: 18 },
  { z: 55, symbol: "Cs", name: "Caesium", mass: "132.91", en: "0.79", config: "[Xe]\\,6s^1", period: 6, group: 1 },
  { z: 56, symbol: "Ba", name: "Barium", mass: "137.33", en: "0.89", config: "[Xe]\\,6s^2", period: 6, group: 2 },
  { z: 79, symbol: "Au", name: "Gold", mass: "196.97", en: "2.54", config: "[Xe]\\,4f^{14} 5d^{10} 6s^1", period: 6, group: 11 },
  { z: 82, symbol: "Pb", name: "Lead", mass: "207.2", en: "2.33", config: "[Xe]\\,4f^{14} 5d^{10} 6s^2 6p^2", period: 6, group: 14 }
];
var PeriodicTableHighlight = ({
  mode = "compact",
  highlightElements = [
    { z: 11, badge: "IA" },
    { z: 17, badge: "VIIA" }
  ],
  zoomAtomicNumber = 11,
  trendOverlay = "electronegativity",
  delayFrames = 0,
  width = 1080,
  height = 600,
  ariaLabel = "Periodic table element and trend explorer",
  style
}) => {
  const theme = useVideoTheme8();
  const frame = useSafeFrame8();
  const { fps } = useSafeVideoConfig5();
  const localFrame = Math.max(0, frame - delayFrames);
  const zoomScale = spring4({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 130 }
  });
  const maxPeriod = mode === "compact" ? 4 : 6;
  const visibleElements = ELEMENTS.filter((e) => e.period <= maxPeriod);
  const highlightMap = new Map(highlightElements.map((h) => [h.z, h]));
  const zoomed = ELEMENTS.find((e) => e.z === zoomAtomicNumber) ?? ELEMENTS[10];
  const tableLeft = 64;
  const tableTop = 94;
  const cellW = 51;
  const cellH = mode === "compact" ? 58 : 48;
  const cellGap = 3;
  const zoomBoxX = tableLeft + 2 * (cellW + cellGap) + 12;
  const zoomBoxY = tableTop + 4;
  const zoomBoxW = 460;
  const zoomBoxH = 116;
  const trendText = trendOverlay === "electronegativity" ? { row: "\u0110\u1ED9 \xE2m \u0111i\u1EC7n \u03C7 t\u0103ng \u2192", col: "\u2190 \u03C7 gi\u1EA3m" } : trendOverlay === "radius" ? { row: "B\xE1n k\xEDnh R gi\u1EA3m \u2192", col: "\u2193 R t\u0103ng" } : trendOverlay === "metallic" ? { row: "T\xEDnh kim lo\u1EA1i gi\u1EA3m \u2192", col: "\u2193 Kim lo\u1EA1i t\u0103ng" } : null;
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
        trendText && /* @__PURE__ */ jsxs8("g", { children: [
          /* @__PURE__ */ jsx8(
            "line",
            {
              x1: tableLeft + 24,
              y1: tableTop - 42,
              x2: tableLeft + 18 * (cellW + cellGap) - 24,
              y2: tableTop - 42,
              stroke: theme.colors.accent,
              strokeWidth: 2.5
            }
          ),
          /* @__PURE__ */ jsx8(
            "polygon",
            {
              points: `${tableLeft + 18 * (cellW + cellGap) - 16},${tableTop - 42} ${tableLeft + 18 * (cellW + cellGap) - 28},${tableTop - 48} ${tableLeft + 18 * (cellW + cellGap) - 28},${tableTop - 36}`,
              fill: theme.colors.accent
            }
          ),
          /* @__PURE__ */ jsx8(
            "text",
            {
              x: tableLeft + 9 * (cellW + cellGap),
              y: tableTop - 52,
              textAnchor: "middle",
              fill: theme.colors.accent,
              fontSize: 16,
              fontWeight: 600,
              fontFamily: theme.typography.fontFamily,
              children: trendText.row
            }
          ),
          /* @__PURE__ */ jsx8(
            "line",
            {
              x1: tableLeft - 24,
              y1: tableTop + 12,
              x2: tableLeft - 24,
              y2: tableTop + maxPeriod * (cellH + cellGap) - 10,
              stroke: theme.colors.warning,
              strokeWidth: 2.5
            }
          ),
          /* @__PURE__ */ jsx8(
            "polygon",
            {
              points: `${tableLeft - 24},${tableTop + maxPeriod * (cellH + cellGap)} ${tableLeft - 30},${tableTop + maxPeriod * (cellH + cellGap) - 12} ${tableLeft - 18},${tableTop + maxPeriod * (cellH + cellGap) - 12}`,
              fill: theme.colors.warning
            }
          )
        ] }),
        visibleElements.map((el) => {
          const cx = tableLeft + (el.group - 1) * (cellW + cellGap);
          const cy = tableTop + (el.period - 1) * (cellH + cellGap);
          const hl = highlightMap.get(el.z);
          const isZoomed = el.z === zoomed.z;
          const fillCol = hl ? hl.color ?? theme.colors.accentSoft : isZoomed ? theme.colors.accentSoft : theme.colors.surfaceElevated;
          const strokeCol = isZoomed ? theme.colors.warning : hl ? hl.color ?? theme.colors.accent : theme.colors.borderSubtle;
          return /* @__PURE__ */ jsxs8("g", { children: [
            /* @__PURE__ */ jsx8(
              "rect",
              {
                x: cx,
                y: cy,
                width: cellW,
                height: cellH,
                rx: 6,
                fill: fillCol,
                stroke: strokeCol,
                strokeWidth: isZoomed || hl ? 2.4 : 1.2
              }
            ),
            /* @__PURE__ */ jsx8(
              "text",
              {
                x: cx + 5,
                y: cy + 14,
                fontSize: 11,
                fontWeight: 600,
                fill: theme.colors.textMuted,
                fontFamily: theme.typography.fontFamily,
                children: el.z
              }
            ),
            /* @__PURE__ */ jsx8(
              "text",
              {
                x: cx + cellW / 2,
                y: cy + cellH * 0.62,
                textAnchor: "middle",
                fontSize: 18,
                fontWeight: 700,
                fill: theme.colors.textPrimary,
                fontFamily: theme.typography.fontFamily,
                children: el.symbol
              }
            ),
            hl?.badge && /* @__PURE__ */ jsx8(
              "text",
              {
                x: cx + cellW - 4,
                y: cy + 13,
                textAnchor: "end",
                fontSize: 10,
                fontWeight: 700,
                fill: theme.colors.warning,
                fontFamily: theme.typography.fontFamily,
                children: hl.badge
              }
            )
          ] }, `el-${el.z}`);
        }),
        /* @__PURE__ */ jsxs8(
          "g",
          {
            transform: `translate(${zoomBoxX + zoomBoxW / 2}, ${zoomBoxY + zoomBoxH / 2}) scale(${zoomScale.toFixed(3)}) translate(${-zoomBoxW / 2}, ${-zoomBoxH / 2})`,
            children: [
              /* @__PURE__ */ jsx8(
                "rect",
                {
                  x: 0,
                  y: 0,
                  width: zoomBoxW,
                  height: zoomBoxH,
                  rx: 14,
                  fill: theme.colors.surfaceOverlay,
                  stroke: theme.colors.warning,
                  strokeWidth: 2.2
                }
              ),
              /* @__PURE__ */ jsx8(
                "rect",
                {
                  x: 14,
                  y: 14,
                  width: 88,
                  height: 88,
                  rx: 10,
                  fill: theme.colors.accentSoft,
                  stroke: theme.colors.accent,
                  strokeWidth: 2
                }
              ),
              /* @__PURE__ */ jsxs8(
                "text",
                {
                  x: 22,
                  y: 33,
                  fontSize: 14,
                  fontWeight: 700,
                  fill: theme.colors.accent,
                  fontFamily: theme.typography.fontFamily,
                  children: [
                    "Z = ",
                    zoomed.z
                  ]
                }
              ),
              /* @__PURE__ */ jsx8(
                "text",
                {
                  x: 58,
                  y: 74,
                  textAnchor: "middle",
                  fontSize: 34,
                  fontWeight: 800,
                  fill: theme.colors.textPrimary,
                  fontFamily: theme.typography.fontFamily,
                  children: zoomed.symbol
                }
              ),
              /* @__PURE__ */ jsxs8(
                "text",
                {
                  x: 58,
                  y: 94,
                  textAnchor: "middle",
                  fontSize: 12,
                  fill: theme.colors.textMuted,
                  fontFamily: theme.typography.fontFamily,
                  children: [
                    "M = ",
                    zoomed.mass
                  ]
                }
              ),
              /* @__PURE__ */ jsxs8(
                "text",
                {
                  x: 122,
                  y: 36,
                  fontSize: 20,
                  fontWeight: 700,
                  fill: theme.colors.textPrimary,
                  fontFamily: theme.typography.fontFamily,
                  children: [
                    zoomed.name,
                    " (Chu k\u1EF3 ",
                    zoomed.period,
                    ", Nh\xF3m ",
                    zoomed.group,
                    ")"
                  ]
                }
              ),
              /* @__PURE__ */ jsx8(
                SvgLatex7,
                {
                  latex: `\\text{C\u1EA5u h\xECnh: } ${zoomed.config}`,
                  x: 260,
                  y: 64,
                  fontSize: 19,
                  color: theme.colors.accent
                }
              ),
              /* @__PURE__ */ jsx8(
                SvgLatex7,
                {
                  latex: `\\chi_{\\text{Pauling}} = ${zoomed.en}`,
                  x: 260,
                  y: 94,
                  fontSize: 18,
                  color: theme.colors.warning
                }
              )
            ]
          }
        )
      ]
    }
  );
};

// src/libs/chemistry/TitrationBench.tsx
import { useMemo as useMemo4 } from "react";
import { interpolateColors as interpolateColors2 } from "remotion";
import { mapDomainToSvg as mapDomainToSvg2, niceTickValues, SvgLatex as SvgLatex8, useSafeFrame as useSafeFrame9, useSafeVideoConfig as useSafeVideoConfig6, useSvgId as useSvgId2, useVideoTheme as useVideoTheme9 } from "@lib/core";
import { jsx as jsx9, jsxs as jsxs9 } from "react/jsx-runtime";
var computeTitrationPh = (vb, va, ca, cb, mode, pKa) => {
  const kw = 1e-14;
  const vTot = Math.max(1e-6, va + Math.max(0, vb));
  const cNa = cb * Math.max(0, vb) / vTot;
  const cAcid = ca * va / vTot;
  if (mode === "strong-acid-strong-base") {
    const delta = cAcid - cNa;
    const hPlus = 0.5 * (delta + Math.sqrt(delta * delta + 4 * kw));
    return Math.max(0, Math.min(14, -Math.log10(Math.max(1e-14, hPlus))));
  }
  const ka = Math.pow(10, -pKa);
  let lo = 0;
  let hi = 14;
  for (let i = 0; i < 28; i++) {
    const mid = 0.5 * (lo + hi);
    const h = Math.pow(10, -mid);
    const f = h + cNa - kw / h - cAcid * ka / (ka + h);
    if (f > 0) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return 0.5 * (lo + hi);
};
var getIndicatorColors = (indicator, ph) => {
  if (indicator === "methyl-orange") {
    return {
      color: interpolateColors2(ph, [3.1, 4.4], ["#ef4444", "#facc15"]),
      range: [3.1, 4.4],
      label: "Methyl da cam (3.1\u20134.4)"
    };
  }
  if (indicator === "bromothymol-blue") {
    return {
      color: interpolateColors2(ph, [6, 7.6], ["#facc15", "#2563eb"]),
      range: [6, 7.6],
      label: "Bromothymol xanh (6.0\u20137.6)"
    };
  }
  return {
    color: interpolateColors2(ph, [8.2, 10], ["#bae6fd", "#ec4899"]),
    range: [8.2, 10],
    label: "Phenolphtalein (8.2\u201310.0)"
  };
};
var TitrationBench = ({
  analyteFormula = "\\text{HCl}",
  titrantFormula = "\\text{NaOH}",
  analyteVolumeMl = 25,
  analyteMolarity = 0.1,
  titrantMolarity = 0.1,
  mode = "strong-acid-strong-base",
  pKa = 4.76,
  indicator = "phenolphthalein",
  volumeAddedAt = (t) => Math.min(45, t * 11),
  width = 1080,
  height = 640,
  delayFrames = 0,
  ariaLabel = "Acid-base titration bench and pH curve simulation",
  style
}) => {
  const theme = useVideoTheme9();
  const frame = useSafeFrame9();
  const { fps } = useSafeVideoConfig6();
  const flaskClipId = useSvgId2("flask-clip");
  const t = Math.max(0, frame - delayFrames) / fps;
  const maxVol = Math.max(30, analyteVolumeMl * analyteMolarity / Math.max(0.01, titrantMolarity) * 1.8);
  const vAdded = Math.max(
    0,
    Math.min(maxVol, typeof volumeAddedAt === "function" ? volumeAddedAt(t) : volumeAddedAt)
  );
  const vEq = analyteVolumeMl * analyteMolarity / Math.max(0.01, titrantMolarity);
  const phEq = computeTitrationPh(vEq, analyteVolumeMl, analyteMolarity, titrantMolarity, mode, pKa);
  const curPh = computeTitrationPh(vAdded, analyteVolumeMl, analyteMolarity, titrantMolarity, mode, pKa);
  const indInfo = getIndicatorColors(indicator, curPh);
  const benchCx = 230;
  const bTop = 64;
  const bBottom = 266;
  const bFillRatio = Math.max(0.08, 1 - vAdded / maxVol);
  const bLiquidTop = bBottom - (bBottom - bTop - 16) * bFillRatio;
  const dropPhase = t * 2.4 % 1;
  const isDripping = typeof volumeAddedAt === "function" && vAdded < maxVol - 0.1;
  const plotLeft = 490;
  const plotRight = width - 58;
  const plotTop = 76;
  const plotBottom = height - 92;
  const toX = (v) => mapDomainToSvg2(v, [0, maxVol], [plotLeft, plotRight]);
  const toY = (p) => mapDomainToSvg2(p, [0, 14], [plotBottom, plotTop]);
  const { curvePts, eqX, eqY, xTicks } = useMemo4(() => {
    const pts = [];
    const steps = 110;
    for (let i = 0; i <= steps; i++) {
      const v = maxVol * i / steps;
      const p = computeTitrationPh(v, analyteVolumeMl, analyteMolarity, titrantMolarity, mode, pKa);
      pts.push(`${toX(v).toFixed(1)},${toY(p).toFixed(1)}`);
    }
    return {
      curvePts: pts,
      eqX: toX(vEq),
      eqY: toY(phEq),
      xTicks: niceTickValues([0, maxVol], 5)
    };
  }, [maxVol, analyteVolumeMl, analyteMolarity, titrantMolarity, mode, pKa, vEq, phEq]);
  const curDotX = toX(vAdded);
  const curDotY = toY(curPh);
  return /* @__PURE__ */ jsxs9(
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
        /* @__PURE__ */ jsx9("defs", { children: /* @__PURE__ */ jsx9("clipPath", { id: flaskClipId, children: /* @__PURE__ */ jsx9("path", { d: `M ${benchCx - 22} 335 L ${benchCx - 22} 388 L ${benchCx - 92} 510 Q ${benchCx - 98} 524 ${benchCx - 80} 524 L ${benchCx + 80} 524 Q ${benchCx + 98} 524 ${benchCx + 92} 510 L ${benchCx + 22} 388 L ${benchCx + 22} 335 Z` }) }) }),
        /* @__PURE__ */ jsx9("rect", { x: 82, y: 56, width: 12, height: 496, rx: 4, fill: theme.colors.surfaceElevated, stroke: theme.colors.border, strokeWidth: 1.6 }),
        /* @__PURE__ */ jsx9("rect", { x: 58, y: 548, width: 250, height: 16, rx: 5, fill: theme.colors.surfaceElevated, stroke: theme.colors.border, strokeWidth: 1.6 }),
        /* @__PURE__ */ jsx9("line", { x1: 94, y1: 142, x2: benchCx - 16, y2: 142, stroke: theme.colors.textMuted, strokeWidth: 6 }),
        /* @__PURE__ */ jsx9(
          "rect",
          {
            x: benchCx - 15,
            y: bLiquidTop,
            width: 30,
            height: bBottom - bLiquidTop,
            fill: theme.colors.accent,
            fillOpacity: 0.35
          }
        ),
        /* @__PURE__ */ jsx9(
          "rect",
          {
            x: benchCx - 15,
            y: bTop,
            width: 30,
            height: bBottom - bTop,
            fill: "none",
            stroke: theme.colors.textSecondary,
            strokeWidth: 3,
            rx: 3
          }
        ),
        [0.2, 0.4, 0.6, 0.8].map((r) => /* @__PURE__ */ jsx9(
          "line",
          {
            x1: benchCx - 14,
            y1: bTop + (bBottom - bTop) * r,
            x2: benchCx - 2,
            y2: bTop + (bBottom - bTop) * r,
            stroke: theme.colors.textMuted,
            strokeWidth: 1.6
          },
          `bt-${r}`
        )),
        /* @__PURE__ */ jsx9(
          "polygon",
          {
            points: `${benchCx - 10},${bBottom} ${benchCx + 10},${bBottom} ${benchCx + 3},${bBottom + 44} ${benchCx - 3},${bBottom + 44}`,
            fill: "none",
            stroke: theme.colors.textSecondary,
            strokeWidth: 2.5
          }
        ),
        /* @__PURE__ */ jsx9("rect", { x: benchCx - 22, y: bBottom + 14, width: 44, height: 9, rx: 3, fill: theme.colors.warning }),
        /* @__PURE__ */ jsx9(
          SvgLatex8,
          {
            latex: titrantFormula,
            x: benchCx + 42,
            y: 104,
            fontSize: 21,
            color: theme.colors.accent,
            anchor: "start"
          }
        ),
        isDripping && /* @__PURE__ */ jsx9(
          "circle",
          {
            cx: benchCx,
            cy: bBottom + 48 + dropPhase * 92,
            r: 4.2,
            fill: theme.colors.accent
          }
        ),
        /* @__PURE__ */ jsx9("g", { clipPath: `url(#${flaskClipId})`, children: /* @__PURE__ */ jsx9(
          "rect",
          {
            x: benchCx - 100,
            y: 442 - Math.min(34, vAdded / maxVol * 34),
            width: 200,
            height: 120,
            fill: indInfo.color,
            fillOpacity: 0.78
          }
        ) }),
        /* @__PURE__ */ jsx9(
          "path",
          {
            d: `M ${benchCx - 28} 325 L ${benchCx - 22} 335 L ${benchCx - 22} 388 L ${benchCx - 92} 510 Q ${benchCx - 98} 524 ${benchCx - 80} 524 L ${benchCx + 80} 524 Q ${benchCx + 98} 524 ${benchCx + 92} 510 L ${benchCx + 22} 388 L ${benchCx + 22} 335 L ${benchCx + 28} 325`,
            fill: "none",
            stroke: theme.colors.textSecondary,
            strokeWidth: 3.6,
            strokeLinejoin: "round",
            strokeLinecap: "round"
          }
        ),
        /* @__PURE__ */ jsx9(
          SvgLatex8,
          {
            latex: analyteFormula,
            x: benchCx,
            y: 484,
            fontSize: 22,
            color: theme.colors.textPrimary,
            halo: true
          }
        ),
        /* @__PURE__ */ jsxs9("g", { transform: "translate(52, 574)", children: [
          /* @__PURE__ */ jsx9("rect", { x: 0, y: 0, width: 356, height: 46, rx: 10, fill: theme.colors.surfaceOverlay, stroke: theme.colors.border, strokeWidth: 1.6 }),
          /* @__PURE__ */ jsx9(
            SvgLatex8,
            {
              latex: `V = ${vAdded.toFixed(1)}\\,\\text{mL},\\;\\; \\text{pH} = ${curPh.toFixed(2)}`,
              x: 178,
              y: 23,
              fontSize: 20,
              color: theme.colors.textPrimary
            }
          )
        ] }),
        /* @__PURE__ */ jsx9(
          "rect",
          {
            x: plotLeft,
            y: toY(indInfo.range[1]),
            width: plotRight - plotLeft,
            height: toY(indInfo.range[0]) - toY(indInfo.range[1]),
            fill: theme.colors.warning,
            fillOpacity: 0.12
          }
        ),
        /* @__PURE__ */ jsx9(
          "text",
          {
            x: plotRight - 8,
            y: toY(indInfo.range[1]) + 18,
            textAnchor: "end",
            fontSize: 13,
            fontWeight: 600,
            fill: theme.colors.warning,
            fontFamily: theme.typography.fontFamily,
            children: indInfo.label
          }
        ),
        [2, 4, 7, 10, 12].map((pv) => /* @__PURE__ */ jsxs9("g", { children: [
          /* @__PURE__ */ jsx9(
            "line",
            {
              x1: plotLeft,
              y1: toY(pv),
              x2: plotRight,
              y2: toY(pv),
              stroke: pv === 7 ? theme.colors.border : theme.colors.borderSubtle,
              strokeWidth: pv === 7 ? 1.8 : 1.2,
              strokeDasharray: "5 5"
            }
          ),
          /* @__PURE__ */ jsx9(SvgLatex8, { latex: `${pv}`, x: plotLeft - 22, y: toY(pv), fontSize: 16, color: theme.colors.textMuted })
        ] }, `phg-${pv}`)),
        xTicks.map((tv) => /* @__PURE__ */ jsxs9("g", { children: [
          /* @__PURE__ */ jsx9("line", { x1: toX(tv), y1: plotBottom, x2: toX(tv), y2: plotBottom + 7, stroke: theme.colors.axis, strokeWidth: 2 }),
          /* @__PURE__ */ jsx9(SvgLatex8, { latex: `${tv}`, x: toX(tv), y: plotBottom + 24, fontSize: 16, color: theme.colors.textMuted })
        ] }, `vt-${tv}`)),
        /* @__PURE__ */ jsx9("line", { x1: plotLeft, y1: plotBottom, x2: plotRight + 16, y2: plotBottom, stroke: theme.colors.axis, strokeWidth: 2.6 }),
        /* @__PURE__ */ jsx9("line", { x1: plotLeft, y1: plotBottom, x2: plotLeft, y2: plotTop - 16, stroke: theme.colors.axis, strokeWidth: 2.6 }),
        /* @__PURE__ */ jsx9(SvgLatex8, { latex: "\\text{pH}", x: plotLeft - 26, y: plotTop - 22, fontSize: 20, color: theme.colors.textPrimary }),
        /* @__PURE__ */ jsx9(SvgLatex8, { latex: "V_{\\text{NaOH}}\\,(\\text{mL})", x: (plotLeft + plotRight) / 2, y: plotBottom + 52, fontSize: 19, color: theme.colors.textPrimary }),
        /* @__PURE__ */ jsx9(
          "polyline",
          {
            points: curvePts.join(" "),
            fill: "none",
            stroke: theme.colors.accent,
            strokeWidth: 3.8,
            strokeLinecap: "round",
            strokeLinejoin: "round"
          }
        ),
        /* @__PURE__ */ jsx9("line", { x1: eqX, y1: plotBottom, x2: eqX, y2: eqY, stroke: theme.colors.success, strokeWidth: 1.6, strokeDasharray: "5 5" }),
        /* @__PURE__ */ jsx9("circle", { cx: eqX, cy: eqY, r: 6, fill: theme.colors.success }),
        /* @__PURE__ */ jsx9(
          SvgLatex8,
          {
            latex: `E(${vEq.toFixed(1)};\\,${phEq.toFixed(1)})`,
            x: eqX + 54,
            y: eqY - 16,
            fontSize: 17,
            color: theme.colors.success,
            halo: true
          }
        ),
        /* @__PURE__ */ jsx9(
          "circle",
          {
            cx: curDotX,
            cy: curDotY,
            r: 8.5,
            fill: indInfo.color,
            stroke: theme.colors.textPrimary,
            strokeWidth: 2.5
          }
        )
      ]
    }
  );
};

// src/libs/chemistry/ElectrochemicalCell.tsx
import { useMemo as useMemo5 } from "react";
import { interpolate as interpolate7, random as random2 } from "remotion";
import { SvgLatex as SvgLatex9, useSafeFrame as useSafeFrame10, useSafeVideoConfig as useSafeVideoConfig7, useSvgId as useSvgId3, useVideoTheme as useVideoTheme10 } from "@lib/core";
import { jsx as jsx10, jsxs as jsxs10 } from "react/jsx-runtime";
var ElectrochemicalCell = ({
  cellType = "galvanic",
  anode = { metal: "Zn", ion: "Zn^{2+}", standardPotential: -0.76, color: "#94a3b8" },
  cathode = { metal: "Cu", ion: "Cu^{2+}", standardPotential: 0.34, color: "#d97706" },
  saltBridge = "KCl",
  showElectronFlow = true,
  showVoltmeter = true,
  electrolyteFormula = "\\text{CuSO}_4\\text{ (dd)}",
  currentAmps = 5,
  molarMassA = 64,
  valenceN = 2,
  anodeReaction = "2\\text{H}_2\\text{O} \\to \\text{O}_2\\uparrow + 4\\text{H}^+ + 4e",
  cathodeReaction = "\\text{Cu}^{2+} + 2e \\to \\text{Cu}",
  anodeGas = true,
  cathodeGas = false,
  seed = "electrochem",
  delayFrames = 0,
  width = 1040,
  height = 640,
  ariaLabel = "Electrochemical galvanic or Faraday electrolysis cell",
  style
}) => {
  const theme = useVideoTheme10();
  const frame = useSafeFrame10();
  const { fps } = useSafeVideoConfig7();
  const tankClipId = useSvgId3("echem-clip");
  const t = Math.max(0, frame - delayFrames) / fps;
  const reactionProg = interpolate7(frame - delayFrames, [10, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const bubbles = useMemo5(() => {
    const out = [];
    for (let i = 0; i < 12; i++) {
      out.push({
        xOff: (random2(`${seed}-gx-${i}`) - 0.5) * 32,
        phase: random2(`${seed}-gp-${i}`),
        speed: 0.4 + 0.4 * random2(`${seed}-gs-${i}`),
        r: 3 + 3.5 * random2(`${seed}-gr-${i}`)
      });
    }
    return out;
  }, [seed]);
  if (cellType === "galvanic") {
    const eCell = cathode.standardPotential - anode.standardPotential;
    const leftBeakerX = 115;
    const rightBeakerX = 635;
    const beakerW = 290;
    const beakerTop = 275;
    const beakerBottom = 520;
    const liqTop2 = 328;
    const anodeCenterX = leftBeakerX + 100;
    const cathodeCenterX = rightBeakerX + 190;
    const wireY = 122;
    const anodeW = 32 - 8 * reactionProg;
    const cathodeW = 32 + 10 * reactionProg;
    return /* @__PURE__ */ jsxs10(
      "svg",
      {
        width,
        height,
        viewBox: `0 0 ${width} ${height}`,
        "aria-label": ariaLabel,
        style: { display: "block", maxWidth: "100%", height: "auto", fontFamily: theme.typography.fontFamily, ...style },
        children: [
          /* @__PURE__ */ jsx10(
            "polyline",
            {
              points: `${anodeCenterX},230 ${anodeCenterX},${wireY} ${cathodeCenterX},${wireY} ${cathodeCenterX},230`,
              fill: "none",
              stroke: theme.colors.textSecondary,
              strokeWidth: 4,
              strokeLinejoin: "round"
            }
          ),
          showElectronFlow && Array.from({ length: 6 }, (_, idx) => {
            const u = (idx / 6 + t * 0.28) % 1;
            const ex = anodeCenterX + u * (cathodeCenterX - anodeCenterX);
            return /* @__PURE__ */ jsxs10("g", { children: [
              /* @__PURE__ */ jsx10("circle", { cx: ex, cy: wireY, r: 6.5, fill: theme.colors.warning }),
              /* @__PURE__ */ jsx10(
                "text",
                {
                  x: ex,
                  y: wireY - 14,
                  textAnchor: "middle",
                  fontSize: 13,
                  fontWeight: 700,
                  fill: theme.colors.warning,
                  fontFamily: theme.typography.fontFamily,
                  children: "e\u207B"
                }
              )
            ] }, `el-${idx}`);
          }),
          showVoltmeter && /* @__PURE__ */ jsxs10("g", { transform: `translate(${width / 2}, ${wireY})`, children: [
            /* @__PURE__ */ jsx10("circle", { cx: 0, cy: 0, r: 46, fill: theme.colors.surfaceOverlay, stroke: theme.colors.accent, strokeWidth: 3.2 }),
            /* @__PURE__ */ jsx10(
              SvgLatex9,
              {
                latex: `${eCell.toFixed(2)}\\,\\text{V}`,
                x: 0,
                y: -6,
                fontSize: 19,
                color: theme.colors.accent
              }
            ),
            /* @__PURE__ */ jsx10(
              "text",
              {
                x: 0,
                y: 22,
                textAnchor: "middle",
                fontSize: 12,
                fontWeight: 700,
                fill: theme.colors.textMuted,
                fontFamily: theme.typography.fontFamily,
                children: "VOLTMETER"
              }
            )
          ] }),
          /* @__PURE__ */ jsx10(
            "path",
            {
              d: `M ${leftBeakerX + beakerW - 64} 382 L ${leftBeakerX + beakerW - 64} 232 Q ${leftBeakerX + beakerW - 64} 198 ${leftBeakerX + beakerW - 30} 198 L ${rightBeakerX + 30} 198 Q ${rightBeakerX + 64} 198 ${rightBeakerX + 64} 232 L ${rightBeakerX + 64} 382`,
              fill: "none",
              stroke: theme.colors.surfaceElevated,
              strokeWidth: 26,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ jsx10(
            "path",
            {
              d: `M ${leftBeakerX + beakerW - 64} 382 L ${leftBeakerX + beakerW - 64} 232 Q ${leftBeakerX + beakerW - 64} 198 ${leftBeakerX + beakerW - 30} 198 L ${rightBeakerX + 30} 198 Q ${rightBeakerX + 64} 198 ${rightBeakerX + 64} 232 L ${rightBeakerX + 64} 382`,
              fill: "none",
              stroke: theme.colors.border,
              strokeWidth: 28,
              strokeOpacity: 0.35,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ jsx10(
            SvgLatex9,
            {
              latex: `\\text{C\u1EA7u mu\u1ED1i } ${saltBridge}`,
              x: width / 2,
              y: 198,
              fontSize: 18,
              color: theme.colors.textPrimary,
              halo: true
            }
          ),
          /* @__PURE__ */ jsx10("rect", { x: leftBeakerX, y: liqTop2, width: beakerW, height: beakerBottom - liqTop2, fill: theme.colors.accent, fillOpacity: 0.18 }),
          /* @__PURE__ */ jsx10(
            "polyline",
            {
              points: `${leftBeakerX},${beakerTop} ${leftBeakerX},${beakerBottom} ${leftBeakerX + beakerW},${beakerBottom} ${leftBeakerX + beakerW},${beakerTop}`,
              fill: "none",
              stroke: theme.colors.textSecondary,
              strokeWidth: 3.5
            }
          ),
          /* @__PURE__ */ jsx10(
            "rect",
            {
              x: anodeCenterX - anodeW / 2,
              y: 228,
              width: anodeW,
              height: 240,
              rx: 4,
              fill: anode.color ?? "#94a3b8"
            }
          ),
          /* @__PURE__ */ jsx10(SvgLatex9, { latex: `(-) ${anode.metal}`, x: anodeCenterX - 38, y: 248, fontSize: 20, color: theme.colors.danger, halo: true }),
          /* @__PURE__ */ jsx10(SvgLatex9, { latex: anode.ion, x: leftBeakerX + 185, y: 428, fontSize: 22, color: theme.colors.accent }),
          /* @__PURE__ */ jsx10("rect", { x: rightBeakerX, y: liqTop2, width: beakerW, height: beakerBottom - liqTop2, fill: "#0ea5e9", fillOpacity: 0.22 }),
          /* @__PURE__ */ jsx10(
            "polyline",
            {
              points: `${rightBeakerX},${beakerTop} ${rightBeakerX},${beakerBottom} ${rightBeakerX + beakerW},${beakerBottom} ${rightBeakerX + beakerW},${beakerTop}`,
              fill: "none",
              stroke: theme.colors.textSecondary,
              strokeWidth: 3.5
            }
          ),
          /* @__PURE__ */ jsx10(
            "rect",
            {
              x: cathodeCenterX - cathodeW / 2,
              y: 228,
              width: cathodeW,
              height: 240,
              rx: 4,
              fill: cathode.color ?? "#d97706"
            }
          ),
          /* @__PURE__ */ jsx10(SvgLatex9, { latex: `(+) ${cathode.metal}`, x: cathodeCenterX + 42, y: 248, fontSize: 20, color: theme.colors.success, halo: true }),
          /* @__PURE__ */ jsx10(SvgLatex9, { latex: cathode.ion, x: rightBeakerX + 105, y: 428, fontSize: 22, color: theme.colors.warning }),
          /* @__PURE__ */ jsx10(
            SvgLatex9,
            {
              latex: `\\text{Anode } (-):\\; ${anode.metal} \\to ${anode.ion} + ne`,
              x: leftBeakerX + beakerW / 2,
              y: 568,
              fontSize: 21,
              color: theme.colors.danger
            }
          ),
          /* @__PURE__ */ jsx10(
            SvgLatex9,
            {
              latex: `\\text{Cathode } (+):\\; ${cathode.ion} + me \\to ${cathode.metal}`,
              x: rightBeakerX + beakerW / 2,
              y: 568,
              fontSize: 21,
              color: theme.colors.success
            }
          )
        ]
      }
    );
  }
  const tankLeft = 220;
  const tankRight = width - 220;
  const tankW = tankRight - tankLeft;
  const tankTop = 215;
  const tankBottom = 485;
  const liqTop = 270;
  const anodeX = tankLeft + 150;
  const cathodeX = tankRight - 150;
  const faradayMass = molarMassA * currentAmps * t / (valenceN * 96500);
  return /* @__PURE__ */ jsxs10(
    "svg",
    {
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      "aria-label": ariaLabel,
      style: { display: "block", maxWidth: "100%", height: "auto", fontFamily: theme.typography.fontFamily, ...style },
      children: [
        /* @__PURE__ */ jsx10("defs", { children: /* @__PURE__ */ jsx10("clipPath", { id: tankClipId, children: /* @__PURE__ */ jsx10("rect", { x: tankLeft, y: liqTop, width: tankW, height: tankBottom - liqTop }) }) }),
        /* @__PURE__ */ jsx10(
          "polyline",
          {
            points: `${anodeX},215 ${anodeX},96 ${width / 2 - 22},96`,
            fill: "none",
            stroke: theme.colors.danger,
            strokeWidth: 3.5
          }
        ),
        /* @__PURE__ */ jsx10(
          "polyline",
          {
            points: `${cathodeX},215 ${cathodeX},96 ${width / 2 + 22},96`,
            fill: "none",
            stroke: theme.colors.accent,
            strokeWidth: 3.5
          }
        ),
        /* @__PURE__ */ jsx10("line", { x1: width / 2 - 18, y1: 72, x2: width / 2 - 18, y2: 120, stroke: theme.colors.danger, strokeWidth: 4.5 }),
        /* @__PURE__ */ jsx10("line", { x1: width / 2 + 18, y1: 82, x2: width / 2 + 18, y2: 110, stroke: theme.colors.accent, strokeWidth: 7 }),
        /* @__PURE__ */ jsx10(SvgLatex9, { latex: "+", x: width / 2 - 36, y: 72, fontSize: 22, color: theme.colors.danger }),
        /* @__PURE__ */ jsx10(SvgLatex9, { latex: "-", x: width / 2 + 36, y: 72, fontSize: 22, color: theme.colors.accent }),
        /* @__PURE__ */ jsxs10("g", { clipPath: `url(#${tankClipId})`, children: [
          /* @__PURE__ */ jsx10("rect", { x: tankLeft, y: liqTop, width: tankW, height: tankBottom - liqTop, fill: "#0ea5e9", fillOpacity: 0.22 }),
          /* @__PURE__ */ jsx10("rect", { x: anodeX - 14, y: 205, width: 28, height: 220, rx: 4, fill: theme.colors.textMuted }),
          /* @__PURE__ */ jsx10(
            "rect",
            {
              x: cathodeX - 14 - 4 * reactionProg,
              y: 205,
              width: 28 + 8 * reactionProg,
              height: 220,
              rx: 4,
              fill: cathode.color ?? "#d97706"
            }
          ),
          anodeGas && bubbles.map((b, idx) => {
            const prog = (b.phase + t * b.speed) % 1;
            const by = 415 - prog * (415 - liqTop - 6);
            return /* @__PURE__ */ jsx10(
              "circle",
              {
                cx: anodeX + b.xOff,
                cy: by,
                r: b.r,
                fill: theme.colors.textPrimary,
                fillOpacity: 0.45
              },
              `ag-${idx}`
            );
          }),
          cathodeGas && bubbles.map((b, idx) => {
            const prog = (b.phase + t * b.speed) % 1;
            const by = 415 - prog * (415 - liqTop - 6);
            return /* @__PURE__ */ jsx10(
              "circle",
              {
                cx: cathodeX + b.xOff,
                cy: by,
                r: b.r,
                fill: theme.colors.textPrimary,
                fillOpacity: 0.45
              },
              `cg-${idx}`
            );
          })
        ] }),
        /* @__PURE__ */ jsx10(
          "polyline",
          {
            points: `${tankLeft},${tankTop} ${tankLeft},${tankBottom} ${tankRight},${tankBottom} ${tankRight},${tankTop}`,
            fill: "none",
            stroke: theme.colors.textSecondary,
            strokeWidth: 4
          }
        ),
        /* @__PURE__ */ jsx10(SvgLatex9, { latex: electrolyteFormula, x: width / 2, y: 448, fontSize: 22, color: theme.colors.accent, halo: true }),
        /* @__PURE__ */ jsx10(SvgLatex9, { latex: `\\text{Anode } (+):\\; ${anodeReaction}`, x: anodeX - 30, y: 530, fontSize: 18, color: theme.colors.danger }),
        /* @__PURE__ */ jsx10(SvgLatex9, { latex: `\\text{Cathode } (-):\\; ${cathodeReaction}`, x: cathodeX + 30, y: 530, fontSize: 18, color: theme.colors.success }),
        /* @__PURE__ */ jsxs10("g", { transform: `translate(${width / 2 - 310}, 562)`, children: [
          /* @__PURE__ */ jsx10("rect", { x: 0, y: 0, width: 620, height: 54, rx: 10, fill: theme.colors.surfaceOverlay, stroke: theme.colors.border, strokeWidth: 1.8 }),
          /* @__PURE__ */ jsx10(
            SvgLatex9,
            {
              latex: `m = \\frac{A I t}{n F} = \\frac{${molarMassA} \\cdot ${currentAmps.toFixed(1)} \\cdot ${t.toFixed(1)}}{${valenceN} \\cdot 96500} = ${(faradayMass * 1e3).toFixed(2)}\\,\\text{mg}`,
              x: 310,
              y: 27,
              fontSize: 20,
              color: theme.colors.textPrimary
            }
          )
        ] })
      ]
    }
  );
};

// src/libs/chemistry/PhaseDiagramPT.tsx
import { useMemo as useMemo6 } from "react";
import { interpolate as interpolate8 } from "remotion";
import {
  mapDomainToSvg as mapDomainToSvg3,
  niceTickValues as niceTickValues2,
  SvgLatex as SvgLatex10,
  useSafeFrame as useSafeFrame11,
  useSafeVideoConfig as useSafeVideoConfig8,
  useSvgId as useSvgId4,
  useVideoTheme as useVideoTheme11
} from "@lib/core";
import { jsx as jsx11, jsxs as jsxs11 } from "react/jsx-runtime";
var PRESETS = {
  H2O: {
    formulaLatex: "\\text{H}_2\\text{O}",
    tDomain: [190, 720],
    pDomain: [1e-3, 500],
    triple: { t: 273.16, p: 6e-3 },
    critical: { t: 647.1, p: 217.7 },
    meltTopT: 248,
    vaporMid: { t: 373.15, p: 1 },
    slope: "negative",
    noteLatex: "\\text{N\u01B0\u1EDBc: \u0110\u01B0\u1EDDng n\xF3ng ch\u1EA3y nghi\xEAng tr\xE1i } (dp/dT < 0)",
    pTicks: [1e-3, 0.01, 0.1, 1, 10, 100]
  },
  CO2: {
    formulaLatex: "\\text{CO}_2",
    tDomain: [150, 350],
    pDomain: [0.2, 160],
    triple: { t: 216.6, p: 5.11 },
    critical: { t: 304.1, p: 72.8 },
    meltTopT: 238,
    vaporMid: { t: 255, p: 21 },
    slope: "positive",
    noteLatex: "\\text{CO}_2\\text{: } 1\\text{ atm th\u1EA5p h\u01A1n \u0111i\u1EC3m ba} \\rightarrow \\text{Th\u0103ng hoa tr\u1EF1c ti\u1EBFp}",
    pTicks: [0.5, 1, 5, 20, 100]
  },
  custom: {
    formulaLatex: "\\text{Ch\u1EA5t X}",
    tDomain: [150, 550],
    pDomain: [0.01, 200],
    triple: { t: 260, p: 0.5 },
    critical: { t: 470, p: 80 },
    meltTopT: 286,
    vaporMid: { t: 350, p: 10 },
    slope: "positive",
    noteLatex: "\\text{Gi\u1EA3n \u0111\u1ED3 pha } p\\text{--}T \\text{ t\u1ED5ng qu\xE1t}",
    pTicks: [0.01, 0.1, 1, 10, 100]
  }
};
var formatPressureTick = (p) => {
  if (p >= 1) return String(p);
  if (p >= 0.01) return String(p);
  return "10^{-3}";
};
var PhaseDiagramPT = ({
  substance = "H2O",
  triplePoint,
  criticalPoint,
  solidLiquidSlope,
  tDomain,
  pDomain,
  showRegions = true,
  showSpecialPoints = true,
  showReferenceLine1Atm = true,
  stateTrajectory,
  animateTracer = true,
  cyclePeriodSec,
  cyclePeriodSeconds,
  halo = true,
  delayFrames = 0,
  width = 1040,
  height = 640,
  ariaLabel = "Pressure-temperature phase diagram",
  style
}) => {
  const effCyclePeriodSec = cyclePeriodSec ?? cyclePeriodSeconds ?? 4;
  const theme = useVideoTheme11();
  const frame = useSafeFrame11();
  const { fps } = useSafeVideoConfig8();
  const clipId = useSvgId4("phase-clip");
  const preset = PRESETS[substance];
  const effTDomain = tDomain ?? preset.tDomain;
  const effPDomain = pDomain ?? preset.pDomain;
  const triple = triplePoint ?? preset.triple;
  const critical = criticalPoint ?? preset.critical;
  const slope = solidLiquidSlope ?? preset.slope;
  const meltTopT = substance === "custom" ? slope === "negative" ? triple.t - 28 : triple.t + 28 : preset.meltTopT;
  const padLeft = 112;
  const padRight = 54;
  const padTop = 76;
  const padBottom = 86;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const logMin = Math.log10(Math.max(1e-6, effPDomain[0]));
  const logMax = Math.log10(Math.max(1e-5, effPDomain[1]));
  const toX = (tempK) => mapDomainToSvg3(tempK, effTDomain, [padLeft, padLeft + plotW]);
  const toY = (pressAtm) => {
    const lp = Math.log10(Math.max(effPDomain[0] * 0.5, pressAtm));
    return mapDomainToSvg3(lp, [logMin, logMax], [padTop + plotH, padTop]);
  };
  const revealProgress = interpolate8(frame - delayFrames, [0, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const {
    sublimationPts,
    vaporizationPts,
    meltingPts,
    solidRegionD,
    liquidRegionD,
    gasRegionD,
    supercriticalRect,
    tTicks
  } = useMemo6(() => {
    const subLeftT = effTDomain[0];
    const subLeftP = Math.max(effPDomain[0], triple.p * 0.08);
    const subPts = [];
    const subSteps = 28;
    for (let i = 0; i <= subSteps; i++) {
      const u = i / subSteps;
      const tVal = subLeftT + (triple.t - subLeftT) * u;
      const lp = Math.log10(subLeftP) + (Math.log10(triple.p) - Math.log10(subLeftP)) * Math.pow(u, 1.15);
      subPts.push({ x: toX(tVal), y: toY(Math.pow(10, lp)) });
    }
    const vapPts = [];
    const vapSteps = 42;
    const lpTr = Math.log10(triple.p);
    const lpCr = Math.log10(critical.p);
    const mid = preset.vaporMid;
    for (let i = 0; i <= vapSteps; i++) {
      const u = i / vapSteps;
      const tVal = triple.t + (critical.t - triple.t) * u;
      let lp;
      if (mid && mid.t > triple.t && mid.t < critical.t) {
        const uMid = (mid.t - triple.t) / (critical.t - triple.t);
        const lpMid = Math.log10(mid.p);
        const l0 = (u - uMid) * (u - 1) / ((0 - uMid) * (0 - 1));
        const l1 = u * (u - 1) / (uMid * (uMid - 1));
        const l2 = u * (u - uMid) / ((1 - 0) * (1 - uMid));
        lp = lpTr * l0 + lpMid * l1 + lpCr * l2;
      } else {
        lp = lpTr + (lpCr - lpTr) * Math.pow(u, 0.85);
      }
      vapPts.push({ x: toX(tVal), y: toY(Math.pow(10, lp)) });
    }
    const meltPts = [];
    const meltSteps = 24;
    const lpTop = logMax;
    for (let i = 0; i <= meltSteps; i++) {
      const u = i / meltSteps;
      const lp = lpTr + (lpTop - lpTr) * u;
      const tVal = triple.t + (meltTopT - triple.t) * Math.pow(u, 1.15);
      meltPts.push({ x: toX(tVal), y: toY(Math.pow(10, lp)) });
    }
    const ptListToSegs = (pts) => pts.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(" ");
    const xLeft = padLeft;
    const xRight = padLeft + plotW;
    const yTop = padTop;
    const yBottom = padTop + plotH;
    const solidD = [
      `M ${xLeft} ${yTop}`,
      `L ${meltPts[meltPts.length - 1].x.toFixed(1)} ${yTop}`,
      ...meltPts.slice().reverse().map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`),
      ...subPts.slice().reverse().map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`),
      `L ${xLeft} ${yTop}`,
      "Z"
    ].join(" ");
    const critX = toX(critical.t);
    const critY = toY(critical.p);
    const liquidD = [
      `M ${meltPts[meltPts.length - 1].x.toFixed(1)} ${yTop}`,
      `L ${critX.toFixed(1)} ${yTop}`,
      `L ${critX.toFixed(1)} ${critY.toFixed(1)}`,
      ...vapPts.slice().reverse().map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`),
      ...meltPts.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`),
      "Z"
    ].join(" ");
    const gasD = [
      `M ${xLeft} ${yBottom}`,
      `L ${xLeft} ${subPts[0].y.toFixed(1)}`,
      ...subPts.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`),
      ...vapPts.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`),
      `L ${xRight} ${critY.toFixed(1)}`,
      `L ${xRight} ${yBottom}`,
      "Z"
    ].join(" ");
    void ptListToSegs;
    return {
      sublimationPts: subPts,
      vaporizationPts: vapPts,
      meltingPts: meltPts,
      solidRegionD: solidD,
      liquidRegionD: liquidD,
      gasRegionD: gasD,
      supercriticalRect: {
        x: critX,
        y: yTop,
        w: Math.max(0, xRight - critX),
        h: Math.max(0, critY - yTop)
      },
      tTicks: niceTickValues2(effTDomain, 6)
    };
  }, [effTDomain, effPDomain, triple, critical, meltTopT, preset.vaporMid, logMin, logMax, plotW, plotH]);
  const toPolylineD = (pts) => pts.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const tripleSvg = { x: toX(triple.t), y: toY(triple.p) };
  const critSvg = { x: toX(critical.t), y: toY(critical.p) };
  const ref1AtmY = toY(1);
  const show1Atm = showReferenceLine1Atm && 1 >= effPDomain[0] && 1 <= effPDomain[1];
  const trajSvgPts = useMemo6(() => {
    if (!stateTrajectory || stateTrajectory.length === 0) return [];
    return stateTrajectory.map((st) => ({
      ...st,
      svg: { x: toX(st.t), y: toY(st.p) }
    }));
  }, [stateTrajectory, effTDomain, logMin, logMax]);
  let tracerPos = null;
  let tracerData = null;
  if (animateTracer && trajSvgPts.length >= 2) {
    const tSec = Math.max(0, frame - delayFrames) / fps;
    const progress = frame >= 90 ? Math.min(1, tSec / Math.max(0.5, effCyclePeriodSec) % 1) : tSec / Math.max(0.5, effCyclePeriodSec);
    const clampedProg = Math.min(1, progress);
    const segCount = trajSvgPts.length - 1;
    const scaled = clampedProg * segCount;
    const segIdx = Math.min(segCount - 1, Math.floor(scaled));
    const localU = scaled - segIdx;
    const pA = trajSvgPts[segIdx];
    const pB = trajSvgPts[segIdx + 1];
    tracerPos = {
      x: pA.svg.x + (pB.svg.x - pA.svg.x) * localU,
      y: pA.svg.y + (pB.svg.y - pA.svg.y) * localU
    };
    tracerData = {
      t: pA.t + (pB.t - pA.t) * localU,
      p: Math.pow(
        10,
        Math.log10(pA.p) + (Math.log10(pB.p) - Math.log10(pA.p)) * localU
      )
    };
  } else if (trajSvgPts.length === 1) {
    tracerPos = trajSvgPts[0].svg;
    tracerData = { t: trajSvgPts[0].t, p: trajSvgPts[0].p };
  }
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
        /* @__PURE__ */ jsx11("defs", { children: /* @__PURE__ */ jsx11("clipPath", { id: clipId, children: /* @__PURE__ */ jsx11("rect", { x: padLeft, y: padTop, width: plotW, height: plotH }) }) }),
        /* @__PURE__ */ jsxs11("g", { transform: `translate(${padLeft}, 20)`, children: [
          /* @__PURE__ */ jsx11(
            "rect",
            {
              x: 0,
              y: 0,
              width: plotW,
              height: 42,
              rx: 10,
              fill: theme.colors.surfaceOverlay,
              stroke: theme.colors.border,
              strokeWidth: 1.5
            }
          ),
          /* @__PURE__ */ jsx11(
            SvgLatex10,
            {
              latex: `\\text{Gi\u1EA3n \u0111\u1ED3 pha } (p - T)\\text{ c\u1EE7a } ${preset.formulaLatex}`,
              x: 18,
              y: 21,
              fontSize: 20,
              color: theme.colors.textPrimary,
              anchor: "start",
              boxWidth: 360
            }
          ),
          /* @__PURE__ */ jsx11(
            SvgLatex10,
            {
              latex: preset.noteLatex,
              x: plotW - 16,
              y: 21,
              fontSize: 15,
              color: theme.colors.accent,
              anchor: "end",
              boxWidth: Math.max(240, plotW - 386)
            }
          )
        ] }),
        /* @__PURE__ */ jsxs11("g", { clipPath: `url(#${clipId})`, children: [
          showRegions && /* @__PURE__ */ jsxs11("g", { children: [
            /* @__PURE__ */ jsx11(
              "path",
              {
                d: solidRegionD,
                fill: theme.colors.seriesPalette[1] ?? theme.colors.accent,
                fillOpacity: 0.14
              }
            ),
            /* @__PURE__ */ jsx11("path", { d: liquidRegionD, fill: theme.colors.accent, fillOpacity: 0.16 }),
            /* @__PURE__ */ jsx11("path", { d: gasRegionD, fill: theme.colors.warning, fillOpacity: 0.12 }),
            supercriticalRect.w > 8 && supercriticalRect.h > 8 && /* @__PURE__ */ jsx11(
              "rect",
              {
                x: supercriticalRect.x,
                y: supercriticalRect.y,
                width: supercriticalRect.w,
                height: supercriticalRect.h,
                fill: theme.colors.seriesPalette[4] ?? theme.colors.seriesPalette[1] ?? theme.colors.accent,
                fillOpacity: 0.16
              }
            )
          ] }),
          tTicks.map((tv) => /* @__PURE__ */ jsx11(
            "line",
            {
              x1: toX(tv),
              y1: padTop,
              x2: toX(tv),
              y2: padTop + plotH,
              stroke: theme.colors.grid,
              strokeWidth: 1.2
            },
            `gx-${tv}`
          )),
          preset.pTicks.map((pv) => {
            if (pv < effPDomain[0] || pv > effPDomain[1]) return null;
            return /* @__PURE__ */ jsx11(
              "line",
              {
                x1: padLeft,
                y1: toY(pv),
                x2: padLeft + plotW,
                y2: toY(pv),
                stroke: theme.colors.grid,
                strokeWidth: 1.2
              },
              `gy-${pv}`
            );
          }),
          show1Atm && /* @__PURE__ */ jsxs11("g", { children: [
            /* @__PURE__ */ jsx11(
              "line",
              {
                x1: padLeft,
                y1: ref1AtmY,
                x2: padLeft + plotW,
                y2: ref1AtmY,
                stroke: theme.colors.success,
                strokeWidth: 1.8,
                strokeDasharray: "7 5",
                opacity: 0.75
              }
            ),
            /* @__PURE__ */ jsx11(
              "text",
              {
                x: padLeft + plotW - 12,
                y: ref1AtmY - 8,
                textAnchor: "end",
                fontSize: 14,
                fontWeight: 700,
                fill: theme.colors.success,
                fontFamily: theme.typography.fontFamily,
                children: "p = 1 atm"
              }
            )
          ] }),
          /* @__PURE__ */ jsx11(
            "line",
            {
              x1: critSvg.x,
              y1: critSvg.y,
              x2: critSvg.x,
              y2: padTop,
              stroke: theme.colors.seriesPalette[4] ?? theme.colors.seriesPalette[1] ?? theme.colors.accent,
              strokeWidth: 1.8,
              strokeDasharray: "5 5"
            }
          ),
          /* @__PURE__ */ jsx11(
            "line",
            {
              x1: critSvg.x,
              y1: critSvg.y,
              x2: padLeft + plotW,
              y2: critSvg.y,
              stroke: theme.colors.seriesPalette[4] ?? theme.colors.seriesPalette[1] ?? theme.colors.accent,
              strokeWidth: 1.8,
              strokeDasharray: "5 5"
            }
          ),
          /* @__PURE__ */ jsxs11("g", { opacity: 0.25 + 0.75 * revealProgress, children: [
            /* @__PURE__ */ jsx11(
              "path",
              {
                d: toPolylineD(sublimationPts),
                fill: "none",
                stroke: theme.colors.seriesPalette[1] ?? theme.colors.accent,
                strokeWidth: 3.6,
                strokeLinecap: "round"
              }
            ),
            /* @__PURE__ */ jsx11(
              "path",
              {
                d: toPolylineD(vaporizationPts),
                fill: "none",
                stroke: theme.colors.warning,
                strokeWidth: 3.8,
                strokeLinecap: "round"
              }
            ),
            /* @__PURE__ */ jsx11(
              "path",
              {
                d: toPolylineD(meltingPts),
                fill: "none",
                stroke: theme.colors.accent,
                strokeWidth: 3.8,
                strokeLinecap: "round"
              }
            )
          ] }),
          showRegions && /* @__PURE__ */ jsxs11("g", { children: [
            /* @__PURE__ */ jsx11(
              "text",
              {
                x: padLeft + (tripleSvg.x - padLeft) * 0.48,
                y: padTop + plotH * 0.36,
                textAnchor: "middle",
                fontSize: 22,
                fontWeight: 700,
                fill: theme.colors.textPrimary,
                fontFamily: theme.typography.fontFamily,
                children: "R\u1EAEN (Solid)"
              }
            ),
            /* @__PURE__ */ jsx11(
              "text",
              {
                x: (tripleSvg.x + critSvg.x) * 0.46,
                y: padTop + plotH * 0.28,
                textAnchor: "middle",
                fontSize: 22,
                fontWeight: 700,
                fill: theme.colors.accent,
                fontFamily: theme.typography.fontFamily,
                children: "L\u1ECENG (Liquid)"
              }
            ),
            /* @__PURE__ */ jsx11(
              "text",
              {
                x: padLeft + plotW * 0.64,
                y: padTop + plotH * 0.76,
                textAnchor: "middle",
                fontSize: 22,
                fontWeight: 700,
                fill: theme.colors.warning,
                fontFamily: theme.typography.fontFamily,
                children: "KH\xCD / H\u01A0I (Gas)"
              }
            ),
            supercriticalRect.w > 90 && supercriticalRect.h > 45 && /* @__PURE__ */ jsx11(
              "text",
              {
                x: critSvg.x + supercriticalRect.w * 0.5,
                y: padTop + supercriticalRect.h * 0.52,
                textAnchor: "middle",
                fontSize: 16,
                fontWeight: 700,
                fill: theme.colors.seriesPalette[4] ?? theme.colors.seriesPalette[1] ?? theme.colors.accent,
                fontFamily: theme.typography.fontFamily,
                children: "Si\xEAu t\u1EDBi h\u1EA1n"
              }
            )
          ] }),
          trajSvgPts.length >= 2 && /* @__PURE__ */ jsx11(
            "path",
            {
              d: toPolylineD(trajSvgPts.map((pt) => pt.svg)),
              fill: "none",
              stroke: theme.colors.danger,
              strokeWidth: 2.8,
              strokeDasharray: "6 4"
            }
          ),
          trajSvgPts.map((st, idx) => /* @__PURE__ */ jsxs11("g", { children: [
            /* @__PURE__ */ jsx11(
              "circle",
              {
                cx: st.svg.x,
                cy: st.svg.y,
                r: 5.5,
                fill: theme.colors.danger,
                stroke: theme.colors.background,
                strokeWidth: 2
              }
            ),
            st.label && /* @__PURE__ */ jsx11(
              SvgLatex10,
              {
                latex: st.label,
                x: st.svg.x + 14,
                y: st.svg.y - 16,
                fontSize: 18,
                color: theme.colors.danger,
                halo
              }
            )
          ] }, `traj-${idx}`)),
          showSpecialPoints && /* @__PURE__ */ jsxs11("g", { children: [
            /* @__PURE__ */ jsx11(
              "circle",
              {
                cx: tripleSvg.x,
                cy: tripleSvg.y,
                r: 7.5,
                fill: theme.colors.success,
                stroke: theme.colors.background,
                strokeWidth: 2.5
              }
            ),
            /* @__PURE__ */ jsx11(
              SvgLatex10,
              {
                latex: triplePoint?.label ?? `O\\,(\\text{\u0110i\u1EC3m ba}: ${triple.t.toFixed(1)}\\text{ K},\\,${triple.p}\\text{ atm})`,
                x: tripleSvg.x + 14,
                y: tripleSvg.y + 22,
                fontSize: 16,
                color: theme.colors.success,
                anchor: "start",
                boxWidth: 300,
                halo
              }
            ),
            /* @__PURE__ */ jsx11(
              "circle",
              {
                cx: critSvg.x,
                cy: critSvg.y,
                r: 7.5,
                fill: theme.colors.seriesPalette[4] ?? theme.colors.seriesPalette[1] ?? theme.colors.accent,
                stroke: theme.colors.background,
                strokeWidth: 2.5
              }
            ),
            /* @__PURE__ */ jsx11(
              SvgLatex10,
              {
                latex: criticalPoint?.label ?? `C\\,(\\text{T\u1EDBi h\u1EA1n}: ${critical.t.toFixed(0)}\\text{ K},\\,${critical.p}\\text{ atm})`,
                x: critSvg.x - 14,
                y: critSvg.y - 22,
                fontSize: 16,
                color: theme.colors.seriesPalette[4] ?? theme.colors.seriesPalette[1] ?? theme.colors.accent,
                anchor: "end",
                boxWidth: 280,
                halo
              }
            )
          ] }),
          tracerPos && /* @__PURE__ */ jsx11(
            "circle",
            {
              cx: tracerPos.x,
              cy: tracerPos.y,
              r: 8.5,
              fill: theme.colors.warning,
              stroke: theme.colors.textPrimary,
              strokeWidth: 2.5
            }
          )
        ] }),
        /* @__PURE__ */ jsx11(
          "line",
          {
            x1: padLeft,
            y1: padTop + plotH,
            x2: padLeft + plotW + 14,
            y2: padTop + plotH,
            stroke: theme.colors.axis,
            strokeWidth: 2.6
          }
        ),
        /* @__PURE__ */ jsx11(
          "polygon",
          {
            points: `${padLeft + plotW + 24},${padTop + plotH} ${padLeft + plotW + 10},${padTop + plotH - 6} ${padLeft + plotW + 10},${padTop + plotH + 6}`,
            fill: theme.colors.axis
          }
        ),
        /* @__PURE__ */ jsx11(
          "line",
          {
            x1: padLeft,
            y1: padTop + plotH,
            x2: padLeft,
            y2: padTop - 12,
            stroke: theme.colors.axis,
            strokeWidth: 2.6
          }
        ),
        /* @__PURE__ */ jsx11(
          "polygon",
          {
            points: `${padLeft},${padTop - 22} ${padLeft - 6},${padTop - 8} ${padLeft + 6},${padTop - 8}`,
            fill: theme.colors.axis
          }
        ),
        tTicks.map((tv) => /* @__PURE__ */ jsxs11("g", { children: [
          /* @__PURE__ */ jsx11(
            "line",
            {
              x1: toX(tv),
              y1: padTop + plotH,
              x2: toX(tv),
              y2: padTop + plotH + 7,
              stroke: theme.colors.axis,
              strokeWidth: 2
            }
          ),
          /* @__PURE__ */ jsx11(
            SvgLatex10,
            {
              latex: String(tv),
              x: toX(tv),
              y: padTop + plotH + 24,
              fontSize: 16,
              color: theme.colors.textMuted
            }
          )
        ] }, `tx-${tv}`)),
        preset.pTicks.map((pv) => {
          if (pv < effPDomain[0] || pv > effPDomain[1]) return null;
          return /* @__PURE__ */ jsxs11("g", { children: [
            /* @__PURE__ */ jsx11(
              "line",
              {
                x1: padLeft - 7,
                y1: toY(pv),
                x2: padLeft,
                y2: toY(pv),
                stroke: theme.colors.axis,
                strokeWidth: 2
              }
            ),
            /* @__PURE__ */ jsx11(
              SvgLatex10,
              {
                latex: formatPressureTick(pv),
                x: padLeft - 14,
                y: toY(pv),
                fontSize: 16,
                color: theme.colors.textMuted,
                anchor: "end"
              }
            )
          ] }, `py-${pv}`);
        }),
        /* @__PURE__ */ jsx11(
          SvgLatex10,
          {
            latex: "T\\,(\\text{K})",
            x: padLeft + plotW / 2,
            y: padTop + plotH + 54,
            fontSize: 20,
            color: theme.colors.textPrimary
          }
        ),
        /* @__PURE__ */ jsx11(
          SvgLatex10,
          {
            latex: "p\\,(\\text{atm})",
            x: padLeft - 14,
            y: padTop - 18,
            fontSize: 20,
            color: theme.colors.textPrimary,
            anchor: "end"
          }
        ),
        tracerData && /* @__PURE__ */ jsxs11("g", { transform: `translate(${padLeft + 16}, ${padTop + 14})`, children: [
          /* @__PURE__ */ jsx11(
            "rect",
            {
              x: 0,
              y: 0,
              width: 250,
              height: 36,
              rx: 8,
              fill: theme.colors.surfaceOverlay,
              stroke: theme.colors.border,
              strokeWidth: 1.4
            }
          ),
          /* @__PURE__ */ jsx11(
            SvgLatex10,
            {
              latex: `T = ${tracerData.t.toFixed(0)}\\text{ K},\\; p = ${tracerData.p < 0.1 ? tracerData.p.toFixed(3) : tracerData.p.toFixed(2)}\\text{ atm}`,
              x: 125,
              y: 18,
              fontSize: 16,
              color: theme.colors.textPrimary,
              boxWidth: 236
            }
          )
        ] })
      ]
    }
  );
};

// src/libs/chemistry/ReactionKineticsView.tsx
import { useMemo as useMemo7 } from "react";
import { random as random3 } from "remotion";
import {
  mapDomainToSvg as mapDomainToSvg4,
  niceTickValues as niceTickValues3,
  SvgLatex as SvgLatex11,
  useSafeFrame as useSafeFrame12,
  useSafeVideoConfig as useSafeVideoConfig9,
  useSvgId as useSvgId5,
  useVideoTheme as useVideoTheme12
} from "@lib/core";
import { Fragment as Fragment4, jsx as jsx12, jsxs as jsxs12 } from "react/jsx-runtime";
var maxwellBoltzmannPdf = (E, tempK, thermalScale) => {
  if (E <= 0) return 0;
  const kT = Math.max(2, tempK / 300 * thermalScale);
  const norm = 2 / Math.sqrt(Math.PI) * Math.pow(kT, -1.5);
  return norm * Math.sqrt(E) * Math.exp(-E / kT);
};
var ReactionKineticsView = ({
  reactantALabel = "A",
  reactantBLabel = "B",
  productLabel = "C",
  temperatureK = 480,
  compareTemperatureK = 300,
  activationEnergyKJ = 50,
  catalystActivationKJ,
  particleCount = 12,
  showCollisionChamber = true,
  showMaxwellBoltzmann = true,
  seed = "kinetics-v1",
  halo = true,
  delayFrames = 0,
  width = 1120,
  height = 640,
  ariaLabel = "Reaction kinetics collision chamber and Maxwell-Boltzmann distribution",
  style
}) => {
  const theme = useVideoTheme12();
  const frame = useSafeFrame12();
  const { fps } = useSafeVideoConfig9();
  const chamberClipId = useSvgId5("chamber-clip");
  const t = Math.max(0, frame - delayFrames) / fps;
  const effectiveEa = catalystActivationKJ ?? activationEnergyKJ;
  const hasBoth = showCollisionChamber && showMaxwellBoltzmann;
  const chamberBox = {
    x: 42,
    y: 86,
    w: hasBoth ? 420 : width - 84,
    h: height - 168
  };
  const plotLeft = showCollisionChamber ? 544 : 108;
  const plotRight = width - 52;
  const plotTop = 86;
  const plotBottom = height - 88;
  const plotW = plotRight - plotLeft;
  const plotH = plotBottom - plotTop;
  const simData = useMemo7(() => {
    const dt = 1 / 30;
    const totalSteps = 240;
    const speedScale = Math.sqrt(Math.max(150, temperatureK) / 300) * 105;
    const margin = 20;
    const w = chamberBox.w;
    const h = chamberBox.h;
    const pairs = Math.max(4, Math.min(20, Math.round(particleCount)));
    const state = [];
    for (let i = 0; i < pairs * 2; i++) {
      const kind = i % 2 === 0 ? "A" : "B";
      const angle = random3(`${seed}-ang-${i}`) * Math.PI * 2;
      const spdVar = 0.68 + random3(`${seed}-spd-${i}`) * 0.72;
      const radius = kind === "A" ? 11 : 10;
      const px = margin + random3(`${seed}-px-${i}`) * (w - 2 * margin);
      const py = margin + random3(`${seed}-py-${i}`) * (h - 2 * margin);
      state.push({
        id: i,
        kind,
        x: px,
        y: py,
        vx: Math.cos(angle) * speedScale * spdVar,
        vy: Math.sin(angle) * speedScale * spdVar,
        radius
      });
    }
    const effectiveThreshRatio = Math.max(0.15, effectiveEa / 55 * 0.75);
    const refSpeed2 = Math.pow(105 * 1.45, 2) * effectiveThreshRatio;
    const snapshots = [];
    const sparks = [];
    let reactedCount = 0;
    for (let step = 0; step <= totalSteps; step++) {
      snapshots.push({
        particles: state.map((p) => ({
          id: p.id,
          kind: p.kind,
          x: p.x,
          y: p.y,
          radius: p.radius
        })),
        reactedCount
      });
      for (const p of state) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x < p.radius + 4) {
          p.x = p.radius + 4;
          p.vx = Math.abs(p.vx);
        } else if (p.x > w - p.radius - 4) {
          p.x = w - p.radius - 4;
          p.vx = -Math.abs(p.vx);
        }
        if (p.y < p.radius + 4) {
          p.y = p.radius + 4;
          p.vy = Math.abs(p.vy);
        } else if (p.y > h - p.radius - 4) {
          p.y = h - p.radius - 4;
          p.vy = -Math.abs(p.vy);
        }
      }
      for (let i = 0; i < state.length; i++) {
        for (let j = i + 1; j < state.length; j++) {
          const p1 = state[i];
          const p2 = state[j];
          const dx = p2.x - p1.x;
          const dy = p2.y - p1.y;
          const dist = Math.hypot(dx, dy);
          const minDist = p1.radius + p2.radius;
          if (dist > 0 && dist < minDist) {
            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = 0.5 * (minDist - dist);
            p1.x -= nx * overlap;
            p1.y -= ny * overlap;
            p2.x += nx * overlap;
            p2.y += ny * overlap;
            const rvx = p2.vx - p1.vx;
            const rvy = p2.vy - p1.vy;
            const vn = rvx * nx + rvy * ny;
            if (vn < 0) {
              p1.vx += vn * nx;
              p1.vy += vn * ny;
              p2.vx -= vn * nx;
              p2.vy -= vn * ny;
              const isABPair = p1.kind === "A" && p2.kind === "B" || p1.kind === "B" && p2.kind === "A";
              const relEnergy2 = rvx * rvx + rvy * rvy;
              if (isABPair && relEnergy2 >= refSpeed2 && step > 6) {
                p1.kind = "C";
                p2.kind = "C";
                p1.radius = 12;
                p2.radius = 12;
                reactedCount += 1;
                sparks.push({
                  x: 0.5 * (p1.x + p2.x),
                  y: 0.5 * (p1.y + p2.y),
                  t: step * dt
                });
              }
            }
          }
        }
      }
    }
    return { snapshots, sparks, dt };
  }, [chamberBox.w, chamberBox.h, temperatureK, particleCount, effectiveEa, seed]);
  const snapIdx = Math.min(
    simData.snapshots.length - 1,
    Math.max(0, Math.round(t / simData.dt))
  );
  const currentSnap = simData.snapshots[snapIdx];
  const activeSparks = simData.sparks.filter(
    (sp) => t >= sp.t && t - sp.t <= 0.45
  );
  const maxE = Math.max(100, activationEnergyKJ * 2.1);
  const thermalScale = Math.max(10, activationEnergyKJ * 0.42);
  const tLow = Math.min(compareTemperatureK, temperatureK);
  const tHigh = Math.max(compareTemperatureK, temperatureK);
  const mbData = useMemo7(() => {
    const samples = 130;
    const ptsLow = [];
    const ptsHigh = [];
    let peakY = 0;
    for (let i = 0; i <= samples; i++) {
      const e = maxE * i / samples;
      const y1 = maxwellBoltzmannPdf(e, tLow, thermalScale);
      const y2 = maxwellBoltzmannPdf(e, tHigh, thermalScale);
      peakY = Math.max(peakY, y1, y2);
      ptsLow.push({ x: e, y: y1 });
      ptsHigh.push({ x: e, y: y2 });
    }
    const maxPlotY = Math.max(1e-4, peakY * 1.18);
    const toSvgX = (e) => mapDomainToSvg4(e, [0, maxE], [plotLeft, plotRight]);
    const toSvgY = (f) => mapDomainToSvg4(f, [0, maxPlotY], [plotBottom, plotTop]);
    const buildLine = (pts) => pts.map((p, idx) => `${idx === 0 ? "M" : "L"} ${toSvgX(p.x).toFixed(1)} ${toSvgY(p.y).toFixed(1)}`).join(" ");
    const buildTail = (pts, thresholdE) => {
      const filtered = pts.filter((p) => p.x >= thresholdE);
      if (filtered.length < 2) return "";
      const xStart = toSvgX(thresholdE);
      const yStart = toSvgY(maxwellBoltzmannPdf(thresholdE, pts === ptsLow ? tLow : tHigh, thermalScale));
      return [
        `M ${xStart.toFixed(1)} ${plotBottom}`,
        `L ${xStart.toFixed(1)} ${yStart.toFixed(1)}`,
        ...filtered.map((p) => `L ${toSvgX(p.x).toFixed(1)} ${toSvgY(p.y).toFixed(1)}`),
        `L ${toSvgX(filtered[filtered.length - 1].x).toFixed(1)} ${plotBottom}`,
        "Z"
      ].join(" ");
    };
    const integrateTail = (tempK, thresholdE) => {
      const n = 80;
      let area = 0;
      const step = (maxE * 2 - thresholdE) / n;
      for (let i = 0; i < n; i++) {
        const e1 = thresholdE + i * step;
        const e2 = thresholdE + (i + 1) * step;
        area += 0.5 * (maxwellBoltzmannPdf(e1, tempK, thermalScale) + maxwellBoltzmannPdf(e2, tempK, thermalScale)) * step;
      }
      return Math.min(99, Math.max(0.5, area * 100));
    };
    return {
      lineLow: buildLine(ptsLow),
      lineHigh: buildLine(ptsHigh),
      tailLow: buildTail(ptsLow, activationEnergyKJ),
      tailHigh: buildTail(ptsHigh, effectiveEa),
      fracLow: integrateTail(tLow, activationEnergyKJ),
      fracHigh: integrateTail(tHigh, effectiveEa),
      toSvgX,
      toSvgY,
      eTicks: niceTickValues3([0, maxE], 5)
    };
  }, [maxE, thermalScale, tLow, tHigh, activationEnergyKJ, effectiveEa, plotLeft, plotRight, plotTop, plotBottom]);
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
        /* @__PURE__ */ jsx12("defs", { children: /* @__PURE__ */ jsx12("clipPath", { id: chamberClipId, children: /* @__PURE__ */ jsx12(
          "rect",
          {
            x: chamberBox.x,
            y: chamberBox.y,
            width: chamberBox.w,
            height: chamberBox.h,
            rx: 14
          }
        ) }) }),
        /* @__PURE__ */ jsxs12("g", { transform: "translate(42, 20)", children: [
          /* @__PURE__ */ jsx12(
            "rect",
            {
              x: 0,
              y: 0,
              width: width - 84,
              height: 44,
              rx: 10,
              fill: theme.colors.surfaceOverlay,
              stroke: theme.colors.border,
              strokeWidth: 1.5
            }
          ),
          /* @__PURE__ */ jsx12(
            SvgLatex11,
            {
              latex: `${reactantALabel} + ${reactantBLabel} \\longrightarrow ${productLabel}\\qquad (T = ${temperatureK}\\text{ K},\\; E_a = ${activationEnergyKJ}\\text{ kJ/mol}${catalystActivationKJ !== void 0 ? `,\\; E_a' = ${catalystActivationKJ}\\text{ kJ/mol}` : ""})`,
              x: (width - 84) / 2,
              y: 22,
              fontSize: 20,
              color: theme.colors.textPrimary,
              boxWidth: width - 120
            }
          )
        ] }),
        showCollisionChamber && /* @__PURE__ */ jsxs12("g", { children: [
          /* @__PURE__ */ jsx12(
            "rect",
            {
              x: chamberBox.x,
              y: chamberBox.y,
              width: chamberBox.w,
              height: chamberBox.h,
              rx: 14,
              fill: theme.colors.surface,
              stroke: theme.colors.border,
              strokeWidth: 2.2
            }
          ),
          /* @__PURE__ */ jsxs12("g", { clipPath: `url(#${chamberClipId})`, children: [
            currentSnap.particles.map((pt) => {
              const fill = pt.kind === "A" ? theme.colors.accent : pt.kind === "B" ? theme.colors.warning : theme.colors.success;
              const label = pt.kind === "A" ? reactantALabel : pt.kind === "B" ? reactantBLabel : productLabel;
              return /* @__PURE__ */ jsxs12("g", { children: [
                /* @__PURE__ */ jsx12(
                  "circle",
                  {
                    cx: chamberBox.x + pt.x,
                    cy: chamberBox.y + pt.y,
                    r: pt.radius,
                    fill,
                    stroke: theme.colors.background,
                    strokeWidth: 1.6
                  }
                ),
                /* @__PURE__ */ jsx12(
                  "text",
                  {
                    x: chamberBox.x + pt.x,
                    y: chamberBox.y + pt.y + 4,
                    textAnchor: "middle",
                    fontSize: 11,
                    fontWeight: 700,
                    fill: theme.colors.textOnAccent,
                    fontFamily: theme.typography.fontFamily,
                    children: label
                  }
                )
              ] }, `p-${pt.id}`);
            }),
            activeSparks.map((sp, idx) => {
              const age = (t - sp.t) / 0.45;
              const r = 12 + age * 22;
              const op = Math.max(0, 1 - age);
              return /* @__PURE__ */ jsxs12("g", { opacity: op, children: [
                /* @__PURE__ */ jsx12(
                  "circle",
                  {
                    cx: chamberBox.x + sp.x,
                    cy: chamberBox.y + sp.y,
                    r,
                    fill: "none",
                    stroke: theme.colors.danger,
                    strokeWidth: 2.5
                  }
                ),
                /* @__PURE__ */ jsx12(
                  "circle",
                  {
                    cx: chamberBox.x + sp.x,
                    cy: chamberBox.y + sp.y,
                    r: r * 0.45,
                    fill: theme.colors.warning,
                    fillOpacity: 0.55
                  }
                )
              ] }, `sp-${idx}`);
            })
          ] }),
          /* @__PURE__ */ jsxs12("g", { transform: `translate(${chamberBox.x}, ${chamberBox.y + chamberBox.h + 16})`, children: [
            /* @__PURE__ */ jsx12(
              "rect",
              {
                x: 0,
                y: 0,
                width: chamberBox.w,
                height: 46,
                rx: 10,
                fill: theme.colors.surfaceOverlay,
                stroke: theme.colors.border,
                strokeWidth: 1.4
              }
            ),
            /* @__PURE__ */ jsx12("circle", { cx: 22, cy: 23, r: 7, fill: theme.colors.accent }),
            /* @__PURE__ */ jsx12("text", { x: 35, y: 28, fontSize: 14, fontWeight: 600, fill: theme.colors.textPrimary, children: reactantALabel }),
            /* @__PURE__ */ jsx12("circle", { cx: 78, cy: 23, r: 7, fill: theme.colors.warning }),
            /* @__PURE__ */ jsx12("text", { x: 91, y: 28, fontSize: 14, fontWeight: 600, fill: theme.colors.textPrimary, children: reactantBLabel }),
            /* @__PURE__ */ jsx12("circle", { cx: 134, cy: 23, r: 7.5, fill: theme.colors.success }),
            /* @__PURE__ */ jsx12("text", { x: 147, y: 28, fontSize: 14, fontWeight: 600, fill: theme.colors.success, children: productLabel }),
            /* @__PURE__ */ jsxs12(
              "text",
              {
                x: chamberBox.w - 16,
                y: 28,
                textAnchor: "end",
                fontSize: 14,
                fontWeight: 700,
                fill: theme.colors.textPrimary,
                children: [
                  "Va ch\u1EA1m hi\u1EC7u qu\u1EA3: ",
                  currentSnap.reactedCount
                ]
              }
            )
          ] })
        ] }),
        showMaxwellBoltzmann && /* @__PURE__ */ jsxs12("g", { children: [
          mbData.eTicks.map((ev) => /* @__PURE__ */ jsx12(
            "line",
            {
              x1: mbData.toSvgX(ev),
              y1: plotTop,
              x2: mbData.toSvgX(ev),
              y2: plotBottom,
              stroke: theme.colors.grid,
              strokeWidth: 1.2
            },
            `eg-${ev}`
          )),
          mbData.tailHigh && /* @__PURE__ */ jsx12("path", { d: mbData.tailHigh, fill: theme.colors.danger, fillOpacity: 0.28 }),
          mbData.tailLow && /* @__PURE__ */ jsx12("path", { d: mbData.tailLow, fill: theme.colors.accent, fillOpacity: 0.32 }),
          /* @__PURE__ */ jsx12(
            "path",
            {
              d: mbData.lineLow,
              fill: "none",
              stroke: theme.colors.accent,
              strokeWidth: 3.4,
              strokeLinecap: "round"
            }
          ),
          tHigh !== tLow && /* @__PURE__ */ jsx12(
            "path",
            {
              d: mbData.lineHigh,
              fill: "none",
              stroke: theme.colors.danger,
              strokeWidth: 3.4,
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ jsx12(
            "line",
            {
              x1: mbData.toSvgX(activationEnergyKJ),
              y1: plotTop + 10,
              x2: mbData.toSvgX(activationEnergyKJ),
              y2: plotBottom,
              stroke: theme.colors.warning,
              strokeWidth: 2.6,
              strokeDasharray: "7 5"
            }
          ),
          /* @__PURE__ */ jsx12(
            SvgLatex11,
            {
              latex: "E_a",
              x: mbData.toSvgX(activationEnergyKJ),
              y: plotTop - 4,
              fontSize: 20,
              color: theme.colors.warning,
              halo
            }
          ),
          catalystActivationKJ !== void 0 && /* @__PURE__ */ jsxs12("g", { children: [
            /* @__PURE__ */ jsx12(
              "line",
              {
                x1: mbData.toSvgX(catalystActivationKJ),
                y1: plotTop + 18,
                x2: mbData.toSvgX(catalystActivationKJ),
                y2: plotBottom,
                stroke: theme.colors.success,
                strokeWidth: 2.6,
                strokeDasharray: "6 4"
              }
            ),
            /* @__PURE__ */ jsx12(
              SvgLatex11,
              {
                latex: "E_a'",
                x: mbData.toSvgX(catalystActivationKJ),
                y: plotTop + 6,
                fontSize: 19,
                color: theme.colors.success,
                halo
              }
            )
          ] }),
          /* @__PURE__ */ jsx12(
            "line",
            {
              x1: plotLeft,
              y1: plotBottom,
              x2: plotRight + 14,
              y2: plotBottom,
              stroke: theme.colors.axis,
              strokeWidth: 2.5
            }
          ),
          /* @__PURE__ */ jsx12(
            "polygon",
            {
              points: `${plotRight + 22},${plotBottom} ${plotRight + 9},${plotBottom - 5.5} ${plotRight + 9},${plotBottom + 5.5}`,
              fill: theme.colors.axis
            }
          ),
          /* @__PURE__ */ jsx12(
            "line",
            {
              x1: plotLeft,
              y1: plotBottom,
              x2: plotLeft,
              y2: plotTop - 14,
              stroke: theme.colors.axis,
              strokeWidth: 2.5
            }
          ),
          /* @__PURE__ */ jsx12(
            "polygon",
            {
              points: `${plotLeft},${plotTop - 22} ${plotLeft - 5.5},${plotTop - 9} ${plotLeft + 5.5},${plotTop - 9}`,
              fill: theme.colors.axis
            }
          ),
          mbData.eTicks.map((ev) => /* @__PURE__ */ jsxs12("g", { children: [
            /* @__PURE__ */ jsx12(
              "line",
              {
                x1: mbData.toSvgX(ev),
                y1: plotBottom,
                x2: mbData.toSvgX(ev),
                y2: plotBottom + 6,
                stroke: theme.colors.axis,
                strokeWidth: 2
              }
            ),
            /* @__PURE__ */ jsx12(
              SvgLatex11,
              {
                latex: String(ev),
                x: mbData.toSvgX(ev),
                y: plotBottom + 23,
                fontSize: 16,
                color: theme.colors.textMuted
              }
            )
          ] }, `et-${ev}`)),
          /* @__PURE__ */ jsx12(
            SvgLatex11,
            {
              latex: "E\\,(\\text{kJ/mol})",
              x: (plotLeft + plotRight) / 2,
              y: plotBottom + 52,
              fontSize: 19,
              color: theme.colors.textPrimary
            }
          ),
          /* @__PURE__ */ jsx12(
            SvgLatex11,
            {
              latex: "f(E)",
              x: plotLeft - 14,
              y: plotTop - 16,
              fontSize: 20,
              color: theme.colors.textPrimary,
              anchor: "end"
            }
          ),
          /* @__PURE__ */ jsxs12("g", { transform: `translate(${plotRight - 266}, ${plotTop + 14})`, children: [
            /* @__PURE__ */ jsx12(
              "rect",
              {
                x: 0,
                y: 0,
                width: 254,
                height: tHigh !== tLow ? 88 : 52,
                rx: 10,
                fill: theme.colors.surfaceOverlay,
                stroke: theme.colors.border,
                strokeWidth: 1.4
              }
            ),
            /* @__PURE__ */ jsx12("line", { x1: 14, y1: 24, x2: 38, y2: 24, stroke: theme.colors.accent, strokeWidth: 3.2 }),
            /* @__PURE__ */ jsx12(
              SvgLatex11,
              {
                latex: `T_1 = ${tLow}\\text{ K}\\;(${mbData.fracLow.toFixed(1)}\\% \\ge E_a)`,
                x: 46,
                y: 24,
                fontSize: 15,
                color: theme.colors.textPrimary,
                anchor: "start",
                boxWidth: 200
              }
            ),
            tHigh !== tLow && /* @__PURE__ */ jsxs12(Fragment4, { children: [
              /* @__PURE__ */ jsx12("line", { x1: 14, y1: 58, x2: 38, y2: 58, stroke: theme.colors.danger, strokeWidth: 3.2 }),
              /* @__PURE__ */ jsx12(
                SvgLatex11,
                {
                  latex: `T_2 = ${tHigh}\\text{ K}\\;(${mbData.fracHigh.toFixed(1)}\\% \\ge E_{\\text{eff}})`,
                  x: 46,
                  y: 58,
                  fontSize: 15,
                  color: theme.colors.danger,
                  anchor: "start",
                  boxWidth: 200
                }
              )
            ] })
          ] })
        ] })
      ]
    }
  );
};

// src/libs/chemistry/EquilibriumShiftLab.tsx
import { useMemo as useMemo8 } from "react";
import {
  mapDomainToSvg as mapDomainToSvg5,
  niceTickValues as niceTickValues4,
  SvgLatex as SvgLatex12,
  useSafeFrame as useSafeFrame13,
  useSafeVideoConfig as useSafeVideoConfig10,
  useVideoTheme as useVideoTheme13
} from "@lib/core";
import { jsx as jsx13, jsxs as jsxs13 } from "react/jsx-runtime";
var DEFAULT_REACTANTS = [
  { labelLatex: "\\text{N}_2", coeff: 1, initialConc: 1.6 },
  { labelLatex: "\\text{H}_2", coeff: 3, initialConc: 2.8 }
];
var DEFAULT_PRODUCTS = [
  { labelLatex: "\\text{NH}_3", coeff: 2, initialConc: 0.2 }
];
var EquilibriumShiftLab = ({
  reactants = DEFAULT_REACTANTS,
  products = DEFAULT_PRODUCTS,
  enthalpySign = "exothermic",
  disturbance = "add-reactant",
  disturbanceTimeSec = 2,
  maxTimeSec = 5,
  showMoleBars = true,
  showLeChatelierBanner = true,
  halo = true,
  delayFrames = 0,
  width = 1120,
  height = 640,
  ariaLabel = "Le Chatelier chemical equilibrium shift concentration lab",
  style
}) => {
  const theme = useVideoTheme13();
  const frame = useSafeFrame13();
  const { fps } = useSafeVideoConfig10();
  const tNow = Math.min(maxTimeSec, Math.max(0, frame - delayFrames) / fps);
  const t1 = Math.max(0.5, Math.min(maxTimeSec - 0.8, disturbanceTimeSec));
  const palette = [
    theme.colors.accent,
    theme.colors.warning,
    theme.colors.success,
    theme.colors.seriesPalette[1] ?? theme.colors.accent,
    theme.colors.danger
  ];
  const { speciesList, maxConc, shiftSummary } = useMemo8(() => {
    const reactMoles = reactants.reduce((acc, r) => acc + r.coeff, 0);
    const prodMoles = products.reduce((acc, p) => acc + p.coeff, 0);
    const maxForwardXi = Math.min(
      ...reactants.map((r) => r.initialConc * 0.72 / Math.max(1, r.coeff))
    );
    const xi1 = Math.max(0.1, maxForwardXi * 0.6);
    const list = [
      ...reactants.map((r, idx) => ({
        id: `r-${idx}`,
        side: "reactant",
        labelLatex: r.labelLatex,
        coeff: r.coeff,
        c0: r.initialConc,
        cEq1: Math.max(0.12, r.initialConc - r.coeff * xi1),
        cJump: Math.max(0.12, r.initialConc - r.coeff * xi1),
        cEq2: Math.max(0.12, r.initialConc - r.coeff * xi1),
        color: r.color ?? palette[idx % palette.length]
      })),
      ...products.map((p, idx) => ({
        id: `p-${idx}`,
        side: "product",
        labelLatex: p.labelLatex,
        coeff: p.coeff,
        c0: p.initialConc,
        cEq1: p.initialConc + p.coeff * xi1,
        cJump: p.initialConc + p.coeff * xi1,
        cEq2: p.initialConc + p.coeff * xi1,
        color: p.color ?? palette[(reactants.length + idx) % palette.length]
      }))
    ];
    let summary = "";
    let xi2 = 0;
    if (disturbance === "add-reactant") {
      const jump = 0.85;
      list[0].cJump = list[0].cEq1 + jump;
      const maxXi = Math.min(
        ...list.filter((s) => s.side === "reactant").map((s) => s.cJump * 0.6 / Math.max(1, s.coeff))
      );
      xi2 = Math.min(0.32, Math.max(0.12, maxXi * 0.7));
      summary = "Th\xEAm ch\u1EA5t tham gia \u2192 C\xE2n b\u1EB1ng chuy\u1EC3n d\u1ECBch theo chi\u1EC1u thu\u1EADn";
    } else if (disturbance === "remove-product") {
      const firstProd = list.find((s) => s.side === "product");
      if (firstProd) {
        firstProd.cJump = Math.max(0.08, firstProd.cEq1 * 0.35);
      }
      const maxXi = Math.min(
        ...list.filter((s) => s.side === "reactant").map((s) => s.cJump * 0.55 / Math.max(1, s.coeff))
      );
      xi2 = Math.min(0.28, Math.max(0.1, maxXi * 0.65));
      summary = "Gi\u1EA3m n\u1ED3ng \u0111\u1ED9 s\u1EA3n ph\u1EA9m \u2192 C\xE2n b\u1EB1ng chuy\u1EC3n d\u1ECBch theo chi\u1EC1u thu\u1EADn";
    } else if (disturbance === "increase-pressure") {
      for (const s of list) {
        s.cJump = s.cEq1 * 1.42;
      }
      if (prodMoles < reactMoles) {
        const maxXi = Math.min(
          ...list.filter((s) => s.side === "reactant").map((s) => s.cJump * 0.45 / Math.max(1, s.coeff))
        );
        xi2 = Math.min(0.24, maxXi * 0.55);
        summary = "T\u0103ng \xE1p su\u1EA5t \u2192 Chuy\u1EC3n d\u1ECBch v\u1EC1 ph\xEDa \xEDt mol kh\xED h\u01A1n (chi\u1EC1u thu\u1EADn)";
      } else if (prodMoles > reactMoles) {
        const maxBack = Math.min(
          ...list.filter((s) => s.side === "product").map((s) => s.cJump * 0.45 / Math.max(1, s.coeff))
        );
        xi2 = -Math.min(0.24, maxBack * 0.55);
        summary = "T\u0103ng \xE1p su\u1EA5t \u2192 Chuy\u1EC3n d\u1ECBch v\u1EC1 ph\xEDa \xEDt mol kh\xED h\u01A1n (chi\u1EC1u ngh\u1ECBch)";
      } else {
        xi2 = 0;
        summary = "T\u0103ng \xE1p su\u1EA5t (\u0394n = 0) \u2192 C\xE2n b\u1EB1ng kh\xF4ng chuy\u1EC3n d\u1ECBch";
      }
    } else if (disturbance === "increase-temp") {
      if (enthalpySign === "exothermic") {
        const maxBack = Math.min(
          ...list.filter((s) => s.side === "product").map((s) => s.cJump * 0.6 / Math.max(1, s.coeff))
        );
        xi2 = -Math.min(0.28, maxBack * 0.65);
        summary = "T\u0103ng nhi\u1EC7t \u0111\u1ED9 (\u0394H < 0) \u2192 Chuy\u1EC3n d\u1ECBch theo chi\u1EC1u thu nhi\u1EC7t (ngh\u1ECBch)";
      } else {
        const maxFwd = Math.min(
          ...list.filter((s) => s.side === "reactant").map((s) => s.cJump * 0.6 / Math.max(1, s.coeff))
        );
        xi2 = Math.min(0.28, maxFwd * 0.65);
        summary = "T\u0103ng nhi\u1EC7t \u0111\u1ED9 (\u0394H > 0) \u2192 Chuy\u1EC3n d\u1ECBch theo chi\u1EC1u thu nhi\u1EC7t (thu\u1EADn)";
      }
    } else if (disturbance === "decrease-temp") {
      if (enthalpySign === "exothermic") {
        const maxFwd = Math.min(
          ...list.filter((s) => s.side === "reactant").map((s) => s.cJump * 0.6 / Math.max(1, s.coeff))
        );
        xi2 = Math.min(0.28, maxFwd * 0.65);
        summary = "Gi\u1EA3m nhi\u1EC7t \u0111\u1ED9 (\u0394H < 0) \u2192 Chuy\u1EC3n d\u1ECBch theo chi\u1EC1u t\u1ECFa nhi\u1EC7t (thu\u1EADn)";
      } else {
        const maxBack = Math.min(
          ...list.filter((s) => s.side === "product").map((s) => s.cJump * 0.6 / Math.max(1, s.coeff))
        );
        xi2 = -Math.min(0.28, maxBack * 0.65);
        summary = "Gi\u1EA3m nhi\u1EC7t \u0111\u1ED9 (\u0394H > 0) \u2192 Chuy\u1EC3n d\u1ECBch theo chi\u1EC1u t\u1ECFa nhi\u1EC7t (ngh\u1ECBch)";
      }
    } else {
      xi2 = 0;
      summary = "Th\xEAm ch\u1EA5t x\xFAc t\xE1c \u2192 T\u0103ng \u0111\u1EC1u v_t, v_n; kh\xF4ng l\xE0m chuy\u1EC3n d\u1ECBch c\xE2n b\u1EB1ng";
    }
    for (const s of list) {
      s.cEq2 = s.side === "reactant" ? Math.max(0.05, s.cJump - s.coeff * xi2) : Math.max(0.05, s.cJump + s.coeff * xi2);
    }
    const peak = Math.max(
      2,
      ...list.flatMap((s) => [s.c0, s.cEq1, s.cJump, s.cEq2])
    );
    return {
      speciesList: list,
      maxConc: Math.ceil(peak * 1.15 * 2) / 2,
      shiftSummary: summary
    };
  }, [reactants, products, enthalpySign, disturbance, theme.colors]);
  const evalConc = (s, t) => {
    const k1 = 2.6;
    const k2 = 2.1;
    if (t < t1) {
      return s.cEq1 + (s.c0 - s.cEq1) * Math.exp(-k1 * t);
    }
    return s.cEq2 + (s.cJump - s.cEq2) * Math.exp(-k2 * (t - t1));
  };
  const formatSide = (items) => items.map((item) => `${item.coeff > 1 ? item.coeff : ""}${item.labelLatex}`).join(" + ");
  const eqLatex = `${formatSide(reactants)} \\rightleftharpoons ${formatSide(products)}\\quad (\\Delta_r H ${enthalpySign === "exothermic" ? "< 0" : "> 0"})`;
  const barsBox = { x: 42, y: 108, w: 300, h: height - 196 };
  const plotLeft = showMoleBars ? 426 : 106;
  const plotRight = width - 48;
  const plotTop = 112;
  const plotBottom = height - 86;
  const plotW = plotRight - plotLeft;
  const toX = (t) => mapDomainToSvg5(t, [0, maxTimeSec], [plotLeft, plotRight]);
  const toY = (c) => mapDomainToSvg5(c, [0, maxConc], [plotBottom, plotTop]);
  const curves = useMemo8(() => {
    const preSamples = 48;
    const postSamples = 64;
    return speciesList.map((s) => {
      const pts = [];
      for (let i = 0; i <= preSamples; i++) {
        const t = (t1 - 1e-4) * i / preSamples;
        pts.push(`${toX(t).toFixed(1)},${toY(evalConc(s, t)).toFixed(1)}`);
      }
      for (let i = 0; i <= postSamples; i++) {
        const t = t1 + (maxTimeSec - t1) * i / postSamples;
        pts.push(`${toX(t).toFixed(1)},${toY(evalConc(s, t)).toFixed(1)}`);
      }
      return { species: s, polyline: pts.join(" ") };
    });
  }, [speciesList, t1, maxTimeSec, plotLeft, plotRight, plotTop, plotBottom, maxConc]);
  const cTicks = useMemo8(() => niceTickValues4([0, maxConc], 5), [maxConc]);
  const tTicks = useMemo8(() => niceTickValues4([0, maxTimeSec], 5), [maxTimeSec]);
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
        /* @__PURE__ */ jsxs13("g", { transform: "translate(42, 18)", children: [
          /* @__PURE__ */ jsx13(
            "rect",
            {
              x: 0,
              y: 0,
              width: width - 84,
              height: showLeChatelierBanner ? 72 : 44,
              rx: 12,
              fill: theme.colors.surfaceOverlay,
              stroke: theme.colors.border,
              strokeWidth: 1.6
            }
          ),
          /* @__PURE__ */ jsx13(
            SvgLatex12,
            {
              latex: eqLatex,
              x: (width - 84) / 2,
              y: 22,
              fontSize: 22,
              color: theme.colors.textPrimary,
              boxWidth: width - 140
            }
          ),
          showLeChatelierBanner && /* @__PURE__ */ jsx13(
            "text",
            {
              x: (width - 84) / 2,
              y: 56,
              textAnchor: "middle",
              fontSize: 16,
              fontWeight: 700,
              fill: theme.colors.accent,
              fontFamily: theme.typography.fontFamily,
              children: shiftSummary
            }
          )
        ] }),
        showMoleBars && /* @__PURE__ */ jsxs13("g", { children: [
          /* @__PURE__ */ jsx13(
            "rect",
            {
              x: barsBox.x,
              y: barsBox.y,
              width: barsBox.w,
              height: barsBox.h,
              rx: 14,
              fill: theme.colors.surface,
              stroke: theme.colors.border,
              strokeWidth: 1.8
            }
          ),
          /* @__PURE__ */ jsx13(
            "text",
            {
              x: barsBox.x + barsBox.w / 2,
              y: barsBox.y + 30,
              textAnchor: "middle",
              fontSize: 16,
              fontWeight: 700,
              fill: theme.colors.textSecondary,
              children: "N\u1ED3ng \u0111\u1ED9 t\u1EE9c th\u1EDDi (M)"
            }
          ),
          speciesList.map((s, idx) => {
            const conc = evalConc(s, tNow);
            const barAreaLeft = barsBox.x + 28;
            const barAreaW = barsBox.w - 56;
            const colW = barAreaW / speciesList.length;
            const barW = Math.min(54, colW * 0.58);
            const bx = barAreaLeft + colW * (idx + 0.5) - barW / 2;
            const baseBottom = barsBox.y + barsBox.h - 58;
            const maxBarH = barsBox.h - 126;
            const bh = Math.max(4, conc / maxConc * maxBarH);
            return /* @__PURE__ */ jsxs13("g", { children: [
              /* @__PURE__ */ jsx13(
                "rect",
                {
                  x: bx,
                  y: baseBottom - bh,
                  width: barW,
                  height: bh,
                  rx: 6,
                  fill: s.color,
                  fillOpacity: 0.85
                }
              ),
              /* @__PURE__ */ jsx13(
                "text",
                {
                  x: bx + barW / 2,
                  y: baseBottom - bh - 10,
                  textAnchor: "middle",
                  fontSize: 14,
                  fontWeight: 700,
                  fill: theme.colors.textPrimary,
                  children: conc.toFixed(2)
                }
              ),
              /* @__PURE__ */ jsx13(
                SvgLatex12,
                {
                  latex: s.labelLatex,
                  x: bx + barW / 2,
                  y: baseBottom + 24,
                  fontSize: 18,
                  color: s.color
                }
              )
            ] }, `bar-${s.id}`);
          }),
          /* @__PURE__ */ jsx13(
            "line",
            {
              x1: barsBox.x + 22,
              y1: barsBox.y + barsBox.h - 58,
              x2: barsBox.x + barsBox.w - 22,
              y2: barsBox.y + barsBox.h - 58,
              stroke: theme.colors.axis,
              strokeWidth: 2
            }
          )
        ] }),
        /* @__PURE__ */ jsxs13("g", { children: [
          cTicks.map((cv) => /* @__PURE__ */ jsxs13("g", { children: [
            /* @__PURE__ */ jsx13(
              "line",
              {
                x1: plotLeft,
                y1: toY(cv),
                x2: plotRight,
                y2: toY(cv),
                stroke: theme.colors.grid,
                strokeWidth: 1.2
              }
            ),
            /* @__PURE__ */ jsx13(
              SvgLatex12,
              {
                latex: cv.toFixed(1),
                x: plotLeft - 14,
                y: toY(cv),
                fontSize: 16,
                color: theme.colors.textMuted,
                anchor: "end"
              }
            )
          ] }, `cg-${cv}`)),
          tTicks.map((tv) => /* @__PURE__ */ jsxs13("g", { children: [
            /* @__PURE__ */ jsx13(
              "line",
              {
                x1: toX(tv),
                y1: plotTop,
                x2: toX(tv),
                y2: plotBottom,
                stroke: theme.colors.grid,
                strokeWidth: 1.2
              }
            ),
            /* @__PURE__ */ jsx13(
              SvgLatex12,
              {
                latex: String(tv),
                x: toX(tv),
                y: plotBottom + 23,
                fontSize: 16,
                color: theme.colors.textMuted
              }
            )
          ] }, `tg-${tv}`)),
          /* @__PURE__ */ jsx13(
            "line",
            {
              x1: toX(t1),
              y1: plotTop,
              x2: toX(t1),
              y2: plotBottom,
              stroke: theme.colors.danger,
              strokeWidth: 2.2,
              strokeDasharray: "6 5"
            }
          ),
          /* @__PURE__ */ jsx13(
            SvgLatex12,
            {
              latex: "t_1\\,(\\text{Nhi\u1EC5u lo\u1EA1n})",
              x: toX(t1) + 8,
              y: plotTop + 16,
              fontSize: 15,
              color: theme.colors.danger,
              anchor: "start",
              boxWidth: 170,
              halo
            }
          ),
          /* @__PURE__ */ jsx13(
            "text",
            {
              x: (plotLeft + toX(t1)) / 2,
              y: plotTop + 16,
              textAnchor: "middle",
              fontSize: 13,
              fontWeight: 600,
              fill: theme.colors.textMuted,
              children: "C\xE2n b\u1EB1ng 1 (v_t = v_n)"
            }
          ),
          /* @__PURE__ */ jsx13(
            "text",
            {
              x: (toX(t1) + plotRight) / 2,
              y: plotTop + 16,
              textAnchor: "middle",
              fontSize: 13,
              fontWeight: 600,
              fill: theme.colors.textMuted,
              children: "Chuy\u1EC3n d\u1ECBch \u2192 C\xE2n b\u1EB1ng 2"
            }
          ),
          curves.map(({ species, polyline }) => /* @__PURE__ */ jsxs13("g", { children: [
            /* @__PURE__ */ jsx13(
              "polyline",
              {
                points: polyline,
                fill: "none",
                stroke: species.color,
                strokeWidth: 3.4,
                strokeLinecap: "round",
                strokeLinejoin: "round"
              }
            ),
            /* @__PURE__ */ jsx13(
              SvgLatex12,
              {
                latex: `[${species.labelLatex}]`,
                x: plotRight - 8,
                y: toY(species.cEq2) - 14,
                fontSize: 16,
                color: species.color,
                anchor: "end",
                halo
              }
            )
          ] }, `curve-${species.id}`)),
          /* @__PURE__ */ jsx13(
            "line",
            {
              x1: toX(tNow),
              y1: plotTop + 26,
              x2: toX(tNow),
              y2: plotBottom,
              stroke: theme.colors.textSecondary,
              strokeWidth: 1.6,
              strokeDasharray: "3 3"
            }
          ),
          speciesList.map((s) => /* @__PURE__ */ jsx13(
            "circle",
            {
              cx: toX(tNow),
              cy: toY(evalConc(s, tNow)),
              r: 6.5,
              fill: s.color,
              stroke: theme.colors.background,
              strokeWidth: 2
            },
            `dot-${s.id}`
          )),
          /* @__PURE__ */ jsx13(
            "line",
            {
              x1: plotLeft,
              y1: plotBottom,
              x2: plotRight + 14,
              y2: plotBottom,
              stroke: theme.colors.axis,
              strokeWidth: 2.5
            }
          ),
          /* @__PURE__ */ jsx13(
            "polygon",
            {
              points: `${plotRight + 22},${plotBottom} ${plotRight + 9},${plotBottom - 5.5} ${plotRight + 9},${plotBottom + 5.5}`,
              fill: theme.colors.axis
            }
          ),
          /* @__PURE__ */ jsx13(
            "line",
            {
              x1: plotLeft,
              y1: plotBottom,
              x2: plotLeft,
              y2: plotTop - 12,
              stroke: theme.colors.axis,
              strokeWidth: 2.5
            }
          ),
          /* @__PURE__ */ jsx13(
            "polygon",
            {
              points: `${plotLeft},${plotTop - 20} ${plotLeft - 5.5},${plotTop - 7} ${plotLeft + 5.5},${plotTop - 7}`,
              fill: theme.colors.axis
            }
          ),
          /* @__PURE__ */ jsx13(
            SvgLatex12,
            {
              latex: "t\\,(\\text{s})",
              x: (plotLeft + plotRight) / 2,
              y: plotBottom + 52,
              fontSize: 19,
              color: theme.colors.textPrimary
            }
          ),
          /* @__PURE__ */ jsx13(
            SvgLatex12,
            {
              latex: "C_M\\,(\\text{mol/L})",
              x: plotLeft - 12,
              y: plotTop - 18,
              fontSize: 18,
              color: theme.colors.textPrimary,
              anchor: "end"
            }
          )
        ] })
      ]
    }
  );
};

// src/libs/chemistry/SpectrumAnalyzer.tsx
import { useMemo as useMemo9 } from "react";
import { interpolate as interpolate9 } from "remotion";
import {
  mapDomainToSvg as mapDomainToSvg6,
  niceTickValues as niceTickValues5,
  sampleSpectralCurve,
  SvgLatex as SvgLatex13,
  useSafeFrame as useSafeFrame14,
  useSvgId as useSvgId6,
  useVideoTheme as useVideoTheme14
} from "@lib/core";
import { jsx as jsx14, jsxs as jsxs14 } from "react/jsx-runtime";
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
  const factor = nm < 420 ? 0.45 + 0.55 * (nm - 380) / 40 : nm > 700 ? 0.45 + 0.55 * (760 - nm) / 60 : 1;
  return [
    Math.round(255 * Math.pow(r * factor, 0.85)),
    Math.round(255 * Math.pow(g * factor, 0.85)),
    Math.round(255 * Math.pow(b * factor, 0.85))
  ];
};
var DEFAULT_IR_BANDS = [
  { from: 3600, to: 3200, labelLatex: "\\text{O-H / N-H}" },
  { from: 1760, to: 1680, labelLatex: "\\text{C=O}" },
  { from: 1260, to: 1020, labelLatex: "\\text{C-O}" }
];
var SpectrumAnalyzer = ({
  mode,
  peaks,
  titleLatex,
  xDomain,
  highlightBands,
  lineKind = "emission",
  molecularIonMz,
  showGrid = true,
  showPeakLabels = true,
  halo = true,
  delayFrames = 0,
  width = 1040,
  height = 600,
  ariaLabel,
  style
}) => {
  const theme = useVideoTheme14();
  const frame = useSafeFrame14();
  const sweepClipId = useSvgId6("spec-sweep");
  const rainbowGradId = useSvgId6("spec-rainbow");
  const resolvedAriaLabel = ariaLabel ?? (mode === "ir" ? "Infrared spectroscopy analyzer" : mode === "ms" ? "Mass spectrometry analyzer" : "Atomic optical line spectrum analyzer");
  const padLeft = 96;
  const padRight = 48;
  const padTop = 84;
  const padBottom = 88;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const plotBottom = padTop + plotH;
  const sweepProgress = interpolate9(frame - delayFrames, [0, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const revealFactor = Math.max(0.08, sweepProgress);
  const effXDomain = useMemo9(() => {
    if (xDomain) return xDomain;
    if (mode === "ir") return [4e3, 400];
    if (mode === "atomic-line") return [380, 760];
    const maxPos = Math.max(40, ...peaks.map((p) => p.position));
    return [0, Math.ceil((maxPos + 12) / 10) * 10];
  }, [xDomain, mode, peaks]);
  const toX = (val) => mapDomainToSvg6(val, effXDomain, [padLeft, padLeft + plotW]);
  const toY = (pct) => mapDomainToSvg6(pct, [0, 100], [plotBottom, padTop]);
  const xTicks = useMemo9(() => {
    if (mode === "ir") {
      return [4e3, 3500, 3e3, 2500, 2e3, 1500, 1e3, 500].filter(
        (v) => v <= Math.max(...effXDomain) && v >= Math.min(...effXDomain)
      );
    }
    if (mode === "atomic-line") {
      return [400, 450, 500, 550, 600, 650, 700, 750].filter(
        (v) => v >= effXDomain[0] && v <= effXDomain[1]
      );
    }
    return niceTickValues5(effXDomain, 6);
  }, [mode, effXDomain]);
  const irCurveD = useMemo9(() => {
    if (mode !== "ir") return "";
    const minW = Math.min(effXDomain[0], effXDomain[1]);
    const maxW = Math.max(effXDomain[0], effXDomain[1]);
    const sampled = sampleSpectralCurve(
      peaks.map((pk) => ({
        center: pk.position,
        intensity: Math.max(0, Math.min(100, pk.intensity)),
        width: pk.width ?? 75
      })),
      [minW, maxW],
      260,
      "lorentzian"
    );
    const ordered = effXDomain[0] > effXDomain[1] ? sampled.slice().reverse() : sampled;
    return ordered.map((pt, idx) => {
      const transmittance = Math.max(4, Math.min(97, 97 - pt.y * 0.9));
      return `${idx === 0 ? "M" : "L"} ${toX(pt.x).toFixed(1)} ${toY(transmittance).toFixed(1)}`;
    }).join(" ");
  }, [mode, peaks, effXDomain, padLeft, plotW, padTop, plotH]);
  const defaultTitle = mode === "ir" ? "\\text{Ph\u1ED5 h\u1ED3ng ngo\u1EA1i (IR)}" : mode === "ms" ? "\\text{Ph\u1ED5 kh\u1ED1i l\u01B0\u1EE3ng (MS)}" : lineKind === "emission" ? "\\text{Quang ph\u1ED5 v\u1EA1ch ph\xE1t x\u1EA1 nguy\xEAn t\u1EED}" : "\\text{Quang ph\u1ED5 v\u1EA1ch h\u1EA5p th\u1EE5 nguy\xEAn t\u1EED}";
  const effBands = mode === "ir" ? highlightBands ?? DEFAULT_IR_BANDS : highlightBands ?? [];
  const maxMsIntensity = useMemo9(
    () => Math.max(1, ...peaks.map((p) => p.intensity)),
    [peaks]
  );
  const stripTop = plotBottom - 124;
  const stripH = 104;
  const upperChartBottom = stripTop - 22;
  return /* @__PURE__ */ jsxs14(
    "svg",
    {
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      "aria-label": resolvedAriaLabel,
      style: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        fontFamily: theme.typography.fontFamily,
        ...style
      },
      children: [
        /* @__PURE__ */ jsxs14("defs", { children: [
          /* @__PURE__ */ jsx14("clipPath", { id: sweepClipId, children: /* @__PURE__ */ jsx14(
            "rect",
            {
              x: padLeft,
              y: padTop - 20,
              width: plotW * revealFactor,
              height: plotH + 40
            }
          ) }),
          /* @__PURE__ */ jsxs14("linearGradient", { id: rainbowGradId, x1: "0%", y1: "0%", x2: "100%", y2: "0%", children: [
            /* @__PURE__ */ jsx14("stop", { offset: "0%", stopColor: "#6d28d9" }),
            /* @__PURE__ */ jsx14("stop", { offset: "18%", stopColor: "#2563eb" }),
            /* @__PURE__ */ jsx14("stop", { offset: "35%", stopColor: "#06b6d4" }),
            /* @__PURE__ */ jsx14("stop", { offset: "52%", stopColor: "#22c55e" }),
            /* @__PURE__ */ jsx14("stop", { offset: "68%", stopColor: "#eab308" }),
            /* @__PURE__ */ jsx14("stop", { offset: "84%", stopColor: "#f97316" }),
            /* @__PURE__ */ jsx14("stop", { offset: "100%", stopColor: "#dc2626" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs14("g", { transform: `translate(${padLeft}, 20)`, children: [
          /* @__PURE__ */ jsx14(
            "rect",
            {
              x: 0,
              y: 0,
              width: plotW,
              height: 42,
              rx: 10,
              fill: theme.colors.surfaceOverlay,
              stroke: theme.colors.border,
              strokeWidth: 1.5
            }
          ),
          /* @__PURE__ */ jsx14(
            SvgLatex13,
            {
              latex: titleLatex ?? defaultTitle,
              x: plotW / 2,
              y: 21,
              fontSize: 21,
              color: theme.colors.textPrimary,
              boxWidth: plotW - 36
            }
          )
        ] }),
        showGrid && /* @__PURE__ */ jsxs14("g", { children: [
          xTicks.map((xv) => /* @__PURE__ */ jsx14(
            "line",
            {
              x1: toX(xv),
              y1: padTop,
              x2: toX(xv),
              y2: plotBottom,
              stroke: theme.colors.grid,
              strokeWidth: 1.2
            },
            `gx-${xv}`
          )),
          mode !== "atomic-line" && [20, 40, 60, 80, 100].map((yv) => /* @__PURE__ */ jsx14(
            "line",
            {
              x1: padLeft,
              y1: toY(yv),
              x2: padLeft + plotW,
              y2: toY(yv),
              stroke: theme.colors.grid,
              strokeWidth: 1.2
            },
            `gy-${yv}`
          ))
        ] }),
        mode === "ir" && /* @__PURE__ */ jsxs14("g", { children: [
          effBands.map((band, idx) => {
            const x1 = toX(band.from);
            const x2 = toX(band.to);
            const left = Math.min(x1, x2);
            const w = Math.abs(x2 - x1);
            const color = band.color ?? theme.colors.accent;
            return /* @__PURE__ */ jsxs14("g", { children: [
              /* @__PURE__ */ jsx14(
                "rect",
                {
                  x: left,
                  y: padTop,
                  width: w,
                  height: plotH,
                  fill: color,
                  fillOpacity: 0.11
                }
              ),
              /* @__PURE__ */ jsx14(
                SvgLatex13,
                {
                  latex: band.labelLatex,
                  x: left + w / 2,
                  y: padTop + 18,
                  fontSize: 14,
                  color,
                  boxWidth: Math.max(80, w + 20),
                  halo
                }
              )
            ] }, `band-${idx}`);
          }),
          /* @__PURE__ */ jsx14("g", { clipPath: `url(#${sweepClipId})`, children: /* @__PURE__ */ jsx14(
            "path",
            {
              d: irCurveD,
              fill: "none",
              stroke: theme.colors.accent,
              strokeWidth: 3.2,
              strokeLinejoin: "round",
              strokeLinecap: "round"
            }
          ) }),
          showPeakLabels && peaks.map((pk, idx) => {
            if (!pk.labelLatex) return null;
            const px = toX(pk.position);
            const troughY = toY(Math.max(6, 97 - pk.intensity * 0.9));
            const lblY = Math.min(plotBottom - 16, troughY + 22);
            const col = pk.highlight ? theme.colors.warning : pk.color ?? theme.colors.textPrimary;
            return /* @__PURE__ */ jsxs14("g", { opacity: sweepProgress, children: [
              /* @__PURE__ */ jsx14("circle", { cx: px, cy: troughY, r: 4.5, fill: col }),
              /* @__PURE__ */ jsx14(
                SvgLatex13,
                {
                  latex: pk.labelLatex,
                  x: px,
                  y: lblY,
                  fontSize: 15,
                  color: col,
                  halo,
                  boxWidth: 170
                }
              )
            ] }, `irlbl-${idx}`);
          })
        ] }),
        mode === "ms" && /* @__PURE__ */ jsx14("g", { children: peaks.map((pk, idx) => {
          const px = toX(pk.position);
          const normIntensity = Math.min(100, Math.max(1, pk.intensity));
          const animY = toY(normIntensity * revealFactor);
          const isBase = pk.intensity >= maxMsIntensity - 0.5;
          const isMol = molecularIonMz !== void 0 && Math.abs(pk.position - molecularIonMz) < 0.6;
          const col = pk.color ?? (isMol ? theme.colors.danger : isBase ? theme.colors.success : pk.highlight ? theme.colors.warning : theme.colors.accent);
          return /* @__PURE__ */ jsxs14("g", { children: [
            /* @__PURE__ */ jsx14(
              "line",
              {
                x1: px,
                y1: plotBottom,
                x2: px,
                y2: animY,
                stroke: col,
                strokeWidth: isMol || isBase || pk.highlight ? 4.5 : 3.2,
                strokeLinecap: "round"
              }
            ),
            showPeakLabels && (pk.labelLatex || isMol || isBase) && /* @__PURE__ */ jsx14(
              SvgLatex13,
              {
                latex: pk.labelLatex ?? (isMol ? `M^+ = ${pk.position}` : String(pk.position)),
                x: px,
                y: Math.max(padTop + 14, animY - 18),
                fontSize: 15,
                color: col,
                halo,
                boxWidth: 140
              }
            )
          ] }, `ms-${idx}`);
        }) }),
        mode === "atomic-line" && /* @__PURE__ */ jsxs14("g", { children: [
          peaks.map((pk, idx) => {
            const px = toX(pk.position);
            const [r, g, b] = wavelengthToRgb(pk.position);
            const lineCol = pk.color ?? `rgb(${r}, ${g}, ${b})`;
            const topY = mapDomainToSvg6(
              pk.intensity * revealFactor,
              [0, 100],
              [upperChartBottom, padTop + 16]
            );
            return /* @__PURE__ */ jsxs14("g", { children: [
              /* @__PURE__ */ jsx14(
                "line",
                {
                  x1: px,
                  y1: upperChartBottom,
                  x2: px,
                  y2: topY,
                  stroke: lineCol,
                  strokeWidth: 3,
                  strokeDasharray: "4 3",
                  opacity: 0.85
                }
              ),
              /* @__PURE__ */ jsx14("circle", { cx: px, cy: topY, r: 5, fill: lineCol }),
              showPeakLabels && /* @__PURE__ */ jsx14(
                SvgLatex13,
                {
                  latex: pk.labelLatex ?? `${pk.position}\\text{ nm}`,
                  x: px,
                  y: Math.max(padTop + 10, topY - 18),
                  fontSize: 16,
                  color: theme.colors.textPrimary,
                  halo,
                  boxWidth: 140
                }
              )
            ] }, `astem-${idx}`);
          }),
          /* @__PURE__ */ jsx14(
            "rect",
            {
              x: padLeft,
              y: stripTop,
              width: plotW,
              height: stripH,
              rx: 8,
              fill: lineKind === "emission" ? "#060913" : `url(#${rainbowGradId})`,
              stroke: theme.colors.border,
              strokeWidth: 2
            }
          ),
          peaks.map((pk, idx) => {
            const px = toX(pk.position);
            const [r, g, b] = wavelengthToRgb(pk.position);
            const glowCol = `rgba(${r}, ${g}, ${b}, 0.38)`;
            const lineCol = lineKind === "emission" ? `rgb(${r}, ${g}, ${b})` : "#050811";
            const strokeW = Math.max(2.5, (pk.width ?? 4) * 0.85);
            return /* @__PURE__ */ jsxs14("g", { opacity: revealFactor, children: [
              lineKind === "emission" && /* @__PURE__ */ jsx14(
                "line",
                {
                  x1: px,
                  y1: stripTop + 3,
                  x2: px,
                  y2: stripTop + stripH - 3,
                  stroke: glowCol,
                  strokeWidth: strokeW + 8
                }
              ),
              /* @__PURE__ */ jsx14(
                "line",
                {
                  x1: px,
                  y1: stripTop + 3,
                  x2: px,
                  y2: stripTop + stripH - 3,
                  stroke: lineCol,
                  strokeWidth: strokeW
                }
              )
            ] }, `aline-${idx}`);
          })
        ] }),
        /* @__PURE__ */ jsx14(
          "line",
          {
            x1: padLeft,
            y1: plotBottom,
            x2: padLeft + plotW,
            y2: plotBottom,
            stroke: theme.colors.axis,
            strokeWidth: 2.5
          }
        ),
        /* @__PURE__ */ jsx14(
          "line",
          {
            x1: padLeft,
            y1: plotBottom,
            x2: padLeft,
            y2: padTop - 8,
            stroke: theme.colors.axis,
            strokeWidth: 2.5
          }
        ),
        xTicks.map((xv) => /* @__PURE__ */ jsxs14("g", { children: [
          /* @__PURE__ */ jsx14(
            "line",
            {
              x1: toX(xv),
              y1: plotBottom,
              x2: toX(xv),
              y2: plotBottom + 7,
              stroke: theme.colors.axis,
              strokeWidth: 2
            }
          ),
          /* @__PURE__ */ jsx14(
            SvgLatex13,
            {
              latex: String(xv),
              x: toX(xv),
              y: plotBottom + 24,
              fontSize: 16,
              color: theme.colors.textMuted
            }
          )
        ] }, `xt-${xv}`)),
        mode !== "atomic-line" && [0, 20, 40, 60, 80, 100].map((yv) => /* @__PURE__ */ jsxs14("g", { children: [
          /* @__PURE__ */ jsx14(
            "line",
            {
              x1: padLeft - 6,
              y1: toY(yv),
              x2: padLeft,
              y2: toY(yv),
              stroke: theme.colors.axis,
              strokeWidth: 2
            }
          ),
          /* @__PURE__ */ jsx14(
            SvgLatex13,
            {
              latex: String(yv),
              x: padLeft - 14,
              y: toY(yv),
              fontSize: 15,
              color: theme.colors.textMuted,
              anchor: "end"
            }
          )
        ] }, `yt-${yv}`)),
        /* @__PURE__ */ jsx14(
          SvgLatex13,
          {
            latex: mode === "ir" ? "\\tilde{\\nu}\\,(\\text{cm}^{-1})" : mode === "ms" ? "m/z" : "\\lambda\\,(\\text{nm})",
            x: padLeft + plotW / 2,
            y: plotBottom + 54,
            fontSize: 20,
            color: theme.colors.textPrimary
          }
        ),
        /* @__PURE__ */ jsx14(
          SvgLatex13,
          {
            latex: mode === "ir" ? "\\%T" : mode === "ms" ? "I\\,(\\%)" : "I_{\\text{rel}}",
            x: padLeft - 16,
            y: padTop - 22,
            fontSize: 19,
            color: theme.colors.textPrimary,
            anchor: "end"
          }
        )
      ]
    }
  );
};

// src/libs/chemistry/CrystalLattice3D.tsx
import { useMemo as useMemo10 } from "react";
import {
  projectOrbit3D,
  SvgLatex as SvgLatex14,
  useSafeFrame as useSafeFrame15,
  useSafeVideoConfig as useSafeVideoConfig11,
  useSvgId as useSvgId7,
  useVideoTheme as useVideoTheme15
} from "@lib/core";
import { jsx as jsx15, jsxs as jsxs15 } from "react/jsx-runtime";
var CUBE_CORNERS = [];
for (const x of [-0.5, 0.5]) {
  for (const y of [-0.5, 0.5]) {
    for (const z of [-0.5, 0.5]) {
      CUBE_CORNERS.push({ x, y, z });
    }
  }
}
var CUBE_EDGES = [
  [0, 1],
  [0, 2],
  [0, 4],
  [3, 1],
  [3, 2],
  [3, 7],
  [5, 1],
  [5, 4],
  [5, 7],
  [6, 2],
  [6, 4],
  [6, 7]
];
var FACE_CENTERS = [
  { x: 0.5, y: 0, z: 0 },
  { x: -0.5, y: 0, z: 0 },
  { x: 0, y: 0.5, z: 0 },
  { x: 0, y: -0.5, z: 0 },
  { x: 0, y: 0, z: 0.5 },
  { x: 0, y: 0, z: -0.5 }
];
var buildLatticeData = (type) => {
  const atoms = [];
  const bonds = [];
  const slicePolygons = [];
  CUBE_CORNERS.forEach((pos, idx) => {
    const rSpace = type === "sc" ? 0.5 : type === "bcc" ? Math.sqrt(3) / 4 : type === "fcc" ? Math.SQRT2 / 4 : type === "nacl" ? 0.3 : Math.sqrt(3) / 8;
    atoms.push({
      id: `c-${idx}`,
      pos,
      species: "primary",
      radiusStick: type === "nacl" ? 19 : 17,
      radiusSpace: rSpace
    });
  });
  CUBE_EDGES.forEach(([a, b]) => {
    bonds.push({ a, b, kind: type === "sc" ? "bond" : "cell" });
  });
  if (type === "sc") {
    slicePolygons.push([
      { x: 0.5, y: -0.5, z: -0.5 },
      { x: 0.5, y: 0.5, z: -0.5 },
      { x: 0.5, y: 0.5, z: 0.5 },
      { x: 0.5, y: -0.5, z: 0.5 }
    ]);
    return {
      atoms,
      bonds,
      slicePolygons,
      meta: {
        titleLatex: "\\text{M\u1EA1ng l\u1EADp ph\u01B0\u01A1ng \u0111\u01A1n gi\u1EA3n (SC)}",
        exampleLatex: "\\text{VD: Polonium (Po)}",
        zCount: "Z = 8 \\times \\tfrac{1}{8} = 1",
        coordination: "\\text{S\u1ED1 ph\u1ED1i tr\xED} = 6",
        packingPct: "\\text{\u0110\u1ED9 \u0111\u1EB7c kh\xEDt} = 52.4\\%",
        relationLatex: "a = 2R"
      }
    };
  }
  if (type === "bcc") {
    const centerIdx = atoms.length;
    atoms.push({
      id: "bcc-center",
      pos: { x: 0, y: 0, z: 0 },
      species: "secondary",
      radiusStick: 20,
      radiusSpace: Math.sqrt(3) / 4
    });
    for (let i = 0; i < 8; i++) {
      bonds.push({ a: centerIdx, b: i, kind: "bond" });
    }
    slicePolygons.push([
      { x: -0.5, y: -0.5, z: -0.5 },
      { x: 0.5, y: 0.5, z: -0.5 },
      { x: 0.5, y: 0.5, z: 0.5 },
      { x: -0.5, y: -0.5, z: 0.5 }
    ]);
    return {
      atoms,
      bonds,
      slicePolygons,
      meta: {
        titleLatex: "\\text{M\u1EA1ng l\u1EADp ph\u01B0\u01A1ng t\xE2m kh\u1ED1i (BCC)}",
        exampleLatex: "\\text{VD: Fe-}\\alpha,\\;\\text{Na},\\;\\text{Cr}",
        zCount: "Z = 8 \\times \\tfrac{1}{8} + 1 = 2",
        coordination: "\\text{S\u1ED1 ph\u1ED1i tr\xED} = 8",
        packingPct: "\\text{\u0110\u1ED9 \u0111\u1EB7c kh\xEDt} = 68.0\\%",
        relationLatex: "a\\sqrt{3} = 4R"
      }
    };
  }
  if (type === "fcc") {
    FACE_CENTERS.forEach((pos, idx) => {
      atoms.push({
        id: `fc-${idx}`,
        pos,
        species: "secondary",
        radiusStick: 17,
        radiusSpace: Math.SQRT2 / 4
      });
    });
    for (let f = 0; f < FACE_CENTERS.length; f++) {
      const fIdx = 8 + f;
      const fp = FACE_CENTERS[f];
      for (let c = 0; c < 8; c++) {
        const cp = CUBE_CORNERS[c];
        const dist = Math.hypot(cp.x - fp.x, cp.y - fp.y, cp.z - fp.z);
        if (Math.abs(dist - Math.SQRT1_2) < 0.05) {
          bonds.push({ a: fIdx, b: c, kind: "bond" });
        }
      }
    }
    slicePolygons.push([
      { x: 0.5, y: -0.5, z: -0.5 },
      { x: -0.5, y: 0.5, z: -0.5 },
      { x: -0.5, y: -0.5, z: 0.5 }
    ]);
    return {
      atoms,
      bonds,
      slicePolygons,
      meta: {
        titleLatex: "\\text{M\u1EA1ng l\u1EADp ph\u01B0\u01A1ng t\xE2m di\u1EC7n (FCC)}",
        exampleLatex: "\\text{VD: Cu, Al, Au, Ag}",
        zCount: "Z = 8 \\times \\tfrac{1}{8} + 6 \\times \\tfrac{1}{2} = 4",
        coordination: "\\text{S\u1ED1 ph\u1ED1i tr\xED} = 12",
        packingPct: "\\text{\u0110\u1ED9 \u0111\u1EB7c kh\xEDt} = 74.0\\%",
        relationLatex: "a\\sqrt{2} = 4R"
      }
    };
  }
  if (type === "nacl") {
    FACE_CENTERS.forEach((pos, idx) => {
      atoms.push({
        id: `cl-fc-${idx}`,
        pos,
        species: "primary",
        radiusStick: 19,
        radiusSpace: 0.29
      });
    });
    const edgeMids = [
      { x: 0, y: -0.5, z: -0.5 },
      { x: 0, y: 0.5, z: -0.5 },
      { x: 0, y: -0.5, z: 0.5 },
      { x: 0, y: 0.5, z: 0.5 },
      { x: -0.5, y: 0, z: -0.5 },
      { x: 0.5, y: 0, z: -0.5 },
      { x: -0.5, y: 0, z: 0.5 },
      { x: 0.5, y: 0, z: 0.5 },
      { x: -0.5, y: -0.5, z: 0 },
      { x: 0.5, y: -0.5, z: 0 },
      { x: -0.5, y: 0.5, z: 0 },
      { x: 0.5, y: 0.5, z: 0 },
      { x: 0, y: 0, z: 0 }
    ];
    edgeMids.forEach((pos, idx) => {
      atoms.push({
        id: `na-${idx}`,
        pos,
        species: "secondary",
        radiusStick: 12,
        radiusSpace: 0.19
      });
    });
    for (let i = 0; i < 14; i++) {
      for (let j = 14; j < atoms.length; j++) {
        const p1 = atoms[i].pos;
        const p2 = atoms[j].pos;
        const d = Math.hypot(p1.x - p2.x, p1.y - p2.y, p1.z - p2.z);
        if (Math.abs(d - 0.5) < 0.05) {
          bonds.push({ a: i, b: j, kind: "bond" });
        }
      }
    }
    slicePolygons.push([
      { x: 0.5, y: 0, z: 0 },
      { x: 0, y: 0.5, z: 0 },
      { x: -0.5, y: 0, z: 0 },
      { x: 0, y: -0.5, z: 0 }
    ]);
    return {
      atoms,
      bonds,
      slicePolygons,
      meta: {
        titleLatex: "\\text{M\u1EA1ng tinh th\u1EC3 ion } \\text{NaCl}",
        exampleLatex: "\\text{Halite (2 m\u1EA1ng FCC l\u1ED3ng nhau)}",
        zCount: "Z = 4\\text{ \u0111\u01A1n v\u1ECB }\\text{NaCl}/\\text{\xF4}",
        coordination: "\\text{Ph\u1ED1i tr\xED } 6:6\\;(\\text{B\xE1t di\u1EC7n})",
        packingPct: "r_{\\text{Na}^+} + r_{\\text{Cl}^-} = \\tfrac{a}{2}",
        relationLatex: "\\rho = \\frac{4\\,M_{\\text{NaCl}}}{N_A\\,a^3}",
        primaryLabel: "\\text{Cl}^-",
        secondaryLabel: "\\text{Na}^+"
      }
    };
  }
  FACE_CENTERS.forEach((pos, idx) => {
    atoms.push({
      id: `d-fc-${idx}`,
      pos,
      species: "primary",
      radiusStick: 14,
      radiusSpace: Math.sqrt(3) / 8
    });
  });
  const tetraSites = [
    { x: -0.25, y: -0.25, z: -0.25 },
    { x: 0.25, y: 0.25, z: -0.25 },
    { x: 0.25, y: -0.25, z: 0.25 },
    { x: -0.25, y: 0.25, z: 0.25 }
  ];
  tetraSites.forEach((pos, idx) => {
    const tIdx = atoms.length;
    atoms.push({
      id: `d-tet-${idx}`,
      pos,
      species: "secondary",
      radiusStick: 14,
      radiusSpace: Math.sqrt(3) / 8
    });
    for (let i = 0; i < 14; i++) {
      const p = atoms[i].pos;
      const dist = Math.hypot(p.x - pos.x, p.y - pos.y, p.z - pos.z);
      if (Math.abs(dist - Math.sqrt(3) / 4) < 0.05) {
        bonds.push({ a: tIdx, b: i, kind: "bond" });
      }
    }
  });
  slicePolygons.push([
    { x: -0.5, y: -0.5, z: -0.5 },
    { x: 0, y: 0, z: -0.5 },
    { x: 0, y: -0.5, z: 0 }
  ]);
  return {
    atoms,
    bonds,
    slicePolygons,
    meta: {
      titleLatex: "\\text{M\u1EA1ng tinh th\u1EC3 Kim c\u01B0\u01A1ng (C)}",
      exampleLatex: "\\text{C\u1EA5u tr\xFAc t\u1EE9 di\u1EC7n } sp^3\\;(109.5^\\circ)",
      zCount: "Z = 4 + 4 = 8\\text{ nguy\xEAn t\u1EED/\xF4}",
      coordination: "\\text{S\u1ED1 ph\u1ED1i tr\xED} = 4",
      packingPct: "\\text{\u0110\u1ED9 \u0111\u1EB7c kh\xEDt} = 34.0\\%",
      relationLatex: "d_{\\text{C-C}} = \\frac{a\\sqrt{3}}{4}",
      primaryLabel: "\\text{C (FCC)}",
      secondaryLabel: "\\text{C (T\u1EE9 di\u1EC7n)}"
    }
  };
};
var CrystalLattice3D = ({
  latticeType = "fcc",
  yawDeg,
  pitchDeg = 21,
  highlightUnitSlice = false,
  showPackingInfo = true,
  atomRadiiMode = "ball-and-stick",
  delayFrames = 0,
  width = 1040,
  height = 640,
  ariaLabel = "3D crystal unit cell lattice visualization",
  style
}) => {
  const theme = useVideoTheme15();
  const frame = useSafeFrame15();
  const { fps } = useSafeVideoConfig11();
  const gradPrimary = useSvgId7("lat-prim");
  const gradSecondary = useSvgId7("lat-sec");
  const t = Math.max(0, frame - delayFrames) / fps;
  const activeYaw = typeof yawDeg === "function" ? yawDeg(t) : yawDeg ?? 32 + t * 22;
  const lattice = useMemo10(() => buildLatticeData(latticeType), [latticeType]);
  const stageCx = showPackingInfo ? width * 0.34 : width * 0.5;
  const stageCy = height * 0.52;
  const scale = 250;
  const projectedAtoms = useMemo10(
    () => lattice.atoms.map((atom) => ({
      ...atom,
      proj: projectOrbit3D(atom.pos, {
        yawDeg: activeYaw,
        pitchDeg,
        focalLength: 6.5,
        scale,
        origin: { x: stageCx, y: stageCy }
      })
    })),
    [lattice.atoms, activeYaw, pitchDeg, stageCx, stageCy]
  );
  const drawOps = [];
  for (const b of lattice.bonds) {
    const pA = projectedAtoms[b.a].proj;
    const pB = projectedAtoms[b.b].proj;
    drawOps.push({
      type: "bond",
      depth: 0.5 * (pA.depth + pB.depth),
      x1: pA.x,
      y1: pA.y,
      x2: pB.x,
      y2: pB.y,
      kind: b.kind
    });
  }
  for (const a of projectedAtoms) {
    const persp = 6.5 / Math.max(1, 6.5 - a.proj.depth);
    const r = atomRadiiMode === "space-filling" ? a.radiusSpace * scale * persp * 0.92 : a.radiusStick * persp;
    drawOps.push({
      type: "atom",
      depth: a.proj.depth,
      x: a.proj.x,
      y: a.proj.y,
      r,
      species: a.species
    });
  }
  drawOps.sort((op1, op2) => op1.depth - op2.depth);
  return /* @__PURE__ */ jsxs15(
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
        /* @__PURE__ */ jsxs15("defs", { children: [
          /* @__PURE__ */ jsxs15("radialGradient", { id: gradPrimary, cx: "32%", cy: "28%", r: "70%", children: [
            /* @__PURE__ */ jsx15("stop", { offset: "0%", stopColor: "#bae6fd" }),
            /* @__PURE__ */ jsx15("stop", { offset: "48%", stopColor: theme.colors.accent }),
            /* @__PURE__ */ jsx15("stop", { offset: "100%", stopColor: "#0369a1" })
          ] }),
          /* @__PURE__ */ jsxs15("radialGradient", { id: gradSecondary, cx: "32%", cy: "28%", r: "70%", children: [
            /* @__PURE__ */ jsx15("stop", { offset: "0%", stopColor: "#fef08a" }),
            /* @__PURE__ */ jsx15("stop", { offset: "50%", stopColor: theme.colors.warning }),
            /* @__PURE__ */ jsx15("stop", { offset: "100%", stopColor: "#b45309" })
          ] })
        ] }),
        highlightUnitSlice && lattice.slicePolygons.map((poly, idx) => {
          const pts = poly.map(
            (pt) => projectOrbit3D(pt, {
              yawDeg: activeYaw,
              pitchDeg,
              focalLength: 6.5,
              scale,
              origin: { x: stageCx, y: stageCy }
            })
          );
          const d = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ") + " Z";
          return /* @__PURE__ */ jsx15(
            "path",
            {
              d,
              fill: theme.colors.success,
              fillOpacity: 0.22,
              stroke: theme.colors.success,
              strokeWidth: 2.2,
              strokeDasharray: "6 4"
            },
            `slice-${idx}`
          );
        }),
        drawOps.map((op, idx) => {
          if (op.type === "bond") {
            const isCell = op.kind === "cell";
            return /* @__PURE__ */ jsx15(
              "line",
              {
                x1: op.x1,
                y1: op.y1,
                x2: op.x2,
                y2: op.y2,
                stroke: isCell ? theme.colors.border : theme.colors.textSecondary,
                strokeWidth: isCell ? 1.8 : 3.2,
                strokeDasharray: isCell ? "5 4" : void 0,
                strokeLinecap: "round"
              },
              `op-${idx}`
            );
          }
          return /* @__PURE__ */ jsx15(
            "circle",
            {
              cx: op.x,
              cy: op.y,
              r: op.r,
              fill: `url(#${op.species === "primary" ? gradPrimary : gradSecondary})`,
              stroke: theme.colors.background,
              strokeWidth: 1.6
            },
            `op-${idx}`
          );
        }),
        showPackingInfo && /* @__PURE__ */ jsxs15("g", { transform: `translate(${width * 0.64}, 66)`, children: [
          /* @__PURE__ */ jsx15(
            "rect",
            {
              x: 0,
              y: 0,
              width: width * 0.32,
              height: height - 132,
              rx: 16,
              fill: theme.colors.surfaceOverlay,
              stroke: theme.colors.border,
              strokeWidth: 1.8
            }
          ),
          /* @__PURE__ */ jsx15(
            SvgLatex14,
            {
              latex: lattice.meta.titleLatex,
              x: width * 0.16,
              y: 42,
              fontSize: 21,
              color: theme.colors.accent,
              boxWidth: width * 0.29
            }
          ),
          /* @__PURE__ */ jsx15(
            SvgLatex14,
            {
              latex: lattice.meta.exampleLatex,
              x: width * 0.16,
              y: 82,
              fontSize: 17,
              color: theme.colors.textSecondary,
              boxWidth: width * 0.29
            }
          ),
          /* @__PURE__ */ jsx15(
            "line",
            {
              x1: 22,
              y1: 114,
              x2: width * 0.32 - 22,
              y2: 114,
              stroke: theme.colors.borderSubtle,
              strokeWidth: 1.5
            }
          ),
          /* @__PURE__ */ jsx15(
            SvgLatex14,
            {
              latex: lattice.meta.zCount,
              x: width * 0.16,
              y: 156,
              fontSize: 20,
              color: theme.colors.textPrimary,
              boxWidth: width * 0.29
            }
          ),
          /* @__PURE__ */ jsx15(
            SvgLatex14,
            {
              latex: lattice.meta.coordination,
              x: width * 0.16,
              y: 214,
              fontSize: 20,
              color: theme.colors.textPrimary,
              boxWidth: width * 0.29
            }
          ),
          /* @__PURE__ */ jsx15(
            SvgLatex14,
            {
              latex: lattice.meta.packingPct,
              x: width * 0.16,
              y: 272,
              fontSize: 20,
              color: theme.colors.success,
              boxWidth: width * 0.29
            }
          ),
          /* @__PURE__ */ jsx15(
            SvgLatex14,
            {
              latex: lattice.meta.relationLatex,
              x: width * 0.16,
              y: 334,
              fontSize: 22,
              color: theme.colors.warning,
              boxWidth: width * 0.29
            }
          ),
          (lattice.meta.primaryLabel || lattice.meta.secondaryLabel) && /* @__PURE__ */ jsxs15("g", { transform: `translate(28, ${height - 208})`, children: [
            /* @__PURE__ */ jsx15("circle", { cx: 14, cy: 14, r: 10, fill: `url(#${gradPrimary})` }),
            /* @__PURE__ */ jsx15(
              SvgLatex14,
              {
                latex: lattice.meta.primaryLabel ?? "",
                x: 32,
                y: 14,
                fontSize: 17,
                color: theme.colors.textPrimary,
                anchor: "start",
                boxWidth: 120
              }
            ),
            /* @__PURE__ */ jsx15("circle", { cx: 154, cy: 14, r: 8.5, fill: `url(#${gradSecondary})` }),
            /* @__PURE__ */ jsx15(
              SvgLatex14,
              {
                latex: lattice.meta.secondaryLabel ?? "",
                x: 170,
                y: 14,
                fontSize: 17,
                color: theme.colors.warning,
                anchor: "start",
                boxWidth: 120
              }
            )
          ] })
        ] })
      ]
    }
  );
};

// src/libs/chemistry/HessCycleDiagram.tsx
import { useMemo as useMemo11 } from "react";
import { interpolate as interpolate10 } from "remotion";
import {
  mapDomainToSvg as mapDomainToSvg7,
  SvgLatex as SvgLatex15,
  useSafeFrame as useSafeFrame16,
  useVideoTheme as useVideoTheme16
} from "@lib/core";
import { jsx as jsx16, jsxs as jsxs16 } from "react/jsx-runtime";
var HESS_PRESET = {
  titleLatex: "\\text{\u0110\u1ECBnh lu\u1EADt Hess: Bi\u1EBFn thi\xEAn enthalpy kh\xF4ng ph\u1EE5 thu\u1ED9c v\xE0o \u0111\u01B0\u1EDDng \u0111i}",
  states: [
    { id: "A", latex: "\\text{C}(s) + \\text{O}_2(g)", x: 20, y: 26, role: "initial", boxWidth: 230 },
    { id: "B", latex: "\\text{CO}(g) + \\tfrac{1}{2}\\text{O}_2(g)", x: 50, y: 78, role: "intermediate", boxWidth: 250 },
    { id: "C", latex: "\\text{CO}_2(g)", x: 82, y: 26, role: "final", boxWidth: 180 }
  ],
  steps: [
    {
      from: "A",
      to: "C",
      labelLatex: "\\Delta_r H = -393.5\\text{ kJ}",
      deltaHKJ: -393.5,
      route: "direct"
    },
    {
      from: "A",
      to: "B",
      labelLatex: "\\Delta H_1 = -110.5\\text{ kJ}",
      deltaHKJ: -110.5,
      route: "indirect"
    },
    {
      from: "B",
      to: "C",
      labelLatex: "\\Delta H_2 = -283.0\\text{ kJ}",
      deltaHKJ: -283,
      route: "indirect"
    }
  ],
  summaryFormulaLatex: "\\Delta_r H = \\Delta H_1 + \\Delta H_2 = -110.5 + (-283.0) = -393.5\\text{ kJ}"
};
var BORN_HABER_PRESET = {
  titleLatex: "\\text{Chu tr\xECnh Born\u2013Haber cho tinh th\u1EC3 ion } \\text{NaCl}(s)",
  states: [
    { id: "S0", latex: "\\text{Na}(s) + \\tfrac{1}{2}\\text{Cl}_2(g)", x: 19, y: 56, role: "initial", boxWidth: 240 },
    { id: "S1", latex: "\\text{Na}(g) + \\text{Cl}(g)", x: 19, y: 18, role: "intermediate", boxWidth: 220 },
    { id: "S2", latex: "\\text{Na}^+(g) + e^- + \\text{Cl}(g)", x: 56, y: 18, role: "intermediate", boxWidth: 265 },
    { id: "S3", latex: "\\text{Na}^+(g) + \\text{Cl}^-(g)", x: 84, y: 48, role: "intermediate", boxWidth: 225 },
    { id: "S4", latex: "\\text{NaCl}(s)", x: 52, y: 84, role: "final", boxWidth: 185 }
  ],
  steps: [
    {
      from: "S0",
      to: "S4",
      labelLatex: "\\Delta_f H^\\circ = -411\\text{ kJ}",
      deltaHKJ: -411,
      route: "direct"
    },
    {
      from: "S0",
      to: "S1",
      labelLatex: "\\Delta H_{\\text{th}} + \\tfrac{1}{2}E = +229",
      deltaHKJ: 229,
      route: "indirect"
    },
    {
      from: "S1",
      to: "S2",
      labelLatex: "I_1(\\text{Na}) = +496",
      deltaHKJ: 496,
      route: "indirect"
    },
    {
      from: "S2",
      to: "S3",
      labelLatex: "EA(\\text{Cl}) = -349",
      deltaHKJ: -349,
      route: "indirect"
    },
    {
      from: "S3",
      to: "S4",
      labelLatex: "U_{\\text{m\u1EA1ng}} = -787\\text{ kJ}",
      deltaHKJ: -787,
      route: "indirect"
    }
  ],
  summaryFormulaLatex: "\\Delta_f H^\\circ = 229 + 496 - 349 - 787 = -411\\text{ kJ/mol}"
};
var clipSegmentToBoxPerimeter = (p1, p2, w1, h1, w2, h2) => {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 1e-3) return [p1, p2];
  const tEnter = (hw, hh) => {
    const tx = Math.abs(dx) > 1e-6 ? hw / Math.abs(dx) : 1;
    const ty = Math.abs(dy) > 1e-6 ? hh / Math.abs(dy) : 1;
    return Math.min(0.42, Math.min(tx, ty) + 10 / dist);
  };
  const t1 = tEnter(w1 * 0.5, h1 * 0.5);
  const t2 = tEnter(w2 * 0.5, h2 * 0.5);
  return [
    { x: p1.x + dx * t1, y: p1.y + dy * t1 },
    { x: p2.x - dx * t2, y: p2.y - dy * t2 }
  ];
};
var HessCycleDiagram = ({
  variant = "hess",
  titleLatex,
  states,
  steps,
  summaryFormulaLatex,
  highlightRoute = "auto",
  halo = true,
  delayFrames = 0,
  width = 1080,
  height = 640,
  ariaLabel = "Thermochemical Hess and Born-Haber cycle diagram",
  style
}) => {
  const theme = useVideoTheme16();
  const frame = useSafeFrame16();
  const localFrame = Math.max(0, frame - delayFrames);
  const preset = variant === "born-haber" ? BORN_HABER_PRESET : HESS_PRESET;
  const effStates = states ?? preset.states;
  const effSteps = steps ?? preset.steps;
  const effTitle = titleLatex ?? preset.titleLatex;
  const effSummary = summaryFormulaLatex ?? preset.summaryFormulaLatex;
  const areaLeft = 72;
  const areaRight = width - 72;
  const areaTop = 94;
  const areaBottom = height - 104;
  const toX = (nx) => mapDomainToSvg7(nx, [0, 100], [areaLeft, areaRight]);
  const toY = (ny) => mapDomainToSvg7(ny, [0, 100], [areaTop, areaBottom]);
  const boxHeight = 58;
  const stateMap = useMemo11(() => {
    const m = /* @__PURE__ */ new Map();
    for (const st of effStates) {
      m.set(st.id, {
        ...st,
        svgX: toX(st.x),
        svgY: toY(st.y),
        boxW: st.boxWidth ?? 210
      });
    }
    return m;
  }, [effStates, areaLeft, areaRight, areaTop, areaBottom]);
  const baseReveal = interpolate10(localFrame, [0, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const directPhase = interpolate10(localFrame, [18, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const indirectPhase = interpolate10(localFrame, [46, 94], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const directOpacity = highlightRoute === "indirect" ? 0.35 : 1;
  const indirectOpacity = highlightRoute === "direct" ? 0.35 : 1;
  const indirectSteps = effSteps.filter((s) => s.route !== "direct");
  return /* @__PURE__ */ jsxs16(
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
        /* @__PURE__ */ jsxs16("g", { transform: "translate(56, 20)", children: [
          /* @__PURE__ */ jsx16(
            "rect",
            {
              x: 0,
              y: 0,
              width: width - 112,
              height: 46,
              rx: 11,
              fill: theme.colors.surfaceOverlay,
              stroke: theme.colors.border,
              strokeWidth: 1.6
            }
          ),
          /* @__PURE__ */ jsx16(
            SvgLatex15,
            {
              latex: effTitle,
              x: (width - 112) / 2,
              y: 23,
              fontSize: 21,
              color: theme.colors.textPrimary,
              boxWidth: width - 140
            }
          )
        ] }),
        /* @__PURE__ */ jsxs16("g", { transform: `translate(${width - 314}, 78)`, children: [
          /* @__PURE__ */ jsx16("line", { x1: 0, y1: 10, x2: 28, y2: 10, stroke: theme.colors.accent, strokeWidth: 3.6 }),
          /* @__PURE__ */ jsx16("text", { x: 36, y: 14, fontSize: 14, fontWeight: 700, fill: theme.colors.accent, children: "\u0110\u01B0\u1EDDng tr\u1EF1c ti\u1EBFp" }),
          /* @__PURE__ */ jsx16(
            "line",
            {
              x1: 144,
              y1: 10,
              x2: 172,
              y2: 10,
              stroke: theme.colors.warning,
              strokeWidth: 3.6,
              strokeDasharray: "6 4"
            }
          ),
          /* @__PURE__ */ jsx16("text", { x: 180, y: 14, fontSize: 14, fontWeight: 700, fill: theme.colors.warning, children: "\u0110\u01B0\u1EDDng gi\xE1n ti\u1EBFp" })
        ] }),
        effSteps.map((step, idx) => {
          const sFrom = stateMap.get(step.from);
          const sTo = stateMap.get(step.to);
          if (!sFrom || !sTo) return null;
          const isDirect = step.route === "direct";
          const [pStart, pEnd] = clipSegmentToBoxPerimeter(
            { x: sFrom.svgX, y: sFrom.svgY },
            { x: sTo.svgX, y: sTo.svgY },
            sFrom.boxW,
            boxHeight,
            sTo.boxW,
            boxHeight
          );
          let segProgress = 1;
          if (isDirect) {
            segProgress = Math.max(0.15, directPhase);
          } else {
            const indIdx = Math.max(0, indirectSteps.indexOf(step));
            const count = Math.max(1, indirectSteps.length);
            const localStart = indIdx / count;
            const localEnd = (indIdx + 1) / count;
            segProgress = Math.max(
              0.12,
              interpolate10(indirectPhase, [localStart, localEnd], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp"
              })
            );
          }
          const curEndX = pStart.x + (pEnd.x - pStart.x) * segProgress;
          const curEndY = pStart.y + (pEnd.y - pStart.y) * segProgress;
          const angleDeg = Math.atan2(pEnd.y - pStart.y, pEnd.x - pStart.x) * 180 / Math.PI;
          const color = step.color ?? (isDirect ? theme.colors.accent : theme.colors.warning);
          const midX = 0.5 * (pStart.x + pEnd.x);
          const midY = 0.5 * (pStart.y + pEnd.y);
          const dx = pEnd.x - pStart.x;
          const dy = pEnd.y - pStart.y;
          const len = Math.max(1, Math.hypot(dx, dy));
          const nx = -dy / len;
          const ny = dx / len;
          const labelOffset = isDirect ? -24 : 24;
          return /* @__PURE__ */ jsxs16(
            "g",
            {
              opacity: isDirect ? directOpacity : indirectOpacity,
              children: [
                /* @__PURE__ */ jsx16(
                  "line",
                  {
                    x1: pStart.x,
                    y1: pStart.y,
                    x2: curEndX,
                    y2: curEndY,
                    stroke: color,
                    strokeWidth: isDirect ? 4 : 3.4,
                    strokeDasharray: isDirect ? void 0 : "8 5",
                    strokeLinecap: "round"
                  }
                ),
                /* @__PURE__ */ jsx16(
                  "polygon",
                  {
                    points: "10,0 -6,-5.5 -6,5.5",
                    fill: color,
                    transform: `translate(${curEndX.toFixed(1)}, ${curEndY.toFixed(1)}) rotate(${angleDeg.toFixed(1)})`
                  }
                ),
                /* @__PURE__ */ jsx16(
                  SvgLatex15,
                  {
                    latex: step.labelLatex,
                    x: midX + nx * labelOffset,
                    y: midY + ny * labelOffset,
                    fontSize: 17,
                    color,
                    halo,
                    boxWidth: 230
                  }
                )
              ]
            },
            `step-${idx}`
          );
        }),
        effStates.map((st) => {
          const node = stateMap.get(st.id);
          const roleColor = st.role === "initial" ? theme.colors.accent : st.role === "final" ? theme.colors.success : theme.colors.border;
          return /* @__PURE__ */ jsxs16(
            "g",
            {
              transform: `translate(${node.svgX}, ${node.svgY})`,
              opacity: 0.35 + 0.65 * baseReveal,
              children: [
                /* @__PURE__ */ jsx16(
                  "rect",
                  {
                    x: -node.boxW / 2,
                    y: -boxHeight / 2,
                    width: node.boxW,
                    height: boxHeight,
                    rx: 12,
                    fill: theme.colors.surface,
                    stroke: roleColor,
                    strokeWidth: st.role === "intermediate" ? 2 : 2.8
                  }
                ),
                /* @__PURE__ */ jsx16(
                  SvgLatex15,
                  {
                    latex: st.latex,
                    x: 0,
                    y: 0,
                    fontSize: 20,
                    color: theme.colors.textPrimary,
                    boxWidth: node.boxW - 18
                  }
                )
              ]
            },
            `node-${st.id}`
          );
        }),
        /* @__PURE__ */ jsxs16("g", { transform: `translate(96, ${height - 76})`, children: [
          /* @__PURE__ */ jsx16(
            "rect",
            {
              x: 0,
              y: 0,
              width: width - 192,
              height: 54,
              rx: 12,
              fill: theme.colors.surfaceOverlay,
              stroke: theme.colors.success,
              strokeWidth: 2
            }
          ),
          /* @__PURE__ */ jsx16(
            SvgLatex15,
            {
              latex: effSummary,
              x: (width - 192) / 2,
              y: 27,
              fontSize: 21,
              color: theme.colors.success,
              boxWidth: width - 220
            }
          )
        ] })
      ]
    }
  );
};

// src/libs/chemistry/LabApparatus.tsx
import { random as random4 } from "remotion";
import {
  SvgLatex as SvgLatex16,
  useSafeFrame as useSafeFrame17,
  useSafeVideoConfig as useSafeVideoConfig12,
  useSvgId as useSvgId8,
  useVideoTheme as useVideoTheme17
} from "@lib/core";
import { jsx as jsx17, jsxs as jsxs17 } from "react/jsx-runtime";
var getLabModulePorts = (mod) => {
  if (mod.type === "condenser") {
    const angle = (mod.condenserAngleDeg ?? 20) * Math.PI / 180;
    const halfLen = 150;
    const dx = Math.cos(angle) * halfLen;
    const dy = Math.sin(angle) * halfLen;
    return {
      top: { x: mod.x, y: mod.y - 30 },
      sideArm: { x: mod.x + dx, y: mod.y + dy },
      bottom: { x: mod.x, y: mod.y + 30 },
      inlet: { x: mod.x - dx, y: mod.y - dy },
      outlet: { x: mod.x + dx, y: mod.y + dy }
    };
  }
  if (mod.type === "separatory-funnel") {
    return {
      top: { x: mod.x, y: mod.y - 125 },
      sideArm: { x: mod.x + 56, y: mod.y - 40 },
      bottom: { x: mod.x, y: mod.y + 135 },
      inlet: { x: mod.x, y: mod.y - 125 },
      outlet: { x: mod.x, y: mod.y + 135 }
    };
  }
  if (mod.type === "gas-jar") {
    const isUpward = mod.collectionMethod === "upward-air";
    return {
      top: { x: mod.x, y: mod.y - 95 },
      sideArm: { x: mod.x, y: mod.y },
      bottom: { x: mod.x, y: mod.y + 95 },
      inlet: isUpward ? { x: mod.x, y: mod.y + 62 } : { x: mod.x, y: mod.y - 48 },
      outlet: { x: mod.x, y: mod.y - 95 }
    };
  }
  return {
    top: { x: mod.x, y: mod.y - 118 },
    sideArm: { x: mod.x + 74, y: mod.y - 82 },
    bottom: { x: mod.x, y: mod.y + 72 },
    inlet: { x: mod.x, y: mod.y - 118 },
    outlet: { x: mod.x + 74, y: mod.y - 82 }
  };
};
var sampleCubicBezier = (p0, p1, p2, p3, u) => {
  const m = 1 - u;
  return {
    x: m * m * m * p0.x + 3 * m * m * u * p1.x + 3 * m * u * u * p2.x + u * u * u * p3.x,
    y: m * m * m * p0.y + 3 * m * m * u * p1.y + 3 * m * u * u * p2.y + u * u * u * p3.y
  };
};
var LabApparatus = ({
  preset = "distillation",
  titleLatex,
  collectionMethod = "water-displacement",
  modules,
  showFlowArrows = true,
  halo = true,
  delayFrames = 0,
  width = 1080,
  height = 640,
  ariaLabel = "Modular laboratory chemistry apparatus",
  style
}) => {
  const theme = useVideoTheme17();
  const frame = useSafeFrame17();
  const { fps } = useSafeVideoConfig12();
  const safeId = useSvgId8("lab");
  const t = Math.max(0, frame - delayFrames) / fps;
  const resolvedPresetModules = () => {
    if (preset === "custom" && modules) {
      return {
        mods: modules,
        title: titleLatex ?? "\\text{H\u1EC7 th\xED nghi\u1EC7m h\xF3a h\u1ECDc l\u1EAFp gh\xE9p}"
      };
    }
    if (preset === "separatory-extraction") {
      return {
        title: titleLatex ?? "\\text{Chi\u1EBFt l\u1ECFng\u2013l\u1ECFng t\xE1ch l\u1EDBp b\u1EB1ng ph\u1EC5u chi\u1EBFt}",
        mods: [
          {
            id: "sep-1",
            type: "separatory-funnel",
            x: 540,
            y: 230,
            upperLiquidColor: "#f59e0b",
            liquidColor: "#0284c7",
            upperLayerLabel: "\\text{H\u1EEFu c\u01A1 (nh\u1EB9 h\u01A1n)}",
            lowerLayerLabel: "\\text{N\u01B0\u1EDBc (n\u1EB7ng h\u01A1n)}",
            stopcockOpen: true
          }
        ]
      };
    }
    if (preset === "gas-collection") {
      const methodLabel = collectionMethod === "water-displacement" ? "\\text{Thu kh\xED \u0111\u1EA9y n\u01B0\u1EDBc (H}_2,\\text{ O}_2,\\text{ CH}_4\\text{)}" : collectionMethod === "upward-air" ? "\\text{Thu kh\xED \u0111\u1EA9y kh\xF4ng kh\xED \u2014 Ng\u1EEDa b\xECnh (Cl}_2,\\text{ CO}_2\\text{)}" : "\\text{Thu kh\xED \u0111\u1EA9y kh\xF4ng kh\xED \u2014 \xDAp b\xECnh (NH}_3,\\text{ H}_2\\text{)}";
      const flask2 = {
        id: "gen-flask",
        type: "round-flask",
        x: 240,
        y: 356,
        hasSideArm: true,
        boiling: true,
        heating: collectionMethod !== "upward-air",
        labelLatex: "\\text{B\xECnh sinh kh\xED}"
      };
      const jar = {
        id: "col-jar",
        type: "gas-jar",
        x: 760,
        y: 320,
        collectionMethod,
        labelLatex: "\\text{B\xECnh thu kh\xED}"
      };
      const fp2 = getLabModulePorts(flask2);
      const jp = getLabModulePorts(jar);
      const tube2 = {
        id: "tube-1",
        type: "delivery-tube",
        x: fp2.sideArm.x,
        y: fp2.sideArm.y,
        to: collectionMethod === "water-displacement" ? { x: jar.x - 10, y: jar.y + 72 } : jp.inlet
      };
      return {
        title: titleLatex ?? methodLabel,
        mods: [flask2, tube2, jar]
      };
    }
    const flask = {
      id: "dist-flask",
      type: "round-flask",
      x: 215,
      y: 356,
      hasSideArm: true,
      heating: true,
      boiling: true,
      labelLatex: "\\text{H\u1ED7n h\u1EE3p ch\u01B0ng c\u1EA5t}"
    };
    const condenser = {
      id: "dist-cond",
      type: "condenser",
      x: 545,
      y: 288,
      condenserAngleDeg: 18,
      labelLatex: "\\text{\u1ED0ng sinh h\xE0n}"
    };
    const fp = getLabModulePorts(flask);
    const cp = getLabModulePorts(condenser);
    const tube = {
      id: "dist-tube",
      type: "delivery-tube",
      x: fp.sideArm.x,
      y: fp.sideArm.y,
      to: cp.inlet
    };
    return {
      title: titleLatex ?? "\\text{H\u1EC7 ch\u01B0ng c\u1EA5t \u2014 L\xE0m l\u1EA1nh ng\u01B0ng t\u1EE5 h\u01A1i}",
      mods: [flask, tube, condenser]
    };
  };
  const { mods, title } = resolvedPresetModules();
  const renderRoundFlask = (mod) => {
    const cx = mod.x;
    const cy = mod.y;
    const clipId = `rf-clip-${safeId}-${mod.id}`;
    const liqCol = mod.liquidColor ?? theme.colors.accent;
    const flameFlicker = 1 + 0.08 * Math.sin(t * 11);
    return /* @__PURE__ */ jsxs17("g", { children: [
      /* @__PURE__ */ jsx17("defs", { children: /* @__PURE__ */ jsx17("clipPath", { id: clipId, children: /* @__PURE__ */ jsx17("circle", { cx, cy, r: 66 }) }) }),
      /* @__PURE__ */ jsx17(
        "rect",
        {
          x: cx - 122,
          y: 116,
          width: 10,
          height: 416,
          rx: 4,
          fill: theme.colors.surfaceElevated,
          stroke: theme.colors.border,
          strokeWidth: 1.5
        }
      ),
      /* @__PURE__ */ jsx17(
        "rect",
        {
          x: cx - 144,
          y: 526,
          width: 230,
          height: 14,
          rx: 4,
          fill: theme.colors.surfaceElevated,
          stroke: theme.colors.border,
          strokeWidth: 1.5
        }
      ),
      /* @__PURE__ */ jsx17(
        "line",
        {
          x1: cx - 112,
          y1: cy - 86,
          x2: cx - 22,
          y2: cy - 86,
          stroke: theme.colors.textMuted,
          strokeWidth: 5
        }
      ),
      /* @__PURE__ */ jsxs17("g", { clipPath: `url(#${clipId})`, children: [
        /* @__PURE__ */ jsx17(
          "rect",
          {
            x: cx - 72,
            y: cy - 6,
            width: 144,
            height: 80,
            fill: liqCol,
            fillOpacity: 0.45
          }
        ),
        mod.boiling && [0, 1, 2, 3, 4, 5, 6].map((bIdx) => {
          const phase = ((t * (0.7 + random4(`${mod.id}-rb-${bIdx}`) * 0.6) + random4(`${mod.id}-ro-${bIdx}`)) % 1 + 1) % 1;
          const bx = cx - 34 + random4(`${mod.id}-rx-${bIdx}`) * 68;
          const by = cy + 48 - phase * 52;
          return /* @__PURE__ */ jsx17(
            "circle",
            {
              cx: bx,
              cy: by,
              r: 2.5 + random4(`${mod.id}-rr-${bIdx}`) * 2.5,
              fill: theme.colors.textPrimary,
              fillOpacity: 0.65 * (1 - phase * 0.5)
            },
            `b-${bIdx}`
          );
        })
      ] }),
      /* @__PURE__ */ jsx17(
        "path",
        {
          d: `M ${cx - 20} ${cy - 118} L ${cx - 20} ${cy - 62} A 68 68 0 1 0 ${cx + 20} ${cy - 62} L ${cx + 20} ${cy - 118}`,
          fill: "none",
          stroke: theme.colors.textSecondary,
          strokeWidth: 3.4,
          strokeLinejoin: "round"
        }
      ),
      /* @__PURE__ */ jsx17(
        "rect",
        {
          x: cx - 18,
          y: cy - 130,
          width: 36,
          height: 18,
          rx: 4,
          fill: theme.colors.warning,
          fillOpacity: 0.75,
          stroke: theme.colors.border,
          strokeWidth: 1.4
        }
      ),
      mod.hasSideArm && /* @__PURE__ */ jsx17(
        "path",
        {
          d: `M ${cx + 20} ${cy - 92} L ${cx + 74} ${cy - 82}`,
          fill: "none",
          stroke: theme.colors.textSecondary,
          strokeWidth: 7,
          strokeLinecap: "round"
        }
      ),
      mod.heating && /* @__PURE__ */ jsxs17("g", { transform: `translate(${cx}, ${cy + 104})`, children: [
        /* @__PURE__ */ jsx17(
          "rect",
          {
            x: -34,
            y: 32,
            width: 68,
            height: 32,
            rx: 8,
            fill: theme.colors.surfaceElevated,
            stroke: theme.colors.border,
            strokeWidth: 1.6
          }
        ),
        /* @__PURE__ */ jsx17("rect", { x: -6, y: 20, width: 12, height: 14, rx: 2, fill: theme.colors.textMuted }),
        /* @__PURE__ */ jsxs17("g", { transform: `scale(1, ${flameFlicker.toFixed(3)})`, children: [
          /* @__PURE__ */ jsx17(
            "path",
            {
              d: "M 0 22 C -14 14, -12 -6, 0 -22 C 12 -6, 14 14, 0 22 Z",
              fill: theme.colors.warning,
              fillOpacity: 0.9
            }
          ),
          /* @__PURE__ */ jsx17(
            "path",
            {
              d: "M 0 20 C -7 14, -6 2, 0 -8 C 6 2, 7 14, 0 20 Z",
              fill: theme.colors.accent,
              fillOpacity: 0.9
            }
          )
        ] })
      ] }),
      mod.labelLatex && /* @__PURE__ */ jsx17(
        SvgLatex16,
        {
          latex: mod.labelLatex,
          x: cx,
          y: cy + (mod.heating ? 194 : 102),
          fontSize: 18,
          color: theme.colors.textPrimary,
          halo
        }
      )
    ] }, mod.id);
  };
  const renderCondenser = (mod) => {
    const angle = mod.condenserAngleDeg ?? 18;
    const len = 300;
    const jacketLen = 220;
    const dropPhase = t * 1.4 % 1;
    const endPort = getLabModulePorts(mod).outlet;
    return /* @__PURE__ */ jsxs17("g", { children: [
      /* @__PURE__ */ jsxs17("g", { transform: `translate(${mod.x}, ${mod.y}) rotate(${angle})`, children: [
        /* @__PURE__ */ jsx17(
          "rect",
          {
            x: -jacketLen / 2,
            y: -22,
            width: jacketLen,
            height: 44,
            rx: 10,
            fill: theme.colors.accent,
            fillOpacity: 0.18,
            stroke: theme.colors.accent,
            strokeWidth: 2.4
          }
        ),
        /* @__PURE__ */ jsx17(
          "line",
          {
            x1: -len / 2,
            y1: 0,
            x2: len / 2,
            y2: 0,
            stroke: theme.colors.textSecondary,
            strokeWidth: 8,
            strokeLinecap: "round"
          }
        ),
        /* @__PURE__ */ jsx17(
          "line",
          {
            x1: -len / 2,
            y1: 0,
            x2: len / 2,
            y2: 0,
            stroke: theme.colors.background,
            strokeWidth: 3.5,
            strokeLinecap: "round"
          }
        ),
        /* @__PURE__ */ jsx17(
          "line",
          {
            x1: jacketLen / 2 - 22,
            y1: 22,
            x2: jacketLen / 2 - 22,
            y2: 48,
            stroke: theme.colors.accent,
            strokeWidth: 4
          }
        ),
        /* @__PURE__ */ jsx17(
          "line",
          {
            x1: -jacketLen / 2 + 22,
            y1: -22,
            x2: -jacketLen / 2 + 22,
            y2: -48,
            stroke: theme.colors.accent,
            strokeWidth: 4
          }
        ),
        showFlowArrows && /* @__PURE__ */ jsxs17("g", { children: [
          /* @__PURE__ */ jsx17(
            "polygon",
            {
              points: "0,-8 -5,4 5,4",
              fill: theme.colors.accent,
              transform: `translate(${jacketLen / 2 - 22}, 54)`
            }
          ),
          /* @__PURE__ */ jsx17(
            "polygon",
            {
              points: "0,-8 -5,4 5,4",
              fill: theme.colors.accent,
              transform: `translate(${-jacketLen / 2 + 22}, -54)`
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsx17(
        SvgLatex16,
        {
          latex: "\\text{N\u01B0\u1EDBc v\xE0o (d\u01B0\u1EDBi)}",
          x: mod.x + 86,
          y: mod.y + 108,
          fontSize: 16,
          color: theme.colors.accent,
          halo
        }
      ),
      /* @__PURE__ */ jsx17(
        SvgLatex16,
        {
          latex: "\\text{N\u01B0\u1EDBc ra (tr\xEAn)}",
          x: mod.x - 86,
          y: mod.y - 98,
          fontSize: 16,
          color: theme.colors.accent,
          halo
        }
      ),
      mod.labelLatex && /* @__PURE__ */ jsx17(
        SvgLatex16,
        {
          latex: mod.labelLatex,
          x: mod.x,
          y: mod.y - 54,
          fontSize: 18,
          color: theme.colors.textPrimary,
          halo
        }
      ),
      preset === "distillation" && /* @__PURE__ */ jsxs17("g", { children: [
        /* @__PURE__ */ jsx17(
          "circle",
          {
            cx: endPort.x + 18,
            cy: endPort.y + 16 + dropPhase * 62,
            r: 4.2,
            fill: theme.colors.warning
          }
        ),
        /* @__PURE__ */ jsx17(
          "path",
          {
            d: `M ${endPort.x - 4} ${endPort.y + 62} L ${endPort.x - 4} ${endPort.y + 92} L ${endPort.x - 44} ${endPort.y + 168} Q ${endPort.x - 48} ${endPort.y + 180} ${endPort.x - 32} ${endPort.y + 180} L ${endPort.x + 68} ${endPort.y + 180} Q ${endPort.x + 84} ${endPort.y + 180} ${endPort.x + 80} ${endPort.y + 168} L ${endPort.x + 40} ${endPort.y + 92} L ${endPort.x + 40} ${endPort.y + 62}`,
            fill: "none",
            stroke: theme.colors.textSecondary,
            strokeWidth: 3.2,
            strokeLinejoin: "round"
          }
        ),
        /* @__PURE__ */ jsx17(
          "polygon",
          {
            points: `${endPort.x - 28},${endPort.y + 140} ${endPort.x + 64},${endPort.y + 140} ${endPort.x + 76},${endPort.y + 174} ${endPort.x - 40},${endPort.y + 174}`,
            fill: theme.colors.warning,
            fillOpacity: 0.42
          }
        ),
        /* @__PURE__ */ jsx17(
          SvgLatex16,
          {
            latex: "\\text{S\u1EA3n ph\u1EA9m ng\u01B0ng t\u1EE5}",
            x: endPort.x + 18,
            y: endPort.y + 204,
            fontSize: 17,
            color: theme.colors.warning,
            halo
          }
        )
      ] })
    ] }, mod.id);
  };
  const renderSeparatoryFunnel = (mod) => {
    const cx = mod.x;
    const cy = mod.y;
    const clipId = `sf-clip-${safeId}-${mod.id}`;
    const upperCol = mod.upperLiquidColor ?? theme.colors.warning;
    const lowerCol = mod.liquidColor ?? theme.colors.accent;
    const dropPhase = t * 1.8 % 1;
    return /* @__PURE__ */ jsxs17("g", { children: [
      /* @__PURE__ */ jsx17("defs", { children: /* @__PURE__ */ jsx17("clipPath", { id: clipId, children: /* @__PURE__ */ jsx17(
        "path",
        {
          d: `M ${cx - 22} ${cy - 102} L ${cx + 22} ${cy - 102} L ${cx + 68} ${cy - 26} Q ${cx + 70} ${cy + 20} ${cx + 12} ${cy + 78} L ${cx - 12} ${cy + 78} Q ${cx - 70} ${cy + 20} ${cx - 68} ${cy - 26} Z`
        }
      ) }) }),
      /* @__PURE__ */ jsx17(
        "rect",
        {
          x: cx - 180,
          y: 94,
          width: 12,
          height: 460,
          rx: 4,
          fill: theme.colors.surfaceElevated,
          stroke: theme.colors.border,
          strokeWidth: 1.6
        }
      ),
      /* @__PURE__ */ jsx17(
        "rect",
        {
          x: cx - 204,
          y: 546,
          width: 290,
          height: 15,
          rx: 5,
          fill: theme.colors.surfaceElevated,
          stroke: theme.colors.border,
          strokeWidth: 1.6
        }
      ),
      /* @__PURE__ */ jsx17(
        "line",
        {
          x1: cx - 168,
          y1: cy + 8,
          x2: cx - 56,
          y2: cy + 8,
          stroke: theme.colors.textMuted,
          strokeWidth: 6
        }
      ),
      /* @__PURE__ */ jsxs17("g", { clipPath: `url(#${clipId})`, children: [
        /* @__PURE__ */ jsx17(
          "rect",
          {
            x: cx - 80,
            y: cy - 54,
            width: 160,
            height: 56,
            fill: upperCol,
            fillOpacity: 0.55
          }
        ),
        /* @__PURE__ */ jsx17(
          "rect",
          {
            x: cx - 80,
            y: cy + 2,
            width: 160,
            height: 88,
            fill: lowerCol,
            fillOpacity: 0.62
          }
        ),
        /* @__PURE__ */ jsx17(
          "line",
          {
            x1: cx - 75,
            y1: cy + 2,
            x2: cx + 75,
            y2: cy + 2,
            stroke: theme.colors.textPrimary,
            strokeWidth: 2
          }
        )
      ] }),
      /* @__PURE__ */ jsx17(
        "path",
        {
          d: `M ${cx - 24} ${cy - 110} L ${cx - 20} ${cy - 98} L ${cx - 68} ${cy - 26} Q ${cx - 70} ${cy + 20} ${cx - 10} ${cy + 78} L ${cx - 7} ${cy + 140} L ${cx + 7} ${cy + 140} L ${cx + 10} ${cy + 78} Q ${cx + 70} ${cy + 20} ${cx + 68} ${cy - 26} L ${cx + 20} ${cy - 98} L ${cx + 24} ${cy - 110}`,
          fill: "none",
          stroke: theme.colors.textSecondary,
          strokeWidth: 3.4,
          strokeLinejoin: "round"
        }
      ),
      /* @__PURE__ */ jsx17(
        "rect",
        {
          x: cx - 18,
          y: cy - 126,
          width: 36,
          height: 18,
          rx: 5,
          fill: theme.colors.border
        }
      ),
      /* @__PURE__ */ jsx17(
        "rect",
        {
          x: cx - 24,
          y: cy + 98,
          width: 48,
          height: 11,
          rx: 3,
          fill: mod.stopcockOpen ? theme.colors.success : theme.colors.danger
        }
      ),
      mod.stopcockOpen && /* @__PURE__ */ jsx17(
        "circle",
        {
          cx,
          cy: cy + 146 + dropPhase * 60,
          r: 4.5,
          fill: lowerCol
        }
      ),
      /* @__PURE__ */ jsx17(
        "path",
        {
          d: `M ${cx - 22} ${cy + 196} L ${cx - 22} ${cy + 228} L ${cx - 72} ${cy + 306} Q ${cx - 76} ${cy + 318} ${cx - 58} ${cy + 318} L ${cx + 58} ${cy + 318} Q ${cx + 76} ${cy + 318} ${cx + 72} ${cy + 306} L ${cx + 22} ${cy + 228} L ${cx + 22} ${cy + 196}`,
          fill: "none",
          stroke: theme.colors.textSecondary,
          strokeWidth: 3.2,
          strokeLinejoin: "round"
        }
      ),
      /* @__PURE__ */ jsx17(
        "polygon",
        {
          points: `${cx - 52},${cy + 276} ${cx + 52},${cy + 276} ${cx + 68},${cy + 312} ${cx - 68},${cy + 312}`,
          fill: lowerCol,
          fillOpacity: 0.58
        }
      ),
      mod.upperLayerLabel && /* @__PURE__ */ jsxs17("g", { children: [
        /* @__PURE__ */ jsx17(
          "line",
          {
            x1: cx + 54,
            y1: cy - 26,
            x2: cx + 128,
            y2: cy - 26,
            stroke: upperCol,
            strokeWidth: 1.8,
            strokeDasharray: "4 3"
          }
        ),
        /* @__PURE__ */ jsx17(
          SvgLatex16,
          {
            latex: mod.upperLayerLabel,
            x: cx + 136,
            y: cy - 26,
            fontSize: 18,
            color: upperCol,
            anchor: "start",
            boxWidth: 230
          }
        )
      ] }),
      mod.lowerLayerLabel && /* @__PURE__ */ jsxs17("g", { children: [
        /* @__PURE__ */ jsx17(
          "line",
          {
            x1: cx + 38,
            y1: cy + 34,
            x2: cx + 128,
            y2: cy + 34,
            stroke: lowerCol,
            strokeWidth: 1.8,
            strokeDasharray: "4 3"
          }
        ),
        /* @__PURE__ */ jsx17(
          SvgLatex16,
          {
            latex: mod.lowerLayerLabel,
            x: cx + 136,
            y: cy + 34,
            fontSize: 18,
            color: lowerCol,
            anchor: "start",
            boxWidth: 230
          }
        )
      ] })
    ] }, mod.id);
  };
  const renderDeliveryTube = (mod) => {
    const p0 = { x: mod.x, y: mod.y };
    const p3 = mod.to ?? { x: mod.x + 220, y: mod.y };
    const midX = 0.5 * (p0.x + p3.x);
    const p1 = { x: midX, y: Math.min(p0.y, p3.y) - 48 };
    const p2 = { x: midX, y: Math.min(p0.y, p3.y) - 18 };
    const d = `M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)} C ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}, ${p3.x.toFixed(1)} ${p3.y.toFixed(1)}`;
    const beadColor = mod.gasColor ?? theme.colors.warning;
    return /* @__PURE__ */ jsxs17("g", { children: [
      /* @__PURE__ */ jsx17(
        "path",
        {
          d,
          fill: "none",
          stroke: theme.colors.textSecondary,
          strokeWidth: 8,
          strokeLinecap: "round"
        }
      ),
      /* @__PURE__ */ jsx17(
        "path",
        {
          d,
          fill: "none",
          stroke: theme.colors.background,
          strokeWidth: 3.6,
          strokeLinecap: "round"
        }
      ),
      showFlowArrows && [0, 0.25, 0.5, 0.75].map((offset, idx) => {
        const u = ((t * 0.65 + offset) % 1 + 1) % 1;
        const pt = sampleCubicBezier(p0, p1, p2, p3, u);
        return /* @__PURE__ */ jsx17(
          "circle",
          {
            cx: pt.x,
            cy: pt.y,
            r: 4,
            fill: beadColor
          },
          `gdot-${idx}`
        );
      })
    ] }, mod.id);
  };
  const renderGasJar = (mod) => {
    const cx = mod.x;
    const cy = mod.y;
    const method = mod.collectionMethod ?? "water-displacement";
    const gasCol = mod.gasColor ?? theme.colors.success;
    if (method === "water-displacement") {
      return /* @__PURE__ */ jsxs17("g", { children: [
        /* @__PURE__ */ jsx17(
          "rect",
          {
            x: cx - 125,
            y: cy + 36,
            width: 250,
            height: 110,
            rx: 6,
            fill: theme.colors.accent,
            fillOpacity: 0.22,
            stroke: theme.colors.textSecondary,
            strokeWidth: 2.6
          }
        ),
        /* @__PURE__ */ jsx17(
          "rect",
          {
            x: cx - 46,
            y: cy - 105,
            width: 92,
            height: 186,
            rx: 12,
            fill: gasCol,
            fillOpacity: 0.28,
            stroke: theme.colors.textSecondary,
            strokeWidth: 3.2
          }
        ),
        /* @__PURE__ */ jsx17(
          "rect",
          {
            x: cx - 44,
            y: cy + 14,
            width: 88,
            height: 66,
            fill: theme.colors.accent,
            fillOpacity: 0.42
          }
        ),
        [0, 1, 2, 3, 4].map((idx) => {
          const ph = ((t * 0.9 + idx * 0.2) % 1 + 1) % 1;
          return /* @__PURE__ */ jsx17(
            "circle",
            {
              cx: cx - 10 + idx % 3 * 8,
              cy: cy + 74 - ph * 64,
              r: 4.2,
              fill: gasCol
            },
            `jb-${idx}`
          );
        }),
        mod.labelLatex && /* @__PURE__ */ jsx17(
          SvgLatex16,
          {
            latex: mod.labelLatex,
            x: cx,
            y: cy + 174,
            fontSize: 18,
            color: theme.colors.textPrimary,
            halo
          }
        )
      ] }, mod.id);
    }
    const isInverted = method === "downward-air";
    return /* @__PURE__ */ jsxs17("g", { children: [
      /* @__PURE__ */ jsx17(
        "rect",
        {
          x: cx - 48,
          y: cy - 92,
          width: 96,
          height: 188,
          rx: 12,
          fill: gasCol,
          fillOpacity: 0.24,
          stroke: theme.colors.textSecondary,
          strokeWidth: 3.2
        }
      ),
      /* @__PURE__ */ jsx17(
        "line",
        {
          x1: cx - 48,
          y1: isInverted ? cy + 96 : cy - 92,
          x2: cx + 48,
          y2: isInverted ? cy + 96 : cy - 92,
          stroke: theme.colors.background,
          strokeWidth: 4
        }
      ),
      /* @__PURE__ */ jsx17(
        "text",
        {
          x: cx,
          y: cy + 6,
          textAnchor: "middle",
          fontSize: 16,
          fontWeight: 700,
          fill: gasCol,
          children: isInverted ? "Kh\xED nh\u1EB9 \u2191" : "Kh\xED n\u1EB7ng \u2193"
        }
      ),
      mod.labelLatex && /* @__PURE__ */ jsx17(
        SvgLatex16,
        {
          latex: mod.labelLatex,
          x: cx,
          y: cy + 128,
          fontSize: 18,
          color: theme.colors.textPrimary,
          halo
        }
      )
    ] }, mod.id);
  };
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
        /* @__PURE__ */ jsxs17("g", { transform: "translate(52, 20)", children: [
          /* @__PURE__ */ jsx17(
            "rect",
            {
              x: 0,
              y: 0,
              width: width - 104,
              height: 46,
              rx: 11,
              fill: theme.colors.surfaceOverlay,
              stroke: theme.colors.border,
              strokeWidth: 1.6
            }
          ),
          /* @__PURE__ */ jsx17(
            SvgLatex16,
            {
              latex: title,
              x: (width - 104) / 2,
              y: 23,
              fontSize: 21,
              color: theme.colors.textPrimary,
              boxWidth: width - 140
            }
          )
        ] }),
        mods.map((mod) => {
          if (mod.type === "round-flask") return renderRoundFlask(mod);
          if (mod.type === "condenser") return renderCondenser(mod);
          if (mod.type === "separatory-funnel") return renderSeparatoryFunnel(mod);
          if (mod.type === "delivery-tube") return renderDeliveryTube(mod);
          return renderGasJar(mod);
        })
      ]
    }
  );
};
export {
  BeakerVessel,
  BohrAtom,
  CrystalLattice3D,
  ElectrochemicalCell,
  EnergyProfile,
  EquilibriumShiftLab,
  HessCycleDiagram,
  LabApparatus,
  MoleculeDiagram,
  OrbitalDiagram,
  OrganicStructureBuilder,
  PeriodicTableHighlight,
  PhaseDiagramPT,
  ReactionEquation,
  ReactionKineticsView,
  SpectrumAnalyzer,
  TitrationBench,
  getLabModulePorts
};
//# sourceMappingURL=index.js.map
