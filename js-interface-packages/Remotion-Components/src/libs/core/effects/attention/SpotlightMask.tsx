import React from 'react';
import {interpolate} from 'remotion';
import {pickReadableTextColor} from '../../kernel/colorUtils';
import {Latex} from '../../typography/Latex';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {STAGE_Z_LAYERS} from '../../stage/StageLayout';
import {useVideoTheme} from '../../runtime/ThemeContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from '../../timeline/TimelineContext';
import {
  applyEasing,
  applyRateFunction,
  BaseEffectProps,
  NonSpringEasingPreset,
  RateFunctionName,
} from '../../timeline/useMotionProgress';
import {useSvgId} from '../../kernel/useSvgId';

export type SpotlightShape = 'rect' | 'circle' | 'pill';

export type SpotlightBlurMode = 'auto' | 'gradient' | 'filter';

export interface SpotlightTargetLabel {
  text?: string;
  latex?: string;
  placement?: 'top' | 'bottom';
  color?: string;
  backgroundColor?: string;
  fontSize?: number;
}

export interface SpotlightTarget {
  /** Keyframe frame offset (relative to component delay). */
  atFrame?: number;
  /** Keyframe time offset in seconds (converted via fps when `atFrame` is omitted). */
  atSec?: number;
  /** Targets sharing the same `group` (or identical timestamp) illuminate simultaneously for side-by-side comparison. */
  group?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  shape?: SpotlightShape;
  borderRadius?: number;
  /** Optional annotation badge anchored cleanly to this spotlight cutout. */
  label?: SpotlightTargetLabel;
}

export interface SpotlightMaskProps extends BaseEffectProps {
  targets: SpotlightTarget[];
  unit?: 'px' | 'percent';
  anchor?: 'center' | 'top-left';
  dimColor?: string;
  dimOpacity?: number;
  featherPx?: number;
  /** Controls mask feathering engine: 'auto' uses zero-blur radial gradients for circles & caps filter cost. */
  blurMode?: SpotlightBlurMode;
  ringColor?: string;
  ringWidth?: number;
  showRing?: boolean;
  transitionFrames?: number;
  transitionSec?: number;
  /** Easing curve for gliding between spotlight steps (default 'editorialOut'). */
  transitionEasing?: NonSpringEasingPreset | ((t: number) => number);
  /** Easing curve for mask fade-in / fade-out envelope. */
  easing?: NonSpringEasingPreset | ((t: number) => number);
  /** Optional Manim-style rate function modulating the transition progression. */
  rateFunction?: RateFunctionName | ((t: number) => number);
  inFrames?: number;
  inSec?: number;
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  zIndex?: number;
}

interface ResolvedBox {
  cx: number;
  cy: number;
  width: number;
  height: number;
  borderRadius: number;
  shape: SpotlightShape;
  label?: SpotlightTargetLabel;
}

interface ResolvedTargetStep {
  key: string;
  atFrame: number;
  boxes: ResolvedBox[];
}

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

const resolveTargetBox = (
  target: SpotlightTarget,
  unit: 'px' | 'percent',
  anchor: 'center' | 'top-left',
  canvasWidth: number,
  canvasHeight: number,
  defaultRectRadius: number
): ResolvedBox => {
  const w =
    unit === 'percent' ? (target.width / 100) * canvasWidth : target.width;
  const h =
    unit === 'percent' ? (target.height / 100) * canvasHeight : target.height;
  const rawX = unit === 'percent' ? (target.x / 100) * canvasWidth : target.x;
  const rawY = unit === 'percent' ? (target.y / 100) * canvasHeight : target.y;

  const cx = anchor === 'center' ? rawX : rawX + w / 2;
  const cy = anchor === 'center' ? rawY : rawY + h / 2;
  const shape = target.shape ?? 'rect';
  const defaultRadius =
    shape === 'pill'
      ? Math.min(w, h) / 2
      : shape === 'circle'
        ? Math.max(w, h) / 2
        : defaultRectRadius;

  return {
    cx,
    cy,
    width: Math.max(1, w),
    height: Math.max(1, h),
    borderRadius: target.borderRadius ?? defaultRadius,
    shape,
    label: target.label,
  };
};

