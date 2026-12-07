import React from 'react';
import { GeoPointInput } from './GeometryContext';
export interface GeoPointProps {
    at: GeoPointInput;
    label?: string;
    labelAngleDeg?: number;
    labelDistance?: number;
    color?: string;
    radius?: number;
    filled?: boolean;
    delayFrames?: number;
}
export declare const GeoPoint: React.FC<GeoPointProps>;
