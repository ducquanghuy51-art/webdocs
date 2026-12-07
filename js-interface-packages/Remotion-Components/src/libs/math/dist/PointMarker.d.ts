import React from 'react';
import { MotionTimingProps } from '@lib/core';
import { Point2DInput } from './fastcalcTypes';
export type PointLabelPosition = 'top' | 'bottom' | 'left' | 'right' | 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
export interface PointMarkerProps extends MotionTimingProps {
    x?: number;
    y?: number;
    at?: Point2DInput;
    label?: string;
    labelPosition?: PointLabelPosition;
    labelOffset?: number;
    color?: string;
    radius?: number;
    filled?: boolean;
    projectToAxes?: boolean;
    xTickLabel?: string;
    yTickLabel?: string;
}
export declare const PointMarker: React.FC<PointMarkerProps>;