const interpolateBoxes = (
  a: ResolvedBox,
  b: ResolvedBox,
  t: number
): ResolvedBox => ({
  cx: a.cx + (b.cx - a.cx) * t,
  cy: a.cy + (b.cy - a.cy) * t,
  width: a.width + (b.width - a.width) * t,
  height: a.height + (b.height - a.height) * t,
  borderRadius: a.borderRadius + (b.borderRadius - a.borderRadius) * t,
  shape: t >= 0.5 ? b.shape : a.shape,
  label: t >= 0.5 ? b.label : a.label,
});

const interpolateBoxArrays = (
  boxesA: ResolvedBox[],
  boxesB: ResolvedBox[],
  t: number
): ResolvedBox[] => {
  if (t <= 0) {
    return boxesA;
  }
  if (t >= 1) {
    return boxesB;
  }
  const count = Math.max(boxesA.length, boxesB.length);
  return Array.from({length: count}, (_, i) =>
    interpolateBoxes(
      boxesA[i % boxesA.length],
      boxesB[i % boxesB.length],
      t
    )
  );
};

export const SpotlightMask: React.FC<SpotlightMaskProps> = ({
  targets,
  unit = 'px',
  anchor = 'center',
  dimColor,
  dimOpacity = 1,
  featherPx = 12,
  blurMode = 'auto',
  ringColor,
  ringWidth,
  showRing = true,
  transitionFrames,
  transitionSec,
  transitionEasing = 'editorialOut',
  easing = 'editorialOut',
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
  style,
}) => {
  const maskId = useSvgId('spotlight-mask');
  const blurId = useSvgId('spotlight-blur');
  const gradBaseId = useSvgId('spotlight-grad');
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const frame = useSafeFrame();
  const {
    width: canvasWidth,
    height: canvasHeight,
    fps,
    isStatic,
    hasExplicitFrame,
  } = useSafeVideoConfig();

  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;

  const resolvedDelay = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0,
  });
  const resolvedTransition = resolveTimingFrames({
    frames: transitionFrames,
    seconds: transitionSec,
    fps,
    fallbackFrames: 20,
  });
  const resolvedIn = resolveTimingFrames({
    frames: inFrames,
    seconds: inSec,
    fps,
    fallbackFrames: 12,
  });
  const resolvedOut = resolveTimingFrames({
    frames: outFrames,
    seconds: outSec,
    fps,
    fallbackFrames: 0,
  });
  const hasTotal =
    typeof totalFrames === 'number' || typeof totalSec === 'number';
  const resolvedTotal = hasTotal
    ? resolveTimingFrames({
        frames: totalFrames,
        seconds: totalSec,
        fps,
        fallbackFrames: 0,
      })
    : undefined;

  if (disabled || targets.length === 0) {
    return null;
  }

  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior !== 'final') {
    return null;
  }

  const defaultRectRadius = theme.layout.radiusLg;

  // Group multi-target simultaneous cuts by explicit `group` or matching resolved timestamp
  const stepMap = new Map<string, ResolvedTargetStep>();
  targets.forEach((t, idx) => {
    const resolvedAt = resolveTimingFrames({
      frames: t.atFrame,
      seconds: t.atSec,
      fps,
      fallbackFrames: 0,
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
        boxes: [box],
      });
    }
  });

  const sortedSteps = Array.from(stepMap.values()).sort(
    (a, b) => a.atFrame - b.atFrame
  );
  const localFrame = frame - resolvedDelay;

  let activeBoxes: ResolvedBox[];
  let fadeOpacity = 1;

  if (isStatic && !hasExplicitFrame) {
    activeBoxes = sortedSteps[sortedSteps.length - 1].boxes;
  } else {
    if (localFrame < 0) {
      return null;
    }

    const rawFadeIn =
      capabilities.reducedMotion || resolvedIn <= 0
        ? 1
        : interpolate(localFrame, [0, resolvedIn], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
    const fadeIn = capabilities.reducedMotion
      ? rawFadeIn
      : applyEasing(rawFadeIn, easing);

    let fadeOut = 1;
    if (resolvedOut > 0 && typeof resolvedTotal === 'number') {
      if (capabilities.reducedMotion) {
        fadeOut = frame >= resolvedTotal ? 0 : 1;
      } else {
        const outStart = Math.max(0, resolvedTotal - resolvedOut);
        const rawOut = interpolate(frame, [outStart, resolvedTotal], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        fadeOut = applyEasing(rawOut, 'emphasizedDecelerate');
      }
    }
    fadeOpacity = clamp01(fadeIn * fadeOut);

    if (fadeOpacity <= 0.001) {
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
          const rawT =
            next.atFrame > transitionStart
              ? (localFrame - transitionStart) /
                (next.atFrame - transitionStart)
              : 1;
          const curveT = rateFunction
            ? applyRateFunction(rawT, rateFunction)
            : applyEasing(rawT, transitionEasing);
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

  const allTargetsAreCircles = targets.every((t) => t.shape === 'circle');
  const allBoxesAreCircles = activeBoxes.every((b) => b.shape === 'circle');
  const wantsFeather = featherPx > 0 && resolvedQuality !== 'fast';
  const useGradientFeather =
    wantsFeather &&
    ((blurMode === 'gradient' && allBoxesAreCircles) ||
      (blurMode === 'auto' && allTargetsAreCircles && resolvedQuality !== 'high'));
  const useFilterBlur = wantsFeather && !useGradientFeather;
  const effectiveBlurStdDev =
    resolvedQuality === 'balanced'
      ? Math.min(4, featherPx / 2)
      : featherPx / 2;

  const resolvedDimColor =
    dimColor ?? theme.effects?.spotlightBackdrop ?? 'rgba(2, 6, 23, 0.76)';
  const resolvedRingColor =
    ringColor ?? theme.effects?.spotlightRing ?? theme.colors.accent;
  const resolvedRingWidth = ringWidth ?? theme.layout.strokeBase;
  const clampedIntensity = clamp01(intensity);
  const labeledBoxes = activeBoxes.filter((b) => Boolean(b.label));

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex,
        opacity: fadeOpacity,
        ...style,
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
        }}
      >
        <defs>
          {useFilterBlur && (
            <filter id={blurId} x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation={effectiveBlurStdDev} />
            </filter>
          )}
          {useGradientFeather &&
            activeBoxes.map((box, idx) => {
              const r = Math.max(box.width, box.height) / 2;
              const outerR = Math.max(1, r + featherPx * 0.65);
              const innerR = Math.max(0, r - featherPx * 0.5);
              const innerPct = `${((innerR / outerR) * 100).toFixed(2)}%`;
              return (
                <radialGradient
                  key={`grad-${idx}`}
                  id={`${gradBaseId}-${idx}`}
                  cx="50%"
                  cy="50%"
                  r="50%"
                >
                  <stop offset="0%" stopColor="black" stopOpacity={1} />
                  <stop offset={innerPct} stopColor="black" stopOpacity={1} />
                  <stop offset="100%" stopColor="black" stopOpacity={0} />
                </radialGradient>
              );
            })}
          <mask id={maskId}>
            <rect
              x={0}
              y={0}
              width={canvasWidth}
              height={canvasHeight}
              fill="white"
            />
            {activeBoxes.map((box, idx) => {
              const xPos = box.cx - box.width / 2;
              const yPos = box.cy - box.height / 2;
              const circleRadius = Math.max(box.width, box.height) / 2;
              const rectRadius =
                box.shape === 'pill'
                  ? Math.min(box.width, box.height) / 2
                  : Math.min(
                      box.borderRadius,
                      box.width / 2,
                      box.height / 2
                    );

              if (box.shape === 'circle') {
                const gradRadius = useGradientFeather
                  ? circleRadius + featherPx * 0.65
                  : circleRadius;
                return (
                  <circle
                    key={`cutout-${idx}`}
                    cx={box.cx}
                    cy={box.cy}
                    r={gradRadius}
                    fill={
                      useGradientFeather
                        ? `url(#${gradBaseId}-${idx})`
                        : 'black'
                    }
                    filter={useFilterBlur ? `url(#${blurId})` : undefined}
                  />
                );
              }

              return (
                <rect
                  key={`cutout-${idx}`}
                  x={xPos}
                  y={yPos}
                  width={box.width}
                  height={box.height}
                  rx={rectRadius}
                  ry={rectRadius}
                  fill="black"
                  filter={useFilterBlur ? `url(#${blurId})` : undefined}
                />
              );
            })}
          </mask>
        </defs>

        <rect
          x={0}
          y={0}
          width={canvasWidth}
          height={canvasHeight}
          fill={resolvedDimColor}
          fillOpacity={dimOpacity * clampedIntensity}
          mask={`url(#${maskId})`}
        />

        {showRing &&
          activeBoxes.map((box, idx) => {
            const xPos = box.cx - box.width / 2;
            const yPos = box.cy - box.height / 2;
            const circleRadius = Math.max(box.width, box.height) / 2;
            const rectRadius =
              box.shape === 'pill'
                ? Math.min(box.width, box.height) / 2
                : Math.min(box.borderRadius, box.width / 2, box.height / 2);

            return box.shape === 'circle' ? (
              <circle
                key={`ring-${idx}`}
                cx={box.cx}
                cy={box.cy}
                r={circleRadius}
                fill="none"
                stroke={resolvedRingColor}
                strokeWidth={resolvedRingWidth}
                strokeOpacity={0.9 * clampedIntensity}
              />
            ) : (
              <rect
                key={`ring-${idx}`}
                x={xPos}
                y={yPos}
                width={box.width}
                height={box.height}
                rx={rectRadius}
                ry={rectRadius}
                fill="none"
                stroke={resolvedRingColor}
                strokeWidth={resolvedRingWidth}
                strokeOpacity={0.9 * clampedIntensity}
              />
            );
          })}
      </svg>

      {labeledBoxes.map((box, idx) => {
        const label = box.label!;
        const placement = label.placement ?? 'top';
        const leftPct = (box.cx / Math.max(1, canvasWidth)) * 100;
        const edgeY =
          placement === 'bottom'
            ? box.cy + box.height / 2 + 14
            : box.cy - box.height / 2 - 14;
        const topPct = (edgeY / Math.max(1, canvasHeight)) * 100;
        const badgeBg = label.backgroundColor ?? resolvedRingColor;
        const badgeText =
          label.color ?? pickReadableTextColor(badgeBg);

        return (
          <div
            key={`spotlight-label-${idx}`}
            style={{
              position: 'absolute',
              left: `${leftPct.toFixed(3)}%`,
              top: `${topPct.toFixed(3)}%`,
              transform:
                placement === 'bottom'
                  ? 'translate(-50%, 0%)'
                  : 'translate(-50%, -100%)',
              backgroundColor: badgeBg,
              color: badgeText,
              borderRadius: theme.layout.radiusMd,
              padding: '8px 16px',
              fontSize: label.fontSize ?? theme.typography.labelSize,
              fontWeight: 600,
              fontFamily: theme.typography.fontFamily,
              boxShadow: theme.effects?.elevationShadows?.sm,
              whiteSpace: 'nowrap',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            {label.text && <span>{label.text}</span>}
            {label.latex && (
              <Latex
                latex={label.latex}
                color={badgeText}
                fontSize={label.fontSize ?? theme.typography.labelSize}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};
