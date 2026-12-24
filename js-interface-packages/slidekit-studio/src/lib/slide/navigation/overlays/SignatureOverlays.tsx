'use client';

import { useId, type ReactNode } from 'react';
import { motion } from 'motion/react';
import type { ResolvedTransitionContext, SplitPanelKind } from '../../../core/transitions/types';

export const SIGNATURE_STAGE_WIDTH = 1280;
export const SIGNATURE_STAGE_HEIGHT = 720;
export const EDITORIAL_SLIT_COUNT = 5;

export interface SignatureOutgoingSnapshot {
  runId: number;
  kind: SplitPanelKind;
  node: ReactNode;
  ctx: ResolvedTransitionContext;
}

/**
 * Kinds where the incoming slide is revealed ON TOP of the outgoing slide
 * (with optical, glass, laser, ink-bloom, or chromatic overlays).
 * All other split-panel kinds split/animate the outgoing slide away over the incoming slide.
 */
export function isIncomingRevealSplitKind(kind: SplitPanelKind): boolean {
  return (
    kind === 'iris-aperture' ||
    kind === 'glass-prism-refract' ||
    kind === 'liquid-ink-bloom' ||
    kind === 'kinetic-chromatic-warp' ||
    kind === 'blueprint-scanline'
  );
}

/**
 * 1. Cinema Iris Aperture (Leica Optical Lens):
 * Circular `clip-path` aperture opening synchronously with a luminous precision optical ring.
 */
