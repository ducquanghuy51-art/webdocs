import React from 'react';
import {
  useVideoTheme,
  Fade,
  SpringSlide,
  ClipWipe,
  ScalePop,
  StaggerGroup,
  MaskedRise,
  BlurFocusReveal,
  ArcMotion,
  FlipCard3D,
  EmphasisImpulse,
  SvgMotionGroup,
  StrokeDraw,
  MorphContainer,
  MotionChoreography,
  MotionBeat,
  PrismSplitReveal,
} from '@lib/core';
import {
  Latex,
  SvgLatex,
  VideoKineticText,
  VideoAnimatedNumber,
  VideoAuroraMeshBackdrop,
  VideoSurfaceCard,
} from '@lib/primitives';
import {
  VideoStageLayout,
  useStageContext,
  VideoSafeAreaBox,
} from '@lib/video';

export const FadeDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 36,
  alignItems: 'center'}}>
        <Fade inFrames={22} outFrames={14} totalFrames={90} easing="editorialOut" blurPx={8}>
          <div
            style={{
              fontSize: 72,
  fontWeight: 600,
  color: theme.colors.textPrimary,
  letterSpacing: '-0.02em',
  }}
          >
            Editorial Fade + Optical Blur
          </div>
        </Fade>
        <Fade delayFrames={14} inFrames={20} fromOpacity={0.22} toOpacity={1} easing="emphasizedDecelerate">
          <div
            style={{
              padding: '16px 32px',
  borderRadius: theme.radius.md,
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  fontSize: 30,
  color: theme.colors.accent,
  fontFamily: theme.fonts.mono,
  }}
          >
            fromOpacity: 0.22 → 1.00 · exit=&quot;emphasizedAccelerate&quot;
          </div>
        </Fade>
      </div>
    </VideoStageLayout>
  );
};

export const SpringSlideDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 28,
  alignItems: 'center'}}>
        <SpringSlide fromY={64} fromOpacity={0} springPreset="editorial" totalFrames={90} exit="auto">
          <div style={{fontSize: 64,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
            Perceptual Spring &amp; Auto Exit
          </div>
        </SpringSlide>
        <SpringSlide fromX={-160} fromY={24} arcHeight={-54} delayFrames={10} springPreset="bouncy" fromOpacity={0}>
          <div
            style={{
              padding: '16px 28px',
  borderRadius: theme.radius.md,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${theme.colors.accent}`,
  fontSize: 32,
  fontWeight: 600,
  color: theme.colors.accent,
  }}
          >
            springPreset=&quot;bouncy&quot; · Disney arcHeight=&#123;-54&#125; · fromOpacity=&#123;0&#125;
          </div>
        </SpringSlide>
      </div>
    </VideoStageLayout>
  );
};

export const ClipWipeDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={72}>
      <div style={{display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: 28,
  width: '100%',
  maxWidth: 1320}}>
        {[
          {dir: 'ltr' as const,
  label: 'ltr · editorialOut · featherPx=28',
  feather: 28,
  delay: 0,
  color: theme.colors.accent},
  {dir: 'center-x' as const,
  label: 'center-x · Symmetrical Open',
  feather: 0,
  delay: 10,
  color: theme.colors.tones.success.ink},
  {dir: 'circle' as const,
  label: 'circle · Radial Iris Clip',
  feather: 0,
  delay: 20,
  color: theme.colors.tones.warning.ink},
  {dir: 'diagonal' as const,
  label: 'diagonal · Polygon Sweep',
  feather: 0,
  delay: 30,
  color: theme.colors.series[1]},
  ].map((item) => (
          <ClipWipe
            key={item.dir}
            direction={item.dir}
            delayFrames={item.delay}
            durationFrames={34}
            featherPx={item.feather}
          >
            <div
              style={{
                padding: '32px 28px',
  backgroundColor: theme.colors.surface,
  border: `2px solid ${item.color}`,
  borderRadius: theme.radius.lg,
  fontSize: 30,
  fontWeight: 600,
  color: theme.colors.textPrimary,
  textAlign: 'center',
  }}
            >
              {item.label}
            </div>
          </ClipWipe>
        ))}
      </div>
    </VideoStageLayout>
  );
};

export const ScalePopDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={88}>
      <div style={{display: 'flex',
  gap: 36,
  alignItems: 'center',
  justifyContent: 'center'}}>
        {[
          {title: 'Squash & Stretch',
  sub: 'springPreset="bouncy" · alpha=0.14',
  delay: 0,
  preset: 'bouncy' as const,
  squash: 0.14,
  color: theme.colors.accent},
  {title: 'Snappy Pop',
  sub: 'springPreset="snappy" · zero overshoot',
  delay: 12,
  preset: 'snappy' as const,
  squash: 0.06,
  color: theme.colors.tones.success.ink},
  {title: 'Editorial Settled',
  sub: 'springPreset="editorial" · exit="auto"',
  delay: 24,
  preset: 'editorial' as const,
  squash: 0,
  color: theme.colors.tones.warning.ink},
  ].map((card) => (
          <ScalePop
            key={card.title}
            delayFrames={card.delay}
            springPreset={card.preset}
            squashStretch={card.squash}
            totalFrames={90}
            exit="auto"
            fromScale={0.68}
          >
            <div
              style={{
                width: 400,
  padding: '44px 32px',
  borderRadius: theme.radius.lg,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${card.color}`,
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
  alignItems: 'center',
  }}
            >
              <div style={{fontSize: 32,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
                {card.title}
              </div>
              <div
                style={{
                  fontSize: 19,
  fontFamily: theme.fonts.mono,
  color: card.color,
  textAlign: 'center',
  }}
              >
                {card.sub}
              </div>
            </div>
          </ScalePop>
        ))}
      </div>
    </VideoStageLayout>
  );
};

