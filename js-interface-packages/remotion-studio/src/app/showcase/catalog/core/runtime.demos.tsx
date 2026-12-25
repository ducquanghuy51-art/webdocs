import React from 'react';
import {BarChart} from '@lib/charts';
import {
  type MathRenderBackend,
  useVideoTheme,
  getThemeFontSpecs,
  KATEX_DOM_BACKEND,
  MathBackendProvider,
  SeedProvider,
  VIDEO_THEMES,
  VideoThemeProvider,
  useSafeFrame,
  StaticFrameProvider,
  useRenderCapabilities,
  useSafeTime,
  pickReadableTextColor,
  ScalePop,
  RenderCapabilitiesProvider,
  useMotionProgress,
} from '@lib/core';
import {
  SvgLatex,
  VideoParticleField,
  VideoCallout,
  Latex,
  VideoTiltCard3D,
  VideoPulseWave,
} from '@lib/primitives';
import {
  VideoStageLayout,
  STAGE_Z_LAYERS,
  VideoStepBadge,
} from '@lib/video';

const DEMO_PURE_SVG_MATH_BACKEND: MathRenderBackend = {
  id: 'demo-vector-svg',
  supportsPureSvg: true,
  render: ({latex,
  color,
  theme}) => {
    const cleanText = latex
      .replace(/\\textcolor\{[^}]*\}\{([^}]*)\}/g,
  '$1')
      .replace(/\\vec\{([^}]*)\}/g,
  '$1⃗')
      .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g,
  '$1 / $2');
    return {
      kind: 'svg',
  viewBox: '0 0 420 96',
  widthPx: 420,
  heightPx: 96,
  svgMarkup: `<g>
        <rect x="6" y="8" width="408" height="80" rx="14" fill="${theme.colors.surfaceElevated}" stroke="${color}" stroke-width="2" />
        <text x="210" y="56" text-anchor="middle" fill="${color}" font-size="30" font-weight="600" font-family="serif">${cleanText}</text>
      </g>`,
  };
  },
  };

