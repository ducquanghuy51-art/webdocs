'use client';

import { useEffect, useId, useMemo, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSlideStep } from '../../core/state/StepContext';
import { useAnimationSequence } from '../../core/animation/AnimationSequence';
import {
  buildArcControlPoint,
  buildQuadraticSvgPath,
  sampleEllipticalOrbit,
  sampleQuadraticBezier,
  type Point2D,
} from '../../core/animation/paths';
import {
  clampAnimationDelayMs,
  clampAnimationDurationMs,
  clampAnimationIntensity,
  clampAnimationPlaybackRate,
  resolveAnimationRepeat,
  resolveEffectiveAnimationDelaySec,
  resolveEffectiveAnimationDurationSec,
} from '../../core/motion/physics';
import { useSlideTheme } from '../../core/tokens';
import { isBuildItemActive } from '../../core/timeline/timeline';
import type { AnimationRuntimeConfig, AnimationTrigger } from '../../core/animation/types';

export type SlideMotionPathTrackMode = 'arc' | 'orbit' | 'waypoints';

export interface SlideMotionPathTrackProps {
  /** Motion path topology: curved Bezier `'arc'`, closed `'orbit'`, or elastic `'waypoints'`. */
  mode?: SlideMotionPathTrackMode;
  /** Starting coordinate offset in stage pixels for `'arc'` mode. Defaults to `{ x: -96, y: 12 }`. */
  from?: Point2D;
  /** Ending coordinate offset in stage pixels for `'arc'` mode. Defaults to `{ x: 0, y: 0 }`. */
  to?: Point2D;
  /** Parabolic bow height in pixels for `'arc'` mode. Defaults to `48`. */
  curvaturePx?: number;
  /** Horizontal semi-axis in pixels for `'orbit'` mode. Defaults to `36`. */
  radiusX?: number;
  /** Vertical semi-axis in pixels for `'orbit'` mode. Defaults to `22`. */
  radiusY?: number;
  /** Orbital rotation direction (`true` = clockwise). Defaults to `true`. */
  clockwise?: boolean;
  /** Starting angle in degrees for `'orbit'` mode. Defaults to `-90` (top). */
  startAngleDeg?: number;
  /** Ordered coordinate anchors for `'waypoints'` mode (default 3-point spring track). */
  waypoints?: Point2D[];
  /** Shows a subtle dashed guide path overlay matching the exact trajectory. Defaults to `false`. */
  showGuidePath?: boolean;
  /** Optional runtime tuning overrides (durationMs, delayMs, intensity, accentColor, playbackRate, repeat). */
  config?: AnimationRuntimeConfig;
  /** Trigger model connected to SlideDeck & AnimationSequence. Defaults to `'on-mount'`. */
  trigger?: AnimationTrigger;
  /** 1-based step index when `trigger="on-step"`. */
  order?: number;
  /** Optional sequence ID inside `<AnimationSequence />`. */
  sequenceId?: string;
  /** Explicit activation override. */
  active?: boolean;
  /** Change to replay cleanly from the starting point. */
  replayKey?: number | string;
  /** Forces instant resting target without motion for Print/PDF mode. */
  printMode?: boolean;
  className?: string;
  children?: ReactNode;
}

const DEFAULT_WAYPOINTS: Point2D[] = [
  { x: -84, y: 10 },
  { x: -24, y: -26 },
  { x: 0, y: 0 },
];

/**
 * PowerPoint *Motion Paths* & Keynote *Action Move* coordinate track primitive.
 * Moves child objects smoothly along sampled quadratic Bezier arcs, closed elliptical
 * orbits, or elastic spring waypoint sequences in `1280×720` stage pixel coordinates.
 */
