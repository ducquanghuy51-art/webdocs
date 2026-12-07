// src/libs/general/layoutMath.ts
var ZERO_INSETS = { top: 0, right: 0, bottom: 0, left: 0 };
function clampLayoutValue(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, value));
}
function deriveLayoutOrientation(width, height) {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const maxDim = Math.max(safeW, safeH);
  if (Math.abs(safeW - safeH) <= maxDim * 0.05) {
    return "square";
  }
  return safeH > safeW ? "portrait" : "landscape";
}
function computeLayoutScale(input) {
  const safeW = Math.max(1, input.width);
  const safeH = Math.max(1, input.height);
  const orientation = input.orientation ?? deriveLayoutOrientation(safeW, safeH);
  const geoScale = Math.min(safeW / 1920, safeH / 1080);
  const widthScale = safeW / 1920;
  const areaScale = Math.sqrt(safeW * safeH / (1920 * 1080));
  let typeScale;
  let uiScale;
  if (orientation === "portrait") {
    const rawPortraitType = safeW / 1080 * 0.78;
    const minType = safeW >= 720 ? 0.68 : 0.45;
    typeScale = clampLayoutValue(rawPortraitType, minType, 0.92);
    const rawPortraitUi = safeW / 1080 * 0.85;
    const minUi = safeW >= 720 ? 0.68 : 0.48;
    uiScale = clampLayoutValue(rawPortraitUi, minUi, 1);
  } else {
    typeScale = clampLayoutValue(areaScale, 0.62, 1.45);
    uiScale = clampLayoutValue(areaScale, 0.64, 1.35);
  }
  return {
    orientation,
    geoScale,
    widthScale,
    areaScale,
    typeScale,
    uiScale
  };
}
function computeTitleMeasurePx(usableWidth, orientation = "landscape") {
  const safeW = Math.max(0, usableWidth);
  if (safeW === 0) return 0;
  if (orientation === "portrait") {
    return Math.min(safeW, Math.round(safeW * 0.92));
  }
  const factor = orientation === "square" ? 0.86 : 0.82;
  return Math.min(
    safeW,
    Math.round(Math.max(Math.min(safeW, 640), safeW * factor))
  );
}
function computeOpticalCenterOffsetPx(usableHeight, factor = 0.025) {
  const safeH = Math.max(0, usableHeight);
  const clampedFactor = clampLayoutValue(factor, 0, 0.12);
  const offset = -Math.round(safeH * clampedFactor);
  return offset === 0 ? 0 : offset;
}
function sanitizeRatio(ratio, fallback = [1.3, 1]) {
  if (!ratio) return fallback;
  const a = Number.isFinite(ratio[0]) && ratio[0] > 0 ? ratio[0] : fallback[0];
  const b = Number.isFinite(ratio[1]) && ratio[1] > 0 ? ratio[1] : fallback[1];
  return [a, b];
}
function computeSplitLayoutMetrics(input) {
  const safeW = Math.max(1, input.width);
  const safeH = Math.max(1, input.height);
  const isPortrait = input.orientation === "portrait";
  const isHorizontal = input.direction !== void 0 ? input.direction === "row" : !isPortrait;
  const baseRatio = sanitizeRatio(input.ratio, [1.3, 1]);
  const hasPortraitRatio = input.portraitRatio !== void 0;
  const effectiveRatio = !isHorizontal && hasPortraitRatio ? sanitizeRatio(input.portraitRatio, [1, 1]) : baseRatio;
  const verticalSizing = !isHorizontal && hasPortraitRatio ? "weighted" : "intrinsic";
  const panelPad = Math.max(8, input.panelPadding ?? 28);
  const basePad = input.padding ?? (isPortrait ? Math.round(panelPad * 1.5) : 80);
  const resolvedGap = input.gap ?? (isPortrait ? 36 : 64);
  const insets = input.respectSafeArea ? input.safeInsets ?? ZERO_INSETS : ZERO_INSETS;
  const padding = {
    top: basePad + insets.top,
    right: basePad + insets.right,
    bottom: basePad + insets.bottom,
    left: basePad + insets.left
  };
  const usableWidth = Math.max(1, safeW - padding.left - padding.right);
  const usableHeight = Math.max(1, safeH - padding.top - padding.bottom);
  const leftFlex = isHorizontal ? effectiveRatio[0] : verticalSizing === "weighted" ? effectiveRatio[0] : "0 0 auto";
  const rightFlex = isHorizontal ? effectiveRatio[1] : verticalSizing === "weighted" ? effectiveRatio[1] : "0 0 auto";
  const paneOrder = !isHorizontal && input.swapOnPortrait ? ["right", "left"] : ["left", "right"];
  let paneWidths;
  if (isHorizontal) {
    const availForPanes = Math.max(1, usableWidth - resolvedGap);
    const sum = effectiveRatio[0] + effectiveRatio[1];
    const w0 = Math.round(availForPanes * effectiveRatio[0] / sum);
    const w1 = Math.max(1, availForPanes - w0);
    paneWidths = [w0, w1];
  } else {
    paneWidths = [usableWidth, usableWidth];
  }
  return {
    isHorizontal,
    effectiveRatio,
    verticalSizing,
    leftFlex,
    rightFlex,
    paneOrder,
    gap: resolvedGap,
    padding,
    usableWidth,
    usableHeight,
    paneWidths
  };
}
function resolveBentoGridLayout(input) {
  const count = Math.max(0, Math.floor(input.itemCount));
  const requestedCols = clampLayoutValue(
    Math.round(input.columns ?? 3),
    1,
    4
  );
  let effectiveColumns;
  if (input.orientation === "portrait") {
    effectiveColumns = clampLayoutValue(input.portraitColumns ?? 1, 1, 2);
  } else if (input.orientation === "square") {
    effectiveColumns = Math.min(requestedCols, 2);
  } else {
    effectiveColumns = requestedCols;
  }
  const items = Array.from(
    { length: count },
    (_, index) => {
      const span = input.spans?.[index];
      const rawCol = Math.max(1, Math.round(span?.colSpan ?? 1));
      const rawRow = Math.max(1, Math.round(span?.rowSpan ?? 1));
      const colSpan = input.orientation === "portrait" ? effectiveColumns === 1 ? 1 : Math.min(rawCol, effectiveColumns) : Math.min(rawCol, effectiveColumns);
      const rowSpan = input.orientation === "portrait" ? 1 : clampLayoutValue(rawRow, 1, 3);
      return { index, colSpan, rowSpan };
    }
  );
  return {
    orientation: input.orientation,
    columns: effectiveColumns,
    items
  };
}

