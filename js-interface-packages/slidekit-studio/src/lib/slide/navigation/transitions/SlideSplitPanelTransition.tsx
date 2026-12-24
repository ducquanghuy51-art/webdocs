'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  SlideBlueprintScanlineOverlay,
  SlideChromaticWarpOverlay,
  EDITORIAL_SLIT_COUNT,
  SlideEditorialSlitOverlay,
  SlideGlassPrismOverlay,
  SlideIrisApertureOverlay,
  SlideLiquidInkBloomOverlay,
  SlideOrigamiFoldOverlay,
  isIncomingRevealSplitKind,
} from '../overlays/SignatureOverlays';
import type {
  ResolvedTransitionContext,
  SplitPanelKind,
  TransitionPreset,
} from '../../../core/transitions/types';

const PANEL_STAGE_WIDTH = 1280;
const PANEL_STAGE_HEIGHT = 720;
const BLINDS_SLAT_COUNT = 8;

export interface SlideSplitPanelTransitionProps {
  slideKey: string | number;
  preset: TransitionPreset;
  ctx: ResolvedTransitionContext;
  /** Optional previously visible slide captured by SlideTransitionStageRenderer when switching into split-panels mode. */
  previousSlideNode?: ReactNode | null;
  className?: string;
  children: ReactNode;
}

interface OutgoingSnapshot {
  runId: number;
  kind: SplitPanelKind;
  node: ReactNode;
  ctx: ResolvedTransitionContext;
}

/**
 * Multi-panel 3D split & Signature FX transition engine powering Apple Keynote `3D Doorway`,
 * PowerPoint `Architectural Blinds`, `Page Curl`, `Theatrical Curtains`, and SlideKit
 * Signature art-direction effects (`Prismatic Glass`, `Editorial Slit Shutter`, `Organic Ink Bloom`,
 * `Chromatic Velocity Warp`, `Blueprint Laser Scan`, `Origami Accordion`, `Cinema Iris`) on 1280×720.
 * Unmounts all overlays, SVG filters, and backdrop-filters immediately upon completion.
 */
