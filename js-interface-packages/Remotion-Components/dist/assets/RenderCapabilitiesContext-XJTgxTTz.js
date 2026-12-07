var e=`import React, {createContext, useContext, useMemo} from 'react';\r
import {useSafeVideoConfig} from '../timeline/TimelineContext';\r
import type {EffectQuality, StaticBehavior} from '../timeline/useMotionProgress';\r
\r
export type RenderEnvironment = 'remotion' | 'player' | 'static';\r
\r
export interface RenderCapabilitiesContextValue {\r
  quality: EffectQuality;\r
  reducedMotion: boolean;\r
  staticBehavior: StaticBehavior;\r
  environment: RenderEnvironment;\r
}\r
\r
interface StoredCapabilities {\r
  quality: EffectQuality;\r
  reducedMotion: boolean;\r
  staticBehavior: StaticBehavior;\r
  environment?: RenderEnvironment;\r
}\r
\r
export interface RenderCapabilitiesProviderProps {\r
  children: React.ReactNode;\r
  quality?: EffectQuality;\r
  reducedMotion?: boolean;\r
  staticBehavior?: StaticBehavior;\r
  environment?: RenderEnvironment;\r
}\r
\r
const RenderCapabilitiesContext = createContext<StoredCapabilities | null>(null);\r
\r
export const RenderCapabilitiesProvider: React.FC<\r
  RenderCapabilitiesProviderProps\r
> = ({children, quality, reducedMotion, staticBehavior, environment}) => {\r
  const parent = useContext(RenderCapabilitiesContext);\r
\r
  const value = useMemo<StoredCapabilities>(\r
    () => ({\r
      quality: quality ?? parent?.quality ?? 'balanced',\r
      reducedMotion: reducedMotion ?? parent?.reducedMotion ?? false,\r
      staticBehavior: staticBehavior ?? parent?.staticBehavior ?? 'final',\r
      environment: environment ?? parent?.environment,\r
    }),\r
    [parent, quality, reducedMotion, staticBehavior, environment]\r
  );\r
\r
  return (\r
    <RenderCapabilitiesContext.Provider value={value}>\r
      {children}\r
    </RenderCapabilitiesContext.Provider>\r
  );\r
};\r
\r
export function useRenderCapabilities(): RenderCapabilitiesContextValue {\r
  const ctx = useContext(RenderCapabilitiesContext);\r
  const {isStatic} = useSafeVideoConfig();\r
  const detectedEnv: RenderEnvironment = isStatic ? 'static' : 'remotion';\r
\r
  if (!ctx) {\r
    return {\r
      quality: 'balanced',\r
      reducedMotion: false,\r
      staticBehavior: 'final',\r
      environment: detectedEnv,\r
    };\r
  }\r
\r
  return {\r
    quality: ctx.quality,\r
    reducedMotion: ctx.reducedMotion,\r
    staticBehavior: ctx.staticBehavior,\r
    environment: ctx.environment ?? detectedEnv,\r
  };\r
}\r
`;export{e as default};