export const MathBackendProviderDemo: React.FC = () => {
  const theme = useVideoTheme();
  const fontSpecs = getThemeFontSpecs(theme,
  true);
  const uniqueFamilies = Array.from(new Set(fontSpecs.map((s) => s.family)));

  return (
    <VideoStageLayout padding={56}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 28,
  width: '100%'}}>
        <div
          style={{
            display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: 28,
  width: '100%',
  }}
        >
          <div
            style={{
              backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  borderRadius: theme.radius.lg,
  padding: 28,
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
  }}
          >
            <div style={{fontSize: 22,
  fontWeight: 600,
  color: theme.colors.accent,
  fontFamily: theme.fonts.mono}}>
              1. Default: KATEX_DOM_BACKEND (&lt;foreignObject&gt;)
            </div>
            <div style={{fontSize: 20,
  color: theme.colors.textSecondary}}>
              Backend ID: <strong style={{color: theme.colors.textPrimary}}>{KATEX_DOM_BACKEND.id}</strong> · supportsPureSvg: false
            </div>
            <svg viewBox="0 0 560 150" style={{width: '100%',
  height: 'auto',
  display: 'block'}}>
              <rect
                x={8}
                y={8}
                width={544}
                height={134}
                rx={theme.radius.md}
                fill={theme.colors.background}
                stroke={theme.colors.border}
              />
              <SvgLatex
                latex="\vec{F} = m\vec{a} \implies a = \frac{F}{m}"
                x={280}
                y={75}
                boxWidth={500}
                boxHeight={100}
                fontSize={38}
                colorMap={{'\\vec{F}': 0,
  'm': 1,
  '\\vec{a}': 2}}
                spokenLabel="Lực bằng khối lượng nhân gia tốc"
              />
            </svg>
          </div>

          <MathBackendProvider backend={DEMO_PURE_SVG_MATH_BACKEND}>
            <div
              style={{
                backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.accent}`,
  borderRadius: theme.radius.lg,
  padding: 28,
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
  }}
            >
              <div style={{fontSize: 22,
  fontWeight: 600,
  color: theme.colors.tones.success.ink,
  fontFamily: theme.fonts.mono}}>
                2. Custom Pure-SVG Backend (Zero &lt;foreignObject&gt;)
              </div>
              <div style={{fontSize: 20,
  color: theme.colors.textSecondary}}>
                Backend ID: <strong style={{color: theme.colors.textPrimary}}>{DEMO_PURE_SVG_MATH_BACKEND.id}</strong> · supportsPureSvg: true
              </div>
              <svg viewBox="0 0 560 150" style={{width: '100%',
  height: 'auto',
  display: 'block'}}>
                <rect
                  x={8}
                  y={8}
                  width={544}
                  height={134}
                  rx={theme.radius.md}
                  fill={theme.colors.background}
                  stroke={theme.colors.border}
                />
                <SvgLatex
                  latex="a = \frac{F}{m}"
                  x={280}
                  y={75}
                  fontSize={34}
                  color={theme.colors.tones.success.ink}
                  spokenLabel="Gia tốc bằng lực chia khối lượng dạng vector SVG thuần"
                />
              </svg>
            </div>
          </MathBackendProvider>
        </div>

        <div
          style={{
            backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  borderRadius: theme.radius.lg,
  padding: '22px 28px',
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
  }}
        >
          <div style={{fontSize: 22,
  fontWeight: 600,
  color: theme.colors.tones.warning.ink,
  fontFamily: theme.fonts.mono}}>
            Headless Font Readiness Guard · waitForCoreFonts() &amp; useWaitForCoreFonts()
          </div>
          <div style={{fontSize: 20,
  color: theme.colors.textSecondary}}>
            Auto-tracks <strong>{fontSpecs.length}</strong> font faces (Vietnamese UI + Mono + KaTeX) via Remotion{' '}
            <code style={{fontFamily: theme.fonts.mono}}>delayRender()</code> to prevent FOUT on frame 0:
          </div>
          <div style={{display: 'flex',
  gap: 12,
  flexWrap: 'wrap'}}>
            {uniqueFamilies.map((family) => (
              <span
                key={family}
                style={{
                  padding: '6px 14px',
  borderRadius: theme.radius.sm,
  backgroundColor: theme.colors.background,
  border: `1px solid ${theme.colors.border}`,
  color: theme.colors.textPrimary,
  fontSize: 18,
  fontFamily: theme.fonts.mono,
  }}
              >
                {family}
              </span>
            ))}
          </div>
        </div>
      </div>
    </VideoStageLayout>
  );
};

export const SeedProviderDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={56}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 24,
  width: '100%',
  height: '100%'}}>
        <div style={{fontSize: 38,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
          SeedProvider — Hierarchical Deterministic Entropy (Zero Duplicate Siblings)
        </div>
        <div style={{display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: 32,
  flex: 1}}>
          {['slide-optics',
  'slide-thermo'].map((scopeSeed,
  idx) => (
            <div
              key={scopeSeed}
              style={{
                position: 'relative',
  borderRadius: theme.radius.lg,
  border: `1px solid ${theme.colors.border}`,
  backgroundColor: theme.colors.surface,
  overflow: 'hidden',
  padding: 28,
  }}
            >
              <SeedProvider seed={scopeSeed}>
                <VideoParticleField preset="electrons" count={18} />
                <div style={{position: 'relative',
  zIndex: STAGE_Z_LAYERS.content}}>
                  <VideoStepBadge
                    step={idx + 1}
                    label={`SeedProvider("${scopeSeed}")`}
                    description="Children omit manual seed prop yet generate unique trajectories"
                  />
                </div>
              </SeedProvider>
            </div>
          ))}
        </div>
      </div>
    </VideoStageLayout>
  );
};

export const VideoThemeProviderDemo: React.FC = () => (
  <VideoStageLayout padding={44}>
    <div
      style={{
        display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gridTemplateRows: 'repeat(2, minmax(0, 1fr))',
  gap: 24,
  width: '100%',
  height: '100%',
  }}
    >
      {[
        {label: 'Modern',
  desc: 'Default studio dark',
  preset: VIDEO_THEMES.modern,
  latex: 'E = mc^2'},
  {label: 'Chalkboard',
  desc: 'Classroom chalkboard',
  preset: VIDEO_THEMES.chalkboard,
  latex: 'a^2 + b^2 = c^2'},
  {label: 'Editorial',
  desc: 'Warm textbook ivory',
  preset: VIDEO_THEMES.editorial,
  latex: '\\int_0^1 x^2\\, dx = \\frac{1}{3}'},
  {label: 'Blueprint',
  desc: 'Technical drawing',
  preset: VIDEO_THEMES.blueprint,
  latex: 'F = G\\frac{m_1 m_2}{r^2}'},
  ].map((card,
  i) => (
        <VideoThemeProvider key={card.label} theme={card.preset}>
          <div
            style={{
              width: '100%',
  height: '100%',
  padding: card.preset.spacing[24],
  borderRadius: card.preset.radius.lg,
  backgroundColor: card.preset.colors.background,
  border: `1px solid ${card.preset.colors.border}`,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: 18,
  boxSizing: 'border-box',
  }}
          >
            <VideoStepBadge step={i + 1} label={card.label} description={card.desc} size={52} />
            <VideoCallout title={`radius.md: ${card.preset.radius.md}px · stroke.emphasis: ${card.preset.stroke.emphasis}px`}>
              <Latex latex={card.latex} fontSize={30} />
            </VideoCallout>
          </div>
        </VideoThemeProvider>
      ))}
    </div>
  </VideoStageLayout>
);

const SubTimelineReadout: React.FC<{label: string; accent: string}> = ({label,
  accent}) => {
  const theme = useVideoTheme();
  const localFrame = useSafeFrame();
  const progress = Math.min(1,
  Math.max(0,
  localFrame / 45));

  return (
    <div
      style={{
        backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  borderRadius: theme.radius.md,
  padding: 20,
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
  }}
    >
      <div style={{display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'}}>
        <span style={{fontSize: 20,
  fontWeight: 600,
  color: accent,
  fontFamily: theme.fonts.mono}}>
          {label}
        </span>
        <span style={{fontSize: 20,
  fontWeight: 600,
  color: theme.colors.textPrimary,
  fontFamily: theme.fonts.mono}}>
          f = {localFrame.toFixed(1)}
        </span>
      </div>
      <div
        style={{
          height: 16,
  width: '100%',
  borderRadius: 999,
  backgroundColor: theme.colors.background,
  overflow: 'hidden',
  border: `1px solid ${theme.colors.border}`,
  }}
      >
        <div
          style={{
            height: '100%',
  width: `${Math.round(progress * 100)}%`,
  backgroundColor: accent,
  }}
        />
      </div>
    </div>
  );
};

export const StaticFrameProviderDemo: React.FC = () => {
  const theme = useVideoTheme();
  const sampleBars = [
    {label: 'Q1',
  value: 42},
  {label: 'Q2',
  value: 78},
  {label: 'Q3',
  value: 64},
  {label: 'Q4',
  value: 95},
  ];
  return (
    <VideoStageLayout padding={44}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 24,
  width: '100%'}}>
        <div
          style={{
            display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: 24,
  width: '100%',
  }}
        >
          {[
            {frame: 6,
  label: 'Pinned: frame={6}'},
  {frame: 22,
  label: 'Pinned: frame={22}'},
  {frame: 120,
  label: 'Pinned: frame={120}'},
  ].map((snap) => (
            <div
              key={snap.frame}
              style={{
                backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  borderRadius: theme.radius.md,
  padding: 20,
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
  }}
            >
              <div
                style={{
                  fontSize: 20,
  fontWeight: 600,
  color: theme.colors.accent,
  fontFamily: theme.fonts.mono,
  }}
              >
                {snap.label}
              </div>
              <StaticFrameProvider frame={snap.frame} fps={30}>
                <BarChart data={sampleBars} width={520} height={300} showValues />
              </StaticFrameProvider>
            </div>
          ))}
        </div>

        <div
          style={{
            display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: 24,
  width: '100%',
  }}
        >
          <SubTimelineReadout label="Root timeline (1.0x)" accent={theme.colors.accent} />
          <StaticFrameProvider playbackRate={0.5}>
            <SubTimelineReadout label="Sub-timeline: playbackRate={0.5}" accent={theme.colors.tones.warning.ink} />
          </StaticFrameProvider>
          <StaticFrameProvider offsetFrames={12} loopFrames={45}>
            <SubTimelineReadout label="Sub-timeline: offset=12 loop=45" accent={theme.colors.tones.success.ink} />
          </StaticFrameProvider>
        </div>
      </div>
    </VideoStageLayout>
  );
};

const RenderCapabilitiesTile: React.FC<{title: string; badgeBg: string}> = ({
  title,
  badgeBg,
  }) => {
  const theme = useVideoTheme();
  const caps = useRenderCapabilities();
  const time = useSafeTime();
  const badgeText = pickReadableTextColor(badgeBg);

  return (
    <VideoTiltCard3D padding={28} radius="lg" style={{height: '100%'}}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 18,
  height: '100%'}}>
        <div
          style={{
            display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  }}
        >
          <span
            style={{
              fontSize: 28,
  fontWeight: 600,
  color: theme.colors.textPrimary,
  }}
          >
            {title}
          </span>
          <span
            style={{
              padding: '6px 14px',
  borderRadius: 999,
  backgroundColor: badgeBg,
  color: badgeText,
  fontFamily: theme.fonts.mono,
  fontSize: 18,
  fontWeight: 600,
  }}
          >
            {caps.quality}
          </span>
        </div>

        <div
          style={{
            fontFamily: theme.fonts.mono,
  fontSize: 20,
  color: theme.colors.textSecondary,
  lineHeight: 1.5,
  }}
        >
          <div>reducedMotion: {String(caps.reducedMotion)}</div>
          <div>environment: {caps.environment}</div>
          <div>
            t = {time.seconds.toFixed(2)}s (frame {time.frame} @ {time.fps}fps)
          </div>
        </div>

        <div
          style={{
            marginTop: 'auto',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingTop: 12,
  }}
        >
          <ScalePop durationSec={0.8} fromScale={0.8}>
            <Latex latex="F = m \cdot a" fontSize={32} />
          </ScalePop>
          <VideoPulseWave size={96} maxRadius={42} periodSec={1.5} />
        </div>
      </div>
    </VideoTiltCard3D>
  );
};

export const RenderCapabilitiesProviderDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={64}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 28,
  width: '100%'}}>
        <div style={{fontSize: 40,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
          RenderCapabilitiesProvider — Global Quality,
  Reduced Motion &amp; Dual-Unit Time
        </div>
        <div
          style={{
            display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: 28,
  width: '100%',
  height: 460,
  }}
        >
          <RenderCapabilitiesProvider quality="balanced" environment="player">
            <RenderCapabilitiesTile title="Balanced Player" badgeBg={theme.colors.accent} />
          </RenderCapabilitiesProvider>
          <RenderCapabilitiesProvider quality="fast" environment="player">
            <RenderCapabilitiesTile title="Fast Draft Tier" badgeBg={theme.colors.tones.warning.ink} />
          </RenderCapabilitiesProvider>
          <RenderCapabilitiesProvider quality="balanced" reducedMotion environment="static">
            <RenderCapabilitiesTile title="Reduced Motion" badgeBg={theme.colors.tones.success.ink} />
          </RenderCapabilitiesProvider>
        </div>
      </div>
    </VideoStageLayout>
  );
};

export const UseMotionProgressDemo: React.FC = () => {
  const theme = useVideoTheme();
  const tracks = [
    {label: 'editorialOut (Bezier)',
  easing: 'editorialOut' as const,
  color: theme.colors.accent},
  {label: 'emphasizedDecelerate',
  easing: 'emphasizedDecelerate' as const,
  color: theme.colors.tones.success.ink},
  {label: 'anticipate (Pullback)',
  easing: 'anticipate' as const,
  color: theme.colors.tones.warning.ink},
  {label: 'springPreset="bouncy"',
  springPreset: 'bouncy' as const,
  easing: 'spring' as const,
  color: theme.colors.series[1]},
  {label: 'rate: thereAndBack',
  rateFunction: 'thereAndBack' as const,
  color: theme.colors.tones.danger.ink},
  ];

  const TrackRow: React.FC<{item: (typeof tracks)[number]}> = ({item}) => {
    const {progress,
  velocity,
  phase} = useMotionProgress({
      delayFrames: 6,
  durationFrames: 45,
  easing: item.easing ?? 'linear',
  springPreset: item.springPreset,
  rateFunction: item.rateFunction,
  outFrames: 12,
  totalFrames: 90,
  });
    const clamped = Math.max(0,
  Math.min(1,
  progress));

    return (
      <div style={{display: 'flex',
  alignItems: 'center',
  gap: 20,
  width: '100%'}}>
        <div
          style={{
            width: 320,
  fontFamily: theme.fonts.mono,
  fontSize: 21,
  fontWeight: 600,
  color: theme.colors.textPrimary,
  }}
        >
          {item.label}
        </div>
        <div
          style={{
            flex: 1,
  height: 22,
  borderRadius: 999,
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  position: 'relative',
  overflow: 'hidden',
  }}
        >
          <div
            style={{
              width: `${(clamped * 100).toFixed(2)}%`,
  height: '100%',
  borderRadius: 999,
  backgroundColor: item.color,
  }}
          />
        </div>
        <div
          style={{
            width: 240,
  textAlign: 'right',
  fontFamily: theme.fonts.mono,
  fontSize: 19,
  color: theme.colors.textSecondary,
  fontVariantNumeric: 'tabular-nums',
  }}
        >
          {(progress * 100).toFixed(0)}% · v={velocity.toFixed(1)} · {phase}
        </div>
      </div>
    );
  };

  return (
    <VideoStageLayout padding={88}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 24,
  width: '100%',
  maxWidth: 1320}}>
        <div style={{fontSize: 40,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
          useMotionProgress v2: Cubic-Bezier,
  Perceptual Springs,
  Rate Functions &amp; Dual-Phase Exit
        </div>
        {tracks.map((t) => (
          <TrackRow key={t.label} item={t} />
        ))}
      </div>
    </VideoStageLayout>
  );
};
