import React from 'react';
import { BaseEffectProps } from '../../timeline/useMotionProgress';
export type ConstellationVariant = 'network' | 'flow-streams';
export interface ConstellationBackdropProps extends BaseEffectProps {
    /** Visualization mode ('network' dynamic node-link constellation or 'flow-streams' RK2 curl streamlines). */
    variant?: ConstellationVariant;
    /** Node or streamline count (strictly capped by RenderCapabilities.quality). */
    count?: number;
    /** Proximity threshold in px at 1080p reference for connecting network nodes (default 210). */
    connectRadiusPx?: number;
    /** Attenuates central focal area (0..0.85, default 0.45) to preserve foreground contrast. */
    quietCenter?: number;
    periodFrames?: number;
    periodSec?: number;
    speed?: number;
    nodeColor?: string;
    lineColor?: string;
    accentColor?: string;
    /** Enables subtle traveling pulse highlights along edges or curl streamlines (disabled in 'fast' or reducedMotion). */
    showPulse?: boolean;
    zIndex?: number;
}
export declare const ConstellationBackdrop: React.FC<ConstellationBackdropProps>;