export function SlideIrisApertureOverlay({
  outgoing,
  incomingNode,
}: {
  outgoing: SignatureOutgoingSnapshot;
  incomingNode: ReactNode;
}) {
  const { ctx, node: outgoingNode } = outgoing;
  const originMap = {
    left: { cx: '50%', cy: '50%', px: 640, py: 360 },
    right: { cx: '50%', cy: '50%', px: 640, py: 360 },
    up: { cx: '50%', cy: '76%', px: 640, py: 547 },
    down: { cx: '50%', cy: '24%', px: 640, py: 173 },
  }[ctx.axisDirection];

  const irisTransition = {
    duration: ctx.durationSec,
    ease: [0.22, 0.08, 0.2, 1] as [number, number, number, number],
  };

  return (
    <div
      data-transition-layer={`signature-iris-${outgoing.runId}`}
      className="relative w-full h-full"
    >
      {/* Outgoing slide recedes slightly behind the closing/opening iris */}
      <motion.div
        aria-hidden="true"
        initial={{ scale: 1, opacity: 1 }}
        animate={{ scale: Number((1 - 0.04 * ctx.intensity).toFixed(3)), opacity: 0.85 }}
        transition={irisTransition}
        className="pointer-events-none select-none absolute inset-0 z-10"
      >
        {outgoingNode}
      </motion.div>

      {/* Incoming slide revealed through expanding circular aperture */}
      <motion.div
        initial={{
          clipPath: `circle(0% at ${originMap.cx} ${originMap.cy})`,
          scale: Number((1 + 0.05 * ctx.intensity).toFixed(3)),
        }}
        animate={{
          clipPath: `circle(150% at ${originMap.cx} ${originMap.cy})`,
          scale: 1,
        }}
        transition={irisTransition}
        className="absolute inset-0 z-20"
      >
        {incomingNode}
      </motion.div>

      {/* Luminous Leica aperture ring synchronized with the iris frontier */}
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${SIGNATURE_STAGE_WIDTH} ${SIGNATURE_STAGE_HEIGHT}`}
        className="pointer-events-none select-none absolute inset-0 w-full h-full z-30"
      >
        <motion.circle
          cx={originMap.px}
          cy={originMap.py}
          fill="none"
          stroke={ctx.accentColor}
          strokeWidth={3}
          initial={{ r: 0, opacity: 0.95 }}
          animate={{ r: 1520, opacity: 0 }}
          transition={irisTransition}
        />
        <motion.circle
          cx={originMap.px}
          cy={originMap.py}
          fill="none"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth={1.5}
          initial={{ r: 0, opacity: 0.9 }}
          animate={{ r: 1506, opacity: 0 }}
          transition={irisTransition}
        />
      </svg>
    </div>
  );
}

/**
 * 2. Prismatic Glass Wipe (Apple Liquid Glass):
 * A 14° diagonal frosted-glass prism bar (180px wide, backdrop-filter blur + saturate
 * with iridescent cyan/violet/amber chromatic bevels) sweeps pixel-locked across
 * the diagonal clip-path boundary, revealing the incoming slide cleanly behind it.
 */
export function SlideGlassPrismOverlay({
  outgoing,
  incomingNode,
}: {
  outgoing: SignatureOutgoingSnapshot;
  incomingNode: ReactNode;
}) {
  const { ctx, node: outgoingNode } = outgoing;
  const reverse = ctx.axisDirection === 'right' || ctx.axisDirection === 'down';
  const prismTransition = {
    duration: ctx.durationSec,
    ease: [0.28, 0.08, 0.22, 1] as [number, number, number, number],
  };

  // 14° diagonal geometry on 1280×720: tan(14°) * 720 ≈ 180px = 14% of width.
  // Forward (left): diagonal sweeps from right (top 118%, bottom 104%) to left (top -4%, bottom -18%).
  // Reverse (right): diagonal sweeps from left (top -4%, bottom -18%) to right (top 118%, bottom 104%).
  const clipInitial = reverse
    ? 'polygon(-4% 0%, -4% 0%, -18% 100%, -18% 100%)'
    : 'polygon(118% 0%, 118% 0%, 104% 100%, 104% 100%)';
  const clipAnimate = 'polygon(-4% 0%, 118% 0%, 104% 100%, -18% 100%)';

  const prismStartX = reverse ? -141 : 1421;
  const prismEndX = reverse ? 1421 : -141;
  const blurPx = Math.round(20 * Math.min(1.25, Math.max(0.7, ctx.intensity)));
  const glassWidth = Math.round(180 * Math.min(1.2, Math.max(0.8, ctx.intensity)));

  return (
    <div
      data-transition-layer={`signature-glass-prism-${outgoing.runId}`}
      className="relative w-full h-full"
    >
      {/* Outgoing slide sits calmly underneath */}
      <motion.div
        aria-hidden="true"
        initial={{ scale: 1 }}
        animate={{ scale: 0.985 }}
        transition={prismTransition}
        className="pointer-events-none select-none absolute inset-0 z-10"
      >
        {outgoingNode}
      </motion.div>

      {/* Incoming slide revealed along the exact 14° slanted diagonal */}
      <motion.div
        initial={{ clipPath: clipInitial }}
        animate={{ clipPath: clipAnimate }}
        transition={prismTransition}
        className="absolute inset-0 z-20"
      >
        {incomingNode}
      </motion.div>

      {/* 180px Frosted Optical Liquid Glass Prism Bar riding the exact 14° seam */}
      <motion.div
        aria-hidden="true"
        data-signature-fx="glass-prism-bar"
        initial={{ x: prismStartX, rotate: 14 }}
        animate={{ x: prismEndX, rotate: 14 }}
        transition={prismTransition}
        style={{
          position: 'absolute',
          top: -120,
          left: -glassWidth / 2,
          width: glassWidth,
          height: SIGNATURE_STAGE_HEIGHT + 240,
          backdropFilter: `blur(${blurPx}px) saturate(185%) brightness(1.09)`,
          WebkitBackdropFilter: `blur(${blurPx}px) saturate(185%) brightness(1.09)`,
          background:
            'linear-gradient(90deg, rgba(34,211,238,0.16) 0%, rgba(255,255,255,0.28) 18%, rgba(255,255,255,0.08) 52%, rgba(129,140,248,0.14) 84%, rgba(251,146,60,0.18) 100%)',
          boxShadow:
            '-16px 0 42px rgba(15, 23, 42, 0.24), 16px 0 42px rgba(15, 23, 42, 0.24), inset 1.5px 0 0 rgba(255,255,255,0.72), inset -1.5px 0 0 rgba(255,255,255,0.58)',
        }}
        className="pointer-events-none select-none z-30"
      >
        {/* Prismatic inner specular light core */}
        <div
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.42) 48%, rgba(56,189,248,0.22) 55%, transparent 100%)',
          }}
          className="absolute inset-y-0 left-[26%] w-[36%]"
        />
        {/* Crisp chromatic leading & trailing refraction rims */}
        <div className="absolute inset-y-0 left-0 w-[2.5px] bg-gradient-to-b from-cyan-300/90 via-white/95 to-indigo-300/90" />
        <div className="absolute inset-y-0 right-0 w-[2.5px] bg-gradient-to-b from-amber-200/85 via-white/90 to-fuchsia-300/85" />
      </motion.div>
    </div>
  );
}

/**
 * 3. Editorial Slit Shutter (Swiss Architecture Magazine):
 * 5 architectural columns (or horizontal bands) retract with golden-ratio stagger
 * (`0, 45, 90, 135, 180ms` scaled by playbackRate) separated by 1px Swiss hairlines.
 */
export function SlideEditorialSlitOverlay({
  outgoing,
}: {
  outgoing: SignatureOutgoingSnapshot;
}) {
  const { ctx, node } = outgoing;
  const verticalBands = ctx.axisDirection === 'up' || ctx.axisDirection === 'down';
  const reverse = ctx.axisDirection === 'right' || ctx.axisDirection === 'down';
  const rate = Math.max(0.2, ctx.playbackRate);
  const staggerStep = Number((0.045 / rate).toFixed(4));
  const slitDuration = Math.max(0.26, Number((ctx.durationSec * 0.72).toFixed(4)));
  const slitEase: [number, number, number, number] = [0.22, 1, 0.36, 1];
  const indices = Array.from({ length: EDITORIAL_SLIT_COUNT }, (_, idx) => idx);

  if (verticalBands) {
    const bandH = SIGNATURE_STAGE_HEIGHT / EDITORIAL_SLIT_COUNT;
    return (
      <div
        aria-hidden="true"
        data-transition-layer={`signature-slit-shutter-${outgoing.runId}`}
        className="pointer-events-none select-none absolute inset-0 z-20"
      >
        {indices.map((i) => {
          const order = reverse ? EDITORIAL_SLIT_COUNT - 1 - i : i;
          const delay = Number((order * staggerStep).toFixed(4));
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 0,
                top: i * bandH,
                width: SIGNATURE_STAGE_WIDTH,
                height: bandH + 0.5,
                overflow: 'hidden',
              }}
            >
              <motion.div
                initial={{ x: '0%' }}
                animate={{ x: reverse ? '100%' : '-100%' }}
                transition={{ duration: slitDuration, delay, ease: slitEase }}
                style={{ width: SIGNATURE_STAGE_WIDTH, height: bandH + 0.5 }}
                className="relative"
              >
                <div
                  style={{
                    width: SIGNATURE_STAGE_WIDTH,
                    height: SIGNATURE_STAGE_HEIGHT,
                    transform: `translateY(-${i * bandH}px)`,
                  }}
                >
                  {node}
                </div>
                <div className="absolute inset-x-0 bottom-0 h-px bg-zinc-950/20" />
                <div
                  className={`absolute inset-y-0 w-[2px] bg-white/50 shadow-[0_0_16px_rgba(0,0,0,0.28)] ${
                    reverse ? 'left-0' : 'right-0'
                  }`}
                />
              </motion.div>
            </div>
          );
        })}
      </div>
    );
  }

  const colW = SIGNATURE_STAGE_WIDTH / EDITORIAL_SLIT_COUNT;
  return (
    <div
      aria-hidden="true"
      data-transition-layer={`signature-slit-shutter-${outgoing.runId}`}
      className="pointer-events-none select-none absolute inset-0 z-20"
    >
      {indices.map((i) => {
        const order = reverse ? EDITORIAL_SLIT_COUNT - 1 - i : i;
        const delay = Number((order * staggerStep).toFixed(4));
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: i * colW,
              top: 0,
              width: colW + 0.5,
              height: SIGNATURE_STAGE_HEIGHT,
              overflow: 'hidden',
            }}
          >
            <motion.div
              initial={{ y: '0%' }}
              animate={{ y: reverse ? '100%' : '-100%' }}
              transition={{ duration: slitDuration, delay, ease: slitEase }}
              style={{ width: colW + 0.5, height: SIGNATURE_STAGE_HEIGHT }}
              className="relative"
            >
              <div
                style={{
                  width: SIGNATURE_STAGE_WIDTH,
                  height: SIGNATURE_STAGE_HEIGHT,
                  transform: `translateX(-${i * colW}px)`,
                }}
              >
                {node}
              </div>
              {/* Crisp 1px Swiss architectural hairline separator */}
              <div className="absolute inset-y-0 right-0 w-px bg-zinc-950/20" />
              <div
                className={`absolute inset-x-0 h-[2px] bg-zinc-950/25 shadow-[0_12px_28px_rgba(0,0,0,0.28)] ${
                  reverse ? 'top-0' : 'bottom-0'
                }`}
              />
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

/**
 * 4. Organic Ink Bloom (Sumi-e Ink on Fine Art Paper):
 * Applies SVG `<feTurbulence>` + `<feDisplacementMap>` ONLY to the expanding SVG `<mask>`
 * circle so the boundary blooms organically like watercolor/ink while keeping slide
 * typography razor-sharp. Unmounts the entire SVG filter immediately upon completion.
 */
export function SlideLiquidInkBloomOverlay({
  outgoing,
  incomingNode,
}: {
  outgoing: SignatureOutgoingSnapshot;
  incomingNode: ReactNode;
}) {
  const { ctx, node: outgoingNode } = outgoing;
  const uid = useId().replace(/:/g, '');
  const filterId = `ink-turbulence-${uid}-${outgoing.runId}`;
  const maskId = `ink-mask-${uid}-${outgoing.runId}`;

  const origin = {
    left: { cx: 740, cy: 360 },
    right: { cx: 540, cy: 360 },
    up: { cx: 640, cy: 460 },
    down: { cx: 640, cy: 260 },
  }[ctx.axisDirection];

  const displacementScale = Math.round(62 * ctx.intensity);
  const bloomTransition = {
    duration: ctx.durationSec,
    ease: [0.28, 0.06, 0.22, 1] as [number, number, number, number],
  };

  return (
    <div
      data-transition-layer={`signature-ink-bloom-${outgoing.runId}`}
      className="relative w-full h-full"
    >
      {/* Hidden SVG filter & organic animated mask — unmounts completely when transition ends */}
      <svg
        aria-hidden="true"
        width="0"
        height="0"
        style={{ position: 'absolute', width: 0, height: 0, pointerEvents: 'none' }}
      >
        <defs>
          <filter
            id={filterId}
            x="-25%"
            y="-25%"
            width="150%"
            height="150%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.013 0.017"
              numOctaves="3"
              seed={7 + (outgoing.runId % 5)}
              result="inkNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="inkNoise"
              scale={displacementScale}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          <mask
            id={maskId}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width={SIGNATURE_STAGE_WIDTH}
            height={SIGNATURE_STAGE_HEIGHT}
          >
            <rect width={SIGNATURE_STAGE_WIDTH} height={SIGNATURE_STAGE_HEIGHT} fill="black" />
            <motion.circle
              cx={origin.cx}
              cy={origin.cy}
              fill="white"
              filter={`url(#${filterId})`}
              initial={{ r: 0 }}
              animate={{ r: 1080 }}
              transition={bloomTransition}
            />
          </mask>
        </defs>
      </svg>

      {/* Outgoing slide sits calmly underneath */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-10"
      >
        {outgoingNode}
      </div>

      {/* Incoming slide masked by the organic turbulent ink bloom */}
      <div
        data-signature-fx="ink-bloom-masked-incoming"
        style={{
          mask: `url(#${maskId})`,
          WebkitMask: `url(#${maskId})`,
        }}
        className="absolute inset-0 z-20"
      >
        {incomingNode}
      </div>

      {/* Delicate sumi-e ink pigment halo hugging the organic expanding frontier */}
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${SIGNATURE_STAGE_WIDTH} ${SIGNATURE_STAGE_HEIGHT}`}
        className="pointer-events-none select-none absolute inset-0 w-full h-full z-30"
      >
        <motion.circle
          cx={origin.cx}
          cy={origin.cy}
          fill="none"
          stroke="rgba(15, 23, 42, 0.34)"
          strokeWidth={18}
          filter={`url(#${filterId})`}
          initial={{ r: 0, opacity: 0.85 }}
          animate={{ r: 1080, opacity: 0 }}
          transition={bloomTransition}
        />
      </svg>
    </div>
  );
}

/**
 * 5. Chromatic Velocity Warp (Tech Keynote RGB Split):
 * High-speed directional whip-pan with surgical Cyan/Magenta RGB channel split
 * peaking cleanly at mid-velocity then snapping into razor-sharp convergence.
 */
export function SlideChromaticWarpOverlay({
  outgoing,
  incomingNode,
}: {
  outgoing: SignatureOutgoingSnapshot;
  incomingNode: ReactNode;
}) {
  const { ctx, node: outgoingNode } = outgoing;
  const vertical = ctx.axisDirection === 'up' || ctx.axisDirection === 'down';
  const sign = ctx.axisDirection === 'left' || ctx.axisDirection === 'up' ? 1 : -1;
  const warpTransition = {
    duration: ctx.durationSec,
    ease: [0.26, 0.04, 0.18, 1] as [number, number, number, number],
  };

  const splitPx = Math.round(22 * ctx.intensity);
  const skewDeg = Number((5.5 * ctx.intensity).toFixed(1));

  return (
    <div
      data-transition-layer={`signature-chromatic-warp-${outgoing.runId}`}
      className="relative w-full h-full bg-[#07090F]"
    >
      {/* Outgoing slide whips away with kinetic shear */}
      <motion.div
        aria-hidden="true"
        initial={vertical ? { y: '0%', skewY: 0, opacity: 1 } : { x: '0%', skewX: 0, opacity: 1 }}
        animate={
          vertical
            ? { y: `${-sign * 100}%`, skewY: -sign * skewDeg, opacity: 0.35 }
            : { x: `${-sign * 100}%`, skewX: -sign * skewDeg, opacity: 0.35 }
        }
        transition={warpTransition}
        className="pointer-events-none select-none absolute inset-0 z-10"
      >
        {outgoingNode}
      </motion.div>

      {/* Main incoming slide whips into center with crisp convergence */}
      <motion.div
        initial={
          vertical
            ? { y: `${sign * 100}%`, skewY: sign * skewDeg }
            : { x: `${sign * 100}%`, skewX: sign * skewDeg }
        }
        animate={vertical ? { y: '0%', skewY: 0 } : { x: '0%', skewX: 0 }}
        transition={warpTransition}
        className="absolute inset-0 z-20"
      >
        {incomingNode}
      </motion.div>

      {/* Brief Cyan chromatic channel aberration peaking at mid-velocity */}
      <motion.div
        aria-hidden="true"
        data-signature-fx="chromatic-cyan"
        initial={
          vertical
            ? { y: `${sign * 100}%`, opacity: 0 }
            : { x: `${sign * 100}%`, opacity: 0 }
        }
        animate={
          vertical
            ? {
                y: [`${sign * 100}%`, `${sign * 26}%`, `${-sign * splitPx}px`, '0%'],
                opacity: [0, 0.52, 0.42, 0],
              }
            : {
                x: [`${sign * 100}%`, `${sign * 26}%`, `${-sign * splitPx}px`, '0%'],
                opacity: [0, 0.52, 0.42, 0],
              }
        }
        transition={{ duration: ctx.durationSec, times: [0, 0.35, 0.65, 1], ease: 'easeOut' }}
        style={{
          mixBlendMode: 'screen',
          filter: 'drop-shadow(-10px 0 0 rgba(34, 211, 238, 0.85))',
        }}
        className="pointer-events-none select-none absolute inset-0 z-30"
      >
        <div className="w-full h-full opacity-75">{incomingNode}</div>
        <div className="absolute inset-0 bg-cyan-400/20" />
      </motion.div>

      {/* Brief Magenta chromatic channel aberration on opposite vector */}
      <motion.div
        aria-hidden="true"
        data-signature-fx="chromatic-magenta"
        initial={
          vertical
            ? { y: `${sign * 100}%`, opacity: 0 }
            : { x: `${sign * 100}%`, opacity: 0 }
        }
        animate={
          vertical
            ? {
                y: [`${sign * 100}%`, `${sign * 34}%`, `${sign * splitPx}px`, '0%'],
                opacity: [0, 0.48, 0.38, 0],
              }
            : {
                x: [`${sign * 100}%`, `${sign * 34}%`, `${sign * splitPx}px`, '0%'],
                opacity: [0, 0.48, 0.38, 0],
              }
        }
        transition={{ duration: ctx.durationSec, times: [0, 0.35, 0.65, 1], ease: 'easeOut' }}
        style={{
          mixBlendMode: 'screen',
          filter: 'drop-shadow(10px 0 0 rgba(244, 63, 94, 0.85))',
        }}
        className="pointer-events-none select-none absolute inset-0 z-30"
      >
        <div className="w-full h-full opacity-75">{incomingNode}</div>
        <div className="absolute inset-0 bg-rose-500/20" />
      </motion.div>
    </div>
  );
}

/**
 * 6. Blueprint Laser Scan (CAD Plotter & Engineering Blueprint):
 * A precision incandescent laser beam (`#EA580C` technical orange or custom accentColor)
 * with a directional glow trail and coordinate calibration markers draws the incoming
 * slide directly behind the scanline.
 */
export function SlideBlueprintScanlineOverlay({
  outgoing,
  incomingNode,
}: {
  outgoing: SignatureOutgoingSnapshot;
  incomingNode: ReactNode;
}) {
  const { ctx, node: outgoingNode } = outgoing;
  const laserColor = ctx.accentColor === '#38BDF8' ? '#EA580C' : ctx.accentColor;
  const scanTransition = {
    duration: ctx.durationSec,
    ease: [0.3, 0.08, 0.22, 1] as [number, number, number, number],
  };

  const vertical = ctx.axisDirection === 'up' || ctx.axisDirection === 'down';
  const scanDown = ctx.axisDirection === 'down';
  const scanRight = ctx.axisDirection === 'right';

  const clipInitial = vertical
    ? scanDown
      ? 'inset(0% 0% 100% 0%)'
      : 'inset(100% 0% 0% 0%)'
    : scanRight
      ? 'inset(0% 100% 0% 0%)'
      : 'inset(0% 0% 0% 100%)';

  const trailSize = Math.round(124 * ctx.intensity);

  return (
    <div
      data-transition-layer={`signature-blueprint-scan-${outgoing.runId}`}
      className="relative w-full h-full"
    >
      {/* Outgoing slide remains stationary until overwritten by the laser plotter */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-10"
      >
        {outgoingNode}
      </div>

      {/* Incoming slide progressively plotted directly behind the laser */}
      <motion.div
        initial={{ clipPath: clipInitial }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={scanTransition}
        className="absolute inset-0 z-20"
      >
        {incomingNode}
      </motion.div>

      {/* Precision CAD Laser Beam + luminous trailing tail + ruler crosshairs */}
      {vertical ? (
        <motion.div
          aria-hidden="true"
          data-signature-fx="blueprint-laser-beam"
          initial={{ y: scanDown ? 0 : SIGNATURE_STAGE_HEIGHT }}
          animate={{ y: scanDown ? SIGNATURE_STAGE_HEIGHT : 0 }}
          transition={scanTransition}
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: SIGNATURE_STAGE_WIDTH,
            height: 0,
          }}
          className="pointer-events-none select-none z-30"
        >
          {/* Trailing light plume behind scanline */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              width: '100%',
              height: trailSize,
              top: scanDown ? -trailSize : 0,
              background: scanDown
                ? `linear-gradient(to bottom, transparent 0%, ${laserColor}18 55%, ${laserColor}55 100%)`
                : `linear-gradient(to top, transparent 0%, ${laserColor}18 55%, ${laserColor}55 100%)`,
            }}
          />
          {/* Incandescent laser core filament */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: -2,
              width: '100%',
              height: 4,
              backgroundColor: laserColor,
              boxShadow: `0 0 18px 2px ${laserColor}, 0 0 42px 4px ${laserColor}80`,
            }}
          />
          <div className="absolute left-0 -top-[0.75px] w-full h-[1.5px] bg-white/95" />
          {/* Left/Right CAD calibration ticks */}
          <div
            style={{ borderColor: laserColor }}
            className="absolute left-4 -top-2.5 h-5 w-5 border-l-2 border-t-2 border-b-2 opacity-90"
          />
          <div
            style={{ borderColor: laserColor }}
            className="absolute right-4 -top-2.5 h-5 w-5 border-r-2 border-t-2 border-b-2 opacity-90"
          />
        </motion.div>
      ) : (
        <motion.div
          aria-hidden="true"
          data-signature-fx="blueprint-laser-beam"
          initial={{ x: scanRight ? 0 : SIGNATURE_STAGE_WIDTH }}
          animate={{ x: scanRight ? SIGNATURE_STAGE_WIDTH : 0 }}
          transition={scanTransition}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: 0,
            height: SIGNATURE_STAGE_HEIGHT,
          }}
          className="pointer-events-none select-none z-30"
        >
          {/* Trailing directional light plume */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              height: '100%',
              width: trailSize,
              left: scanRight ? -trailSize : 0,
              background: scanRight
                ? `linear-gradient(to right, transparent 0%, ${laserColor}18 55%, ${laserColor}58 100%)`
                : `linear-gradient(to left, transparent 0%, ${laserColor}18 55%, ${laserColor}58 100%)`,
            }}
          />
          {/* Incandescent CAD laser core filament */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: -2,
              width: 4,
              height: '100%',
              backgroundColor: laserColor,
              boxShadow: `0 0 20px 2px ${laserColor}, 0 0 46px 4px ${laserColor}85`,
            }}
          />
          <div className="absolute top-0 -left-[0.75px] w-[1.5px] h-full bg-white/95" />
          {/* Top & Bottom technical coordinate ticks */}
          <div
            style={{ backgroundColor: laserColor }}
            className="absolute top-3 -left-3 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold text-white tracking-wider shadow-sm"
          >
            SCAN
          </div>
          <div
            style={{ borderColor: laserColor }}
            className="absolute bottom-4 -left-2.5 w-5 h-5 border-b-2 border-l-2 border-r-2 opacity-90"
          />
        </motion.div>
      )}
    </div>
  );
}