export function SlideSplitPanelTransition({
  slideKey,
  preset,
  ctx,
  previousSlideNode = null,
  className = '',
  children,
}: SlideSplitPanelTransitionProps) {
  const kind: SplitPanelKind = preset.splitPanelKind ?? 'doorway';

  const [snapshot, setSnapshot] = useState<{
    currentKey: string | number;
    lastCommittedNode: ReactNode;
    outgoing: OutgoingSnapshot | null;
    runCounter: number;
  }>(() => ({
    currentKey: slideKey,
    lastCommittedNode: children,
    outgoing:
      previousSlideNode !== null && previousSlideNode !== undefined
        ? {
            runId: 1,
            kind,
            node: previousSlideNode,
            ctx,
          }
        : null,
    runCounter: previousSlideNode !== null && previousSlideNode !== undefined ? 1 : 0,
  }));

  // Detect slideKey change synchronously during render so the outgoing panels appear on frame 0
  if (slideKey !== snapshot.currentKey) {
    const nextRun = snapshot.runCounter + 1;
    setSnapshot({
      currentKey: slideKey,
      lastCommittedNode: children,
      outgoing: {
        runId: nextRun,
        kind,
        node: snapshot.lastCommittedNode,
        ctx,
      },
      runCounter: nextRun,
    });
  }

  // Keep lastCommittedNode fresh when live props change on the same slideKey
  useEffect(() => {
    setSnapshot((prev) => {
      if (prev.currentKey !== slideKey || prev.lastCommittedNode === children) return prev;
      return { ...prev, lastCommittedNode: children };
    });
  }, [slideKey, children]);

  // Clear outgoing split panels & GPU FX filters cleanly after animation settles
  const activeRunId = snapshot.outgoing?.runId ?? null;
  const activeDurationSec = snapshot.outgoing?.ctx.durationSec ?? ctx.durationSec;
  const activePlaybackRate = snapshot.outgoing?.ctx.playbackRate ?? ctx.playbackRate;
  const activeKind = snapshot.outgoing?.kind ?? kind;

  useEffect(() => {
    if (activeRunId === null) return;
    const rate = Math.max(0.2, activePlaybackRate);
    const staggerAllowanceSec =
      activeKind === 'blinds-louvers'
        ? (BLINDS_SLAT_COUNT - 1) * (0.024 / rate)
        : activeKind === 'editorial-slit-shutter'
          ? (EDITORIAL_SLIT_COUNT - 1) * (0.045 / rate)
          : 0;
    const totalMs = Math.ceil((activeDurationSec + staggerAllowanceSec) * 1000) + 120;

    const timer = window.setTimeout(() => {
      setSnapshot((prev) => {
        if (prev.outgoing?.runId !== activeRunId) return prev;
        return { ...prev, outgoing: null };
      });
    }, totalMs);

    return () => window.clearTimeout(timer);
  }, [activeRunId, activeDurationSec, activePlaybackRate, activeKind]);

  const outgoing = snapshot.outgoing;
  const perspectivePx = preset.perspectivePx ?? 1600;
  const useIncomingRevealStage = outgoing !== null && isIncomingRevealSplitKind(outgoing.kind);

  return (
    <div
      data-transition-id={preset.id}
      data-transition-mode="split-panels"
      data-split-kind={kind}
      data-axis-direction={ctx.axisDirection}
      data-playback-rate={ctx.playbackRate}
      style={{
        perspective: `${perspectivePx}px`,
        transformStyle: 'preserve-3d',
        backgroundColor: '#07090F',
      }}
      className={`relative w-full h-full overflow-hidden ${className}`}
    >
      {useIncomingRevealStage && outgoing ? (
        <>
          {outgoing.kind === 'iris-aperture' && (
            <SlideIrisApertureOverlay
              key={`iris-${outgoing.runId}`}
              outgoing={outgoing}
              incomingNode={children}
            />
          )}
          {outgoing.kind === 'glass-prism-refract' && (
            <SlideGlassPrismOverlay
              key={`glass-prism-${outgoing.runId}`}
              outgoing={outgoing}
              incomingNode={children}
            />
          )}
          {outgoing.kind === 'liquid-ink-bloom' && (
            <SlideLiquidInkBloomOverlay
              key={`ink-bloom-${outgoing.runId}`}
              outgoing={outgoing}
              incomingNode={children}
            />
          )}
          {outgoing.kind === 'kinetic-chromatic-warp' && (
            <SlideChromaticWarpOverlay
              key={`chromatic-warp-${outgoing.runId}`}
              outgoing={outgoing}
              incomingNode={children}
            />
          )}
          {outgoing.kind === 'blueprint-scanline' && (
            <SlideBlueprintScanlineOverlay
              key={`blueprint-scan-${outgoing.runId}`}
              outgoing={outgoing}
              incomingNode={children}
            />
          )}
        </>
      ) : (
        <>
          {/* Incoming live slide behind the splitting panels (or clean settled slide when outgoing is null) */}
          <motion.div
            key={`incoming-${String(slideKey)}-${outgoing?.runId ?? 0}`}
            initial={
              outgoing && outgoing.kind === 'doorway'
                ? {
                    scale: Number((1 - 0.16 * outgoing.ctx.intensity).toFixed(3)),
                    opacity: 0.35,
                  }
                : outgoing && (outgoing.kind === 'drape-curtain' || outgoing.kind === 'origami-fold')
                  ? {
                      scale: Number((1 - 0.06 * outgoing.ctx.intensity).toFixed(3)),
                      opacity: 0.72,
                    }
                  : outgoing && outgoing.kind === 'editorial-slit-shutter'
                    ? {
                        scale: Number((1 + 0.025 * outgoing.ctx.intensity).toFixed(3)),
                        opacity: 0.94,
                      }
                    : false
            }
            animate={{ scale: 1, opacity: 1 }}
            transition={outgoing ? outgoing.ctx.motionTransition : { duration: 0 }}
            data-transition-layer={String(slideKey)}
            className="absolute inset-0 w-full h-full z-10"
          >
            {children}
          </motion.div>

          {/* Outgoing split-panel overlay (unmounts immediately once transition completes) */}
          {outgoing && outgoing.kind === 'doorway' && (
            <DoorwayPanelsOverlay
              key={`doorway-${outgoing.runId}`}
              outgoing={outgoing}
              perspectivePx={perspectivePx}
            />
          )}

          {outgoing && outgoing.kind === 'blinds-louvers' && (
            <BlindsLouversOverlay
              key={`blinds-${outgoing.runId}`}
              outgoing={outgoing}
              perspectivePx={perspectivePx}
            />
          )}

          {outgoing && outgoing.kind === 'page-curl-peel' && (
            <PageCurlOverlay
              key={`page-curl-${outgoing.runId}`}
              outgoing={outgoing}
              perspectivePx={perspectivePx}
            />
          )}

          {outgoing && outgoing.kind === 'drape-curtain' && (
            <DrapeCurtainOverlay
              key={`drape-curtain-${outgoing.runId}`}
              outgoing={outgoing}
              perspectivePx={perspectivePx}
            />
          )}

          {outgoing && outgoing.kind === 'editorial-slit-shutter' && (
            <SlideEditorialSlitOverlay
              key={`slit-shutter-${outgoing.runId}`}
              outgoing={outgoing}
            />
          )}

          {outgoing && outgoing.kind === 'origami-fold' && (
            <SlideOrigamiFoldOverlay
              key={`origami-${outgoing.runId}`}
              outgoing={outgoing}
              perspectivePx={perspectivePx}
            />
          )}
        </>
      )}
    </div>
  );
}

