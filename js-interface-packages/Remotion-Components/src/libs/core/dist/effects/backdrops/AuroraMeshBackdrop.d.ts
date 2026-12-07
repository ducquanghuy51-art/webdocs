import React from 'react';
import { BaseEffectProps } from '../../timeline/useMotionProgress';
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
export declare const AuroraMeshBackdrop: React.FC<AuroraMeshBackdropProps>;