// src/libs/general/frames/SplitFrame.tsx
import { AbsoluteFill } from "remotion";
import {
  Fade,
  GlassSurface,
  MaskedRise,
  resolveTimingFrames,
  toRgba,
  useSafeVideoConfig,
  useStageContext,
  useVideoTheme
} from "@lib/core";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
var mapFlexAlign = (align) => {
  if (align === "start") return "flex-start";
  if (align === "end") return "flex-end";
  if (align === "stretch") return "stretch";
  return "center";
};
var SplitFrame = ({
  left,
  right,
  header,
  footer,
  ratio = [1.3, 1],
  portraitRatio,
  gap,
  padding,
  direction,
  swapOnPortrait = false,
  divider = "none",
  paneSurface = "none",
  verticalAlign = "center",
  leftAlign = "center",
  rightAlign,
  animatePanes = false,
  staggerFrames = 8,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  respectSafeArea,
  accentColor,
  style
}) => {
  const theme = useVideoTheme();
  const { fps, isStatic } = useSafeVideoConfig();
  const stage = useStageContext();
  const effectiveRespectSafeArea = respectSafeArea ?? stage.safeArea !== "none";
  const metrics = computeSplitLayoutMetrics({
    width: stage.width,
    height: stage.height,
    orientation: stage.orientation,
    safeInsets: stage.safeInsets,
    ratio,
    portraitRatio,
    direction,
    swapOnPortrait,
    respectSafeArea: effectiveRespectSafeArea,
    gap,
    padding,
    panelPadding: theme.layout.panelPadding
  });
  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const resolvedDuration = resolveTimingFrames({
    frames: durationFrames,
    seconds: durationSec,
    fps,
    fallbackFrames: 18
  });
  const resolvedRightAlign = rightAlign ?? (metrics.isHorizontal ? "start" : "center");
  const resolvedAccent = accentColor ?? theme.colors.border;
  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    justifyContent: header || footer ? "space-between" : "center",
    paddingTop: metrics.padding.top,
    paddingRight: metrics.padding.right,
    paddingBottom: metrics.padding.bottom,
    paddingLeft: metrics.padding.left,
    gap: header || footer ? Math.round(metrics.gap * 0.55) : 0,
    fontFamily: theme.typography.fontFamily,
    boxSizing: "border-box",
    ...style
  };
  const panesRowStyle = {
    display: "flex",
    flexDirection: metrics.isHorizontal ? "row" : "column",
    flex: header || footer ? "1 1 auto" : "0 1 auto",
    minHeight: 0,
    minWidth: 0,
    width: "100%",
    alignItems: metrics.isHorizontal ? mapFlexAlign(verticalAlign) : "stretch",
    justifyContent: "center",
    gap: divider === "none" ? metrics.gap : Math.round(metrics.gap * 0.5)
  };
  const wrapPaneContent = (node, paneKey, paneAlign, orderIdx) => {
    const flexVal = paneKey === "left" ? metrics.leftFlex : metrics.rightFlex;
    const basePaneStyle = {
      flex: flexVal,
      display: "flex",
      flexDirection: "column",
      alignItems: mapFlexAlign(paneAlign),
      justifyContent: "center",
      minWidth: 0,
      minHeight: 0,
      width: metrics.isHorizontal ? "auto" : "100%"
    };
    let surfaceInner = node;
    if (paneSurface === "glass") {
      surfaceInner = /* @__PURE__ */ jsx(
        GlassSurface,
        {
          elevation: "md",
          rimLight: true,
          borderRadius: theme.layout.radiusLg,
          padding: theme.layout.panelPadding,
          borderColor: accentColor ? toRgba(accentColor, 0.28) : void 0,
          style: {
            width: "100%",
            height: verticalAlign === "stretch" && metrics.isHorizontal ? "100%" : void 0,
            display: "flex",
            flexDirection: "column",
            alignItems: mapFlexAlign(paneAlign),
            justifyContent: "center",
            boxSizing: "border-box"
          },
          children: node
        }
      );
    } else if (paneSurface === "card" || paneSurface === "subtle") {
      const isCard = paneSurface === "card";
      surfaceInner = /* @__PURE__ */ jsx(
        "div",
        {
          style: {
            width: "100%",
            height: verticalAlign === "stretch" && metrics.isHorizontal ? "100%" : void 0,
            borderRadius: theme.layout.radiusLg,
            backgroundColor: isCard ? theme.colors.surface : theme.colors.surfaceElevated,
            border: `1px solid ${isCard ? theme.colors.border : theme.colors.borderSubtle}`,
            boxShadow: isCard ? theme.effects.elevationShadows.sm : void 0,
            padding: isCard ? theme.layout.panelPadding : Math.round(theme.layout.panelPadding * 0.85),
            display: "flex",
            flexDirection: "column",
            alignItems: mapFlexAlign(paneAlign),
            justifyContent: "center",
            boxSizing: "border-box"
          },
          children: node
        }
      );
    }
    const animatedInner = animatePanes ? /* @__PURE__ */ jsx(
      Fade,
      {
        delayFrames: resolvedDelay + orderIdx * staggerFrames,
        inFrames: resolvedDuration,
        style: { width: "100%", display: "flex", justifyContent: mapFlexAlign(paneAlign) },
        children: /* @__PURE__ */ jsx(
          MaskedRise,
          {
            delayFrames: resolvedDelay + orderIdx * staggerFrames,
            durationFrames: resolvedDuration,
            distancePct: 24,
            overflowPadding: "0.12em",
            style: { width: "100%" },
            children: /* @__PURE__ */ jsx(
              "div",
              {
                style: {
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: mapFlexAlign(paneAlign),
                  justifyContent: "center"
                },
                children: surfaceInner
              }
            )
          }
        )
      }
    ) : surfaceInner;
    return /* @__PURE__ */ jsx(
      "div",
      {
        "data-split-pane": paneKey,
        "data-split-surface": paneSurface,
        style: basePaneStyle,
        children: animatedInner
      },
      paneKey
    );
  };
  const renderDivider = () => {
    if (divider === "none") return null;
    const isGradient = divider === "gradient";
    const background = isGradient ? metrics.isHorizontal ? `linear-gradient(180deg, transparent 0%, ${toRgba(resolvedAccent, 0.72)} 50%, transparent 100%)` : `linear-gradient(90deg, transparent 0%, ${toRgba(resolvedAccent, 0.72)} 50%, transparent 100%)` : theme.colors.border;
    return /* @__PURE__ */ jsx(
      "div",
      {
        "aria-hidden": "true",
        "data-split-divider": divider,
        style: metrics.isHorizontal ? {
          width: Math.max(1, Math.round(theme.layout.strokeThin)),
          alignSelf: "stretch",
          minHeight: 80,
          background,
          flexShrink: 0
        } : {
          height: Math.max(1, Math.round(theme.layout.strokeThin)),
          width: "100%",
          background,
          flexShrink: 0
        }
      }
    );
  };
  const firstKey = metrics.paneOrder[0];
  const secondKey = metrics.paneOrder[1];
  const firstPane = wrapPaneContent(
    firstKey === "left" ? left : right,
    firstKey,
    firstKey === "left" ? leftAlign : resolvedRightAlign,
    0
  );
  const secondPane = wrapPaneContent(
    secondKey === "left" ? left : right,
    secondKey,
    secondKey === "left" ? leftAlign : resolvedRightAlign,
    1
  );
  const innerContent = /* @__PURE__ */ jsxs(Fragment, { children: [
    header && /* @__PURE__ */ jsx(
      "div",
      {
        "data-split-header": "true",
        style: { width: "100%", flexShrink: 0 },
        children: animatePanes ? /* @__PURE__ */ jsx(Fade, { delayFrames: resolvedDelay, inFrames: Math.max(10, resolvedDuration - 4), children: header }) : header
      }
    ),
    /* @__PURE__ */ jsxs(
      "div",
      {
        "data-split-direction": metrics.isHorizontal ? "row" : "column",
        "data-split-vertical-sizing": metrics.verticalSizing,
        "data-split-order": metrics.paneOrder.join(","),
        style: panesRowStyle,
        children: [
          firstPane,
          renderDivider(),
          secondPane
        ]
      }
    ),
    footer && /* @__PURE__ */ jsx(
      "div",
      {
        "data-split-footer": "true",
        style: { width: "100%", flexShrink: 0 },
        children: animatePanes ? /* @__PURE__ */ jsx(Fade, { delayFrames: resolvedDelay + staggerFrames, inFrames: Math.max(10, resolvedDuration - 4), children: footer }) : footer
      }
    )
  ] });
  if (isStatic) {
    return /* @__PURE__ */ jsx(
      "div",
      {
        style: {
          position: "relative",
          width: "100%",
          height: "100%",
          boxSizing: "border-box",
          ...containerStyle
        },
        children: innerContent
      }
    );
  }
  return /* @__PURE__ */ jsx(AbsoluteFill, { style: containerStyle, children: innerContent });
};

