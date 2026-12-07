var e=`import React from 'react';\r
import {useRenderCapabilities} from '../../runtime/RenderCapabilitiesContext';\r
import {STAGE_Z_LAYERS} from '../../stage/StageLayout';\r
import {useVideoTheme} from '../../runtime/ThemeContext';\r
import {getRelativeLuminance, toRgba} from '../../kernel/colorUtils';\r
import {BaseEffectProps} from '../../timeline/useMotionProgress';\r
import {AtmosphericVignette} from '../atmosphere/AtmosphericVignette';\r
import {AuroraMeshBackdrop} from './AuroraMeshBackdrop';\r
import {BlueprintGridBackdrop} from './BlueprintGridBackdrop';\r
import {ConstellationBackdrop} from './ConstellationBackdrop';\r
import {ContourWaveBackdrop} from './ContourWaveBackdrop';\r
import {DotGridBackdrop} from './DotGridBackdrop';\r
import {FilmGrainOverlay} from '../atmosphere/FilmGrainOverlay';\r
import {ParticleField} from './ParticleField';\r
\r
export type BackdropStagePreset =\r
  | 'studio-aurora'\r
  | 'engineering-blueprint'\r
  | 'academic-notebook'\r
  | 'quantum-mesh'\r
  | 'topographic-zen'\r
  | 'cyber-constellation'\r
  | 'horizon-stage';\r
\r
export type BackdropQuietLevel = 'none' | 'subtle' | 'strong';\r
\r
export interface BackdropStageProps extends BaseEffectProps {\r
  /** Curated STEM multi-layer backdrop composition calibrated for all 4 video themes. */\r
  preset?: BackdropStagePreset;\r
  /** Central figure-ground contrast protection ('none' | 'subtle' | 'strong', default 'subtle'). */\r
  quietCenter?: BackdropQuietLevel;\r
  /** Adds subtle AtmosphericVignette edge framing (default true). */\r
  withVignette?: boolean;\r
  /** Adds micro-texture FilmGrainOverlay matching theme polarity (default true). */\r
  withGrain?: boolean;\r
  /** Focal center [x%, y%] passed to vignette and quiet-zone attenuation (default [50, 50]). */\r
  focusCenter?: [number, number];\r
  /** Optional accent color override across composed backdrop layers. */\r
  accentColor?: string;\r
  zIndex?: number;\r
  children?: React.ReactNode;\r
}\r
\r
const QUIET_STRENGTH_MAP: Record<BackdropQuietLevel, number> = {\r
  none: 0,\r
  subtle: 0.44,\r
  strong: 0.76,\r
};\r
\r
export const BackdropStage: React.FC<BackdropStageProps> = ({\r
  preset = 'studio-aurora',\r
  quietCenter = 'subtle',\r
  withVignette = true,\r
  withGrain = true,\r
  focusCenter = [50, 50],\r
  accentColor,\r
  zIndex = STAGE_Z_LAYERS.backdrop,\r
  delayFrames,\r
  delaySec,\r
  intensity = 1,\r
  quality,\r
  staticBehavior,\r
  disabled = false,\r
  seed,\r
  style,\r
  children,\r
}) => {\r
  const theme = useVideoTheme();\r
  const capabilities = useRenderCapabilities();\r
  const resolvedQuality = quality ?? capabilities.quality;\r
\r
  if (disabled) {\r
    return children ? <>{children}</> : null;\r
  }\r
\r
  const quietStrength = QUIET_STRENGTH_MAP[quietCenter] ?? 0.44;\r
  const clampedIntensity = Math.max(0, Math.min(1, intensity));\r
  const bgLuminance = getRelativeLuminance(theme.colors.background);\r
  const isHighContrastDark = theme.mode === 'dark' && bgLuminance < 0.006;\r
\r
  const customPalette = accentColor\r
    ? [accentColor, ...(theme.effects?.auroraPalette?.slice(1) ?? [theme.colors.accent])]\r
    : undefined;\r
\r
  const sharedTiming: BaseEffectProps = {\r
    delayFrames,\r
    delaySec,\r
    intensity: clampedIntensity,\r
    quality: resolvedQuality,\r
    staticBehavior,\r
    seed,\r
  };\r
\r
  const renderPresetLayers = (): React.ReactNode => {\r
    switch (preset) {\r
      case 'engineering-blueprint':\r
        return (\r
          <>\r
            <BlueprintGridBackdrop\r
              {...sharedTiming}\r
              variant="graph-paper"\r
              majorStepPx={120}\r
              subdivisions={5}\r
              showCrosshairs\r
              radialFade={quietCenter === 'strong' ? 0.85 : 0.65}\r
              color={accentColor}\r
              accentColor={accentColor}\r
              zIndex={1}\r
            />\r
            <DotGridBackdrop\r
              {...sharedTiming}\r
              variant="pattern"\r
              shape="cross"\r
              spacing={120}\r
              edgeFadePct={18}\r
              quietCenter={quietStrength}\r
              intensity={clampedIntensity * 0.4}\r
              color={accentColor}\r
              zIndex={2}\r
            />\r
          </>\r
        );\r
      case 'academic-notebook':\r
        return (\r
          <>\r
            <BlueprintGridBackdrop\r
              {...sharedTiming}\r
              variant="graph-paper"\r
              majorStepPx={96}\r
              subdivisions={4}\r
              showCrosshairs={false}\r
              animated={false}\r
              radialFade={quietCenter === 'strong' ? 0.62 : 0.42}\r
              color={accentColor}\r
              accentColor={accentColor}\r
              zIndex={1}\r
            />\r
            {withGrain && (\r
              <FilmGrainOverlay\r
                {...sharedTiming}\r
                variant="paper-fibers"\r
                tiled\r
                tileSizePx={256}\r
                opacity={\r
                  isHighContrastDark\r
                    ? 0.012\r
                    : theme.mode === 'light'\r
                      ? 0.032\r
                      : 0.022\r
                }\r
                zIndex={3}\r
              />\r
            )}\r
          </>\r
        );\r
      case 'quantum-mesh':\r
        return (\r
          <>\r
            <AuroraMeshBackdrop\r
              {...sharedTiming}\r
              variant="orbs"\r
              palette={customPalette}\r
              quietCenter={quietStrength}\r
              intensity={clampedIntensity * 0.78}\r
              zIndex={1}\r
            />\r
            <DotGridBackdrop\r
              {...sharedTiming}\r
              variant="ripple"\r
              shape="dot"\r
              spacing={56}\r
              edgeFadePct={16}\r
              quietCenter={quietStrength}\r
              accentColor={accentColor}\r
              intensity={clampedIntensity * 0.85}\r
              zIndex={2}\r
            />\r
            <ParticleField\r
              {...sharedTiming}\r
              preset="electrons"\r
              count={24}\r
              avoidCenterPct={quietStrength}\r
              colors={customPalette}\r
              intensity={clampedIntensity * 0.75}\r
              zIndex={3}\r
            />\r
          </>\r
        );\r
      case 'topographic-zen':\r
        return (\r
          <>\r
            <AuroraMeshBackdrop\r
              {...sharedTiming}\r
              variant="spotlight-wash"\r
              palette={customPalette}\r
              quietCenter={quietStrength}\r
              intensity={clampedIntensity * 0.55}\r
              zIndex={1}\r
            />\r
            <ContourWaveBackdrop\r
              {...sharedTiming}\r
              variant="topographic"\r
              levels={7}\r
              quietCenter={quietStrength}\r
              colors={customPalette}\r
              zIndex={2}\r
            />\r
          </>\r
        );\r
      case 'cyber-constellation':\r
        return (\r
          <>\r
            <AuroraMeshBackdrop\r
              {...sharedTiming}\r
              variant="spotlight-wash"\r
              palette={customPalette}\r
              quietCenter={quietStrength}\r
              intensity={clampedIntensity * 0.52}\r
              zIndex={1}\r
            />\r
            <ConstellationBackdrop\r
              {...sharedTiming}\r
              variant="network"\r
              quietCenter={quietStrength}\r
              accentColor={accentColor}\r
              lineColor={accentColor}\r
              zIndex={2}\r
            />\r
          </>\r
        );\r
      case 'horizon-stage':\r
        return (\r
          <>\r
            <AuroraMeshBackdrop\r
              {...sharedTiming}\r
              variant="spotlight-wash"\r
              palette={customPalette}\r
              quietCenter={quietStrength * 0.65}\r
              intensity={clampedIntensity * 0.68}\r
              zIndex={1}\r
            />\r
            <BlueprintGridBackdrop\r
              {...sharedTiming}\r
              variant="horizon-3d"\r
              radialDivisions={14}\r
              radialFade={0.62}\r
              accentColor={accentColor}\r
              zIndex={2}\r
            />\r
            <ParticleField\r
              {...sharedTiming}\r
              preset="flow"\r
              shape="streak"\r
              count={20}\r
              depthStrata={2}\r
              avoidCenterPct={quietStrength}\r
              colors={customPalette}\r
              intensity={clampedIntensity * 0.7}\r
              zIndex={3}\r
            />\r
          </>\r
        );\r
      case 'studio-aurora':\r
      default:\r
        return (\r
          <>\r
            <AuroraMeshBackdrop\r
              {...sharedTiming}\r
              variant="ribbons"\r
              palette={customPalette}\r
              quietCenter={quietStrength}\r
              zIndex={1}\r
            />\r
            <AuroraMeshBackdrop\r
              {...sharedTiming}\r
              variant="spotlight-wash"\r
              palette={customPalette}\r
              quietCenter={quietStrength}\r
              intensity={clampedIntensity * 0.45}\r
              zIndex={2}\r
            />\r
          </>\r
        );\r
    }\r
  };\r
\r
  const [fx, fy] = focusCenter;\r
  const shouldRenderGlobalGrain = withGrain && preset !== 'academic-notebook';\r
\r
  const backdropStack = (\r
    <div\r
      aria-hidden="true"\r
      data-backdrop-stage-preset={preset}\r
      data-backdrop-quiet={quietCenter}\r
      style={{\r
        position: 'absolute',\r
        inset: 0,\r
        pointerEvents: 'none',\r
        overflow: 'hidden',\r
        zIndex,\r
        ...style,\r
      }}\r
    >\r
      {renderPresetLayers()}\r
      {quietStrength > 0.01 && (\r
        <div\r
          aria-hidden="true"\r
          data-backdrop-quiet-scrim="true"\r
          style={{\r
            position: 'absolute',\r
            inset: 0,\r
            pointerEvents: 'none',\r
            zIndex: 4,\r
            background: \`radial-gradient(ellipse 46% 42% at \${fx}% \${fy}%, \${toRgba(\r
              theme.colors.background,\r
              quietStrength * (theme.mode === 'light' ? 0.78 : 0.64)\r
            )} 0%, \${toRgba(\r
              theme.colors.background,\r
              quietStrength * 0.25\r
            )} 52%, \${toRgba(theme.colors.background, 0)} 84%)\`,\r
          }}\r
        />\r
      )}\r
      {shouldRenderGlobalGrain && (\r
        <FilmGrainOverlay\r
          {...sharedTiming}\r
          variant={theme.mode === 'light' ? 'paper-fibers' : 'silver-halide'}\r
          tiled\r
          tileSizePx={256}\r
          opacity={isHighContrastDark ? 0.012 : undefined}\r
          zIndex={5}\r
        />\r
      )}\r
      {withVignette && (\r
        <AtmosphericVignette\r
          focusCenter={focusCenter}\r
          cornerGlowColor={accentColor}\r
          intensity={\r
            clampedIntensity *\r
            (isHighContrastDark ? 0.45 : theme.mode === 'light' ? 0.55 : 0.8)\r
          }\r
          quality={resolvedQuality}\r
          staticBehavior={staticBehavior}\r
          zIndex={6}\r
        />\r
      )}\r
    </div>\r
  );\r
\r
  if (!children) {\r
    return backdropStack;\r
  }\r
\r
  return (\r
    <div\r
      style={{\r
        position: 'relative',\r
        width: '100%',\r
        height: '100%',\r
        overflow: 'hidden',\r
      }}\r
    >\r
      {backdropStack}\r
      <div\r
        style={{\r
          position: 'relative',\r
          zIndex: STAGE_Z_LAYERS.content,\r
          width: '100%',\r
          height: '100%',\r
        }}\r
      >\r
        {children}\r
      </div>\r
    </div>\r
  );\r
};\r
`;export{e as default};