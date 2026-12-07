import React from 'react';
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';
import {STAGE_Z_LAYERS} from '../../stage/StageLayout';
import {useVideoTheme} from '../../runtime/ThemeContext';
import {toRgba} from '../../kernel/colorUtils';
import {
  BaseEffectProps,
  useMotionProgress,
} from '../../timeline/useMotionProgress';

export interface AtmosphericVignetteProps extends BaseEffectProps {
  /** Focal clear center [x%, y%] allowing asymmetrical framing around SplitFrame subjects (default [50, 50]). */
  focusCenter?: [number, number];
  /** Inner clear radius percentage before peripheral vignette falloff starts (default 42). */
  innerRadiusPct?: number;
  /** Outer radius percentage where full vignette color is reached (default 98). */
  outerRadiusPct?: number;
  /** Edge vignette color (defaults to theme.effects.vignetteColor). */
  color?: string;
  /** Optional subtle ambient corner studio glow color. */
  cornerGlowColor?: string;
  /** Position [x%, y%] of optional corner studio glow (default [14, 14]). */
  cornerGlowPosition?: [number, number];
  /** Stacking z-index (defaults to STAGE_Z_LAYERS.atmosphere). */
  zIndex?: number;
}

export const AtmosphericVignette: React.FC<AtmosphericVignetteProps> = ({
  focusCenter = [50, 50],
  innerRadiusPct = 42,
  outerRadiusPct = 98,
  color,
  cornerGlowColor,
  cornerGlowPosition = [14, 14],
  zIndex = STAGE_Z_LAYERS.atmosphere,
  delayFrames = 0,
  delaySec,
  durationFrames = 0,
  durationSec,
  intensity = 1,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const theme = useVideoTheme();
  const capabilities = useRenderCapabilities();
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;

  const {progress} = useMotionProgress({
    delayFrames,
    delaySec,
    durationFrames: durationSec !== undefined ? undefined : durationFrames,
    durationSec,
    easing: 'editorialOut',
    staticBehavior: resolvedStaticBehavior,
    disabled,
  });

  if (disabled) {
    return null;
  }

  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  if (clampedIntensity <= 0.002) {
    return null;
  }

  const baseColor = color ?? theme.effects.vignetteColor;
  const transparentEdge = toRgba(baseColor, 0);
  const safeInner = Math.max(0, Math.min(90, innerRadiusPct));
  const safeOuter = Math.max(safeInner + 5, Math.min(140, outerRadiusPct));
  const midStop = safeInner + (safeOuter - safeInner) * 0.55;
  const midTint = toRgba(baseColor, 0.42);

  const [fx, fy] = focusCenter;
  const vignetteGradient = `radial-gradient(ellipse at ${fx}% ${fy}%, ${transparentEdge} ${safeInner}%, ${midTint} ${midStop.toFixed(1)}%, ${baseColor} ${safeOuter}%)`;

  const layers: string[] = [vignetteGradient];
  if (cornerGlowColor) {
    const [gx, gy] = cornerGlowPosition;
    layers.unshift(
      `radial-gradient(circle at ${gx}% ${gy}%, ${toRgba(cornerGlowColor, 0.22)} 0%, ${toRgba(cornerGlowColor, 0)} 56%)`
    );
  }

  return (
    <div
      aria-hidden="true"
      data-atmospheric-vignette="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex,
        opacity: Math.max(0, Math.min(1, progress * clampedIntensity)),
        background: layers.join(', '),
        ...style,
      }}
    />
  );
};
