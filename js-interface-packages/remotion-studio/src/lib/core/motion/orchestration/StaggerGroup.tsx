import React from 'react';
import {random} from 'remotion';
import {ClipWipe} from '../transitions/ClipWipe';
import {Fade} from '../transitions/Fade';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {useDeterministicSeed} from '../../runtime/SeedContext';
import {SpringSlide} from '../transitions/SpringSlide';
import {resolveTimingFrames, useSafeVideoConfig} from '../../timeline/TimelineContext';
import {
  SpringPresetName,
  StaticBehavior,
} from '../../timeline/useMotionProgress';
import {MaskedRise} from '../transitions/MaskedRise';
import {ScalePop} from '../transitions/ScalePop';

export type StaggerEffect =
  | 'fade-slide'
  | 'scale-pop'
  | 'fade'
  | 'clip-ltr'
  | 'blur-fade'
  | 'masked-rise';
export type StaggerOrder =
  | 'forward'
  | 'reverse'
  | 'center-out'
  | 'edges-in'
  | 'grid-radial'
  | 'seeded-random';
export type StaggerDistribution = 'linear' | 'easeOut' | 'easeIn';
export type StaggerLayout = 'column' | 'row' | 'grid';

export interface StaggerGroupProps {
  children: React.ReactNode;
  staggerFrames?: number;
  staggerSec?: number;
  initialDelayFrames?: number;
  initialDelaySec?: number;
  durationFrames?: number;
  durationSec?: number;
  /** Optional bounded total reveal window for the whole group (Manim LaggedStart style). */
  totalStaggerFrames?: number;
  /** Optional bounded total reveal window in seconds (FPS-independent). */
  totalStaggerSec?: number;
  /** Manim-inspired lag ratio in [0.01, 1] used with `totalStagger*` so all items finish strictly inside the total window. */
  lagRatio?: number;
  /** Easing distribution applied across item start delays (`'linear' | 'easeOut' | 'easeIn'`). */
  distribution?: StaggerDistribution;
  effect?: StaggerEffect;
  order?: StaggerOrder;
  /** Focal origin when `order="grid-radial"` (`'center'`, `'top-left'`, or `[row, col]`). */
  gridOrigin?: [number, number] | 'center' | 'top-left';
  /** Deterministic seed for `order="seeded-random"`. */
  seed?: string;
  fromX?: number;
  fromY?: number;
  fromOpacity?: number;
  blurPx?: number;
  layout?: StaggerLayout;
  columns?: number;
  gap?: number;
  springPreset?: SpringPresetName;
  bounce?: number;
  damping?: number;
  stiffness?: number;
  outFrames?: number;
  outSec?: number;
  totalFrames?: number;
  totalSec?: number;
  staticBehavior?: StaticBehavior;
  disabled?: boolean;
  style?: React.CSSProperties;
  itemStyle?: React.CSSProperties;
}

const applyDistributionCurve = (
  u: number,
  distribution: StaggerDistribution
): number => {
  const t = Math.max(0, Math.min(1, u));
  if (distribution === 'easeOut') {
    return 1 - (1 - t) * (1 - t);
  }
  if (distribution === 'easeIn') {
    return t * t;
  }
  return t;
};

const computeRawRank = (
  index: number,
  count: number,
  order: StaggerOrder,
  columns: number,
  gridOrigin: [number, number] | 'center' | 'top-left',
  resolvedSeed: string
): number => {
  if (order === 'reverse') {
    return count - 1 - index;
  }
  if (order === 'center-out') {
    const center = (count - 1) / 2;
    return Math.abs(index - center);
  }
  if (order === 'edges-in') {
    const center = (count - 1) / 2;
    const maxDist = center;
    return Math.max(0, maxDist - Math.abs(index - center));
  }
  if (order === 'grid-radial') {
    const cols = Math.max(1, columns);
    const rows = Math.max(1, Math.ceil(count / cols));
    const r = Math.floor(index / cols);
    const c = index % cols;
    let r0 = (rows - 1) / 2;
    let c0 = (cols - 1) / 2;
    if (gridOrigin === 'top-left') {
      r0 = 0;
      c0 = 0;
    } else if (Array.isArray(gridOrigin)) {
      r0 = gridOrigin[0];
      c0 = gridOrigin[1];
    }
    return Math.hypot(r - r0, c - c0);
  }
  if (order === 'seeded-random') {
    return random(`${resolvedSeed}-${index}`) * Math.max(1, count - 1);
  }
  return index;
};