export const StaggerGroupDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 28,
  width: '100%',
  maxWidth: 1180}}>
        <div style={{fontSize: 36,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
          StaggerGroup v2 (order=&quot;grid-radial&quot; · totalStaggerFrames=45 · lagRatio=0.25 · distribution=&quot;easeOut&quot;)
        </div>
        <StaggerGroup
          layout="grid"
          columns={3}
          effect="scale-pop"
          order="grid-radial"
          gridOrigin="center"
          distribution="easeOut"
          totalStaggerFrames={45}
          lagRatio={0.25}
          initialDelayFrames={4}
          springPreset="snappy"
          gap={22}
        >
          {[
            '1. MotionMath',
  '2. Perceptual',
  '3. Dual-Phase',
  '4. Grid Radial',
  '5. LaggedStart',
  '6. Velocity ODE',
  '7. Editorial Out',
  '8. Squash/Stretch',
  '9. Reduced Motion',
  ].map((label,
  idx) => (
            <div
              key={label}
              style={{
                padding: '24px 20px',
  borderRadius: theme.radius.lg,
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  display: 'flex',
  flexDirection: 'column',
  gap: 6,
  }}
            >
              <div style={{fontSize: 25,
  fontWeight: 600,
  color: theme.colors.accent}}>
                {label}
              </div>
              <div style={{fontSize: 18,
  color: theme.colors.textSecondary}}>
                Cell #{idx + 1} bounded radial wave
              </div>
            </div>
          ))}
        </StaggerGroup>
      </div>
    </VideoStageLayout>
  );
};

