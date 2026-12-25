'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { formatInterpolatedNumber, parseNumericDisplay } from '../../core/motion/physics';
import type { AnimationOverlayKind, ResolvedAnimationContext } from '../../core/animation/types';

export interface AnimationOverlayLayerProps {
  kind: AnimationOverlayKind;
  isActive: boolean;
  isSettled?: boolean;
  ctx: ResolvedAnimationContext;
}

const TRANSIENT_OVERLAYS = new Set<AnimationOverlayKind>([
  'anvil-impact',
  'typewriter-cursor-cad',
  'cipher-decode-reveal',
  'math-term-unfold',
  'liquid-glass-shimmer',
  'magnetic-card-tilt-in',
]);

/**
 * Renders lightweight, GPU-composited accent overlays for specialized Keynote/Signature
 * object animations. Transient sweep/impact overlays automatically unmount once
 * `isSettled === true` to release VRAM and DOM layers cleanly.
 */
export function AnimationOverlayLayer({
  kind,
  isActive,
  isSettled = false,
  ctx,
}: AnimationOverlayLayerProps) {
  if (ctx.printMode || ctx.reducedMotion) {
    return null;
  }

  // Release transient one-shot overlays cleanly after animation settles
  if (isSettled && TRANSIENT_OVERLAYS.has(kind)) {
    return null;
  }

  if (kind === 'anvil-impact') {
    return (
      <motion.span
        aria-hidden="true"
        data-animation-overlay="anvil-impact"
        initial={false}
        animate={
          isActive
            ? {
                opacity: [0, 0, 0.78, 0],
                scaleX: [0.35, 0.45, 1.06, 1.2],
              }
            : { opacity: 0, scaleX: 0.35 }
        }
        transition={{
          duration: Math.max(0.35, ctx.durationSec),
          delay: isActive ? ctx.delaySec : 0,
          times: [0, 0.38, 0.56, 1],
          ease: [0.16, 1, 0.3, 1],
        }}
        className="pointer-events-none absolute -bottom-1.5 left-2 right-2 h-2.5 rounded-full origin-center"
        style={{
          background: `radial-gradient(ellipse at center, ${ctx.accentColor}99 0%, ${ctx.accentColor}26 55%, transparent 78%)`,
        }}
      />
    );
  }

  if (kind === 'highlighter-sweep') {
    const origin = ctx.direction === 'left' ? 'right center' : 'left center';
    return (
      <motion.span
        aria-hidden="true"
        data-animation-overlay="highlighter-sweep"
        initial={false}
        animate={
          isActive
            ? { scaleX: 1, opacity: 1 }
            : { scaleX: 0, opacity: 0 }
        }
        transition={{
          duration: isActive ? ctx.durationSec : Math.min(ctx.durationSec, 0.22),
          delay: isActive ? ctx.delaySec : 0,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          transformOrigin: origin,
          background: `linear-gradient(90deg, ${ctx.accentColor}28 0%, ${ctx.accentColor}3B 75%, ${ctx.accentColor}22 100%)`,
          boxShadow: `inset 0 -2px 0 0 ${ctx.accentColor}AA`,
          zIndex: 0,
        }}
      />
    );
  }

  if (kind === 'border-beam-trace') {
    const beamDuration = Math.max(0.75, ctx.durationSec * 1.35);
    return (
      <motion.span
        aria-hidden="true"
        data-animation-overlay="border-beam-trace"
        initial={false}
        animate={{ opacity: isActive ? 1 : 0 }}
        transition={{
          duration: 0.22,
          delay: isActive ? ctx.delaySec : 0,
        }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden"
        style={{
          padding: '2px',
          WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          zIndex: 20,
        }}
      >
        <motion.span
          className="block absolute -inset-[100%]"
          animate={isActive ? { rotate: [0, 360] } : { rotate: 0 }}
          transition={
            isActive
              ? {
                  duration: beamDuration,
                  delay: ctx.delaySec,
                  ease: 'linear',
                  repeat: ctx.repeat > 0 ? ctx.repeat : Number.POSITIVE_INFINITY,
                }
              : { duration: 0 }
          }
          style={{
            background: `conic-gradient(from 0deg, transparent 0deg, transparent 240deg, ${ctx.accentColor} 325deg, #FFFFFF 348deg, transparent 360deg)`,
          }}
        />
      </motion.span>
    );
  }

  if (kind === 'color-shift-accent') {
    return (
      <motion.span
        aria-hidden="true"
        data-animation-overlay="color-shift-accent"
        initial={false}
        animate={{ opacity: isActive ? 1 : 0 }}
        transition={{
          duration: isActive ? ctx.durationSec : 0.2,
          delay: isActive ? ctx.delaySec : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          backgroundColor: `${ctx.accentColor}16`,
          boxShadow: `inset 0 0 0 2px ${ctx.accentColor}CC`,
          zIndex: 0,
        }}
      />
    );
  }

  if (kind === 'line-draw-stroke') {
    return (
      <svg
        aria-hidden="true"
        data-animation-overlay="line-draw-stroke"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
        style={{ zIndex: 20 }}
      >
        <motion.rect
          x="1"
          y="1"
          width="98"
          height="98"
          rx="4"
          fill="none"
          stroke={ctx.accentColor}
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          initial={false}
          animate={
            isActive
              ? { pathLength: 1, opacity: [0.2, 1, 0.72] }
              : { pathLength: 0, opacity: 0 }
          }
          transition={{
            duration: isActive ? ctx.durationSec : Math.min(ctx.durationSec, 0.24),
            delay: isActive ? ctx.delaySec : 0,
            ease: [0.16, 1, 0.3, 1],
          }}
        />
        {isActive && !isSettled && (
          <motion.rect
            x="1"
            y="1"
            width="98"
            height="98"
            rx="4"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0.08, pathOffset: 0, opacity: 0 }}
            animate={{
              pathLength: 0.08,
              pathOffset: [0, 0.92],
              opacity: [0, 0.95, 0.85, 0],
            }}
            transition={{
              duration: ctx.durationSec,
              delay: ctx.delaySec,
              times: [0, 0.15, 0.85, 1],
              ease: [0.16, 1, 0.3, 1],
            }}
          />
        )}
      </svg>
    );
  }

  if (kind === 'code-line-spotlight') {
    return (
      <motion.span
        aria-hidden="true"
        data-animation-overlay="code-line-spotlight"
        initial={false}
        animate={
          isActive
            ? { opacity: 1, scaleY: 1 }
            : { opacity: 0, scaleY: 0.35 }
        }
        transition={{
          type: 'spring',
          stiffness: 340,
          damping: 30,
          delay: isActive ? ctx.delaySec : 0,
        }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] origin-top"
        style={{
          background: `linear-gradient(90deg, ${ctx.accentColor}26 0%, ${ctx.accentColor}10 68%, transparent 100%)`,
          boxShadow: `inset 3px 0 0 0 ${ctx.accentColor}`,
          zIndex: 0,
        }}
      />
    );
  }

  if (kind === 'typewriter-cursor-cad' || kind === 'cipher-decode-reveal') {
    if (!isActive) return null;
    return (
      <motion.span
        aria-hidden="true"
        data-animation-overlay={kind}
        initial={{ left: '0%', opacity: 0 }}
        animate={{ left: ['0%', '100%'], opacity: [0, 0.95, 0.95, 0] }}
        transition={{
          duration: ctx.durationSec,
          delay: ctx.delaySec,
          times: [0, 0.1, 0.9, 1],
          ease: [0.16, 1, 0.3, 1],
        }}
        className="pointer-events-none absolute top-1 bottom-1 w-[3px] rounded-full"
        style={{
          backgroundColor: ctx.accentColor,
          boxShadow: `0 0 12px 1px ${ctx.accentColor}AA`,
          zIndex: 20,
        }}
      />
    );
  }

  if (kind === 'math-term-unfold') {
    if (!isActive) return null;
    return (
      <span
        aria-hidden="true"
        data-animation-overlay="math-term-unfold"
        className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden"
        style={{ zIndex: 20 }}
      >
        <motion.span
          initial={{ scaleX: 0, opacity: 0.9 }}
          animate={{ scaleX: [0, 1, 1], opacity: [0.9, 0.85, 0] }}
          transition={{
            duration: ctx.durationSec,
            delay: ctx.delaySec,
            times: [0, 0.45, 1],
            ease: [0.16, 1, 0.3, 1],
          }}
          className="block absolute top-0 left-0 right-0 h-[1.5px] origin-left"
          style={{ backgroundColor: ctx.accentColor }}
        />
        <motion.span
          initial={{ x: '-20%', opacity: 0 }}
          animate={{ x: ['-20%', '115%'], opacity: [0, 0.7, 0] }}
          transition={{
            duration: ctx.durationSec,
            delay: ctx.delaySec,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="block absolute inset-y-0 w-16"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${ctx.accentColor}44 50%, transparent 100%)`,
          }}
        />
      </span>
    );
  }

  if (kind === 'liquid-glass-shimmer') {
    if (!isActive) return null;
    return (
      <span
        aria-hidden="true"
        data-animation-overlay="liquid-glass-shimmer"
        className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden"
        style={{ zIndex: 20 }}
      >
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.9, 0] }}
          transition={{
            duration: ctx.durationSec,
            delay: ctx.delaySec,
            times: [0, 0.42, 1],
          }}
          className="block absolute inset-0 rounded-[inherit]"
          style={{
            boxShadow: `inset 0 0 0 1px ${ctx.accentColor}B3`,
          }}
        />
        <motion.span
          initial={{ x: '-120%', opacity: 0 }}
          animate={{ x: ['-120%', '220%'], opacity: [0, 0.85, 0] }}
          transition={{
            duration: ctx.durationSec,
            delay: ctx.delaySec,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="block absolute -inset-y-8 w-1/3"
          style={{
            transform: 'skewX(-18deg)',
            background: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.52) 48%, ${ctx.accentColor}44 65%, transparent 100%)`,
          }}
        />
      </span>
    );
  }

  if (kind === 'blueprint-draft-trace') {
    if (!isActive) return null;
    const corners = [
      'top-0 left-0 -translate-x-1/2 -translate-y-1/2',
      'top-0 right-0 translate-x-1/2 -translate-y-1/2',
      'bottom-0 left-0 -translate-x-1/2 translate-y-1/2',
      'bottom-0 right-0 translate-x-1/2 translate-y-1/2',
    ];
    return (
      <span
        aria-hidden="true"
        data-animation-overlay="blueprint-draft-trace"
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{ zIndex: 20 }}
      >
        {/* Pixel-exact dashed CAD wireframe perimeter (zero aspect-ratio distortion) */}
        <motion.span
          initial={{ clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.95 }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: [0.95, 0.9, 0.55] }}
          transition={{
            duration: ctx.durationSec * 0.65,
            delay: ctx.delaySec,
            times: [0, 0.55, 1],
            ease: [0.16, 1, 0.3, 1],
          }}
          className="block absolute inset-0 rounded-[inherit]"
          style={{
            border: `1.5px dashed ${ctx.accentColor}`,
          }}
        />
        {/* 4 Pixel-exact 1:1 CAD corner registration crosshairs */}
        {corners.map((posClass, idx) => (
          <motion.span
            key={posClass}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 0.9, scale: 1 }}
            transition={{
              duration: 0.24,
              delay: ctx.delaySec + idx * 0.04,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`block absolute ${posClass} w-[9px] h-[9px]`}
          >
            <span
              className="block absolute left-0 right-0 top-1/2 h-[1.5px] -translate-y-1/2"
              style={{ backgroundColor: ctx.accentColor }}
            />
            <span
              className="block absolute top-0 bottom-0 left-1/2 w-[1.5px] -translate-x-1/2"
              style={{ backgroundColor: ctx.accentColor }}
            />
          </motion.span>
        ))}
      </span>
    );
  }

  if (kind === 'ink-brush-underline') {
    return (
      <svg
        aria-hidden="true"
        data-animation-overlay="ink-brush-underline"
        viewBox="0 0 240 16"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-1.5 left-1 right-1 h-3 w-[calc(100%-8px)] overflow-visible"
        style={{ zIndex: 20 }}
      >
        <motion.path
          d="M 4 10 C 48 6, 98 13, 152 8 C 188 5, 214 9, 236 7"
          fill="none"
          stroke={ctx.accentColor}
          strokeWidth="3.2"
          strokeLinecap="round"
          initial={false}
          animate={
            isActive
              ? { pathLength: 1, opacity: 0.92 }
              : { pathLength: 0, opacity: 0 }
          }
          transition={{
            duration: isActive ? ctx.durationSec : 0.2,
            delay: isActive ? ctx.delaySec : 0,
            ease: [0.16, 1, 0.3, 1],
          }}
        />
        <motion.path
          d="M 10 12.5 C 64 9.5, 118 14, 174 10.5 C 204 8.5, 222 10.5, 234 9.5"
          fill="none"
          stroke={ctx.accentColor}
          strokeWidth="1.4"
          strokeLinecap="round"
          initial={false}
          animate={
            isActive
              ? { pathLength: 1, opacity: 0.45 }
              : { pathLength: 0, opacity: 0 }
          }
          transition={{
            duration: isActive ? ctx.durationSec * 1.05 : 0.2,
            delay: isActive ? ctx.delaySec + 0.06 : 0,
            ease: [0.16, 1, 0.3, 1],
          }}
        />
      </svg>
    );
  }

  if (kind === 'magnetic-card-tilt-in') {
    if (!isActive) return null;
    return (
      <motion.span
        aria-hidden="true"
        data-animation-overlay="magnetic-card-tilt-in"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.85, 0] }}
        transition={{
          duration: ctx.durationSec,
          delay: ctx.delaySec,
          times: [0, 0.45, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          boxShadow: `inset 0 1px 0 0 rgba(255,255,255,0.65), inset 0 0 0 1px ${ctx.accentColor}88`,
          zIndex: 20,
        }}
      />
    );
  }

  return null;
}

