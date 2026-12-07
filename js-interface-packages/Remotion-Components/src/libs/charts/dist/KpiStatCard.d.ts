import React from 'react';
export interface KpiStatCardProps {
    label: React.ReactNode;
    value: number;
    prefix?: string;
    suffix?: string;
    decimalPlaces?: number;
    /** Percentage delta (e.g. 12.4 for +12.4%, -4.2 for -4.2%). */
    delta?: number;
    deltaLabel?: string;
    /** Invert positive/negative badge colors when a decrease is favorable (e.g. latency, cost). */
    deltaInvertColor?: boolean;
    /** Optional trend values rendered as an animated inline SVG sparkline. */
    sparkline?: number[];
    targetLabel?: React.ReactNode;
    badge?: React.ReactNode;
    accentColor?: string;
    width?: number | string;
    compact?: boolean;
    delayFrames?: number;
    countDurationFrames?: number;
    ariaLabel?: string;
    style?: React.CSSProperties;
}
export declare const KpiStatCard: React.FC<KpiStatCardProps>;
