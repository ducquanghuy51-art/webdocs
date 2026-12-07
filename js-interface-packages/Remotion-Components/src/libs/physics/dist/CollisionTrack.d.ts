import React from 'react';
export interface CollisionTrackProps {
    collisionType?: 'elastic' | 'inelastic';
    m1?: number;
    m2?: number;
    v1?: number;
    v2?: number;
    x1Initial?: number;
    x2Initial?: number;
    massLabels?: [string, string];
    showMomentumBar?: boolean;
    halo?: boolean;
    delayFrames?: number;
    width?: number;
    height?: number;
    pixelsPerMeter?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const CollisionTrack: React.FC<CollisionTrackProps>;
