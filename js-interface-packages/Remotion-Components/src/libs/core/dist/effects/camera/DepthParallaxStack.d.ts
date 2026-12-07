import React from 'react';
import { EffectQuality } from '../../timeline/useMotionProgress';
import { BaseEffectProps } from '../../timeline/useMotionProgress';
export interface DepthParallaxContextValue {
    perspectivePx: number;
    cameraOffsetX: number;
    cameraOffsetY: number;
    focusZ: number;
    dofBlurMaxPx: number;
    dofScale: number;
    quality: EffectQuality;
    reducedMotion: boolean;
}
export declare const useDepthParallaxContext: () => DepthParallaxContextValue;
export interface DepthParallaxStackProps extends BaseEffectProps {
    children: React.ReactNode;
    /** Focal perspective distance in px (default 1200). */
    perspectivePx?: number;
    /** Manual horizontal camera pan offset in px. */
    cameraOffsetX?: number;
    /** Manual vertical camera pan offset in px. */
    cameraOffsetY?: number;
    /** Optional smooth deterministic ambient drift amplitude along X/Y. */
    driftPx?: {
        x: number;
        y: number;
    };
    /** Ambient drift period in frames. */
    driftPeriodFrames?: number;
    /** Ambient drift period in seconds (default 6s). */
    driftPeriodSec?: number;
    /** Focal plane Z depth in px where blur is 0 (default 0). */
    focusZ?: number;
    /** Maximum optical depth-of-field blur in px (capped to 3px in 'balanced', 0 in 'fast'). */
    dofBlurMaxPx?: number;
    /** Distance scaling constant in px before reaching max DoF blur (default 450). */
    dofScale?: number;
    /** Couples automatically to parent CameraRig pan offset when true (default true). */
    linkCamera?: boolean;
    /** Clips child parallax overflow to stage frame (default true). */
    overflowHidden?: boolean;
    width?: number | string;
    height?: number | string;
}
export declare const DepthParallaxStack: React.FC<DepthParallaxStackProps>;
export interface ParallaxLayerProps {
    children: React.ReactNode;
    /** Depth coordinate in px: negative = background (< 0), 0 = focal plane, positive = foreground (> 0). */
    z: number;
    /** Preserves natural design scale at rest (only translates by f/(f-z) parallax gain). */
    preserveSize?: boolean;
    /** Atmospheric haze fade (0..0.6) gently lowering distant background contrast. */
    atmosphericFade?: number;
    zIndex?: number;
    disableDof?: boolean;
    style?: React.CSSProperties;
}
export declare const ParallaxLayer: React.FC<ParallaxLayerProps>;
