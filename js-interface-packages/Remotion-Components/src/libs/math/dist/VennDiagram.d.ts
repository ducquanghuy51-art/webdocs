import React from 'react';
import { MotionTimingProps } from '@lib/core';
export interface VennSetInput {
    id: string;
    label: string;
    color?: string;
}
export type VennHighlightRegion = 'A' | 'B' | 'C' | 'A_AND_B' | 'A_OR_B' | 'A_MINUS_B' | 'B_MINUS_A' | 'A_AND_B_AND_C' | 'ALL';
export interface VennDiagramProps extends MotionTimingProps {
    sets: VennSetInput[];
    highlightRegion?: VennHighlightRegion;
    regionLabels?: Record<string, string>;
    universeLabel?: string;
    width?: number;
    height?: number;
    style?: React.CSSProperties;
}
export declare const VennDiagram: React.FC<VennDiagramProps>;