export function SlideMotionPathTrack({
  mode = 'arc',
  from = { x: -96, y: 12 },
  to = { x: 0, y: 0 },
  curvaturePx = 48,
  radiusX = 36,
  radiusY = 22,
  clockwise = true,
  startAngleDeg = -90,
  waypoints = DEFAULT_WAYPOINTS,
  showGuidePath = false,
  config,
  trigger = 'on-mount',
  order,
  sequenceId,
  active: activeProp,
  replayKey: replayKeyProp,
  printMode: printModeProp,
  className = '',
  children,
}: SlideMotionPathTrackProps) {
  const themeAccent = useSlideTheme().colors.accent;
  const autoId = useId();
  const itemId = sequenceId ?? autoId;
  const [hovered, setHovered] = useState(false);

  const { currentStep, registerStep, isWithinDeck, printMode: contextPrintMode } = useSlideStep();
  const sequence = useAnimationSequence();
  const prefersReducedMotion = Boolean(useReducedMotion());

  const effectivePrintMode = Boolean(printModeProp ?? contextPrintMode);
  const defaultDuration = mode === 'orbit' ? 2600 : mode === 'waypoints' ? 880 : 760;
  const baseDurationMs = clampAnimationDurationMs(config?.durationMs, defaultDuration);
  const baseDelayMs = clampAnimationDelayMs(config?.delayMs);

  useEffect(() => {
    if (!sequence.isWithinSequence) return;
    return sequence.registerItem({
      id: itemId,
      trigger,
      durationMs: baseDurationMs,
      delayMs: baseDelayMs,
      order,
    });
  }, [
    sequence,
    sequence.isWithinSequence,
    sequence.registerItem,
    itemId,
    trigger,
    baseDurationMs,
    baseDelayMs,
    order,
  ]);

  const scheduled = sequence.isWithinSequence ? sequence.getScheduledItem(itemId) : undefined;
  const effectiveStepGroup =
    scheduled?.stepGroup ??
    (trigger === 'on-step' || trigger === 'with-previous' || trigger === 'after-previous'
      ? Math.max(1, Math.floor(order ?? 1))
      : 0);

  const isStepGated =
    trigger === 'on-step' || trigger === 'with-previous' || trigger === 'after-previous';

  useEffect(() => {
    if (!isWithinDeck || !isStepGated || effectiveStepGroup < 1) return;
    return registerStep(effectiveStepGroup);
  }, [isWithinDeck, isStepGated, effectiveStepGroup, registerStep]);

  const effectivePlaybackRate = clampAnimationPlaybackRate(
    config?.playbackRate ?? sequence.playbackRate,
  );
  const effectiveReplayKey = replayKeyProp ?? sequence.replayKey;
  const effectiveStep = sequence.activeStepOverride ?? currentStep;
  const effectiveWithinDeck =
    sequence.activeStepOverride !== undefined ? true : isWithinDeck;

  const isActive =
    activeProp !== undefined
      ? effectivePrintMode || activeProp
      : isBuildItemActive(
          { trigger, stepGroup: effectiveStepGroup },
          {
            currentStep: effectiveStep,
            isWithinDeck: effectiveWithinDeck,
            printMode: effectivePrintMode,
            hovered,
          },
        );

  const intensity = clampAnimationIntensity(config?.intensity);
  const accentColor = config?.accentColor?.trim() || themeAccent;
  const effectiveDelayMs = scheduled ? scheduled.startMs : baseDelayMs;

  const durationSec = effectivePrintMode
    ? 0
    : prefersReducedMotion
      ? 0.16
      : resolveEffectiveAnimationDurationSec(baseDurationMs, {
          ...config,
          durationMs: baseDurationMs,
          playbackRate: effectivePlaybackRate,
        });
  const delaySec =
    effectivePrintMode || prefersReducedMotion
      ? 0
      : resolveEffectiveAnimationDelaySec(effectiveDelayMs, effectivePlaybackRate);

  const trajectory = useMemo(() => {
    if (mode === 'orbit') {
      const rx = Number((radiusX * intensity).toFixed(2));
      const ry = Number((radiusY * intensity).toFixed(2));
      const points = sampleEllipticalOrbit(rx, ry, 24, startAngleDeg, clockwise);
      return {
        points,
        start: points[0],
        end: { x: 0, y: 0 },
        guideSvg: null as string | null,
        orbitRx: rx,
        orbitRy: ry,
      };
    }

    if (mode === 'waypoints') {
      const safeWaypoints =
        waypoints.length >= 2
          ? waypoints.map((pt) => ({
              x: Number((pt.x * intensity).toFixed(2)),
              y: Number((pt.y * intensity).toFixed(2)),
            }))
          : DEFAULT_WAYPOINTS;
      return {
        points: safeWaypoints,
        start: safeWaypoints[0],
        end: safeWaypoints[safeWaypoints.length - 1],
        guideSvg: safeWaypoints
          .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`)
          .join(' '),
        orbitRx: 0,
        orbitRy: 0,
      };
    }

    // 'arc'
    const scaledFrom = {
      x: Number((from.x * intensity).toFixed(2)),
      y: Number((from.y * intensity).toFixed(2)),
    };
    const scaledTo = {
      x: Number((to.x * intensity).toFixed(2)),
      y: Number((to.y * intensity).toFixed(2)),
    };
    const control = buildArcControlPoint(scaledFrom, scaledTo, curvaturePx * intensity);
    const points = sampleQuadraticBezier(scaledFrom, control, scaledTo, 14);
    return {
      points,
      start: scaledFrom,
      end: scaledTo,
      guideSvg: buildQuadraticSvgPath(scaledFrom, control, scaledTo),
      orbitRx: 0,
      orbitRy: 0,
    };
  }, [mode, from, to, curvaturePx, radiusX, radiusY, clockwise, startAngleDeg, waypoints, intensity]);

  const disableMotion = effectivePrintMode || prefersReducedMotion;
  const repeat =
    disableMotion
      ? 0
      : mode === 'orbit'
        ? config?.repeat !== undefined
          ? resolveAnimationRepeat(config.repeat)
          : Number.POSITIVE_INFINITY
        : trigger === 'loop' && config?.repeat === undefined
          ? Number.POSITIVE_INFINITY
          : resolveAnimationRepeat(config?.repeat);

  const inactiveTarget =
    mode === 'orbit'
      ? { opacity: 1, x: 0, y: 0 }
      : { opacity: effectivePrintMode ? 1 : 0, x: trajectory.start.x, y: trajectory.start.y };

  const activeTarget = disableMotion
    ? { opacity: 1, x: trajectory.end.x, y: trajectory.end.y }
    : {
        opacity: 1,
        x: trajectory.points.map((pt) => pt.x),
        y: trajectory.points.map((pt) => pt.y),
      };

  const shouldStartFromInactive =
    !disableMotion &&
    (effectiveReplayKey !== undefined ||
      trigger === 'on-mount' ||
      trigger === 'loop' ||
      !isActive);

  return (
    <div
      className={`relative inline-block ${className}`}
      data-motion-path-track={mode}
      data-motion-path-active={isActive ? 'true' : 'false'}
      onMouseEnter={trigger === 'hover' ? () => setHovered(true) : undefined}
      onMouseLeave={trigger === 'hover' ? () => setHovered(false) : undefined}
    >
      {showGuidePath && !effectivePrintMode && (
        <svg
          aria-hidden="true"
          viewBox="-160 -120 320 240"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[240px] overflow-visible"
        >
          {mode === 'orbit' ? (
            <ellipse
              cx={0}
              cy={0}
              rx={trajectory.orbitRx}
              ry={trajectory.orbitRy}
              fill="none"
              stroke={accentColor}
              strokeOpacity={0.35}
              strokeWidth={1.5}
              strokeDasharray="4 4"
            />
          ) : (
            trajectory.guideSvg && (
              <path
                d={trajectory.guideSvg}
                fill="none"
                stroke={accentColor}
                strokeOpacity={0.4}
                strokeWidth={1.5}
                strokeDasharray="4 4"
              />
            )
          )}
          {mode === 'waypoints' &&
            trajectory.points.map((pt, idx) => (
              <circle
                key={idx}
                cx={pt.x}
                cy={pt.y}
                r={3.5}
                fill={accentColor}
                fillOpacity={0.75}
              />
            ))}
        </svg>
      )}

      <motion.div
        key={effectiveReplayKey !== undefined ? `${itemId}-${effectiveReplayKey}` : undefined}
        initial={shouldStartFromInactive ? inactiveTarget : false}
        animate={isActive ? activeTarget : inactiveTarget}
        transition={
          disableMotion
            ? { duration: effectivePrintMode ? 0 : 0.16, delay: 0 }
            : {
                duration: isActive ? durationSec : Math.min(durationSec, 0.24),
                delay: isActive ? delaySec : 0,
                ease: mode === 'orbit' ? 'linear' : [0.16, 1, 0.3, 1],
                repeat: isActive ? repeat : 0,
              }
        }
      >
        {children}
      </motion.div>
    </div>
  );
}
