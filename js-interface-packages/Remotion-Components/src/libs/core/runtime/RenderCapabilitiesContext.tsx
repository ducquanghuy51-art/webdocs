import React, {createContext, useContext, useMemo} from 'react';
import {useSafeVideoConfig} from '../timeline/TimelineContext';
import type {EffectQuality, StaticBehavior} from '../timeline/useMotionProgress';

export type RenderEnvironment = 'remotion' | 'player' | 'static';

export interface RenderCapabilitiesContextValue {
  quality: EffectQuality;
  reducedMotion: boolean;
  staticBehavior: StaticBehavior;
  environment: RenderEnvironment;
}

interface StoredCapabilities {
  quality: EffectQuality;
  reducedMotion: boolean;
  staticBehavior: StaticBehavior;
  environment?: RenderEnvironment;
}

export interface RenderCapabilitiesProviderProps {
  children: React.ReactNode;
  quality?: EffectQuality;
  reducedMotion?: boolean;
  staticBehavior?: StaticBehavior;
  environment?: RenderEnvironment;
}

const RenderCapabilitiesContext = createContext<StoredCapabilities | null>(null);

export const RenderCapabilitiesProvider: React.FC<
  RenderCapabilitiesProviderProps
> = ({children, quality, reducedMotion, staticBehavior, environment}) => {
  const parent = useContext(RenderCapabilitiesContext);

  const value = useMemo<StoredCapabilities>(
    () => ({
      quality: quality ?? parent?.quality ?? 'balanced',
      reducedMotion: reducedMotion ?? parent?.reducedMotion ?? false,
      staticBehavior: staticBehavior ?? parent?.staticBehavior ?? 'final',
      environment: environment ?? parent?.environment,
    }),
    [parent, quality, reducedMotion, staticBehavior, environment]
  );

  return (
    <RenderCapabilitiesContext.Provider value={value}>
      {children}
    </RenderCapabilitiesContext.Provider>
  );
};

export function useRenderCapabilities(): RenderCapabilitiesContextValue {
  const ctx = useContext(RenderCapabilitiesContext);
  const {isStatic} = useSafeVideoConfig();
  const detectedEnv: RenderEnvironment = isStatic ? 'static' : 'remotion';

  if (!ctx) {
    return {
      quality: 'balanced',
      reducedMotion: false,
      staticBehavior: 'final',
      environment: detectedEnv,
    };
  }

  return {
    quality: ctx.quality,
    reducedMotion: ctx.reducedMotion,
    staticBehavior: ctx.staticBehavior,
    environment: ctx.environment ?? detectedEnv,
  };
}
