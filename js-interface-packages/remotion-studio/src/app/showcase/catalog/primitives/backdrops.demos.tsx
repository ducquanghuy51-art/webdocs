import React from 'react';
import {
  useVideoTheme,
  useSafeFrame,
  VIDEO_THEMES,
  VideoThemeProvider,
} from '@lib/core';
import {
  VideoAuroraMeshBackdrop,
  VideoSurfaceCard,
  Latex,
  VideoDotGridBackdrop,
  VideoParticleField,
  VideoFilmGrainOverlay,
  VideoBlueprintGridBackdrop,
  VideoContourWaveBackdrop,
  VideoConstellationBackdrop,
  type BackdropStagePreset,
  VideoCompositeBackdrop,
  VideoAtmosphericVignette,
} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const VideoAuroraMeshBackdropDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <VideoAuroraMeshBackdrop
        variant="ribbons"
        angleDeg={-22}
        quietCenter={0.6}
        periodFrames={180}
        intensity={1}
      />
      <VideoSurfaceCard
        elevation="lg"
        rimLight
        sheen
        radius="lg"
        padding={40}
        style={{
          position: 'relative',
  zIndex: 1,
  padding: '40px 60px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 16,
  }}
      >
        <div style={{fontSize: 38,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
          VideoAuroraMeshBackdrop v2
        </div>
        <div style={{fontSize: 20,
  color: theme.colors.textSecondary}}>
          variant=&quot;ribbons&quot; · GPU translate3d · quietCenter=0.6 · 5-stop luminance ramp
        </div>
        <Latex
          latex="\mathcal{F}\{f(t)\}(\omega) = \int_{-\infty}^{\infty} f(t)\,
  e^{-i\omega t}\,
  dt"
          fontSize={36}
          color={theme.colors.accent}
        />
      </VideoSurfaceCard>
    </VideoStageLayout>
  );
};

export const VideoDotGridBackdropDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <VideoDotGridBackdrop
        variant="ripple"
        shape="hex"
        spacing={48}
        dotRadius={3.2}
        edgeFadePct={18}
        quietCenter={0.55}
        periodFrames={90}
        bandWidth={210}
      />
      <div
        style={{
          position: 'relative',
  zIndex: 1,
  padding: '24px 42px',
  borderRadius: 18,
  backgroundColor: theme.colors.surfaceOverlay,
  border: `1px solid ${theme.colors.border}`,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 6,
  }}
      >
        <div style={{fontSize: 34,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
          VideoDotGridBackdrop v2 (variant=&quot;ripple&quot; · shape=&quot;hex&quot;)
        </div>
        <div style={{fontSize: 20,
  color: theme.colors.textSecondary}}>
          GPU &lt;mask&gt; wave engine · ≤ 12 SVG nodes · edgeFadePct + quietCenter
        </div>
      </div>
    </VideoStageLayout>
  );
};

export const VideoParticleFieldDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <VideoParticleField
        preset="flow"
        shape="streak"
        count={48}
        depthStrata={3}
        edgeFadePx={72}
        avoidCenterPct={0.6}
        seamlessLoop
      />
      <div
        style={{
          position: 'relative',
  zIndex: 1,
  padding: '28px 48px',
  borderRadius: 20,
  backgroundColor: theme.colors.surfaceOverlay,
  border: `2px solid ${theme.colors.accent}`,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 8,
  }}
      >
        <div style={{fontSize: 32,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
          VideoParticleField v2 (preset=&quot;flow&quot; · shape=&quot;streak&quot;)
        </div>
        <div style={{fontSize: 21,
  color: theme.colors.textSecondary}}>
          3 depth strata · seamlessLoop · edgeFadePx=72 · avoidCenterPct=0.6
        </div>
      </div>
    </VideoStageLayout>
  );
};

