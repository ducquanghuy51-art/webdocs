import React from 'react';
import { BaseEffectProps, EasingPreset, NonSpringEasingPreset } from '../../timeline/useMotionProgress';
import { type CalloutPlacement, type CalloutRouting } from '../opticsMath';
export type CalloutAnchorMarker = 'dot' | 'ring' | 'arrow' | 'crosshair' | 'none';
export type CalloutBadgeVariant = 'glass' | 'solid' | 'minimal';
export interface LeaderCalloutBaseProps extends BaseEffectProps {
    /** Anchor coordinate on the diagram/chart/code target. */
    anchorX: number;
    anchorY: number;
    /** Optional explicit coordinate for the label landing shelf. Auto-computed from `placement` & `distancePx` if omitted. */
    labelX?: number;
    labelY?: number;
    placement?: CalloutPlacement;
    distancePx?: number;
    routing?: CalloutRouting;
    cornerRadius?: number;
    marker?: CalloutAnchorMarker;
    /** Draws a background-colored stroke halo underneath the leader line for crisp separation over gridlines/curves. */
    halo?: boolean;
    haloWidth?: number;
    color?: string;
    strokeWidth?: number;
    /** Scientific LaTeX expression rendered inside the callout badge via <Latex> / <SvgLatex>. */
    latex?: string;
    title?: string;
    subtitle?: string;
    children?: React.ReactNode;
    /** Fraction [0.2..0.9] of progress dedicated to drawing the leader path before the label settles. */
    lineLeadRatio?: number;
    badgeVariant?: CalloutBadgeVariant;
    easing?: EasingPreset | ((t: number) => number);
    outFrames?: number;
    outSec?: number;
    totalFrames?: number;
    totalSec?: number;
    exit?: 'auto' | 'none';
    exitEasing?: NonSpringEasingPreset | ((t: number) => number);
}
export interface LeaderCalloutProps extends LeaderCalloutBaseProps {
    unit?: 'px' | 'percent';
    width?: number;
    height?: number;
    zIndex?: number;
}
export interface SvgLeaderCalloutProps extends LeaderCalloutBaseProps {
    badgeWidth?: number;
    badgeHeight?: number;
    boundsWidth?: number;
    boundsHeight?: number;
}
export declare const SvgLeaderCallout: React.FC<SvgLeaderCalloutProps>;
export declare const LeaderCallout: React.FC<LeaderCalloutProps>;
export interface LeaderCalloutGroupItem extends Omit<LeaderCalloutBaseProps, 'delayFrames' | 'delaySec'> {
    id: string;
    delayFrames?: number;
    delaySec?: number;
}
export interface LeaderCalloutGroupProps {
    items: LeaderCalloutGroupItem[];
    unit?: 'px' | 'percent';
    width?: number;
    height?: number;
    minGapPx?: number;
    minY?: number;
    maxY?: number;
    delayFrames?: number;
    delaySec?: number;
    staggerFrames?: number;
    staggerSec?: number;
    zIndex?: number;
    style?: React.CSSProperties;
}
export declare const LeaderCalloutGroup: React.FC<LeaderCalloutGroupProps>;