function DoorwayPanelsOverlay({
  outgoing,
  perspectivePx,
}: {
  outgoing: OutgoingSnapshot;
  perspectivePx: number;
}) {
  const { ctx, node } = outgoing;
  const verticalSplit = ctx.axisDirection === 'up' || ctx.axisDirection === 'down';
  const openAngle = Math.min(86, Math.round(78 * ctx.intensity));
  const doorTransition = {
    duration: ctx.durationSec,
    ease: [0.36, 0.06, 0.22, 1] as [number, number, number, number],
  };

  if (verticalSplit) {
    const halfH = PANEL_STAGE_HEIGHT / 2;
    return (
      <div
        aria-hidden="true"
        data-transition-layer={`outgoing-doorway-${outgoing.runId}`}
        style={{ perspective: `${perspectivePx}px` }}
        className="pointer-events-none select-none absolute inset-0 z-20"
      >
        {/* Top hinged door swinging inward */}
        <motion.div
          initial={{ rotateX: 0, opacity: 1 }}
          animate={{ rotateX: -openAngle, opacity: 1 }}
          transition={doorTransition}
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: PANEL_STAGE_WIDTH,
            height: halfH,
            overflow: 'hidden',
            transformOrigin: '50% 0%',
            backfaceVisibility: 'hidden',
          }}
        >
          <div style={{ width: PANEL_STAGE_WIDTH, height: PANEL_STAGE_HEIGHT }}>{node}</div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.54 }}
            transition={doorTransition}
            className="absolute inset-0 bg-[#05070B]"
          />
          <div className="absolute inset-x-0 bottom-0 h-[2px] bg-white/35" />
        </motion.div>

        {/* Bottom hinged door swinging inward */}
        <motion.div
          initial={{ rotateX: 0, opacity: 1 }}
          animate={{ rotateX: openAngle, opacity: 1 }}
          transition={doorTransition}
          style={{
            position: 'absolute',
            left: 0,
            top: halfH,
            width: PANEL_STAGE_WIDTH,
            height: halfH,
            overflow: 'hidden',
            transformOrigin: '50% 100%',
            backfaceVisibility: 'hidden',
          }}
        >
          <div
            style={{
              width: PANEL_STAGE_WIDTH,
              height: PANEL_STAGE_HEIGHT,
              transform: `translateY(-${halfH}px)`,
            }}
          >
            {node}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.54 }}
            transition={doorTransition}
            className="absolute inset-0 bg-[#05070B]"
          />
          <div className="absolute inset-x-0 top-0 h-[2px] bg-white/35" />
        </motion.div>
      </div>
    );
  }

  const halfW = PANEL_STAGE_WIDTH / 2;
  return (
    <div
      aria-hidden="true"
      data-transition-layer={`outgoing-doorway-${outgoing.runId}`}
      style={{ perspective: `${perspectivePx}px` }}
      className="pointer-events-none select-none absolute inset-0 z-20"
    >
      {/* Left hinged door swinging inward into the room */}
      <motion.div
        initial={{ rotateY: 0, opacity: 1 }}
        animate={{ rotateY: openAngle, opacity: 1 }}
        transition={doorTransition}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: halfW,
          height: PANEL_STAGE_HEIGHT,
          overflow: 'hidden',
          transformOrigin: '0% 50%',
          backfaceVisibility: 'hidden',
        }}
      >
        <div style={{ width: PANEL_STAGE_WIDTH, height: PANEL_STAGE_HEIGHT }}>{node}</div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.54 }}
          transition={doorTransition}
          className="absolute inset-0 bg-[#05070B]"
        />
        <div className="absolute inset-y-0 right-0 w-[2px] bg-white/35" />
      </motion.div>

      {/* Right hinged door swinging inward into the room */}
      <motion.div
        initial={{ rotateY: 0, opacity: 1 }}
        animate={{ rotateY: -openAngle, opacity: 1 }}
        transition={doorTransition}
        style={{
          position: 'absolute',
          left: halfW,
          top: 0,
          width: halfW,
          height: PANEL_STAGE_HEIGHT,
          overflow: 'hidden',
          transformOrigin: '100% 50%',
          backfaceVisibility: 'hidden',
        }}
      >
        <div
          style={{
            width: PANEL_STAGE_WIDTH,
            height: PANEL_STAGE_HEIGHT,
            transform: `translateX(-${halfW}px)`,
          }}
        >
          {node}
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.54 }}
          transition={doorTransition}
          className="absolute inset-0 bg-[#05070B]"
        />
        <div className="absolute inset-y-0 left-0 w-[2px] bg-white/35" />
      </motion.div>
    </div>
  );
}

