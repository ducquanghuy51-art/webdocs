import React from 'react';
export interface WaveVisualizerProps {
    amplitude: number;
    wavelength: number;
    frequency: number;
    xRange: [number, number];
    yOffset?: number;
    samples?: number;
    showParticles?: boolean;
    particleCount?: number;
    color?: string;
    label?: string;
    delayFrames?: number;
}
export declare const WaveVisualizer: React.FC<WaveVisualizerProps>;
