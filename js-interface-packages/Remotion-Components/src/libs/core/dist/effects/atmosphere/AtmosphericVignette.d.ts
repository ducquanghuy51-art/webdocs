import React from 'react';
import { BaseEffectProps } from '../../timeline/useMotionProgress';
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
export declare const AtmosphericVignette: React.FC<AtmosphericVignetteProps>;