function BlindsLouversOverlay({
  outgoing,
  perspectivePx,
}: {
  outgoing: OutgoingSnapshot;
  perspectivePx: number;
}) {
  const { ctx, node } = outgoing;
  const verticalMotion = ctx.axisDirection === 'up' || ctx.axisDirection === 'down';
  const reverseOrder = ctx.axisDirection === 'right' || ctx.axisDirection === 'down';
  const slatDuration = Math.max(0.22, Number((ctx.durationSec * 0.72).toFixed(4)));
  const staggerStep = Number((0.022 / Math.max(0.2, ctx.playbackRate)).toFixed(4));
  const indices = Array.from({ length: BLINDS_SLAT_COUNT }, (_, idx) => idx);

  if (verticalMotion) {
    const slatH = PANEL_STAGE_HEIGHT / BLINDS_SLAT_COUNT;
    return (
      <div
        aria-hidden="true"
        data-transition-layer={`outgoing-blinds-${outgoing.runId}`}
        style={{ perspective: `${perspectivePx}px` }}
        className="pointer-events-none select-none absolute inset-0 z-20"
      >
        {indices.map((i) => {
          const orderIdx = reverseOrder ? BLINDS_SLAT_COUNT - 1 - i : i;
          const delay = Number((orderIdx * staggerStep).toFixed(4));
          return (
            <motion.div
              key={i}
              initial={{ rotateX: 0, opacity: 1 }}
              animate={{ rotateX: reverseOrder ? -92 : 92, opacity: 0 }}
              transition={{
                duration: slatDuration,
                delay,
                ease: [0.32, 0.08, 0.24, 1],
              }}
              style={{
                position: 'absolute',
                left: 0,
                top: i * slatH,
                width: PANEL_STAGE_WIDTH,
                height: slatH + 0.5,
                overflow: 'hidden',
                transformOrigin: '50% 50%',
                backfaceVisibility: 'hidden',
              }}
            >
              <div
                style={{
                  width: PANEL_STAGE_WIDTH,
                  height: PANEL_STAGE_HEIGHT,
                  transform: `translateY(-${i * slatH}px)`,
                }}
              >
                {node}
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.45 }}
                transition={{ duration: slatDuration, delay, ease: [0.32, 0.08, 0.24, 1] }}
                className="absolute inset-0 bg-[#05070B]"
              />
            </motion.div>
          );
        })}
      </div>
    );
  }

  const slatW = PANEL_STAGE_WIDTH / BLINDS_SLAT_COUNT;
  return (
    <div
      aria-hidden="true"
      data-transition-layer={`outgoing-blinds-${outgoing.runId}`}
      style={{ perspective: `${perspectivePx}px` }}
      className="pointer-events-none select-none absolute inset-0 z-20"
    >
      {indices.map((i) => {
        const orderIdx = reverseOrder ? BLINDS_SLAT_COUNT - 1 - i : i;
        const delay = Number((orderIdx * staggerStep).toFixed(4));
        return (
          <motion.div
            key={i}
            initial={{ rotateY: 0, opacity: 1 }}
            animate={{ rotateY: reverseOrder ? -92 : 92, opacity: 0 }}
            transition={{
              duration: slatDuration,
              delay,
              ease: [0.32, 0.08, 0.24, 1],
            }}
            style={{
              position: 'absolute',
              left: i * slatW,
              top: 0,
              width: slatW + 0.5,
              height: PANEL_STAGE_HEIGHT,
              overflow: 'hidden',
              transformOrigin: '50% 50%',
              backfaceVisibility: 'hidden',
            }}
          >
            <div
              style={{
                width: PANEL_STAGE_WIDTH,
                height: PANEL_STAGE_HEIGHT,
                transform: `translateX(-${i * slatW}px)`,
              }}
            >
              {node}
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              transition={{ duration: slatDuration, delay, ease: [0.32, 0.08, 0.24, 1] }}
              className="absolute inset-0 bg-[#05070B]"
            />
          </motion.div>
        );
      })}
    </div>
  );
}