export const StaggerGroup: React.FC<StaggerGroupProps> = ({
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
  distribution = 'linear',
  effect = 'fade-slide',
  order = 'forward',
  gridOrigin = 'center',
  seed,
  fromX = 0,
  fromY = 20,
  fromOpacity = 0,
  blurPx = 10,
  layout = 'column',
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
  itemStyle,
}) => {
  const {fps} = useSafeVideoConfig();
  const capabilities = useRenderCapabilities();
  const resolvedSeed = useDeterministicSeed(seed, 'stagger-group');
  const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;

  const resolvedStagger = resolveTimingFrames({
    frames: staggerFrames,
    seconds: staggerSec,
    fps,
    fallbackFrames: 8,
  });
  const resolvedInitialDelay = resolveTimingFrames({
    frames: initialDelayFrames,
    seconds: initialDelaySec,
    fps,
    fallbackFrames: 0,
  });
  const hasExplicitDuration =
    typeof durationFrames === 'number' || typeof durationSec === 'number';
  const explicitDuration = resolveTimingFrames({
    frames: durationFrames,
    seconds: durationSec,
    fps,
    fallbackFrames: 20,
  });
  const hasTotalStagger =
    typeof totalStaggerFrames === 'number' || typeof totalStaggerSec === 'number';
  const resolvedTotalStagger = hasTotalStagger
    ? resolveTimingFrames({
        frames: totalStaggerFrames,
        seconds: totalStaggerSec,
        fps,
        fallbackFrames: 30,
      })
    : 0;

  const items = React.Children.toArray(children);
  const count = items.length;

  const rawRanks = items.map((_, index) =>
    capabilities.reducedMotion
      ? 0
      : computeRawRank(index, count, order, columns, gridOrigin, resolvedSeed)
  );
  const minRank = rawRanks.length > 0 ? Math.min(...rawRanks) : 0;
  const maxRank = rawRanks.length > 0 ? Math.max(...rawRanks) : 0;
  const rankSpan = maxRank - minRank;

  let resolvedDuration = explicitDuration;
  let boundedDelaySpan = 0;

  if (hasTotalStagger && count > 0) {
    if (count === 1 || capabilities.reducedMotion) {
      resolvedDuration = hasExplicitDuration
        ? explicitDuration
        : Math.max(1, resolvedTotalStagger);
      boundedDelaySpan = 0;
    } else if (lagRatio !== undefined || !hasExplicitDuration) {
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

  const containerStyle: React.CSSProperties =
    layout === 'grid'
      ? {
          display: 'grid',
          gridTemplateColumns: `repeat(${Math.max(1, columns)}, minmax(0, 1fr))`,
          gap,
          ...style,
        }
      : {
          display: 'flex',
          flexDirection: layout === 'row' ? 'row' : 'column',
          gap,
          ...style,
        };

  return (
    <div style={containerStyle}>
      {items.map((child, index) => {
        const shiftedRank = rawRanks[index] - minRank;
        const normalizedRank = rankSpan > 0 ? shiftedRank / rankSpan : 0;
        const distributedU = applyDistributionCurve(normalizedRank, distribution);

        let itemDelay: number;
        if (capabilities.reducedMotion) {
          itemDelay = resolvedInitialDelay;
        } else if (hasTotalStagger) {
          itemDelay = Math.round(
            resolvedInitialDelay + distributedU * boundedDelaySpan
          );
        } else if (distribution === 'linear') {
          itemDelay = Math.round(
            resolvedInitialDelay + rawRanks[index] * resolvedStagger
          );
        } else {
          itemDelay = Math.round(
            resolvedInitialDelay +
              distributedU * (maxRank * resolvedStagger)
          );
        }

        const key =
          React.isValidElement(child) && child.key !== null
            ? child.key
            : `stagger-item-${index}`;

        if (disabled) {
          return (
            <div key={key} style={itemStyle}>
              {child}
            </div>
          );
        }

        if (effect === 'scale-pop') {
          return (
            <ScalePop
              key={key}
              delayFrames={itemDelay}
              durationFrames={resolvedDuration}
              springPreset={springPreset}
              bounce={bounce}
              damping={damping}
              stiffness={stiffness}
              outFrames={outFrames}
              outSec={outSec}
              totalFrames={totalFrames}
              totalSec={totalSec}
              staticBehavior={resolvedStatic}
              style={itemStyle}
            >
              {child}
            </ScalePop>
          );
        }

        if (effect === 'fade') {
          return (
            <Fade
              key={key}
              delayFrames={itemDelay}
              inFrames={resolvedDuration}
              fromOpacity={fromOpacity}
              outFrames={outFrames}
              outSec={outSec}
              totalFrames={totalFrames}
              totalSec={totalSec}
              staticBehavior={resolvedStatic}
              style={itemStyle}
            >
              {child}
            </Fade>
          );
        }

        if (effect === 'blur-fade') {
          return (
            <Fade
              key={key}
              delayFrames={itemDelay}
              inFrames={resolvedDuration}
              fromOpacity={fromOpacity}
              blurPx={blurPx}
              outFrames={outFrames}
              outSec={outSec}
              totalFrames={totalFrames}
              totalSec={totalSec}
              staticBehavior={resolvedStatic}
              style={itemStyle}
            >
              {child}
            </Fade>
          );
        }

        if (effect === 'clip-ltr') {
          return (
            <ClipWipe
              key={key}
              direction="ltr"
              delayFrames={itemDelay}
              durationFrames={resolvedDuration}
              outFrames={outFrames}
              outSec={outSec}
              totalFrames={totalFrames}
              totalSec={totalSec}
              staticBehavior={resolvedStatic}
              style={itemStyle}
            >
              {child}
            </ClipWipe>
          );
        }

        if (effect === 'masked-rise') {
          return (
            <MaskedRise
              key={key}
              delayFrames={itemDelay}
              durationFrames={resolvedDuration}
              outFrames={outFrames}
              outSec={outSec}
              totalFrames={totalFrames}
              totalSec={totalSec}
              staticBehavior={resolvedStatic}
              style={itemStyle}
            >
              {child}
            </MaskedRise>
          );
        }

        return (
          <SpringSlide
            key={key}
            fromX={fromX}
            fromY={fromY}
            fromOpacity={fromOpacity}
            delayFrames={itemDelay}
            durationFrames={resolvedDuration}
            springPreset={springPreset}
            bounce={bounce}
            damping={damping}
            stiffness={stiffness}
            outFrames={outFrames}
            outSec={outSec}
            totalFrames={totalFrames}
            totalSec={totalSec}
            staticBehavior={resolvedStatic}
            style={itemStyle}
          >
            {child}
          </SpringSlide>
        );
      })}
    </div>
  );
};
