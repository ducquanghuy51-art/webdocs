import React from 'react';
export interface SpringOscillatorProps {
    anchor: [number, number];
    restLength: number;
    amplitude: number;
    omega: number;
    phase?: number;
    coils?: number;
    coilRadius?: number;
    direction?: 'horizontal' | 'vertical';
    /** Custom orientation angle in degrees (0 = +x right, -90 = downward vertical, 30 = incline up) */
    angleDeg?: number;
    /** Natural static elongation Δl_0 (meters) so l_0 mark can be shown separately from equilibrium */
    equilibriumOffset?: number;
    showVectors?: boolean;
    massSize?: number;
    massLabel?: string;
    color?: string;
    delayFrames?: number;
}
export declare const SpringOscillator: React.FC<SpringOscillatorProps>;
