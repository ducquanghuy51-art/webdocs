import React from 'react';
import type { EffectQuality, StaticBehavior } from '../timeline/useMotionProgress';
export type RenderEnvironment = 'remotion' | 'player' | 'static';
export interface RenderCapabilitiesContextValue {
    quality: EffectQuality;
    reducedMotion: boolean;
    staticBehavior: StaticBehavior;
    environment: RenderEnvironment;
}
export interface RenderCapabilitiesProviderProps {
    children: React.ReactNode;
    quality?: EffectQuality;
    reducedMotion?: boolean;
    staticBehavior?: StaticBehavior;
    environment?: RenderEnvironment;
}
export declare const RenderCapabilitiesProvider: React.FC<RenderCapabilitiesProviderProps>;
export declare function useRenderCapabilities(): RenderCapabilitiesContextValue;
