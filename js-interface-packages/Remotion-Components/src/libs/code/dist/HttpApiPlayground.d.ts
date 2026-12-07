import React from 'react';
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
export interface HttpHeaderEntry {
    key: string;
    value: string;
}
export interface HttpApiPlaygroundProps {
    title?: string;
    method?: HttpMethod;
    url: string;
    queryBadge?: string;
    requestHeaders?: HttpHeaderEntry[];
    requestBody?: unknown;
    statusCode?: number;
    statusText?: string;
    latencyMs?: number;
    responseHeaders?: HttpHeaderEntry[];
    responseBody?: unknown;
    highlightResponseLines?: number[];
    layout?: 'split' | 'stacked';
    delayFrames?: number;
    responseDelayFrames?: number;
    width?: number | string;
    fontSize?: number;
    lineHeight?: number;
    accentColor?: string;
    style?: React.CSSProperties;
}
export declare const HttpApiPlayground: React.FC<HttpApiPlaygroundProps>;