export const VideoFilmGrainOverlayDemo: React.FC = () => {
  const theme = useVideoTheme();
  const grainVariant = theme.mode === 'light' ? 'paper-fibers' : 'silver-halide';
  return (
    <VideoStageLayout padding={80}>
      <VideoAuroraMeshBackdrop
        variant="spotlight-wash"
        quietCenter={0.45}
        intensity={0.95}
        periodFrames={160}
      />
      <VideoFilmGrainOverlay
        variant={grainVariant}
        opacity={0.1}
        quality="balanced"
        tiled
        tileSizePx={256}
      />
      <div
        style={{
          position: 'relative',
  zIndex: 1,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 14,
  }}
      >
        <div style={{fontSize: 52,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
          VideoFilmGrainOverlay v2
        </div>
        <div style={{fontSize: 24,
  color: theme.colors.textSecondary}}>
          {grainVariant} · 256×256 tiled &lt;pattern&gt; cache · adaptive blendMode
        </div>
      </div>
    </VideoStageLayout>
  );
};

export const VideoBlueprintGridBackdropDemo: React.FC = () => {
  const frame = useSafeFrame();
  const baseTheme = useVideoTheme();
  const variant: 'polar' | 'horizon-3d' | 'graph-paper' =
    frame < 60 ? 'polar' : frame < 120 ? 'horizon-3d' : 'graph-paper';
  const activeTheme =
    variant === 'graph-paper' ? VIDEO_THEMES.editorial : baseTheme;

  return (
    <VideoThemeProvider theme={activeTheme}>
      <VideoStageLayout padding={80}>
        <VideoBlueprintGridBackdrop
          variant={variant}
          majorStepPx={120}
          subdivisions={5}
          radialDivisions={12}
          showCrosshairs
          periodFrames={120}
          radialFade={0.62}
        />
        <VideoSurfaceCard
          elevation="lg"
          rimLight
          radius="lg"
          padding={36}
          style={{
            position: 'relative',
  zIndex: 1,
  padding: '36px 56px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 14,
  }}
        >
          <div
            style={{
              fontSize: 38,
  fontWeight: 600,
  color: activeTheme.colors.textPrimary,
  }}
          >
            VideoBlueprintGridBackdrop · variant=&quot;{variant}&quot;
          </div>
          <Latex
            latex={
              variant === 'polar'
                ? 'z = r e^{i\\theta} = r(\\cos\\theta + i\\sin\\theta)'
                : variant === 'horizon-3d'
                  ? 'y_{\\text{screen}}(z) = y_h + \\frac{f H_0}{z}'
                  : '\\Delta x = 24\\text{px}, \\quad 5\\times 5\\text{ millimeter drafting grid}'
            }
            fontSize={34}
            color={activeTheme.colors.accent}
          />
          <div style={{fontSize: 19,
  color: activeTheme.colors.textSecondary}}>
            Cycles polar (0–59) · horizon-3d (60–119) · graph-paper on Editorial (120–179)
          </div>
        </VideoSurfaceCard>
      </VideoStageLayout>
    </VideoThemeProvider>
  );
};

export const VideoContourWaveBackdropDemo: React.FC = () => {
  const frame = useSafeFrame();
  const theme = useVideoTheme();
  const variant = frame < 90 ? 'topographic' : 'silks';

  return (
    <VideoStageLayout padding={80}>
      <VideoContourWaveBackdrop
        variant={variant}
        levels={7}
        frequency={1}
        amplitude={variant === 'silks' ? 54 : 1.05}
        filledBands
        quietCenter={0.55}
        periodFrames={180}
      />
      <VideoSurfaceCard
        elevation="lg"
        rimLight
        sheen
        radius="lg"
        padding={36}
        style={{
          position: 'relative',
  zIndex: 1,
  padding: '36px 56px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 14,
  }}
      >
        <div style={{fontSize: 38,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
          VideoContourWaveBackdrop · variant=&quot;{variant}&quot;
        </div>
        <Latex
          latex={
            variant === 'topographic'
              ? '\\Phi(x, y, \\theta) = c_k \\;\\text{(Marching Squares + Segment Stitching)}'
              : 'y_k(x, t) = y_{0, k} + A\\big(\\sin(\\omega x + \\theta) + 0.48\\cos(2\\omega x - \\theta)\\big)'
          }
          fontSize={30}
          color={theme.colors.accent}
        />
        <div style={{fontSize: 19,
  color: theme.colors.textSecondary}}>
          Cycles topographic isolines (0–89) · layered harmonic silks (90–179) · quietCenter=0.55
        </div>
      </VideoSurfaceCard>
    </VideoStageLayout>
  );
};

export const VideoConstellationBackdropDemo: React.FC = () => {
  const frame = useSafeFrame();
  const theme = useVideoTheme();
  const variant = frame < 105 ? 'network' : 'flow-streams';

  return (
    <VideoStageLayout padding={80}>
      <VideoAuroraMeshBackdrop variant="spotlight-wash" intensity={0.55} quietCenter={0.5} />
      <VideoConstellationBackdrop
        variant={variant}
        count={variant === 'network' ? 28 : 22}
        connectRadiusPx={220}
        quietCenter={0.5}
        showPulse
        periodFrames={210}
      />
      <VideoSurfaceCard
        elevation="lg"
        rimLight
        sheen
        radius="lg"
        padding={36}
        style={{
          position: 'relative',
  zIndex: 1,
  padding: '36px 56px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 14,
  }}
      >
        <div style={{fontSize: 38,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
          VideoConstellationBackdrop · variant=&quot;{variant}&quot;
        </div>
        <Latex
          latex={
            variant === 'network'
              ? '\\alpha_{ij} = \\max\\!\\left(0, \\, 1 - \\frac{\\|\\mathbf{p}_j - \\mathbf{p}_i\\|}{R}\\right)^2'
              : '\\nabla \\cdot \\mathbf{v} = 0, \\quad \\mathbf{v} = \\left(\\frac{\\partial \\Psi}{\\partial y}, -\\frac{\\partial \\Psi}{\\partial x}\\right)'
          }
          fontSize={32}
          color={theme.colors.accent}
        />
        <div style={{fontSize: 19,
  color: theme.colors.textSecondary}}>
          Cycles network proximity graph (0–104) · RK2 curl flow-streams (105–209)
        </div>
      </VideoSurfaceCard>
    </VideoStageLayout>
  );
};

const BACKDROP_STAGE_PRESET_CYCLE: BackdropStagePreset[] = [
  'studio-aurora',
  'engineering-blueprint',
  'academic-notebook',
  'quantum-mesh',
  'topographic-zen',
  'cyber-constellation',
  'horizon-stage',
  ];

export const BackdropStageDemo: React.FC = () => {
  const frame = useSafeFrame();
  const baseTheme = useVideoTheme();
  const presetIndex =
    Math.floor(Math.max(0,
  frame) / 30) % BACKDROP_STAGE_PRESET_CYCLE.length;
  const preset = BACKDROP_STAGE_PRESET_CYCLE[presetIndex];
  const activeTheme =
    preset === 'academic-notebook' ? VIDEO_THEMES.editorial : baseTheme;

  return (
    <VideoThemeProvider theme={activeTheme}>
      <VideoStageLayout padding={80}>
        <VideoCompositeBackdrop
          preset={preset}
          quietCenter="strong"
          withVignette
          withGrain
        >
          <div
            style={{
              width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  }}
          >
            <VideoSurfaceCard
              elevation="lg"
              rimLight
              sheen={preset !== 'academic-notebook'}
              radius="lg"
              padding={40}
              style={{
                padding: '40px 60px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 16,
  }}
            >
              <div
                style={{
                  fontSize: 38,
  fontWeight: 600,
  color: activeTheme.colors.textPrimary,
  }}
              >
                VideoCompositeBackdrop · preset=&quot;{preset}&quot;
              </div>
              <Latex
                latex="\text{CR}(\text{text}, \text{bg}) \ge 7.0:1 \quad (\text{quietCenter}=\text{strong})"
                fontSize={32}
                color={activeTheme.colors.accent}
              />
              <div style={{fontSize: 19,
  color: activeTheme.colors.textSecondary}}>
                7 curated WCAG-balanced STEM backdrop stacks · automatic vignette,
  grain &amp; theme calibration
              </div>
            </VideoSurfaceCard>
          </div>
        </VideoCompositeBackdrop>
      </VideoStageLayout>
    </VideoThemeProvider>
  );
};

export const VideoAtmosphericVignetteDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <VideoAuroraMeshBackdrop intensity={1} periodFrames={180} />
      <VideoDotGridBackdrop variant="pattern" spacing={44} intensity={0.55} />
      <div
        style={{
          position: 'relative',
  zIndex: 1,
  display: 'grid',
  gridTemplateColumns: '1.1fr 0.9fr',
  gap: 48,
  width: '100%',
  maxWidth: 1480,
  alignItems: 'center',
  }}
      >
        <VideoSurfaceCard elevation="lg" padding={42} radius="lg">
          <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 16}}>
            <div style={{fontSize: 22,
  fontWeight: 600,
  color: theme.colors.accent}}>
              focusCenter=[32,
  50]
            </div>
            <div style={{fontSize: 40,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
              VideoAtmosphericVignette
            </div>
            <div style={{fontSize: 24,
  color: theme.colors.textSecondary,
  lineHeight: 1.5}}>
              Tier-1 GPU radial framing spotlighting the primary left panel while softly tinting outer corners.
            </div>
          </div>
        </VideoSurfaceCard>
        <VideoSurfaceCard elevation="sm" padding={34} radius="lg">
          <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 12}}>
            <div style={{fontSize: 24,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
              Theme-Adapted Edge Falloff
            </div>
            <Latex latex="I(r) = I_0 \cdot \left(1 - \text{smoothstep}(r_{\text{in}}, r_{\text{out}}, r)\right)" fontSize={28} />
          </div>
        </VideoSurfaceCard>
      </div>
      <VideoAtmosphericVignette
        focusCenter={[32,
  50]}
        innerRadiusPct={38}
        outerRadiusPct={95}
        cornerGlowColor={theme.colors.accent}
        cornerGlowPosition={[16,
  20]}
      />
    </VideoStageLayout>
  );
};
