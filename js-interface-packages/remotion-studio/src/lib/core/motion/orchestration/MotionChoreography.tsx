import React, {createContext, useContext} from 'react';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {
  resolveTimingFrames,
  StaticFrameProvider,
  useSafeFrame,
  useSafeVideoConfig,
} from '../../timeline/TimelineContext';
import type {StaticBehavior} from '../../timeline/useMotionProgress';

export interface MotionBeatContextValue {
  beatIndex: number;
  startFrame: number;
  durationFrames: number;
  totalChoreographyFrames: number;
}

const MotionBeatContext = createContext<MotionBeatContextValue | null>(null);

export const useMotionBeat = (): MotionBeatContextValue | null =>
  useContext(MotionBeatContext);

export interface MotionBeatProps {
  children: React.ReactNode;
  /** Beat duration in frames (used to compute subsequent beat start frames). */
  durationFrames?: number;
  /** Beat duration in seconds (FPS-independent when `durationFrames` is omitted). */
  durationSec?: number;
  /** Fraction `[0, 0.95]` of this beat overlapped by the next beat (overrides parent `defaultOverlapRatio`). */
  overlapRatio?: number;
  /** Extra pause in frames inserted after this beat before the next beat begins. */
  gapFrames?: number;
  /** Extra pause in seconds inserted after this beat before the next beat begins. */
  gapSec?: number;
  /** Optional explicit start frame relative to the choreography root. */
  startFrame?: number;
  /** Optional explicit start time in seconds relative to the choreography root. */
  startSec?: number;
  /** Optional sub-timeline playback speed multiplier forwarded to `StaticFrameProvider`. */
  playbackRate?: number;
  /** Optional cyclical loop length in frames forwarded to `StaticFrameProvider`. */
  loopFrames?: number;
  /** Keeps this beat visible instead of hiding before its `startFrame`. */
  visibleBeforeStart?: boolean;
  style?: React.CSSProperties;
}

export const MotionBeat: React.FC<MotionBeatProps> = ({children, style}) => {
  // When used standalone outside <MotionChoreography>, render children directly.
  if (style) {
    return <div style={style}>{children}</div>;
  }
  return <>{children}</>;
};

export interface MotionChoreographyProps {
  children: React.ReactNode;
  /** Initial delay in frames before Beat 0 starts (default `0`). */
  delayFrames?: number;
  /** Initial delay in seconds before Beat 0 starts. */
  delaySec?: number;
  /** Default fraction `[0, 0.95]` of each beat overlapped by the next beat (default `0`). */
  defaultOverlapRatio?: number;
  /** Default gap in frames between consecutive beats (default `0`). */
  defaultGapFrames?: number;
  /** Default gap in seconds between consecutive beats. */
  defaultGapSec?: number;
  /** Container arrangement (default `'column'`). */
  layout?: 'column' | 'row' | 'stack' | 'contents';
  /** Gap in px between beats for `'column'` and `'row'` layouts (default `20`). */
  gap?: number;
  /** Controls beat rendering before its scheduled `startFrame` (default `'hidden'` preserves layout box). */
  beforeStart?: 'hidden' | 'unmount' | 'visible';
  staticBehavior?: StaticBehavior;
  style?: React.CSSProperties;
}

interface ScheduledBeat {
  element: React.ReactNode;
  beatProps: Partial<MotionBeatProps>;
  key: React.Key;
  startFrame: number;
  durationFrames: number;
}

