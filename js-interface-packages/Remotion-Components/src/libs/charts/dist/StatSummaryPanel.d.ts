import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export interface StatSummaryMetricItem {
    label: string;
    symbolLatex?: string;
    value: string | number;
    note?: string;
    tone?: 'default' | 'accent' | 'warning' | 'success';
}
export interface StatSummaryPanelProps extends MotionTimingProps {
    title?: string;
    subtitle?: string;
    metrics: StatSummaryMetricItem[];
    columns?: 2 | 3 | 4;
    staggerFrames?: number;
    style?: React.CSSProperties;
}
export declare const StatSummaryPanel: React.FC<StatSummaryPanelProps>;