/**
 * 7. Origami Accordion (Architectural 4-Panel 3D Paper Fold):
 * Splits the outgoing slide into 4 sculptural accordion pleats that fold into
 * alternating 3D V-creases toward the left & right wings with deep valley shading
 * and crisp paper fold highlights, unveiling the incoming slide cleanly in the center.
 */
export function SlideOrigamiFoldOverlay({
  outgoing,
  perspectivePx,
}: {
  outgoing: SignatureOutgoingSnapshot;
  perspectivePx: number;
}) {
  const { ctx, node } = outgoing;
  const foldTransition = {
    duration: ctx.durationSec,
    ease: [0.36, 0.06, 0.22, 1] as [number, number, number, number],
  };

  const panelW = SIGNATURE_STAGE_WIDTH / 4; // 320px per pleat
  const foldAngle = Math.min(86, Math.round(78 * ctx.intensity));

  // 4 pleats: [0, 1] accordion-collapse to the left edge; [2, 3] accordion-collapse to the right edge
  const pleats = [
    {
      idx: 0,
      left: 0,
      origin: '0% 50%',
      targetX: 0,
      targetRotateY: foldAngle,
      shadeTo: 0.28,
      creaseSide: 'right' as const,
    },
    {
      idx: 1,
      left: panelW,
      origin: '100% 50%',
      targetX: -panelW * 1.48,
      targetRotateY: -foldAngle,
      shadeTo: 0.62,
      creaseSide: 'left' as const,
    },
    {
      idx: 2,
      left: panelW * 2,
      origin: '0% 50%',
      targetX: panelW * 1.48,
      targetRotateY: foldAngle,
      shadeTo: 0.62,
      creaseSide: 'right' as const,
    },
    {
      idx: 3,
      left: panelW * 3,
      origin: '100% 50%',
      targetX: 0,
      targetRotateY: -foldAngle,
      shadeTo: 0.28,
      creaseSide: 'left' as const,
    },
  ];

  return (
    <div
      aria-hidden="true"
      data-transition-layer={`signature-origami-${outgoing.runId}`}
      style={{ perspective: `${perspectivePx}px` }}
      className="pointer-events-none select-none absolute inset-0 z-20"
    >
      {pleats.map((pleat) => (
        <motion.div
          key={pleat.idx}
          initial={{ x: 0, rotateY: 0, opacity: 1 }}
          animate={{ x: pleat.targetX, rotateY: pleat.targetRotateY, opacity: 0.96 }}
          transition={foldTransition}
          style={{
            position: 'absolute',
            left: pleat.left,
            top: 0,
            width: panelW + 0.5,
            height: SIGNATURE_STAGE_HEIGHT,
            overflow: 'hidden',
            transformOrigin: pleat.origin,
            backfaceVisibility: 'hidden',
            boxShadow: '0 20px 44px rgba(5, 7, 11, 0.34)',
          }}
        >
          <div
            style={{
              width: SIGNATURE_STAGE_WIDTH,
              height: SIGNATURE_STAGE_HEIGHT,
              transform: `translateX(-${pleat.left}px)`,
            }}
          >
            {node}
          </div>
          {/* Architectural paper valley shadow */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: pleat.shadeTo }}
            transition={foldTransition}
            style={{
              background:
                pleat.idx === 1 || pleat.idx === 2
                  ? 'linear-gradient(90deg, rgba(5,7,11,0.85) 0%, rgba(5,7,11,0.45) 50%, rgba(5,7,11,0.85) 100%)'
                  : 'linear-gradient(90deg, rgba(255,255,255,0.22) 0%, rgba(5,7,11,0.35) 100%)',
            }}
            className="absolute inset-0"
          />
          {/* Crisp origami fold crease highlight */}
          <div
            className={`absolute inset-y-0 w-[1.5px] bg-white/55 ${
              pleat.creaseSide === 'right' ? 'right-0' : 'left-0'
            }`}
          />
        </motion.div>
      ))}
    </div>
  );
}