export const MaskedRiseDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={88}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 36,
  width: '100%',
  maxWidth: 1420}}>
        <MaskedRise
          direction="up"
          durationFrames={26}
          tiltDeg={2.2}
          overflowPadding="0.2em"
          totalFrames={105}
          exit="auto"
        >
          <div style={{fontSize: 64,
  fontWeight: 600,
  color: theme.colors.textPrimary,
  lineHeight: 1.2}}>
            Đạo hàm &amp; Tích phân xác định — Định lý Cơ bản
          </div>
        </MaskedRise>
        <div style={{display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: 28}}>
          {[
            {dir: 'up' as const,
  delay: 10,
  label: 'direction="up" · tiltDeg=1.8',
  title: 'Trồi từ đường cắt đáy'},
  {dir: 'left' as const,
  delay: 18,
  label: 'direction="left" · editorialOut',
  title: 'Trượt ngang qua khe cắt'},
  {dir: 'down' as const,
  delay: 26,
  label: 'direction="down" · exit="auto"',
  title: 'Hạ xuống & rút êm'},
  ].map((item) => (
            <MaskedRise
              key={item.dir}
              direction={item.dir}
              delayFrames={item.delay}
              durationFrames={24}
              tiltDeg={item.dir === 'up' ? 1.8 : 0}
              totalFrames={105}
              exit="auto"
            >
              <div
                style={{
                  padding: 32,
  borderRadius: theme.radius.lg,
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
  }}
              >
                <div style={{fontSize: 28,
  fontWeight: 600,
  color: theme.colors.accent}}>{item.title}</div>
                <div style={{fontSize: 20,
  fontFamily: theme.fonts.mono,
  color: theme.colors.textSecondary}}>
                  {item.label}
                </div>
              </div>
            </MaskedRise>
          ))}
        </div>
      </div>
    </VideoStageLayout>
  );
};

export const BlurFocusRevealDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={88}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 36,
  alignItems: 'center',
  width: '100%'}}>
        <BlurFocusReveal fromBlurPx={16} fromScale={0.93} fromY={14} durationFrames={28} totalFrames={105} exit="auto">
          <div
            style={{
              padding: '44px 64px',
  borderRadius: theme.radius.lg,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${theme.colors.accent}`,
  textAlign: 'center',
  }}
          >
            <Latex
              latex="\int_a^b f'(x)\,
  dx = f(b) - f(a)"
              displayMode
              fontSize={58}
              colorMap={{'f\'(x)': 0,
  'f(b)': 'accent',
  'f(a)': 'success'}}
            />
          </div>
        </BlurFocusReveal>
        <div style={{display: 'flex',
  gap: 28}}>
          <BlurFocusReveal delayFrames={14} fromBlurPx={12} fromScale={1.06} fromY={-8} durationFrames={24}>
            <div style={{padding: '22px 32px',
  borderRadius: theme.radius.md,
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  fontSize: 24,
  color: theme.colors.textSecondary}}>
              Foreground Focus-In (fromScale=1.06)
            </div>
          </BlurFocusReveal>
          <BlurFocusReveal delayFrames={24} quality="fast" durationFrames={24}>
            <div style={{padding: '22px 32px',
  borderRadius: theme.radius.md,
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  fontSize: 24,
  color: theme.colors.textSecondary}}>
              Auto-Degrades Blur on quality=&quot;fast&quot;
            </div>
          </BlurFocusReveal>
        </div>
      </div>
    </VideoStageLayout>
  );
};

export const ArcMotionDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={64}>
      <div style={{position: 'relative',
  width: 1440,
  height: 780,
  borderRadius: theme.radius.lg,
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`}}>
        <div style={{position: 'absolute',
  left: 160,
  top: 560,
  transform: 'translate(-50%, -50%)',
  padding: '14px 24px',
  borderRadius: theme.radius.md,
  backgroundColor: theme.colors.background,
  border: `2px solid ${theme.colors.border}`,
  fontSize: 24,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
          A (Origin)
        </div>
        <div style={{position: 'absolute',
  left: 1260,
  top: 240,
  transform: 'translate(-50%, -50%)',
  padding: '14px 24px',
  borderRadius: theme.radius.md,
  backgroundColor: theme.colors.background,
  border: `2px solid ${theme.colors.tones.success.ink}`,
  fontSize: 24,
  fontWeight: 600,
  color: theme.colors.tones.success.ink}}>
          B (Target)
        </div>
        <ArcMotion
          from={{x: 160,
  y: 560}}
          to={{x: 1260,
  y: 240}}
          curvature={0.34}
          autoOrient
          showGhostPath
          ghostPathColor={theme.colors.accent}
          delayFrames={8}
          durationFrames={56}
          easing="editorialOut"
        >
          <div
            style={{
              padding: '14px 22px',
  borderRadius: 999,
  backgroundColor: theme.colors.accent,
  color: theme.colors.textOnAccent,
  fontSize: 24,
  fontWeight: 600,
  boxShadow: '0 10px 28px rgba(0, 0, 0, 0.35)',
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  }}
          >
            <span>Arc Packet</span>
            <span>→</span>
          </div>
        </ArcMotion>
        <ArcMotion
          from={{x: 160,
  y: 560}}
          to={{x: 1260,
  y: 240}}
          curvature={-0.25}
          showGhostPath
          ghostPathColor={theme.colors.tones.warning.ink}
          delayFrames={22}
          durationFrames={56}
          springPreset="gentle"
        >
          <div
            style={{
              padding: '12px 20px',
  borderRadius: theme.radius.md,
  backgroundColor: theme.colors.tones.warning.ink,
  color: '#0f172a',
  fontSize: 22,
  fontWeight: 600,
  }}
          >
            <Latex latex="\Delta E = h\nu" fontSize={26} color="#0f172a" />
          </div>
        </ArcMotion>
      </div>
    </VideoStageLayout>
  );
};

