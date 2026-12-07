import React from 'react';
export interface PhysicsStageProps {
    children?: React.ReactNode;
    width?: number;
    height?: number;
    pixelsPerMeter?: number;
    origin?: [number, number];
    showGrid?: boolean;
    showAxes?: boolean;
    showArrows?: boolean;
    showOriginLabel?: boolean;
    showTicks?: boolean;
    unitScale?: number;
    clipStage?: boolean;
    groundY?: number;
    wallX?: number;
    timeScale?: number;
    xLabel?: string;
    yLabel?: string;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const PhysicsStage: React.FC<PhysicsStageProps>;