export interface OdometerRollContentProps {
  isActive: boolean;
  ctx: ResolvedAnimationContext;
  children?: ReactNode;
}

/**
 * Automatically animates numeric text/number children with smooth cubic ease-out
 * and `tabular-nums` width stability for the `number-counter-roll` preset.
 * Passes complex JSX children through untouched.
 */
export function OdometerRollContent({
  isActive,
  ctx,
  children,
}: OdometerRollContentProps) {
  const isPrimitiveNumeric =
    typeof children === 'number' || typeof children === 'string';
  const parsed = isPrimitiveNumeric ? parseNumericDisplay(children) : null;

  const [displayText, setDisplayText] = useState<string | null>(() =>
    parsed ? formatInterpolatedNumber(parsed, 1) : null,
  );

  useEffect(() => {
    if (!parsed) {
      setDisplayText(null);
      return;
    }

    if (ctx.printMode || ctx.reducedMotion || !isActive || ctx.durationSec <= 0) {
      setDisplayText(formatInterpolatedNumber(parsed, 1));
      return;
    }

    let rafId = 0;
    let startTimestamp: number | null = null;
    const durationMs = Math.max(120, ctx.durationSec * 1000);
    const delayMs = Math.max(0, ctx.delaySec * 1000);

    setDisplayText(formatInterpolatedNumber(parsed, 0));

    const tick = (now: number) => {
      if (startTimestamp === null) {
        startTimestamp = now;
      }
      const elapsed = now - startTimestamp;
      if (elapsed < delayMs) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      const progress = Math.min(1, (elapsed - delayMs) / durationMs);
      setDisplayText(formatInterpolatedNumber(parsed, progress));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [
    parsed?.prefix,
    parsed?.value,
    parsed?.decimals,
    parsed?.useGrouping,
    parsed?.suffix,
    isActive,
    ctx.printMode,
    ctx.reducedMotion,
    ctx.durationSec,
    ctx.delaySec,
  ]);

  if (parsed && displayText !== null) {
    return <span className="tabular-nums">{displayText}</span>;
  }

  return <>{children}</>;
}