/**
 * Editorial Page Curl (Keynote Page Flip / PPT Page Curl):
 * Turns the outgoing page around its spine with a specular curved-paper highlight
 * and a dynamic cast shadow sweeping across the newly revealed slide underneath.
 */
function PageCurlOverlay({
  outgoing,
  perspectivePx,
}: {
  outgoing: OutgoingSnapshot;
  perspectivePx: number;
}) {
  const { ctx, node } = outgoing;
  const vertical = ctx.axisDirection === 'up' || ctx.axisDirection === 'down';
  const curlTransition = {
    duration: ctx.durationSec,
    ease: [0.34, 0.06, 0.2, 1] as [number, number, number, number],
  };

  if (vertical) {
    const peelUp = ctx.axisDirection === 'up';
    return (
      <div
        aria-hidden="true"
        data-transition-layer={`outgoing-page-curl-${outgoing.runId}`}
        style={{ perspective: `${perspectivePx}px` }}
        className="pointer-events-none select-none absolute inset-0 z-20"
      >
        {/* Sweeping shadow cast onto the newly revealed page below */}
        <motion.div
          initial={{ y: peelUp ? '100%' : '-100%', opacity: 0.55 }}
          animate={{ y: peelUp ? '-25%' : '25%', opacity: 0 }}
          transition={curlTransition}
          style={{
            background: peelUp
              ? 'linear-gradient(to top, rgba(5,7,11,0.48) 0%, rgba(5,7,11,0.16) 35%, transparent 100%)'
              : 'linear-gradient(to bottom, rgba(5,7,11,0.48) 0%, rgba(5,7,11,0.16) 35%, transparent 100%)',
          }}
          className="absolute inset-0"
        />

        {/* Turning page leaf hinged on top/bottom spine */}
        <motion.div
          initial={{ rotateX: 0, skewX: 0 }}
          animate={{ rotateX: peelUp ? 102 : -102, skewX: peelUp ? -2.5 : 2.5 }}
          transition={curlTransition}
          style={{
            position: 'absolute',
            inset: 0,
            transformOrigin: peelUp ? '50% 0%' : '50% 100%',
            backfaceVisibility: 'hidden',
            boxShadow: '0 28px 60px rgba(0, 0, 0, 0.42)',
          }}
        >
          <div style={{ width: PANEL_STAGE_WIDTH, height: PANEL_STAGE_HEIGHT }}>{node}</div>
          {/* Curved paper specular sheen & bend shadow */}
          <motion.div
            initial={{ opacity: 0, y: peelUp ? '35%' : '-35%' }}
            animate={{ opacity: 0.85, y: peelUp ? '-30%' : '30%' }}
            transition={curlTransition}
            style={{
              background:
                'linear-gradient(to bottom, rgba(0,0,0,0.34) 0%, rgba(255,255,255,0.22) 48%, rgba(0,0,0,0.42) 100%)',
            }}
            className="absolute inset-0"
          />
        </motion.div>
      </div>
    );
  }

  const peelLeft = ctx.axisDirection === 'left';
  return (
    <div
      aria-hidden="true"
      data-transition-layer={`outgoing-page-curl-${outgoing.runId}`}
      style={{ perspective: `${perspectivePx}px` }}
      className="pointer-events-none select-none absolute inset-0 z-20"
    >
      {/* Sweeping cast shadow gliding across the revealed incoming page */}
      <motion.div
        initial={{ x: peelLeft ? '100%' : '-100%', opacity: 0.58 }}
        animate={{ x: peelLeft ? '-28%' : '28%', opacity: 0 }}
        transition={curlTransition}
        style={{
          background: peelLeft
            ? 'linear-gradient(to left, rgba(5,7,11,0.52) 0%, rgba(5,7,11,0.18) 38%, transparent 100%)'
            : 'linear-gradient(to right, rgba(5,7,11,0.52) 0%, rgba(5,7,11,0.18) 38%, transparent 100%)',
        }}
        className="absolute inset-0"
      />

      {/* Physical book page rotating around the left/right spine */}
      <motion.div
        initial={{ rotateY: 0, skewY: 0 }}
        animate={{ rotateY: peelLeft ? -104 : 104, skewY: peelLeft ? -2.2 : 2.2 }}
        transition={curlTransition}
        style={{
          position: 'absolute',
          inset: 0,
          transformOrigin: peelLeft ? '0% 50%' : '100% 50%',
          backfaceVisibility: 'hidden',
          boxShadow: peelLeft
            ? '28px 0 64px -8px rgba(0, 0, 0, 0.45)'
            : '-28px 0 64px -8px rgba(0, 0, 0, 0.45)',
        }}
      >
        <div style={{ width: PANEL_STAGE_WIDTH, height: PANEL_STAGE_HEIGHT }}>{node}</div>
        {/* Specular highlight ribbon & spine shading simulating paper curvature */}
        <motion.div
          initial={{ opacity: 0, x: peelLeft ? '28%' : '-28%' }}
          animate={{ opacity: 0.9, x: peelLeft ? '-24%' : '24%' }}
          transition={curlTransition}
          style={{
            background: peelLeft
              ? 'linear-gradient(to right, rgba(5,7,11,0.34) 0%, rgba(255,255,255,0.22) 44%, rgba(5,7,11,0.44) 84%, rgba(255,255,255,0.16) 100%)'
              : 'linear-gradient(to left, rgba(5,7,11,0.34) 0%, rgba(255,255,255,0.22) 44%, rgba(5,7,11,0.44) 84%, rgba(255,255,255,0.16) 100%)',
          }}
          className="absolute inset-0"
        />
        {/* Crisp paper edge rim */}
        <div
          className={`absolute inset-y-0 w-[2px] bg-white/55 ${peelLeft ? 'right-0' : 'left-0'}`}
        />
      </motion.div>
    </div>
  );
}