// src/libs/general/frames/SlideFrame.tsx
import { AbsoluteFill as AbsoluteFill2 } from "remotion";
import {
  BackdropStage,
  Fade as Fade2,
  MaskedRise as MaskedRise2,
  resolveTimingFrames as resolveTimingFrames2,
  SafeAreaBox,
  STAGE_Z_LAYERS,
  toRgba as toRgba2,
  useRenderCapabilities,
  useSafeVideoConfig as useSafeVideoConfig2,
  useStageContext as useStageContext2,
  useVideoTheme as useVideoTheme2
} from "@lib/core";
import { Fragment as Fragment2, jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
var SlideFrame = ({
  kicker,
  title,
  subtitle,
  step,
  slideNumber,
  totalSlides,
  showProgressBar,
  headerRight,
  footerLeft,
  footerRight,
  backdropPreset,
  backdropQuietCenter = "subtle",
  contentAlign = "stretch",
  gap,
  padding,
  accentColor,
  respectSafeArea = true,
  animateHeader = true,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  children,
  style
}) => {
  const theme = useVideoTheme2();
  const capabilities = useRenderCapabilities();
  const { fps, isStatic } = useSafeVideoConfig2();
  const stage = useStageContext2();
  const { typeScale, uiScale } = computeLayoutScale({
    width: stage.width,
    height: stage.height,
    orientation: stage.orientation
  });
  const resolvedDelay = resolveTimingFrames2({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const resolvedDuration = resolveTimingFrames2({
    frames: durationFrames,
    seconds: durationSec,
    fps,
    fallbackFrames: 18
  });
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const resolvedPad = padding ?? Math.round((stage.isPortrait ? 32 : 48) * uiScale);
  const resolvedGap = gap ?? Math.round((stage.isPortrait ? 20 : 28) * uiScale);
  const hasValidSlides = typeof slideNumber === "number" && typeof totalSlides === "number" && totalSlides > 0;
  const shouldShowProgress = showProgressBar ?? hasValidSlides;
  const progressRatio = hasValidSlides ? clampLayoutValue(slideNumber / totalSlides, 0, 1) : 0;
  const headingSize = Math.round(theme.typography.headingSize * typeScale * 0.86);
  const subtitleSize = Math.max(
    18,
    Math.round(theme.typography.bodySize * typeScale * 0.92)
  );
  const kickerSize = Math.max(
    14,
    Math.round(theme.typography.captionSize * uiScale * 0.95)
  );
  const captionSize = Math.max(
    14,
    Math.round(theme.typography.captionSize * uiScale)
  );
  const badgeSize = Math.round(52 * uiScale);
  const formattedStep = step !== void 0 ? typeof step === "number" && step < 10 ? `0${step}` : String(step) : void 0;
  const slideCounterText = hasValidSlides ? `${String(slideNumber).padStart(2, "0")} / ${String(totalSlides).padStart(2, "0")}` : void 0;
  const hasHeader = Boolean(
    kicker || title || subtitle || formattedStep || headerRight || slideCounterText
  );
  const hasFooter = Boolean(footerLeft || footerRight || shouldShowProgress);
  const headerInner = hasHeader ? /* @__PURE__ */ jsxs2(
    "div",
    {
      "data-slide-header": "true",
      style: {
        width: "100%",
        flexShrink: 0,
        display: "flex",
        flexDirection: stage.isPortrait ? "column" : "row",
        alignItems: stage.isPortrait ? "flex-start" : "center",
        justifyContent: "space-between",
        gap: Math.round(16 * uiScale),
        paddingBottom: Math.round(16 * uiScale),
        borderBottom: `1px solid ${theme.colors.borderSubtle}`
      },
      children: [
        /* @__PURE__ */ jsxs2(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              gap: Math.round(18 * uiScale),
              minWidth: 0,
              flex: "1 1 auto"
            },
            children: [
              formattedStep && /* @__PURE__ */ jsx2(
                "div",
                {
                  "data-slide-step": formattedStep,
                  style: {
                    minWidth: badgeSize,
                    height: badgeSize,
                    padding: `0 ${Math.round(12 * uiScale)}px`,
                    borderRadius: theme.layout.radiusMd,
                    backgroundColor: toRgba2(resolvedAccent, 0.16),
                    border: `${Math.max(1.5, theme.layout.strokeThin)}px solid ${toRgba2(resolvedAccent, 0.52)}`,
                    color: resolvedAccent,
                    fontFamily: theme.typography.monoFamily,
                    fontSize: Math.round(badgeSize * 0.44),
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    boxSizing: "border-box"
                  },
                  children: formattedStep
                }
              ),
              /* @__PURE__ */ jsxs2(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: Math.round(4 * uiScale),
                    minWidth: 0
                  },
                  children: [
                    kicker && /* @__PURE__ */ jsx2(
                      "div",
                      {
                        style: {
                          fontSize: kickerSize,
                          fontWeight: 700,
                          letterSpacing: "0.13em",
                          textTransform: "uppercase",
                          color: resolvedAccent,
                          lineHeight: 1.2
                        },
                        children: kicker
                      }
                    ),
                    title && /* @__PURE__ */ jsx2(
                      "h2",
                      {
                        style: {
                          margin: 0,
                          fontSize: headingSize,
                          fontWeight: 700,
                          letterSpacing: "-0.02em",
                          color: theme.colors.textPrimary,
                          lineHeight: 1.18
                        },
                        children: title
                      }
                    ),
                    subtitle && /* @__PURE__ */ jsx2(
                      "p",
                      {
                        style: {
                          margin: 0,
                          fontSize: subtitleSize,
                          fontWeight: 500,
                          color: theme.colors.textSecondary,
                          lineHeight: 1.35
                        },
                        children: subtitle
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        (headerRight || slideCounterText) && /* @__PURE__ */ jsxs2(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              gap: Math.round(12 * uiScale),
              flexShrink: 0
            },
            children: [
              headerRight,
              slideCounterText && /* @__PURE__ */ jsx2(
                "div",
                {
                  "data-slide-counter": slideCounterText,
                  style: {
                    fontFamily: theme.typography.monoFamily,
                    fontSize: captionSize,
                    fontWeight: 700,
                    padding: `${Math.round(6 * uiScale)}px ${Math.round(14 * uiScale)}px`,
                    borderRadius: theme.layout.radiusSm,
                    backgroundColor: theme.colors.surfaceElevated,
                    border: `1px solid ${theme.colors.border}`,
                    color: theme.colors.textSecondary,
                    whiteSpace: "nowrap"
                  },
                  children: slideCounterText
                }
              )
            ]
          }
        )
      ]
    }
  ) : null;
  const headerNode = headerInner && animateHeader && !capabilities.reducedMotion ? /* @__PURE__ */ jsx2(Fade2, { delayFrames: resolvedDelay, inFrames: Math.max(10, resolvedDuration - 4), children: /* @__PURE__ */ jsx2(
    MaskedRise2,
    {
      delayFrames: resolvedDelay,
      durationFrames: resolvedDuration,
      distancePct: 32,
      overflowPadding: "0.14em",
      children: headerInner
    }
  ) }) : headerInner;
  const footerNode = hasFooter ? /* @__PURE__ */ jsxs2(
    "div",
    {
      "data-slide-footer": "true",
      style: {
        width: "100%",
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        gap: Math.round(10 * uiScale)
      },
      children: [
        (footerLeft || footerRight) && /* @__PURE__ */ jsxs2(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: Math.round(16 * uiScale),
              fontSize: captionSize,
              color: theme.colors.textMuted
            },
            children: [
              /* @__PURE__ */ jsx2("div", { style: { minWidth: 0 }, children: footerLeft }),
              /* @__PURE__ */ jsx2("div", { style: { flexShrink: 0 }, children: footerRight })
            ]
          }
        ),
        shouldShowProgress && /* @__PURE__ */ jsx2(
          "div",
          {
            "data-slide-progress": progressRatio.toFixed(4),
            style: {
              width: "100%",
              height: Math.max(4, Math.round(5 * uiScale)),
              borderRadius: 999,
              backgroundColor: theme.colors.borderSubtle,
              overflow: "hidden"
            },
            children: /* @__PURE__ */ jsx2(
              "div",
              {
                "data-slide-progress-fill": "true",
                style: {
                  width: `${(progressRatio * 100).toFixed(2)}%`,
                  height: "100%",
                  borderRadius: 999,
                  background: `linear-gradient(90deg, ${resolvedAccent}, ${toRgba2(resolvedAccent, 0.72)})`
                }
              }
            )
          }
        )
      ]
    }
  ) : null;
  const frameBody = /* @__PURE__ */ jsxs2(Fragment2, { children: [
    backdropPreset && /* @__PURE__ */ jsx2(
      BackdropStage,
      {
        preset: backdropPreset,
        quietCenter: backdropQuietCenter,
        accentColor,
        zIndex: STAGE_Z_LAYERS.backdrop
      }
    ),
    /* @__PURE__ */ jsx2(
      SafeAreaBox,
      {
        safeArea: respectSafeArea ? void 0 : "none",
        extraPadding: resolvedPad,
        align: "stretch",
        justify: "space-between",
        children: /* @__PURE__ */ jsxs2(
          "div",
          {
            "data-slide-frame": "true",
            style: {
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              gap: resolvedGap,
              fontFamily: theme.typography.fontFamily,
              boxSizing: "border-box",
              ...style
            },
            children: [
              headerNode,
              /* @__PURE__ */ jsx2(
                "div",
                {
                  "data-slide-body": "true",
                  style: {
                    flex: "1 1 0%",
                    minHeight: 0,
                    minWidth: 0,
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: contentAlign === "start" ? "flex-start" : "center",
                    alignItems: contentAlign === "stretch" ? "stretch" : contentAlign === "start" ? "flex-start" : "center"
                  },
                  children
                }
              ),
              footerNode
            ]
          }
        )
      }
    )
  ] });
  if (isStatic) {
    return /* @__PURE__ */ jsx2(
      "div",
      {
        style: {
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: backdropPreset ? "hidden" : void 0,
          boxSizing: "border-box"
        },
        children: frameBody
      }
    );
  }
  return /* @__PURE__ */ jsx2(AbsoluteFill2, { style: { overflow: backdropPreset ? "hidden" : void 0 }, children: frameBody });
};

// src/libs/general/frames/BentoGridFrame.tsx
import {
  GlassSurface as GlassSurface2,
  resolveTimingFrames as resolveTimingFrames3,
  ScalePop,
  toRgba as toRgba3,
  useRenderCapabilities as useRenderCapabilities2,
  useSafeVideoConfig as useSafeVideoConfig3,
  useStageContext as useStageContext3,
  useVideoTheme as useVideoTheme3
} from "@lib/core";
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
var BentoGridFrame = ({
  items,
  header,
  columns = 3,
  portraitColumns = 1,
  gap,
  padding = 0,
  defaultSurface = "card",
  animateItems = true,
  staggerFrames = 5,
  maxStaggerWindowFrames = 24,
  respectSafeArea,
  accentColor,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  style
}) => {
  const theme = useVideoTheme3();
  const capabilities = useRenderCapabilities2();
  const { fps } = useSafeVideoConfig3();
  const stage = useStageContext3();
  const effectiveRespectSafeArea = respectSafeArea ?? stage.safeArea !== "none";
  const { typeScale, uiScale } = computeLayoutScale({
    width: stage.width,
    height: stage.height,
    orientation: stage.orientation
  });
  const gridLayout = resolveBentoGridLayout({
    itemCount: items.length,
    spans: items,
    columns,
    portraitColumns,
    orientation: stage.orientation
  });
  const resolvedDelay = resolveTimingFrames3({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const resolvedDuration = resolveTimingFrames3({
    frames: durationFrames,
    seconds: durationSec,
    fps,
    fallbackFrames: 18
  });
  const resolvedGap = gap ?? Math.round((stage.isPortrait ? 18 : 24) * uiScale);
  const cardPad = Math.round(theme.layout.panelPadding * (stage.isPortrait ? 0.85 : 0.95));
  const eyebrowSize = Math.max(13, Math.round(theme.typography.captionSize * uiScale * 0.88));
  const cardTitleSize = Math.max(20, Math.round(theme.typography.subtitleSize * typeScale * 0.72));
  const footerSize = Math.max(14, Math.round(theme.typography.captionSize * uiScale));
  const safeInsets = effectiveRespectSafeArea ? stage.safeInsets : { top: 0, right: 0, bottom: 0, left: 0 };
  const totalStaggerSpan = items.length > 1 ? Math.min(maxStaggerWindowFrames, (items.length - 1) * Math.max(0, staggerFrames)) : 0;
  const isAcademicInkTheme = theme.mode === "light" && theme.layout.radiusLg <= 10;
  return /* @__PURE__ */ jsxs3(
    "div",
    {
      "data-bento-grid-frame": "true",
      "data-bento-columns": gridLayout.columns,
      "data-bento-orientation": gridLayout.orientation,
      style: {
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: Math.round(resolvedGap * 0.85),
        paddingTop: padding + safeInsets.top,
        paddingRight: padding + safeInsets.right,
        paddingBottom: padding + safeInsets.bottom,
        paddingLeft: padding + safeInsets.left,
        fontFamily: theme.typography.fontFamily,
        boxSizing: "border-box",
        ...style
      },
      children: [
        header && /* @__PURE__ */ jsx3("div", { "data-bento-header": "true", style: { width: "100%", flexShrink: 0 }, children: header }),
        /* @__PURE__ */ jsx3(
          "div",
          {
            "data-bento-grid": "true",
            style: {
              flex: "1 1 0%",
              minHeight: 0,
              width: "100%",
              display: "grid",
              gridTemplateColumns: `repeat(${gridLayout.columns}, minmax(0, 1fr))`,
              gridAutoRows: stage.isPortrait ? "minmax(0, auto)" : "minmax(0, 1fr)",
              gap: resolvedGap
            },
            children: items.map((item, idx) => {
              const span = gridLayout.items[idx] ?? { index: idx, colSpan: 1, rowSpan: 1 };
              const surface = item.surface ?? defaultSurface;
              const itemAccent = item.accentColor ?? accentColor ?? theme.colors.accent;
              const itemDelay = items.length > 1 ? resolvedDelay + Math.round(idx / (items.length - 1) * totalStaggerSpan) : resolvedDelay;
              const cellBody = /* @__PURE__ */ jsxs3(
                "div",
                {
                  style: {
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: Math.round(12 * uiScale),
                    minHeight: 0,
                    boxSizing: "border-box"
                  },
                  children: [
                    (item.eyebrow || item.badge || item.title) && /* @__PURE__ */ jsxs3(
                      "div",
                      {
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          gap: Math.round(6 * uiScale),
                          flexShrink: 0
                        },
                        children: [
                          (item.eyebrow || item.badge) && /* @__PURE__ */ jsxs3(
                            "div",
                            {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 8
                              },
                              children: [
                                item.eyebrow ? /* @__PURE__ */ jsx3(
                                  "span",
                                  {
                                    style: {
                                      fontSize: eyebrowSize,
                                      fontWeight: 700,
                                      letterSpacing: "0.1em",
                                      textTransform: "uppercase",
                                      color: itemAccent,
                                      lineHeight: 1.2
                                    },
                                    children: item.eyebrow
                                  }
                                ) : /* @__PURE__ */ jsx3("span", {}),
                                item.badge && /* @__PURE__ */ jsx3("div", { style: { flexShrink: 0 }, children: item.badge })
                              ]
                            }
                          ),
                          item.title && /* @__PURE__ */ jsx3(
                            "div",
                            {
                              style: {
                                fontSize: cardTitleSize,
                                fontWeight: 700,
                                color: theme.colors.textPrimary,
                                lineHeight: 1.22
                              },
                              children: item.title
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsx3(
                      "div",
                      {
                        style: {
                          flex: "1 1 0%",
                          minHeight: 0,
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "center"
                        },
                        children: item.content
                      }
                    ),
                    item.footer && /* @__PURE__ */ jsx3(
                      "div",
                      {
                        style: {
                          flexShrink: 0,
                          paddingTop: Math.round(10 * uiScale),
                          borderTop: `1px solid ${theme.colors.borderSubtle}`,
                          fontSize: footerSize,
                          color: theme.colors.textMuted,
                          lineHeight: 1.35
                        },
                        children: item.footer
                      }
                    )
                  ]
                }
              );
              let cardNode;
              if (surface === "glass") {
                cardNode = /* @__PURE__ */ jsx3(
                  GlassSurface2,
                  {
                    elevation: "md",
                    rimLight: true,
                    borderRadius: theme.layout.radiusLg,
                    padding: cardPad,
                    borderColor: item.accentColor ? toRgba3(item.accentColor, 0.32) : void 0,
                    style: {
                      width: "100%",
                      height: "100%",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column"
                    },
                    children: cellBody
                  }
                );
              } else {
                const bgColor = surface === "muted" ? theme.colors.surfaceElevated : surface === "outline" ? toRgba3(theme.colors.surface, 0.35) : theme.colors.surface;
                const borderColor = surface === "outline" ? toRgba3(itemAccent, 0.48) : item.accentColor ? toRgba3(item.accentColor, 0.36) : surface === "muted" ? theme.colors.borderSubtle : theme.colors.border;
                cardNode = /* @__PURE__ */ jsx3(
                  "div",
                  {
                    style: {
                      width: "100%",
                      height: "100%",
                      borderRadius: theme.layout.radiusLg,
                      backgroundColor: bgColor,
                      border: `${surface === "outline" ? Math.max(1.5, theme.layout.strokeThin) : 1}px solid ${borderColor}`,
                      boxShadow: surface === "card" && !isAcademicInkTheme ? theme.effects.elevationShadows.sm : void 0,
                      padding: cardPad,
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column"
                    },
                    children: cellBody
                  }
                );
              }
              return /* @__PURE__ */ jsx3(
                "div",
                {
                  "data-bento-item": item.id,
                  "data-bento-surface": surface,
                  "data-bento-colspan": span.colSpan,
                  "data-bento-rowspan": span.rowSpan,
                  style: {
                    gridColumn: span.colSpan > 1 ? `span ${span.colSpan}` : void 0,
                    gridRow: span.rowSpan > 1 ? `span ${span.rowSpan}` : void 0,
                    minWidth: 0,
                    minHeight: 0,
                    display: "flex"
                  },
                  children: animateItems && !capabilities.reducedMotion ? /* @__PURE__ */ jsx3(
                    ScalePop,
                    {
                      delayFrames: itemDelay,
                      durationFrames: resolvedDuration,
                      fromScale: 0.94,
                      fromOpacity: 0,
                      springPreset: "snappy",
                      style: { width: "100%", height: "100%", display: "flex" },
                      children: cardNode
                    }
                  ) : cardNode
                },
                item.id
              );
            })
          }
        )
      ]
    }
  );
};

// src/libs/general/frames/ComparisonFrame.tsx
import React from "react";
import {
  Fade as Fade3,
  GlassSurface as GlassSurface3,
  MaskedRise as MaskedRise3,
  resolveTimingFrames as resolveTimingFrames4,
  ScalePop as ScalePop2,
  toRgba as toRgba4,
  useRenderCapabilities as useRenderCapabilities3,
  useSafeVideoConfig as useSafeVideoConfig4,
  useStageContext as useStageContext4,
  useVideoTheme as useVideoTheme4
} from "@lib/core";
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
var ComparisonFrame = ({
  columns,
  header,
  footer,
  connector = "vs",
  surface = "card",
  gap,
  padding = 0,
  animateColumns = true,
  staggerFrames = 8,
  respectSafeArea,
  accentColor,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  style
}) => {
  const theme = useVideoTheme4();
  const capabilities = useRenderCapabilities3();
  const { fps } = useSafeVideoConfig4();
  const stage = useStageContext4();
  const effectiveRespectSafeArea = respectSafeArea ?? stage.safeArea !== "none";
  const { typeScale, uiScale } = computeLayoutScale({
    width: stage.width,
    height: stage.height,
    orientation: stage.orientation
  });
  const resolvedDelay = resolveTimingFrames4({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const resolvedDuration = resolveTimingFrames4({
    frames: durationFrames,
    seconds: durationSec,
    fps,
    fallbackFrames: 18
  });
  const isHorizontal = stage.orientation === "landscape" || stage.orientation === "square" && columns.length <= 2;
  const resolvedGap = gap ?? Math.round((isHorizontal ? 28 : 20) * uiScale);
  const cardPad = Math.round(theme.layout.panelPadding * (isHorizontal ? 1 : 0.85));
  const titleSize = Math.max(22, Math.round(theme.typography.subtitleSize * typeScale * 0.78));
  const badgeSize = Math.max(13, Math.round(theme.typography.captionSize * uiScale * 0.88));
  const summarySize = Math.max(15, Math.round(theme.typography.captionSize * uiScale * 0.96));
  const safeInsets = effectiveRespectSafeArea ? stage.safeInsets : { top: 0, right: 0, bottom: 0, left: 0 };
  const isAcademicInkTheme = theme.mode === "light" && theme.layout.radiusLg <= 10;
  const resolveToneColor = (tone = "neutral", colAccent) => {
    if (colAccent) return colAccent;
    switch (tone) {
      case "positive":
        return theme.colors.success;
      case "negative":
        return theme.colors.danger;
      case "warning":
        return theme.colors.warning;
      case "accent":
        return accentColor ?? theme.colors.accent;
      case "neutral":
      default:
        return theme.colors.textSecondary;
    }
  };
  const getConnectorSymbol = () => {
    if (connector === "vs") return "VS";
    if (connector === "arrow") return isHorizontal ? "\u2192" : "\u2193";
    if (connector === "neq") return "\u2260";
    return null;
  };
  const connectorSymbol = getConnectorSymbol();
  const renderConnector = (idx) => {
    if (connector === "none") return null;
    const connectorSize = Math.round(48 * clampLayoutValue(uiScale, 0.72, 1.15));
    const badgeDelay = resolvedDelay + idx * staggerFrames + Math.round(staggerFrames * 0.5);
    const pillAccent = accentColor ?? theme.colors.accent;
    const axisLineStyle = isHorizontal ? {
      width: 1,
      flex: "1 1 0%",
      minHeight: 16,
      background: `linear-gradient(180deg, transparent, ${theme.colors.border}, transparent)`
    } : {
      height: 1,
      flex: "1 1 0%",
      minWidth: 16,
      background: `linear-gradient(90deg, transparent, ${theme.colors.border}, transparent)`
    };
    const innerBadge = connectorSymbol ? /* @__PURE__ */ jsx4(
      "div",
      {
        "data-comparison-connector-symbol": connectorSymbol,
        style: {
          minWidth: connectorSize,
          height: connectorSize,
          padding: `0 ${Math.round(10 * uiScale)}px`,
          borderRadius: 999,
          backgroundColor: theme.colors.surfaceElevated,
          border: `${Math.max(1.5, theme.layout.strokeThin)}px solid ${toRgba4(pillAccent, 0.56)}`,
          boxShadow: !isAcademicInkTheme ? theme.effects.elevationShadows.sm : void 0,
          color: pillAccent,
          fontFamily: theme.typography.monoFamily,
          fontSize: Math.max(16, Math.round(connectorSize * 0.38)),
          fontWeight: 800,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          boxSizing: "border-box"
        },
        children: connectorSymbol
      }
    ) : null;
    return /* @__PURE__ */ jsxs4(
      "div",
      {
        "aria-hidden": "true",
        "data-comparison-connector": connector,
        "data-comparison-connector-orientation": isHorizontal ? "horizontal" : "vertical",
        style: {
          display: "flex",
          flexDirection: isHorizontal ? "column" : "row",
          alignItems: "center",
          justifyContent: "center",
          gap: Math.round(10 * uiScale),
          flexShrink: 0,
          alignSelf: "stretch"
        },
        children: [
          /* @__PURE__ */ jsx4("div", { style: axisLineStyle }),
          innerBadge && (animateColumns && !capabilities.reducedMotion ? /* @__PURE__ */ jsx4(
            ScalePop2,
            {
              delayFrames: badgeDelay,
              durationFrames: 14,
              fromScale: 0.72,
              fromOpacity: 0,
              springPreset: "snappy",
              children: innerBadge
            }
          ) : innerBadge),
          /* @__PURE__ */ jsx4("div", { style: axisLineStyle })
        ]
      },
      `connector-${idx}`
    );
  };
  return /* @__PURE__ */ jsxs4(
    "div",
    {
      "data-comparison-frame": "true",
      "data-comparison-direction": isHorizontal ? "row" : "column",
      "data-comparison-count": columns.length,
      style: {
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: Math.round(resolvedGap * 0.8),
        paddingTop: padding + safeInsets.top,
        paddingRight: padding + safeInsets.right,
        paddingBottom: padding + safeInsets.bottom,
        paddingLeft: padding + safeInsets.left,
        fontFamily: theme.typography.fontFamily,
        boxSizing: "border-box",
        ...style
      },
      children: [
        header && /* @__PURE__ */ jsx4("div", { "data-comparison-header": "true", style: { width: "100%", flexShrink: 0 }, children: header }),
        /* @__PURE__ */ jsx4(
          "div",
          {
            style: {
              flex: "1 1 0%",
              minHeight: 0,
              minWidth: 0,
              width: "100%",
              display: "flex",
              flexDirection: isHorizontal ? "row" : "column",
              alignItems: isHorizontal ? "stretch" : "stretch",
              justifyContent: "center",
              gap: connector === "none" ? resolvedGap : Math.round(resolvedGap * 0.55)
            },
            children: columns.map((col, idx) => {
              const tone = col.tone ?? "neutral";
              const toneColor = resolveToneColor(tone, col.accentColor);
              const colDelay = resolvedDelay + idx * staggerFrames;
              const borderAccent = tone === "neutral" && !col.accentColor ? theme.colors.border : toRgba4(toneColor, 0.44);
              const colBody = /* @__PURE__ */ jsxs4(
                "div",
                {
                  style: {
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: Math.round(16 * uiScale),
                    minHeight: 0,
                    boxSizing: "border-box"
                  },
                  children: [
                    /* @__PURE__ */ jsxs4(
                      "div",
                      {
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          gap: Math.round(8 * uiScale),
                          paddingBottom: Math.round(12 * uiScale),
                          borderBottom: `1px solid ${theme.colors.borderSubtle}`,
                          flexShrink: 0
                        },
                        children: [
                          col.badge && /* @__PURE__ */ jsx4(
                            "div",
                            {
                              style: {
                                alignSelf: "flex-start",
                                padding: `${Math.round(4 * uiScale)}px ${Math.round(10 * uiScale)}px`,
                                borderRadius: theme.layout.radiusSm,
                                backgroundColor: toRgba4(toneColor, 0.14),
                                border: `1px solid ${toRgba4(toneColor, 0.42)}`,
                                color: toneColor,
                                fontSize: badgeSize,
                                fontWeight: 700,
                                letterSpacing: "0.06em",
                                textTransform: "uppercase"
                              },
                              children: col.badge
                            }
                          ),
                          /* @__PURE__ */ jsx4(
                            "div",
                            {
                              style: {
                                fontSize: titleSize,
                                fontWeight: 700,
                                color: theme.colors.textPrimary,
                                lineHeight: 1.22
                              },
                              children: col.title
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsx4(
                      "div",
                      {
                        style: {
                          flex: "1 1 0%",
                          minHeight: 0,
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "center"
                        },
                        children: col.content
                      }
                    ),
                    col.summary && /* @__PURE__ */ jsx4(
                      "div",
                      {
                        style: {
                          flexShrink: 0,
                          paddingTop: Math.round(10 * uiScale),
                          borderTop: `1px solid ${theme.colors.borderSubtle}`,
                          fontSize: summarySize,
                          fontWeight: 600,
                          color: tone === "neutral" ? theme.colors.textSecondary : toneColor,
                          lineHeight: 1.35
                        },
                        children: col.summary
                      }
                    )
                  ]
                }
              );
              const surfaceCard = surface === "glass" ? /* @__PURE__ */ jsx4(
                GlassSurface3,
                {
                  elevation: "md",
                  rimLight: true,
                  borderRadius: theme.layout.radiusLg,
                  padding: cardPad,
                  borderColor: borderAccent,
                  style: {
                    width: "100%",
                    height: "100%",
                    boxSizing: "border-box",
                    borderTop: `${Math.max(3, Math.round(theme.layout.strokeBold))}px solid ${toneColor}`
                  },
                  children: colBody
                }
              ) : /* @__PURE__ */ jsx4(
                "div",
                {
                  style: {
                    width: "100%",
                    height: "100%",
                    borderRadius: theme.layout.radiusLg,
                    backgroundColor: surface === "subtle" ? theme.colors.surfaceElevated : theme.colors.surface,
                    border: `1px solid ${borderAccent}`,
                    borderTop: `${Math.max(3, Math.round(theme.layout.strokeBold))}px solid ${toneColor}`,
                    boxShadow: surface === "card" && !isAcademicInkTheme ? theme.effects.elevationShadows.sm : void 0,
                    padding: cardPad,
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column"
                  },
                  children: colBody
                }
              );
              const wrappedColumn = /* @__PURE__ */ jsx4(
                "div",
                {
                  "data-comparison-column": col.id,
                  "data-comparison-tone": tone,
                  style: {
                    flex: isHorizontal ? "1 1 0%" : "0 0 auto",
                    minWidth: 0,
                    minHeight: 0,
                    width: isHorizontal ? "auto" : "100%",
                    display: "flex"
                  },
                  children: animateColumns && !capabilities.reducedMotion ? /* @__PURE__ */ jsx4(
                    Fade3,
                    {
                      delayFrames: colDelay,
                      inFrames: resolvedDuration,
                      style: { width: "100%", height: "100%", display: "flex" },
                      children: /* @__PURE__ */ jsx4(
                        MaskedRise3,
                        {
                          delayFrames: colDelay,
                          durationFrames: resolvedDuration,
                          distancePct: 22,
                          overflowPadding: "0.12em",
                          style: { width: "100%", height: "100%", display: "flex" },
                          children: /* @__PURE__ */ jsx4("div", { style: { width: "100%", height: "100%", display: "flex" }, children: surfaceCard })
                        }
                      )
                    }
                  ) : surfaceCard
                },
                col.id
              );
              if (idx < columns.length - 1) {
                return /* @__PURE__ */ jsxs4(React.Fragment, { children: [
                  wrappedColumn,
                  renderConnector(idx)
                ] }, `pair-${col.id}`);
              }
              return wrappedColumn;
            })
          }
        ),
        footer && /* @__PURE__ */ jsx4("div", { "data-comparison-footer": "true", style: { width: "100%", flexShrink: 0 }, children: footer })
      ]
    }
  );
};

// src/libs/general/frames/FocusInsetFrame.tsx
import {
  GlassSurface as GlassSurface4,
  resolveTimingFrames as resolveTimingFrames5,
  ScalePop as ScalePop3,
  STAGE_Z_LAYERS as STAGE_Z_LAYERS2,
  toRgba as toRgba5,
  useRenderCapabilities as useRenderCapabilities4,
  useSafeVideoConfig as useSafeVideoConfig5,
  useStageContext as useStageContext5,
  useVideoTheme as useVideoTheme5
} from "@lib/core";
import { jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";
var FocusInsetFrame = ({
  primary,
  inset,
  mode = "marginalia",
  marginaliaSide = "right",
  marginaliaRatio = 0.3,
  pipCorner = "bottom-right",
  pipWidthPct,
  pipMarginPx = 28,
  insetSurface,
  insetTitle,
  header,
  gap,
  padding = 0,
  animateInset = true,
  respectSafeArea = true,
  accentColor,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  style
}) => {
  const theme = useVideoTheme5();
  const capabilities = useRenderCapabilities4();
  const { fps } = useSafeVideoConfig5();
  const stage = useStageContext5();
  const { uiScale } = computeLayoutScale({
    width: stage.width,
    height: stage.height,
    orientation: stage.orientation
  });
  const resolvedDelay = resolveTimingFrames5({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const resolvedDuration = resolveTimingFrames5({
    frames: durationFrames,
    seconds: durationSec,
    fps,
    fallbackFrames: 18
  });
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const resolvedSurface = insetSurface ?? (mode === "pip" ? "glass" : "card");
  const safeInsets = respectSafeArea ? stage.safeInsets : { top: 0, right: 0, bottom: 0, left: 0 };
  const insetPad = Math.round(
    theme.layout.panelPadding * (stage.isPortrait ? 0.8 : 0.9)
  );
  const insetTitleSize = Math.max(
    14,
    Math.round(theme.typography.captionSize * uiScale * 0.95)
  );
  const isAcademicInkTheme = theme.mode === "light" && theme.layout.radiusLg <= 10;
  const renderInsetInner = () => {
    const innerContent = /* @__PURE__ */ jsxs5(
      "div",
      {
        style: {
          width: "100%",
          height: mode === "marginalia" && !stage.isPortrait ? "100%" : void 0,
          display: "flex",
          flexDirection: "column",
          gap: Math.round(12 * uiScale),
          boxSizing: "border-box"
        },
        children: [
          insetTitle && /* @__PURE__ */ jsx5(
            "div",
            {
              "data-focus-inset-title": "true",
              style: {
                fontSize: insetTitleSize,
                fontWeight: 700,
                letterSpacing: "0.09em",
                textTransform: "uppercase",
                color: resolvedAccent,
                paddingBottom: Math.round(8 * uiScale),
                borderBottom: `1px solid ${theme.colors.borderSubtle}`,
                flexShrink: 0
              },
              children: insetTitle
            }
          ),
          /* @__PURE__ */ jsx5(
            "div",
            {
              style: {
                flex: mode === "marginalia" && !stage.isPortrait ? "1 1 0%" : void 0,
                minHeight: 0,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center"
              },
              children: inset
            }
          )
        ]
      }
    );
    if (resolvedSurface === "glass") {
      return /* @__PURE__ */ jsx5(
        GlassSurface4,
        {
          elevation: mode === "pip" ? "floating" : "md",
          rimLight: true,
          sheen: mode === "pip" && !capabilities.reducedMotion,
          sheenMode: "impulse",
          delayFrames: resolvedDelay + 6,
          borderRadius: theme.layout.radiusLg,
          padding: insetPad,
          borderColor: accentColor ? toRgba5(accentColor, 0.34) : void 0,
          style: {
            width: "100%",
            height: mode === "marginalia" && !stage.isPortrait ? "100%" : void 0,
            boxSizing: "border-box"
          },
          children: innerContent
        }
      );
    }
    const isCard = resolvedSurface === "card";
    return /* @__PURE__ */ jsx5(
      "div",
      {
        style: {
          width: "100%",
          height: mode === "marginalia" && !stage.isPortrait ? "100%" : void 0,
          borderRadius: theme.layout.radiusLg,
          backgroundColor: isCard ? theme.colors.surface : theme.colors.surfaceElevated,
          border: `1px solid ${isCard ? theme.colors.border : theme.colors.borderSubtle}`,
          boxShadow: isCard && !isAcademicInkTheme ? theme.effects.elevationShadows[mode === "pip" ? "lg" : "sm"] : void 0,
          padding: insetPad,
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column"
        },
        children: innerContent
      }
    );
  };
  const animatedInset = animateInset && !capabilities.reducedMotion ? /* @__PURE__ */ jsx5(
    ScalePop3,
    {
      delayFrames: resolvedDelay + 6,
      durationFrames: resolvedDuration,
      fromScale: 0.93,
      fromOpacity: 0,
      springPreset: "snappy",
      style: {
        width: "100%",
        height: mode === "marginalia" && !stage.isPortrait ? "100%" : void 0,
        display: "flex"
      },
      children: renderInsetInner()
    }
  ) : renderInsetInner();
  if (mode === "pip") {
    const defaultPct = stage.orientation === "portrait" ? 46 : stage.orientation === "square" ? 36 : 30;
    const effectivePipPct = clampLayoutValue(
      pipWidthPct ?? defaultPct,
      18,
      65
    );
    const scaledMargin = Math.round(pipMarginPx * uiScale);
    const isTop = pipCorner === "top-left" || pipCorner === "top-right";
    const isLeft = pipCorner === "top-left" || pipCorner === "bottom-left";
    const topOffset = isTop ? safeInsets.top + scaledMargin : void 0;
    const bottomOffset = !isTop ? safeInsets.bottom + scaledMargin : void 0;
    const leftOffset = isLeft ? safeInsets.left + scaledMargin : void 0;
    const rightOffset = !isLeft ? safeInsets.right + scaledMargin : void 0;
    const maxPipWidthPx = Math.max(
      180,
      stage.width - safeInsets.left - safeInsets.right - scaledMargin * 2
    );
    return /* @__PURE__ */ jsxs5(
      "div",
      {
        "data-focus-frame": "true",
        "data-focus-mode": "pip",
        "data-focus-pip-corner": pipCorner,
        "data-focus-inset-surface": resolvedSurface,
        style: {
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          fontFamily: theme.typography.fontFamily,
          boxSizing: "border-box",
          ...style
        },
        children: [
          header && /* @__PURE__ */ jsx5(
            "div",
            {
              "data-focus-header": "true",
              style: {
                position: "relative",
                zIndex: STAGE_Z_LAYERS2.hud,
                paddingTop: safeInsets.top + Math.round(16 * uiScale),
                paddingRight: safeInsets.right + Math.round(24 * uiScale),
                paddingLeft: safeInsets.left + Math.round(24 * uiScale),
                flexShrink: 0
              },
              children: header
            }
          ),
          /* @__PURE__ */ jsx5(
            "div",
            {
              "data-focus-primary": "true",
              style: {
                position: "relative",
                flex: "1 1 0%",
                minHeight: 0,
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              },
              children: primary
            }
          ),
          /* @__PURE__ */ jsx5(
            "div",
            {
              "data-focus-pip": "true",
              "data-focus-pip-top": topOffset !== void 0 ? String(topOffset) : void 0,
              "data-focus-pip-bottom": bottomOffset !== void 0 ? String(bottomOffset) : void 0,
              "data-focus-pip-left": leftOffset !== void 0 ? String(leftOffset) : void 0,
              "data-focus-pip-right": rightOffset !== void 0 ? String(rightOffset) : void 0,
              style: {
                position: "absolute",
                zIndex: STAGE_Z_LAYERS2.hud,
                top: topOffset,
                bottom: bottomOffset,
                left: leftOffset,
                right: rightOffset,
                width: `${effectivePipPct.toFixed(1)}%`,
                maxWidth: maxPipWidthPx,
                boxSizing: "border-box"
              },
              children: animatedInset
            }
          )
        ]
      }
    );
  }
  const isStacked = stage.orientation === "portrait";
  const clampedRatio = clampLayoutValue(
    stage.orientation === "square" ? Math.max(0.32, marginaliaRatio) : marginaliaRatio,
    0.22,
    0.42
  );
  const resolvedGap = gap ?? Math.round((isStacked ? 20 : 28) * uiScale);
  const primaryPane = /* @__PURE__ */ jsx5(
    "div",
    {
      "data-focus-primary": "true",
      style: {
        flex: isStacked ? "0 0 auto" : 1 - clampedRatio,
        minWidth: 0,
        minHeight: 0,
        width: isStacked ? "100%" : void 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center"
      },
      children: primary
    },
    "primary"
  );
  const dividerHairline = /* @__PURE__ */ jsx5(
    "div",
    {
      "aria-hidden": "true",
      "data-focus-marginalia-divider": "true",
      style: isStacked ? {
        height: 1,
        width: "100%",
        backgroundColor: theme.colors.borderSubtle,
        flexShrink: 0
      } : {
        width: 1,
        alignSelf: "stretch",
        backgroundColor: theme.colors.borderSubtle,
        flexShrink: 0
      }
    },
    "rail-divider"
  );
  const insetPane = /* @__PURE__ */ jsx5(
    "div",
    {
      "data-focus-marginalia": "true",
      "data-focus-inset-surface": resolvedSurface,
      style: {
        flex: isStacked ? "0 0 auto" : clampedRatio,
        minWidth: 0,
        minHeight: 0,
        width: isStacked ? "100%" : void 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center"
      },
      children: animatedInset
    },
    "inset"
  );
  const orderedPanes = !isStacked && marginaliaSide === "left" ? [insetPane, dividerHairline, primaryPane] : [primaryPane, dividerHairline, insetPane];
  return /* @__PURE__ */ jsxs5(
    "div",
    {
      "data-focus-frame": "true",
      "data-focus-mode": "marginalia",
      "data-focus-direction": isStacked ? "column" : "row",
      "data-focus-marginalia-side": marginaliaSide,
      style: {
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: Math.round(resolvedGap * 0.75),
        paddingTop: padding + safeInsets.top,
        paddingRight: padding + safeInsets.right,
        paddingBottom: padding + safeInsets.bottom,
        paddingLeft: padding + safeInsets.left,
        fontFamily: theme.typography.fontFamily,
        boxSizing: "border-box",
        ...style
      },
      children: [
        header && /* @__PURE__ */ jsx5("div", { "data-focus-header": "true", style: { width: "100%", flexShrink: 0 }, children: header }),
        /* @__PURE__ */ jsx5(
          "div",
          {
            style: {
              flex: "1 1 0%",
              minHeight: 0,
              minWidth: 0,
              width: "100%",
              display: "flex",
              flexDirection: isStacked ? "column" : "row",
              alignItems: isStacked ? "stretch" : "stretch",
              justifyContent: "center",
              gap: Math.round(resolvedGap * 0.65)
            },
            children: orderedPanes
          }
        )
      ]
    }
  );
};

// src/libs/general/overlays/TitleCard.tsx
import { AbsoluteFill as AbsoluteFill3 } from "remotion";
import {
  BackdropStage as BackdropStage2,
  Fade as Fade4,
  GlassSurface as GlassSurface5,
  KineticText,
  MaskedRise as MaskedRise4,
  resolveTimingFrames as resolveTimingFrames6,
  SpringSlide,
  STAGE_Z_LAYERS as STAGE_Z_LAYERS3,
  toRgba as toRgba6,
  useMotionProgress,
  useRenderCapabilities as useRenderCapabilities5,
  useSafeVideoConfig as useSafeVideoConfig6,
  useStageContext as useStageContext6,
  useVideoTheme as useVideoTheme6
} from "@lib/core";
import { Fragment as Fragment3, jsx as jsx6, jsxs as jsxs6 } from "react/jsx-runtime";
var TitleCard = ({
  title,
  subtitle,
  eyebrow,
  chapterNumber,
  meta,
  variant = "centered",
  align,
  motionPreset = "spring-slide",
  showAccentRule,
  backdropPreset,
  backdropQuietCenter = "strong",
  fadeInFrames = 20,
  fadeOutEndFrames = 0,
  outFrames,
  totalFrames,
  delayFrames,
  delaySec,
  durationFrames,
  durationSec,
  accentColor,
  respectSafeArea = true,
  style
}) => {
  const theme = useVideoTheme6();
  const capabilities = useRenderCapabilities5();
  const { fps, durationInFrames, isStatic } = useSafeVideoConfig6();
  const stage = useStageContext6();
  const resolvedDelay = resolveTimingFrames6({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const resolvedDuration = resolveTimingFrames6({
    frames: durationFrames,
    seconds: durationSec,
    fps,
    fallbackFrames: 22
  });
  const resolvedOutFrames = outFrames ?? fadeOutEndFrames;
  const resolvedTotal = totalFrames ?? durationInFrames;
  const { typeScale, uiScale } = computeLayoutScale({
    width: stage.width,
    height: stage.height,
    orientation: stage.orientation
  });
  const effectiveAlign = align ?? (variant === "editorial" || variant === "split-hero" ? "left" : "center");
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const subtitleColor = accentColor ?? theme.colors.textMuted;
  const resolvedShowRule = showAccentRule ?? (variant !== "centered" || Boolean(eyebrow));
  const titleSize = Math.round(theme.typography.titleSize * typeScale);
  const subtitleSize = Math.round(theme.typography.subtitleSize * typeScale);
  const eyebrowSize = Math.max(15, Math.round(theme.typography.labelSize * uiScale));
  const metaSize = Math.max(14, Math.round(theme.typography.captionSize * uiScale));
  const chapterSize = Math.round(titleSize * (variant === "split-hero" ? 1.05 : 1.25));
  const safeInsets = respectSafeArea ? stage.safeInsets : { top: 0, right: 0, bottom: 0, left: 0 };
  const sidePad = Math.max(Math.round(stage.width * 0.08), safeInsets.left);
  const rightPad = Math.max(Math.round(stage.width * 0.06), safeInsets.right);
  const padLeft = effectiveAlign === "left" ? sidePad : safeInsets.left;
  const padRight = effectiveAlign === "left" ? rightPad : safeInsets.right;
  const usableWidth = Math.max(240, stage.width - padLeft - padRight);
  const usableHeight = Math.max(
    240,
    stage.height - safeInsets.top - safeInsets.bottom
  );
  const measureMaxWidth = computeTitleMeasurePx(usableWidth, stage.orientation);
  const opticalLiftY = effectiveAlign === "center" && variant !== "split-hero" ? computeOpticalCenterOffsetPx(usableHeight) : 0;
  const { progress: ruleProgress } = useMotionProgress({
    delayFrames: resolvedDelay + 6,
    durationFrames: Math.max(12, Math.round(resolvedDuration * 0.85)),
    easing: "editorialOut"
  });
  const renderAnimatedLine = (node, lineDelay, fromY, textStyle, tag, kineticPreset = "mask-up") => {
    const isPlainString = typeof node === "string";
    if (motionPreset === "kinetic" && isPlainString) {
      return /* @__PURE__ */ jsx6(
        KineticText,
        {
          text: node,
          preset: kineticPreset,
          splitBy: tag === "h1" ? "word" : "line",
          delayFrames: lineDelay,
          staggerFrames: tag === "h1" ? 3 : 5,
          durationFrames: resolvedDuration,
          overflowPadding: "0.18em",
          style: textStyle
        }
      );
    }
    const inner = tag === "h1" ? /* @__PURE__ */ jsx6("h1", { style: textStyle, children: node }) : tag === "p" ? /* @__PURE__ */ jsx6("p", { style: textStyle, children: node }) : /* @__PURE__ */ jsx6("div", { style: textStyle, children: node });
    if (motionPreset === "masked-rise" || motionPreset === "kinetic") {
      return /* @__PURE__ */ jsx6(
        MaskedRise4,
        {
          delayFrames: lineDelay,
          durationFrames: resolvedDuration,
          tiltDeg: tag === "h1" && !capabilities.reducedMotion ? 1.1 : 0,
          overflowPadding: "0.18em",
          children: inner
        }
      );
    }
    return /* @__PURE__ */ jsx6(SpringSlide, { delayFrames: lineDelay, fromY, damping: 200, children: inner });
  };
  const stackGap = Math.round(18 * Math.max(0.72, uiScale));
  const alignItemsVal = effectiveAlign === "center" ? "center" : "flex-start";
  const eyebrowStyle = {
    fontSize: eyebrowSize,
    fontWeight: 700,
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    color: resolvedAccent,
    margin: 0,
    lineHeight: 1.25
  };
  const titleStyle = {
    fontSize: titleSize,
    fontWeight: 700,
    letterSpacing: "-0.025em",
    color: theme.colors.textPrimary,
    margin: 0,
    lineHeight: 1.18
  };
  const subtitleStyle = {
    fontSize: subtitleSize,
    fontWeight: 500,
    color: subtitleColor,
    margin: 0,
    lineHeight: theme.typography.lineHeightRatio
  };
  const metaStyle = {
    fontSize: metaSize,
    fontWeight: 600,
    letterSpacing: "0.04em",
    color: theme.colors.textMuted,
    margin: 0,
    lineHeight: 1.35
  };
  const ruleWidthPx = Math.round(
    (effectiveAlign === "center" ? 140 : 180) * uiScale
  );
  const accentRuleNode = resolvedShowRule ? /* @__PURE__ */ jsx6(
    "div",
    {
      "data-title-accent-rule": "true",
      style: {
        width: ruleWidthPx,
        height: Math.max(3, Math.round(theme.layout.strokeBold * uiScale)),
        borderRadius: theme.layout.radiusSm,
        background: `linear-gradient(90deg, ${resolvedAccent}, ${toRgba6(resolvedAccent, 0.35)})`,
        transform: `scaleX(${ruleProgress.toFixed(3)})`,
        transformOrigin: effectiveAlign === "center" ? "center" : "left center"
      }
    }
  ) : null;
  const formattedChapter = chapterNumber !== void 0 ? typeof chapterNumber === "number" && chapterNumber < 10 ? `0${chapterNumber}` : String(chapterNumber) : void 0;
  const chapterHeaderNode = variant === "chapter" && formattedChapter ? /* @__PURE__ */ jsx6(SpringSlide, { delayFrames: resolvedDelay, fromY: 16, damping: 200, children: /* @__PURE__ */ jsxs6(
    "div",
    {
      "data-title-chapter-number": formattedChapter,
      style: {
        display: "flex",
        alignItems: "center",
        gap: Math.round(16 * uiScale),
        fontFamily: theme.typography.monoFamily,
        fontSize: Math.round(chapterSize * 0.62),
        fontWeight: 800,
        letterSpacing: "0.08em",
        color: toRgba6(resolvedAccent, 0.88),
        lineHeight: 1
      },
      children: [
        /* @__PURE__ */ jsx6("span", { children: formattedChapter }),
        /* @__PURE__ */ jsx6(
          "span",
          {
            style: {
              display: "inline-block",
              width: Math.round(52 * uiScale),
              height: 2,
              backgroundColor: toRgba6(resolvedAccent, 0.45),
              transform: `scaleX(${ruleProgress.toFixed(3)})`,
              transformOrigin: "left center"
            }
          }
        )
      ]
    }
  ) }) : null;
  const mainTextColumn = /* @__PURE__ */ jsxs6(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: alignItemsVal,
        textAlign: effectiveAlign,
        gap: stackGap,
        maxWidth: variant === "split-hero" ? void 0 : measureMaxWidth,
        width: "100%"
      },
      children: [
        chapterHeaderNode,
        eyebrow && renderAnimatedLine(
          eyebrow,
          resolvedDelay + 2,
          14,
          eyebrowStyle,
          "div",
          "blur-fade"
        ),
        renderAnimatedLine(
          title,
          resolvedDelay,
          24,
          titleStyle,
          "h1",
          "mask-up"
        ),
        accentRuleNode,
        subtitle && renderAnimatedLine(
          subtitle,
          resolvedDelay + 8,
          18,
          subtitleStyle,
          "p",
          "mask-up"
        ),
        meta && renderAnimatedLine(
          meta,
          resolvedDelay + 14,
          12,
          metaStyle,
          "div",
          "blur-fade"
        )
      ]
    }
  );
  let cardContent = mainTextColumn;
  if (variant === "split-hero") {
    const isVerticalHero = stage.isPortrait;
    const badgeLabel = formattedChapter ?? "\xA7";
    cardContent = /* @__PURE__ */ jsxs6(
      "div",
      {
        style: {
          display: "flex",
          flexDirection: isVerticalHero ? "column" : "row",
          alignItems: isVerticalHero ? effectiveAlign === "center" ? "center" : "flex-start" : "center",
          gap: Math.round((isVerticalHero ? 24 : 44) * uiScale),
          maxWidth: measureMaxWidth,
          width: "100%"
        },
        children: [
          /* @__PURE__ */ jsx6(SpringSlide, { delayFrames: resolvedDelay, fromX: -20, fromY: 0, damping: 200, children: /* @__PURE__ */ jsx6(
            "div",
            {
              style: {
                minWidth: Math.round(140 * uiScale),
                padding: `${Math.round(22 * uiScale)}px ${Math.round(28 * uiScale)}px`,
                borderRadius: theme.layout.radiusLg,
                backgroundColor: toRgba6(resolvedAccent, 0.14),
                border: `${theme.layout.strokeThin}px solid ${toRgba6(resolvedAccent, 0.42)}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: Math.round(6 * uiScale),
                flexShrink: 0
              },
              children: /* @__PURE__ */ jsx6(
                "span",
                {
                  style: {
                    fontFamily: theme.typography.monoFamily,
                    fontSize: Math.round(chapterSize * 0.72),
                    fontWeight: 800,
                    color: resolvedAccent,
                    lineHeight: 1
                  },
                  children: badgeLabel
                }
              )
            }
          ) }),
          /* @__PURE__ */ jsx6("div", { style: { flex: "1 1 0%", minWidth: 0 }, children: mainTextColumn })
        ]
      }
    );
  } else if (variant === "glass-card") {
    cardContent = /* @__PURE__ */ jsx6(
      GlassSurface5,
      {
        elevation: "lg",
        rimLight: true,
        sheen: !capabilities.reducedMotion,
        sheenMode: "impulse",
        delayFrames: resolvedDelay,
        borderRadius: Math.round(theme.layout.radiusLg * 1.4),
        padding: Math.round(44 * uiScale),
        borderColor: accentColor ? toRgba6(accentColor, 0.34) : void 0,
        style: {
          maxWidth: measureMaxWidth,
          width: "fit-content"
        },
        children: mainTextColumn
      }
    );
  }
  const foreground = /* @__PURE__ */ jsx6(
    Fade4,
    {
      inFrames: fadeInFrames,
      outFrames: resolvedOutFrames,
      totalFrames: resolvedTotal,
      delayFrames: resolvedDelay,
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: alignItemsVal,
        width: "100%",
        transform: opticalLiftY !== 0 ? `translateY(${opticalLiftY}px)` : void 0
      },
      children: cardContent
    }
  );
  const containerStyle = {
    justifyContent: "center",
    alignItems: alignItemsVal,
    paddingTop: safeInsets.top,
    paddingBottom: safeInsets.bottom,
    paddingLeft: padLeft,
    paddingRight: padRight,
    fontFamily: theme.typography.fontFamily,
    boxSizing: "border-box",
    ...style
  };
  const innerLayer = backdropPreset ? /* @__PURE__ */ jsxs6(Fragment3, { children: [
    /* @__PURE__ */ jsx6(
      BackdropStage2,
      {
        preset: backdropPreset,
        quietCenter: backdropQuietCenter,
        accentColor,
        zIndex: STAGE_Z_LAYERS3.backdrop
      }
    ),
    /* @__PURE__ */ jsx6(
      "div",
      {
        style: {
          position: "relative",
          zIndex: STAGE_Z_LAYERS3.content,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: alignItemsVal
        },
        children: foreground
      }
    )
  ] }) : foreground;
  if (isStatic) {
    return /* @__PURE__ */ jsx6(
      "div",
      {
        "data-title-card-variant": variant,
        "data-title-size": titleSize,
        style: {
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          boxSizing: "border-box",
          overflow: backdropPreset ? "hidden" : void 0,
          ...containerStyle
        },
        children: innerLayer
      }
    );
  }
  return /* @__PURE__ */ jsx6(
    AbsoluteFill3,
    {
      "data-title-card-variant": variant,
      "data-title-size": titleSize,
      style: containerStyle,
      children: innerLayer
    }
  );
};

// src/libs/general/overlays/CalloutBox.tsx
import { ClipWipe, Fade as Fade5, useVideoTheme as useVideoTheme7 } from "@lib/core";
import { jsx as jsx7, jsxs as jsxs7 } from "react/jsx-runtime";
var CalloutBox = ({
  label,
  children,
  accentColor,
  backgroundColor,
  delayFrames,
  delaySec,
  wipeDurationFrames = 26,
  wipeDurationSec,
  width = "100%",
  style
}) => {
  const theme = useVideoTheme7();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const resolvedBg = backgroundColor ?? theme.colors.surfaceOverlay;
  const boxStyle = {
    width,
    backgroundColor: resolvedBg,
    borderLeft: `${theme.layout.strokeBold}px solid ${resolvedAccent}`,
    borderTop: `1px solid ${theme.colors.border}`,
    borderRight: `1px solid ${theme.colors.border}`,
    borderBottom: `1px solid ${theme.colors.border}`,
    borderRadius: theme.layout.radiusMd,
    padding: `${Math.round(theme.layout.panelPadding * 0.85)}px ${theme.layout.panelPadding}px`,
    fontFamily: theme.typography.fontFamily,
    display: "flex",
    flexDirection: "column",
    gap: 10,
    boxSizing: "border-box",
    ...style
  };
  const labelStyle = {
    fontSize: theme.typography.labelSize,
    fontWeight: 700,
    letterSpacing: "0.02em",
    color: resolvedAccent
  };
  const bodyStyle = {
    fontSize: Math.round(theme.typography.bodySize * 1.071),
    fontWeight: 500,
    lineHeight: theme.typography.lineHeightRatio,
    color: theme.colors.textPrimary
  };
  return /* @__PURE__ */ jsx7(Fade5, { delayFrames, delaySec, inFrames: 12, children: /* @__PURE__ */ jsx7(
    ClipWipe,
    {
      direction: "ltr",
      delayFrames,
      delaySec,
      durationFrames: wipeDurationSec !== void 0 ? void 0 : wipeDurationFrames,
      durationSec: wipeDurationSec,
      children: /* @__PURE__ */ jsxs7("div", { style: boxStyle, children: [
        label && /* @__PURE__ */ jsx7("div", { style: labelStyle, children: label }),
        /* @__PURE__ */ jsx7("div", { style: bodyStyle, children })
      ] })
    }
  ) });
};

// src/libs/general/overlays/LowerThird.tsx
import {
  Fade as Fade6,
  resolveTimingFrames as resolveTimingFrames7,
  SpringSlide as SpringSlide2,
  useSafeVideoConfig as useSafeVideoConfig7,
  useStageContext as useStageContext7,
  useVideoTheme as useVideoTheme8
} from "@lib/core";
import { jsx as jsx8, jsxs as jsxs8 } from "react/jsx-runtime";
var LowerThird = ({
  heading,
  subheading,
  position = "bottom-left",
  accentColor,
  delayFrames,
  delaySec,
  outFrames = 0,
  totalFrames,
  style
}) => {
  const theme = useVideoTheme8();
  const { fps, durationInFrames } = useSafeVideoConfig7();
  const stage = useStageContext7();
  const isLeft = position === "bottom-left";
  const resolvedTotal = totalFrames ?? durationInFrames;
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const resolvedDelay = resolveTimingFrames7({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const anchorStyle = {
    position: "absolute",
    bottom: Math.max(Math.round(stage.height * 0.08), stage.safeInsets.bottom),
    left: isLeft ? Math.max(Math.round(stage.width * 0.05), stage.safeInsets.left) : void 0,
    right: !isLeft ? Math.max(Math.round(stage.width * 0.05), stage.safeInsets.right) : void 0,
    fontFamily: theme.typography.fontFamily,
    zIndex: stage.zLayers.hud,
    ...style
  };
  const cardStyle = {
    display: "flex",
    flexDirection: "row",
    alignItems: "stretch",
    gap: 18,
    backgroundColor: theme.colors.surfaceOverlay,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: theme.layout.radiusMd,
    padding: `${Math.round(theme.layout.panelPadding * 0.65)}px ${theme.layout.panelPadding}px`
  };
  const barStyle = {
    width: Math.max(4, Math.round(theme.layout.strokeBold + 1)),
    borderRadius: Math.max(2, Math.round(theme.layout.radiusSm * 0.5)),
    backgroundColor: resolvedAccent,
    flexShrink: 0
  };
  const textStackStyle = {
    display: "flex",
    flexDirection: "column",
    gap: 4,
    textAlign: isLeft ? "left" : "right"
  };
  const headingStyle = {
    fontSize: Math.round(theme.typography.headingSize * 0.607),
    fontWeight: 700,
    color: theme.colors.textPrimary,
    lineHeight: 1.2
  };
  const subheadingStyle = {
    fontSize: theme.typography.labelSize,
    fontWeight: 500,
    color: theme.colors.textMuted,
    lineHeight: 1.3
  };
  return /* @__PURE__ */ jsx8("div", { style: anchorStyle, children: /* @__PURE__ */ jsx8(
    Fade6,
    {
      delayFrames: resolvedDelay,
      inFrames: 14,
      outFrames,
      totalFrames: resolvedTotal,
      children: /* @__PURE__ */ jsx8(
        SpringSlide2,
        {
          delayFrames: resolvedDelay,
          fromX: isLeft ? -48 : 48,
          fromY: 0,
          damping: 18,
          stiffness: 130,
          children: /* @__PURE__ */ jsxs8("div", { style: cardStyle, children: [
            isLeft && /* @__PURE__ */ jsx8("div", { style: barStyle }),
            /* @__PURE__ */ jsxs8("div", { style: textStackStyle, children: [
              /* @__PURE__ */ jsx8("div", { style: headingStyle, children: heading }),
              subheading && /* @__PURE__ */ jsx8("div", { style: subheadingStyle, children: subheading })
            ] }),
            !isLeft && /* @__PURE__ */ jsx8("div", { style: barStyle })
          ] })
        }
      )
    }
  ) });
};

// src/libs/general/overlays/StepBadge.tsx
import {
  Fade as Fade7,
  resolveTimingFrames as resolveTimingFrames8,
  SpringSlide as SpringSlide3,
  useMotionProgress as useMotionProgress2,
  useSafeVideoConfig as useSafeVideoConfig8,
  useVideoTheme as useVideoTheme9
} from "@lib/core";
import { jsx as jsx9, jsxs as jsxs9 } from "react/jsx-runtime";
var StepBadge = ({
  step,
  label,
  description,
  accentColor,
  delayFrames,
  delaySec,
  size = 64,
  style
}) => {
  const theme = useVideoTheme9();
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const { fps } = useSafeVideoConfig8();
  const resolvedDelay = resolveTimingFrames8({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0
  });
  const { progress: badgeScale } = useMotionProgress2({
    delayFrames: resolvedDelay,
    easing: "spring",
    damping: 14,
    stiffness: 160
  });
  const rowStyle = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 22,
    fontFamily: theme.typography.fontFamily,
    ...style
  };
  const circleStyle = {
    width: size,
    height: size,
    borderRadius: "50%",
    backgroundColor: resolvedAccent,
    color: theme.colors.textOnAccent,
    fontSize: Math.round(size * 0.45),
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    transform: `scale(${badgeScale.toFixed(3)})`
  };
  const labelStyle = {
    fontSize: theme.typography.subtitleSize,
    fontWeight: 700,
    color: theme.colors.textPrimary,
    lineHeight: 1.2
  };
  const descStyle = {
    fontSize: Math.round(theme.typography.bodySize * 0.857),
    fontWeight: 500,
    color: theme.colors.textMuted,
    marginTop: 6,
    lineHeight: theme.typography.lineHeightRatio
  };
  return /* @__PURE__ */ jsx9(Fade7, { delayFrames: resolvedDelay, inFrames: 12, children: /* @__PURE__ */ jsxs9("div", { style: rowStyle, children: [
    /* @__PURE__ */ jsx9("div", { style: circleStyle, children: step }),
    /* @__PURE__ */ jsx9(SpringSlide3, { delayFrames: resolvedDelay + 4, fromX: 20, fromY: 0, damping: 18, children: /* @__PURE__ */ jsxs9("div", { children: [
      /* @__PURE__ */ jsx9("div", { style: labelStyle, children: label }),
      description && /* @__PURE__ */ jsx9("div", { style: descStyle, children: description })
    ] }) })
  ] }) });
};

// src/libs/general/platforms/YoutubeLandscapeStage.tsx
import { StageLayout } from "@lib/core";
import { jsx as jsx10 } from "react/jsx-runtime";
var YoutubeLandscapeStage = ({
  platform = "youtube-16x9",
  ...rest
}) => /* @__PURE__ */ jsx10(StageLayout, { platform, ...rest });

// src/libs/general/platforms/VerticalShortStage.tsx
import {
  StageLayout as StageLayout2,
  toRgba as toRgba7,
  useStageContext as useStageContext8,
  useVideoTheme as useVideoTheme10
} from "@lib/core";
import { jsx as jsx11, jsxs as jsxs10 } from "react/jsx-runtime";
var VerticalHookSlot = ({
  hookBanner
}) => {
  const theme = useVideoTheme10();
  const stage = useStageContext8();
  return /* @__PURE__ */ jsx11(
    "div",
    {
      "data-vertical-hook-banner": "true",
      style: {
        position: "absolute",
        top: stage.safeInsets.top + 8,
        left: stage.safeInsets.left + 16,
        right: stage.safeInsets.right + 16,
        zIndex: stage.zLayers.hud,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none"
      },
      children: /* @__PURE__ */ jsx11(
        "div",
        {
          style: {
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: toRgba7(theme.colors.surfaceElevated, 0.85),
            border: `1px solid ${toRgba7(theme.colors.accent, 0.4)}`,
            color: theme.colors.textPrimary,
            fontSize: 22,
            fontWeight: 600,
            textAlign: "center"
          },
          children: hookBanner
        }
      )
    }
  );
};
var VerticalShortStage = ({
  platform = "tiktok-9x16",
  hookBanner,
  children,
  ...rest
}) => /* @__PURE__ */ jsxs10(StageLayout2, { platform, ...rest, children: [
  hookBanner !== void 0 && hookBanner !== null && /* @__PURE__ */ jsx11(VerticalHookSlot, { hookBanner }),
  children
] });

// src/libs/general/platforms/SocialFeedStage.tsx
import { StageLayout as StageLayout3 } from "@lib/core";
import { jsx as jsx12 } from "react/jsx-runtime";
var SocialFeedStage = ({
  platform = "facebook-feed-4x5",
  ...rest
}) => /* @__PURE__ */ jsx12(StageLayout3, { platform, ...rest });
export {
  BentoGridFrame,
  CalloutBox,
  ComparisonFrame,
  FocusInsetFrame,
  LowerThird,
  SlideFrame,
  SocialFeedStage,
  SplitFrame,
  StepBadge,
  TitleCard,
  VerticalShortStage,
  YoutubeLandscapeStage,
  clampLayoutValue,
  computeLayoutScale,
  computeOpticalCenterOffsetPx,
  computeSplitLayoutMetrics,
  computeTitleMeasurePx,
  deriveLayoutOrientation,
  resolveBentoGridLayout
};
//# sourceMappingURL=index.js.map
