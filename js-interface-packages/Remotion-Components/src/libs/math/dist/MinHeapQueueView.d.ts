import React from 'react';
import { type MotionTimingProps } from '@lib/core';
export interface MinHeapQueueItem {
    id: string;
    label: string;
    priority?: number | string;
    state?: 'active' | 'queued' | 'popped';
}
export interface MinHeapQueueViewProps extends MotionTimingProps {
    /** Queue / Min-Heap / Stack entries. */
    items: MinHeapQueueItem[];
    title?: string;
    mode?: 'min-heap' | 'queue' | 'stack';
    style?: React.CSSProperties;
}
export declare const MinHeapQueueView: React.FC<MinHeapQueueViewProps>;