export const MotionChoreography: React.FC<MotionChoreographyProps> = ({
  children,
  delayFrames,
  delaySec,
  defaultOverlapRatio = 0,
  defaultGapFrames,
  defaultGapSec,
  layout = 'column',
  gap = 20,
  beforeStart = 'hidden',
  staticBehavior,
  style,
}) => {
  const capabilities = useRenderCapabilities();
  const parentFrame = useSafeFrame();
  const {fps, isStatic, hasExplicitFrame} = useSafeVideoConfig();
  const resolvedStatic = staticBehavior ?? capabilities.staticBehavior;

  const rawChildren = React.Children.toArray(children);
  const initialStart = resolveTimingFrames({
    frames: delayFrames,
    seconds: delaySec,
    fps,
    fallbackFrames: 0,
  });
  const baseGap = resolveTimingFrames({
    frames: defaultGapFrames,
    seconds: defaultGapSec,
    fps,
    fallbackFrames: 0,
  });
  const clampedDefaultOverlap = Math.max(0, Math.min(0.95, defaultOverlapRatio));

  const schedule: ScheduledBeat[] = [];
  let cursor = initialStart;
  let maxEndFrame = initialStart;

  rawChildren.forEach((child, index) => {
    const isBeatElement =
      React.isValidElement<MotionBeatProps>(child) && child.type === MotionBeat;
    const beatProps: Partial<MotionBeatProps> = isBeatElement
      ? child.props
      : {};
    const innerContent = isBeatElement ? beatProps.children : child;

    const beatDuration = Math.max(
      1,
      resolveTimingFrames({
        frames: beatProps.durationFrames,
        seconds: beatProps.durationSec,
        fps,
        fallbackFrames: 24,
      })
    );

    const hasExplicitStart =
      typeof beatProps.startFrame === 'number' ||
      typeof beatProps.startSec === 'number';
    const startFrame = hasExplicitStart
      ? resolveTimingFrames({
          frames: beatProps.startFrame,
          seconds: beatProps.startSec,
          fps,
          fallbackFrames: cursor,
        })
      : cursor;

    const overlap = Math.max(
      0,
      Math.min(0.95, beatProps.overlapRatio ?? clampedDefaultOverlap)
    );
    const hasBeatGap =
      typeof beatProps.gapFrames === 'number' ||
      typeof beatProps.gapSec === 'number';
    const beatGap = hasBeatGap
      ? resolveTimingFrames({
          frames: beatProps.gapFrames,
          seconds: beatProps.gapSec,
          fps,
          fallbackFrames: 0,
        })
      : baseGap;

    const advance = Math.max(0, Math.round(beatDuration * (1 - overlap)) + beatGap);
    cursor = startFrame + advance;
    maxEndFrame = Math.max(maxEndFrame, startFrame + beatDuration);

    const key =
      React.isValidElement(child) && child.key !== null
        ? child.key
        : `motion-beat-${index}`;

    schedule.push({
      element: innerContent,
      beatProps,
      key,
      startFrame,
      durationFrames: beatDuration,
    });
  });

  const isUnpinnedStatic = isStatic && !hasExplicitFrame;

  const containerStyle: React.CSSProperties | undefined =
    layout === 'contents'
      ? style
      : layout === 'stack'
        ? {
            position: 'relative',
            width: '100%',
            height: '100%',
            ...style,
          }
        : {
            display: 'flex',
            flexDirection: layout === 'row' ? 'row' : 'column',
            gap,
            ...style,
          };

  const content = schedule.map((beat, index) => {
    const isBefore = !isUnpinnedStatic && parentFrame < beat.startFrame;
    const stayVisible =
      beat.beatProps.visibleBeforeStart === true || beforeStart === 'visible';

    if (isBefore && beforeStart === 'unmount' && !beat.beatProps.visibleBeforeStart) {
      return null;
    }

    if (isUnpinnedStatic && resolvedStatic === 'rest' && index > 0 && beforeStart === 'unmount') {
      return null;
    }

    const wrapperStyle: React.CSSProperties | undefined =
      layout === 'stack'
        ? {
            position: 'absolute',
            inset: 0,
            ...(isBefore && !stayVisible
              ? {opacity: 0, visibility: 'hidden', pointerEvents: 'none'}
              : null),
            ...beat.beatProps.style,
          }
        : isBefore && !stayVisible
          ? {
              opacity: 0,
              visibility: 'hidden',
              pointerEvents: 'none',
              ...beat.beatProps.style,
            }
          : beat.beatProps.style;

    const wrappedBeat = (
      <MotionBeatContext.Provider
        value={{
          beatIndex: index,
          startFrame: beat.startFrame,
          durationFrames: beat.durationFrames,
          totalChoreographyFrames: maxEndFrame,
        }}
      >
        <StaticFrameProvider
          offsetFrames={beat.startFrame}
          playbackRate={beat.beatProps.playbackRate}
          loopFrames={beat.beatProps.loopFrames}
        >
          {beat.element}
        </StaticFrameProvider>
      </MotionBeatContext.Provider>
    );

    if (layout === 'contents' && !wrapperStyle) {
      return <React.Fragment key={beat.key}>{wrappedBeat}</React.Fragment>;
    }

    return (
      <div
        key={beat.key}
        data-motion-beat-index={index}
        data-motion-beat-start={beat.startFrame}
        style={wrapperStyle}
      >
        {wrappedBeat}
      </div>
    );
  });

  if (layout === 'contents' && !style) {
    return <>{content}</>;
  }

  return <div style={containerStyle}>{content}</div>;
};