export const FlipCard3DDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={88}>
      <div style={{display: 'flex',
  gap: 48,
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%'}}>
        <FlipCard3D
          delayFrames={28}
          durationFrames={34}
          springPreset="gentle"
          dynamicShading
          style={{width: 560,
  height: 340}}
          front={
            <div
              style={{
                width: '100%',
  height: '100%',
  borderRadius: theme.radius.lg,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${theme.colors.accent}`,
  padding: 40,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 18,
  }}
            >
              <div style={{fontSize: 22,
  fontFamily: theme.fonts.mono,
  color: theme.colors.accent}}>
                ĐỀ BÀI (FRONT FACE · 0°)
              </div>
              <Latex latex="\int_0^2 x^2\,
  dx = \;?" displayMode fontSize={48} />
            </div>
          }
          back={
            <div
              style={{
                width: '100%',
  height: '100%',
  borderRadius: theme.radius.lg,
  backgroundColor: theme.colors.surfaceElevated,
  border: `2px solid ${theme.colors.tones.success.ink}`,
  padding: 40,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 18,
  }}
            >
              <div style={{fontSize: 22,
  fontFamily: theme.fonts.mono,
  color: theme.colors.tones.success.ink}}>
                LỜI GIẢI (BACK FACE · 180°)
              </div>
              <Latex latex="\left[\frac{x^3}{3}\right]_0^2 = \frac{8}{3}" displayMode fontSize={48} color={theme.colors.tones.success.ink} />
            </div>
          }
        />

        <FlipCard3D
          delayFrames={10}
          durationFrames={30}
          fromAngleDeg={-78}
          axis="x"
          style={{width: 480,
  height: 340}}
          front={
            <div
              style={{
                width: '100%',
  height: '100%',
  borderRadius: theme.radius.lg,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${theme.colors.tones.warning.ink}`,
  padding: 40,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: 16,
  }}
            >
              <div style={{fontSize: 22,
  fontFamily: theme.fonts.mono,
  color: theme.colors.tones.warning.ink}}>
                UNFOLD MODE (axis=&quot;x&quot;)
              </div>
              <div style={{fontSize: 30,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
                Mở gập bản vẽ từ -78° → 0°
              </div>
              <div style={{fontSize: 22,
  color: theme.colors.textSecondary}}>
                Tự chuyển sang cross-fade phẳng khi reducedMotion = true.
              </div>
            </div>
          }
        />
      </div>
    </VideoStageLayout>
  );
};

export const EmphasisImpulseDemo: React.FC = () => {
  const theme = useVideoTheme();
  const impulses: Array<{type: 'pop' | 'shake-x' | 'nod-y' | 'wiggle' | 'jello-squash' | 'heartbeat' | 'float-ambient'; delay: number; color: string; desc: string}> = [
    {type: 'pop',
  delay: 8,
  color: theme.colors.accent,
  desc: 'thereAndBack scale'},
  {type: 'shake-x',
  delay: 22,
  color: theme.colors.tones.danger.ink,
  desc: 'damped error shake'},
  {type: 'nod-y',
  delay: 36,
  color: theme.colors.tones.success.ink,
  desc: 'vertical confirm nod'},
  {type: 'wiggle',
  delay: 50,
  color: theme.colors.tones.warning.ink,
  desc: 'Manim Wiggle ±5.5°'},
  {type: 'jello-squash',
  delay: 64,
  color: theme.colors.series[1],
  desc: 'sx * sy = 1 squash'},
  {type: 'heartbeat',
  delay: 78,
  color: theme.colors.series[2],
  desc: 'double pulse beat'},
  {type: 'float-ambient',
  delay: 0,
  color: theme.colors.series[3],
  desc: 'continuous float'},
  ];

  return (
    <VideoStageLayout padding={72}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 28,
  width: '100%',
  maxWidth: 1400}}>
        <div style={{fontSize: 40,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
          EmphasisImpulse — 7 Manim-Inspired Closed-Form Micro-Impulses
        </div>
        <div style={{display: 'grid',
  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  gap: 24}}>
          {impulses.map((item) => (
            <EmphasisImpulse
              key={item.type}
              type={item.type}
              atFrame={item.delay}
              durationFrames={item.type === 'float-ambient' ? 60 : 26}
              repeatEveryFrames={item.type === 'float-ambient' ? 0 : 90}
              intensity={1.15}
            >
              <div
                style={{
                  padding: '28px 22px',
  borderRadius: theme.radius.lg,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${item.color}`,
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
  }}
              >
                <div style={{fontSize: 26,
  fontWeight: 600,
  fontFamily: theme.fonts.mono,
  color: item.color}}>
                  {item.type}
                </div>
                <div style={{fontSize: 20,
  color: theme.colors.textSecondary}}>{item.desc}</div>
              </div>
            </EmphasisImpulse>
          ))}
        </div>
      </div>
    </VideoStageLayout>
  );
};

export const SvgMotionGroupDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={72}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 20,
  width: '100%',
  maxWidth: 1320}}>
        <div style={{fontSize: 38,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
          SvgMotionGroup — Exact User-Space Anchor Matrix inside &lt;svg&gt;
        </div>
        <svg viewBox="0 0 1200 520" style={{width: '100%',
  height: 'auto',
  display: 'block',
  backgroundColor: theme.colors.surface,
  borderRadius: theme.radius.lg,
  border: `1px solid ${theme.colors.border}`}}>
          <circle cx={320} cy={260} r={8} fill={theme.colors.tones.danger.ink} />
          <text x={320} y={440} textAnchor="middle" fill={theme.colors.textSecondary} fontSize={24}>
            origin=[320,
  260] · rotate -45° → 0° &amp; scale
          </text>
          <SvgMotionGroup origin={[320,
  260]} fromScale={0.45} fromRotateDeg={-45} fromOpacity={0} springPreset="bouncy" delayFrames={8}>
            <polygon points="320, 130 432, 325 208, 325" fill="none" stroke={theme.colors.accent} strokeWidth={5} />
            <circle cx={320} cy={260} r={42} fill={theme.colors.accentSoft} stroke={theme.colors.accent} strokeWidth={3} />
          </SvgMotionGroup>

          <circle cx={860} cy={260} r={8} fill={theme.colors.tones.success.ink} />
          <text x={860} y={440} textAnchor="middle" fill={theme.colors.textSecondary} fontSize={24}>
            origin=[860,
  260] · squashStretch=0.18
          </text>
          <SvgMotionGroup origin={[860,
  260]} fromX={140} fromScale={0.5} squashStretch={0.18} springPreset="snappy" delayFrames={16} totalFrames={100} exit="auto">
            <rect x={750} y={170} width={220} height={180} rx={20} fill={theme.colors.surfaceElevated} stroke={theme.colors.tones.success.ink} strokeWidth={4} />
            <SvgLatex latex="\vec{v}_0" x={860} y={260} fontSize={44} color={theme.colors.tones.success.ink} />
          </SvgMotionGroup>
        </svg>
      </div>
    </VideoStageLayout>
  );
};

export const StrokeDrawDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={72}>
      <div style={{display: 'flex',
  flexDirection: 'column',
  gap: 20,
  width: '100%',
  maxWidth: 1320}}>
        <div style={{fontSize: 38,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
          StrokeDraw — SSR-Safe pathLength=1 (Manim Write &amp; DrawBorderThenFill)
        </div>
        <svg viewBox="0 0 1200 500" style={{width: '100%',
  height: 'auto',
  display: 'block',
  backgroundColor: theme.colors.surface,
  borderRadius: theme.radius.lg,
  border: `1px solid ${theme.colors.border}`}}>
          <StrokeDraw direction="forward" durationFrames={38} delayFrames={4} fillFadeRatio={0.3} targetFillOpacity={0.22}>
            <polygon
              points="210, 110 340, 330 80, 330"
              fill={theme.colors.accent}
              stroke={theme.colors.accent}
              strokeWidth={5}
              strokeLinejoin="round"
            />
          </StrokeDraw>
          <text x={210} y={390} textAnchor="middle" fill={theme.colors.textSecondary} fontSize={22}>
            forward + fillFadeRatio=0.3
          </text>

          <StrokeDraw direction="center-out" durationFrames={42} delayFrames={16}>
            <path
              d="M 430 240 Q 515 90 600 240 T 770 240"
              fill="none"
              stroke={theme.colors.tones.warning.ink}
              strokeWidth={6}
              strokeLinecap="round"
            />
          </StrokeDraw>
          <text x={600} y={390} textAnchor="middle" fill={theme.colors.textSecondary} fontSize={22}>
            center-out (symmetric write)
          </text>

          <StrokeDraw direction="reverse" durationFrames={40} delayFrames={28} fillFadeRatio={0.28} targetFillOpacity={0.25}>
            <circle
              cx={990}
              cy={220}
              r={105}
              fill={theme.colors.tones.success.ink}
              stroke={theme.colors.tones.success.ink}
              strokeWidth={5}
            />
          </StrokeDraw>
          <text x={990} y={390} textAnchor="middle" fill={theme.colors.textSecondary} fontSize={22}>
            reverse + fillFadeRatio=0.28
          </text>
        </svg>
      </div>
    </VideoStageLayout>
  );
};

export const MorphContainerDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={64}>
      <div style={{position: 'relative',
  width: 1440,
  height: 780,
  borderRadius: theme.radius.lg,
  backgroundColor: theme.colors.background,
  border: `1px solid ${theme.colors.border}`,
  overflow: 'hidden'}}>
        <MorphContainer
          transitionFrames={28}
          springPreset="gentle"
          states={[
            {
              atFrame: 0,
  x: 72,
  y: 64,
  width: 340,
  height: 110,
  borderRadius: 18,
  backgroundColor: theme.colors.surface,
  borderColor: theme.colors.accent,
  borderWidth: 2,
  },
  {
              atFrame: 42,
  x: 260,
  y: 190,
  width: 920,
  height: 400,
  borderRadius: 28,
  backgroundColor: theme.colors.surfaceElevated,
  borderColor: theme.colors.tones.success.ink,
  borderWidth: 3,
  },
  {
              atFrame: 96,
  x: 880,
  y: 540,
  width: 480,
  height: 150,
  borderRadius: 999,
  backgroundColor: theme.colors.surface,
  borderColor: theme.colors.tones.warning.ink,
  borderWidth: 3,
  },
  ]}
        >
          {(curr) => (
            <div
              style={{
                width: '100%',
  height: '100%',
  padding: 28,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 12,
  textAlign: 'center',
  }}
            >
              <div style={{fontSize: 20,
  fontFamily: theme.fonts.mono,
  color: curr.borderColor}}>
                State #{curr.stateIndex + 1} · {Math.round(curr.width)}×{Math.round(curr.height)}px · r={Math.round(curr.borderRadius)}
              </div>
              {curr.stateIndex === 1 ? (
                <Latex latex="\Delta E = h\nu = \frac{hc}{\lambda}" displayMode fontSize={48} />
              ) : (
                <div style={{fontSize: 28,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
                  {curr.stateIndex === 0 ? 'Magic Move Card' : 'Docked Summary Pill'}
                </div>
              )}
            </div>
          )}
        </MorphContainer>
      </div>
    </VideoStageLayout>
  );
};

export const MotionChoreographyDemo: React.FC = () => {
  const theme = useVideoTheme();
  const stage = useStageContext();
  const isCompact = stage.isPortrait || stage.aspectRatio < 1.15;

  return (
    <VideoStageLayout padding={0}>
      <VideoSafeAreaBox style={{display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  width: '100%',
  height: '100%'}}>
        <MotionChoreography defaultOverlapRatio={0.3} gap={isCompact ? 24 : 32}>
          <MotionBeat durationFrames={26}>
            <VideoKineticText
              text="Định lý Cơ bản của Giải tích"
              preset="mask-up"
              splitBy="word"
              totalRevealFrames={22}
              style={{fontSize: isCompact ? 50 : 62,
  fontWeight: 600,
  color: theme.colors.textPrimary}}
            />
          </MotionBeat>

          <MotionBeat durationFrames={28} overlapRatio={0.25}>
            <BlurFocusReveal fromBlurPx={14} fromScale={0.95} durationFrames={24}>
              <div
                style={{
                  padding: isCompact ? '24px 28px' : '28px 44px',
  borderRadius: theme.radius.lg,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${theme.colors.accent}`,
  display: 'flex',
  flexDirection: isCompact ? 'column' : 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 24,
  }}
              >
                <Latex latex="\int_0^2 x^2\,
  dx = \frac{8}{3}" displayMode fontSize={isCompact ? 42 : 50} />
                <div style={{display: 'flex',
  alignItems: 'center',
  gap: 16}}>
                  <span style={{fontSize: 24,
  color: theme.colors.textSecondary}}>Giá trị số:</span>
                  <VideoAnimatedNumber
                    from={0}
                    to={2.667}
                    decimals={3}
                    durationFrames={28}
                    style={{fontSize: 46,
  fontWeight: 600,
  color: theme.colors.tones.success.ink}}
                  />
                </div>
              </div>
            </BlurFocusReveal>
          </MotionBeat>

          <MotionBeat durationFrames={32}>
            <StaggerGroup
              layout="grid"
              columns={isCompact ? 1 : 3}
              effect="masked-rise"
              order="center-out"
              totalStaggerFrames={28}
              lagRatio={0.25}
              gap={18}
            >
              {[
                {step: '1. Nguyên hàm',
  desc: 'F(x) = x³/3'},
  {step: '2. Thế cận',
  desc: 'F(2) - F(0)'},
  {step: '3. Kết luận',
  desc: 'Diện tích = 8/3'},
  ].map((card) => (
                <div
                  key={card.step}
                  style={{
                    padding: '20px 24px',
  borderRadius: theme.radius.md,
  backgroundColor: theme.colors.surfaceElevated,
  border: `1px solid ${theme.colors.border}`,
  display: 'flex',
  flexDirection: 'column',
  gap: 6,
  }}
                >
                  <div style={{fontSize: 24,
  fontWeight: 600,
  color: theme.colors.accent}}>{card.step}</div>
                  <div style={{fontSize: 21,
  color: theme.colors.textSecondary}}>{card.desc}</div>
                </div>
              ))}
            </StaggerGroup>
          </MotionBeat>
        </MotionChoreography>
      </VideoSafeAreaBox>
    </VideoStageLayout>
  );
};

export const PrismSplitRevealDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <VideoAuroraMeshBackdrop intensity={0.9} periodFrames={180} />
      <div
        style={{
          position: 'relative',
  zIndex: 1,
  display: 'flex',
  flexDirection: 'column',
  gap: 36,
  alignItems: 'center',
  }}
      >
        <PrismSplitReveal spreadPx={28} durationFrames={30} springPreset="snappy">
          <div style={{fontSize: 64,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
            PrismSplitReveal
          </div>
        </PrismSplitReveal>
        <PrismSplitReveal delayFrames={14} spreadPx={24} durationFrames={28}>
          <VideoSurfaceCard elevation="lg" padding={36} radius="lg">
            <Latex latex="n(\lambda) = A + \frac{B}{\lambda^2}" fontSize={44} />
          </VideoSurfaceCard>
        </PrismSplitReveal>
      </div>
    </VideoStageLayout>
  );
};
