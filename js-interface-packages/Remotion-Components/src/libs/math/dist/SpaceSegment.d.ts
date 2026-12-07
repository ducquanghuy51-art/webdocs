import React from 'react';
import { MotionTimingProps } from '@lib/core';
import { SpacePointInput } from './Space3DContext';
export interface SpaceSegmentProps extends MotionTimingProps {
    from: SpacePointInput;
    to: SpacePointInput;
    kind?: 'solid' | 'dashed' | 'altitude';
    dashed?: boolean;
    showRightAngle?: boolean;
    rightAngleRef?: SpacePointInput;
    rightAngleSize?: number;
    color?: string;
    strokeWidth?: number;
    label?: string;
}
export declare const SpaceSegment: React.FC<SpaceSegmentProps>;
