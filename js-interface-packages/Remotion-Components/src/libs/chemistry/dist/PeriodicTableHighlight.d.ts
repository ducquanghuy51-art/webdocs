import React from 'react';
export interface PeriodicHighlightEntry {
    z: number;
    color?: string;
    badge?: string;
}
export interface PeriodicTableHighlightProps {
    mode?: 'compact' | 'full';
    highlightElements?: PeriodicHighlightEntry[];
    zoomAtomicNumber?: number;
    trendOverlay?: 'radius' | 'electronegativity' | 'metallic' | 'none';
    delayFrames?: number;
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const PeriodicTableHighlight: React.FC<PeriodicTableHighlightProps>;
