import React from 'react';
import { SpaceProjectionMode } from './Space3DContext';
export interface Space3DCanvasProps {
    children?: React.ReactNode;
    projection?: SpaceProjectionMode;
    cavalierAngleDeg?: number;
    cavalierScale?: number;
    yawDeg?: number;
    pitchDeg?: number;
    focalLength?: number;
    scale?: number;
    origin?: [number, number];
    width?: number;
    height?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const Space3DCanvas: React.FC<Space3DCanvasProps>;
