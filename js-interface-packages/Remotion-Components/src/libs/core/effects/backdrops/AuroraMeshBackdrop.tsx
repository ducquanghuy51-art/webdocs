import React from 'react';
import {random} from 'remotion';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {useDeterministicSeed} from '../../runtime/SeedContext';
import {STAGE_Z_LAYERS} from '../../stage/StageLayout';
import {useVideoTheme} from '../../runtime/ThemeContext';
import {
  resolveTimingFrames,
  useSafeFrame,
  useSafeVideoConfig,
} from '../../timeline/TimelineContext';
import {getRelativeLuminance, toRgba} from '../../kernel/colorUtils';
import {BaseEffectProps} from '../../timeline/useMotionProgress';

export type AuroraMeshVariant = 'orbs' | 'ribbons' | 'spotlight-wash';

export interface AuroraMeshBackdropProps extends BaseEffectProps {
  /** Visual topology ('orbs' isotropic glow, 'ribbons' tilted ellipses, 'spotlight-wash' top studio wash). */
  variant?: AuroraMeshVariant;
  palette?: string[];
  periodFrames?: number;
  periodSec?: number;
  speed?: number;
  baseOpacity?: number;
  /** Attenuates central focal area (0..0.9) so foreground titles and LaTeX remain crisp. */
  quietCenter?: number;
  /** Overall orientation angle in degrees for 'ribbons' variant (default -24). */
  angleDeg?: number;
  zIndex?: number;
}

export const AuroraMeshBackdrop: React.FC<AuroraMeshBackdropProps> = ({
  variant = 'orbs',
  palette,
  periodFrames,
  periodSec,
  speed = 1,
  baseOpacity,
  quietCenter = 0,
  angleDeg = -24,
  zIndex = STAGE_Z_LAYERS.backdrop,
  delayFrames,
  delaySec,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  seed,
  style,
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const resolvedSeed = useDeterministicSeed(seed, 'aurora-mesh');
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
  const resolvedPeriod = resolveTimingFrames({
    frames: periodFrames,
    seconds: periodSec,
    fps,
    fallbackFrames: 240,
  });

  if (disabled) {
    return null;
  }

  if (isStatic && !hasExplicitFrame && resolvedStaticBehavior === 'disabled') {
    return null;
  }

  const colors =
    palette && palette.length > 0
      ? palette
      : theme.effects?.auroraPalette ?? theme.colors.seriesPalette.slice(0, 3);

  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const bgLuminance = getRelativeLuminance(theme.colors.background);
  const defaultAlpha =
    theme.mode === 'dark'
      ? bgLuminance < 0.015
        ? 0.18
        : 0.28
      : bgLuminance > 0.92
        ? 0.12
        : 0.17;
  const resolvedAlpha = (baseOpacity ?? defaultAlpha) * clampedIntensity;

  const freezeDrift =
    (isStatic && !hasExplicitFrame) || capabilities.reducedMotion;
  const effectiveFrame = freezeDrift
    ? resolvedPeriod * 0.25
    : Math.max(0, frame - resolvedDelay) * speed;
  const safePeriod = Math.max(1, resolvedPeriod);
  const theta = (effectiveFrame / safePeriod) * Math.PI * 2;

  const orbCount =
    variant === 'spotlight-wash'
      ? Math.min(2, colors.length)
      : resolvedQuality === 'fast'
        ? 2
        : Math.min(4, Math.max(3, colors.length));

  const orbs = Array.from({length: orbCount}, (_, idx) => {
    const color = colors[idx % colors.length];
    const baseX =
      variant === 'spotlight-wash'
        ? 30 + idx * 40
        : 20 + random(`${resolvedSeed}-bx-${idx}`) * 60;
    const baseY =
      variant === 'spotlight-wash'
        ? 14 + idx * 10
        : 20 + random(`${resolvedSeed}-by-${idx}`) * 60;
    const ampX =
      variant === 'spotlight-wash'
        ? 6 + idx * 4
        : 12 + random(`${resolvedSeed}-ax-${idx}`) * 16;
    const ampY =
      variant === 'spotlight-wash'
        ? 4 + idx * 3
        : 10 + random(`${resolvedSeed}-ay-${idx}`) * 14;
    const phaseX = random(`${resolvedSeed}-px-${idx}`) * Math.PI * 2;
    const phaseY = random(`${resolvedSeed}-py-${idx}`) * Math.PI * 2;
    const freqX = idx % 2 === 0 ? 1 : 2;
    const freqY = idx % 2 === 0 ? 2 : 1;

    const cxPct = baseX + ampX * Math.sin(theta * freqX + phaseX);
    const cyPct = baseY + ampY * Math.cos(theta * freqY + phaseY);
    const pxX = (cxPct / 100) * canvasWidth;
    const pxY = (cyPct / 100) * canvasHeight;

    const widthPct =
      variant === 'ribbons'
        ? 92 + (idx % 2) * 16
        : variant === 'spotlight-wash'
          ? 78
          : 66 + (idx % 3) * 10;
    const heightPct =
      variant === 'ribbons'
        ? 34 + (idx % 3) * 8
        : variant === 'spotlight-wash'
          ? 54
          : widthPct;
    const rot =
      variant === 'ribbons'
        ? angleDeg + (idx % 2 === 0 ? 8 : -10) + Math.sin(theta + idx) * 4
        : 0;

    return {
      key: `aurora-orb-${idx}`,
      pxX,
      pxY,
      widthPct,
      heightPct,
      rot,
      color,
    };
  });

  const safeQuiet = Math.max(0, Math.min(0.9, quietCenter));
  const transparentZero = toRgba(theme.colors.background, 0);

  return (
    <div
      aria-hidden="true"
      data-aurora-variant={variant}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex,
        ...style,
      }}
    >
      {orbs.map((orb) => {
        const c1 = toRgba(orb.color, resolvedAlpha);
        const c2 = toRgba(orb.color, resolvedAlpha * 0.56);
        const c3 = toRgba(orb.color, resolvedAlpha * 0.2);
        const c4 = toRgba(orb.color, 0);
        const shapeTerm =
          variant === 'ribbons' ? 'ellipse 50% 42%' : 'circle';

        return (
          <div
            key={orb.key}
            data-aurora-orb="true"
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: `${orb.widthPct}%`,
              height: `${orb.heightPct}%`,
              transform: `translate3d(${orb.pxX.toFixed(2)}px, ${orb.pxY.toFixed(2)}px, 0) translate3d(-50%, -50%, 0)${
                Math.abs(orb.rot) > 0.05 ? ` rotate(${orb.rot.toFixed(2)}deg)` : ''
              }`,
              background: `radial-gradient(${shapeTerm} at 50% 50%, ${c1} 0%, ${c2} 28%, ${c3} 52%, ${c4} 76%)`,
              mixBlendMode:
                resolvedQuality === 'high' && theme.mode === 'dark'
                  ? 'screen'
                  : 'normal',
              willChange: 'transform',
            }}
          />
        );
      })}
      {safeQuiet > 0.01 && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background: `radial-gradient(ellipse 46% 42% at 50% 50%, ${toRgba(
              theme.colors.background,
              safeQuiet * 0.72
            )} 0%, ${toRgba(theme.colors.background, safeQuiet * 0.28)} 52%, ${transparentZero} 85%)`,
          }}
        />
      )}
    </div>
  );
};