/**
 * Theatrical Curtains (PowerPoint Curtains elevated):
 * Parts the outgoing slide into two pleated stage curtains compressing smoothly
 * toward the wings with realistic vertical fabric folds and 3D depth perspective.
 */
function DrapeCurtainOverlay({
  outgoing,
  perspectivePx,
}: {
  outgoing: OutgoingSnapshot;
  perspectivePx: number;
}) {
  const { ctx, node } = outgoing;
  const halfW = PANEL_STAGE_WIDTH / 2;
  const drapeTransition = {
    duration: ctx.durationSec,
    ease: [0.42, 0.04, 0.22, 1] as [number, number, number, number],
  };

  const pleatTexture =
    'repeating-linear-gradient(90deg, rgba(0,0,0,0.46) 0px, rgba(255,255,255,0.14) 24px, rgba(0,0,0,0.34) 56px, rgba(255,255,255,0.12) 84px, rgba(0,0,0,0.48) 112px)';

  return (
    <div
      aria-hidden="true"
      data-transition-layer={`outgoing-drape-${outgoing.runId}`}
      style={{ perspective: `${perspectivePx}px` }}
      className="pointer-events-none select-none absolute inset-0 z-20"
    >
      {/* Left theatrical curtain wing */}
      <motion.div
        initial={{ x: '0%', scaleX: 1, rotateY: 0, skewY: 0 }}
        animate={{ x: '-96%', scaleX: 0.22, rotateY: 28, skewY: 3 }}
        transition={drapeTransition}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: halfW,
          height: PANEL_STAGE_HEIGHT,
          overflow: 'hidden',
          transformOrigin: '0% 50%',
          backfaceVisibility: 'hidden',
          boxShadow: '26px 0 56px rgba(0, 0, 0, 0.55)',
        }}
      >
        <div style={{ width: PANEL_STAGE_WIDTH, height: PANEL_STAGE_HEIGHT }}>{node}</div>
        <motion.div
          initial={{ opacity: 0.08 }}
          animate={{ opacity: 0.85 }}
          transition={drapeTransition}
          style={{ backgroundImage: pleatTexture }}
          className="absolute inset-0"
        />
        <div className="absolute inset-y-0 right-0 w-[3px] bg-gradient-to-b from-amber-100/40 via-white/30 to-amber-100/40" />
      </motion.div>

      {/* Right theatrical curtain wing */}
      <motion.div
        initial={{ x: '0%', scaleX: 1, rotateY: 0, skewY: 0 }}
        animate={{ x: '96%', scaleX: 0.22, rotateY: -28, skewY: -3 }}
        transition={drapeTransition}
        style={{
          position: 'absolute',
          left: halfW,
          top: 0,
          width: halfW,
          height: PANEL_STAGE_HEIGHT,
          overflow: 'hidden',
          transformOrigin: '100% 50%',
          backfaceVisibility: 'hidden',
          boxShadow: '-26px 0 56px rgba(0, 0, 0, 0.55)',
        }}
      >
        <div
          style={{
            width: PANEL_STAGE_WIDTH,
            height: PANEL_STAGE_HEIGHT,
            transform: `translateX(-${halfW}px)`,
          }}
        >
          {node}
        </div>
        <motion.div
          initial={{ opacity: 0.08 }}
          animate={{ opacity: 0.85 }}
          transition={drapeTransition}
          style={{ backgroundImage: pleatTexture }}
          className="absolute inset-0"
        />
        <div className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-amber-100/40 via-white/30 to-amber-100/40" />
      </motion.div>
    </div>
  );
}

