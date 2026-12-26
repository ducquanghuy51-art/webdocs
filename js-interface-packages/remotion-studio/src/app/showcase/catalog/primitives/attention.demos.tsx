import React from 'react';
import {useVideoTheme} from '@lib/core';
import {
  Latex,
  VideoSpotlightMask,
  VideoHighlighterSweep,
  VideoPulseWave,
  VideoSvgPulseWave,
  VideoSvgLeaderCallout,
  VideoLeaderCalloutGroup,
} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const VideoSpotlightMaskDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <div
        style={{
          display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: 36,
  width: 1520,
  }}
      >
        {[
          {title: 'Bước 1: Giả thiết',
  latex: 'X \\sim \\mathcal{N}(\\mu, \\sigma^2)'},
  {title: 'Bước 2: Chuẩn hóa',
  latex: 'Z = \\frac{X - \\mu}{\\sigma}'},
  {title: 'Bước 3: Kết luận',
  latex: 'P(|Z| \\le 1.96) = 95\\%'},
  ].map((card) => (
          <div
            key={card.title}
            style={{
              height: 360,
  padding: 36,
  borderRadius: 20,
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 24,
  }}
          >
            <div style={{fontSize: 28,
  fontWeight: 600,
  color: theme.colors.textPrimary}}>
              {card.title}
            </div>
            <Latex latex={card.latex} fontSize={36} color={theme.colors.accent} />
          </div>
        ))}
      </div>

      <VideoSpotlightMask
        unit="px"
        transitionFrames={22}
        featherPx={14}
        targets={[
          {
            atFrame: 0,
  group: 'step1',
  x: 432,
  y: 540,
  width: 495,
  height: 390,
  borderRadius: 24,
  label: {text: 'Phân phối gốc',
  placement: 'top'},
  },
  {
            atFrame: 48,
  group: 'compare',
  x: 432,
  y: 540,
  width: 495,
  height: 390,
  borderRadius: 24,
  label: {latex: 'X',
  placement: 'bottom'},
  },
  {
            atFrame: 48,
  group: 'compare',
  x: 1488,
  y: 540,
  width: 495,
  height: 390,
  borderRadius: 24,
  label: {text: 'Đối chiếu 95%',
  placement: 'bottom'},
  },
  {
            atFrame: 96,
  group: 'step3',
  x: 960,
  y: 540,
  width: 495,
  height: 390,
  borderRadius: 24,
  label: {latex: 'Z',
  placement: 'top'},
  },
  ]}
      />
    </VideoStageLayout>
  );
};

export const VideoHighlighterSweepDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={90}>
      <div
        style={{
          display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '32px 64px',
  width: 1540,
  fontSize: 36,
  fontWeight: 600,
  color: theme.colors.textPrimary,
  }}
      >
        <div style={{display: 'flex',
  alignItems: 'center',
  gap: 18}}>
          <span>Marker:</span>
          <VideoHighlighterSweep variant="marker" delayFrames={4} durationFrames={20}>
            <span>Xác suất Bayes</span>
          </VideoHighlighterSweep>
        </div>

        <div style={{display: 'flex',
  alignItems: 'center',
  gap: 18}}>
          <span>Box:</span>
          <VideoHighlighterSweep variant="box" delayFrames={12} durationFrames={22} padding={10} color={theme.colors.accent}>
            <Latex latex="F'(x) = f(x)" fontSize={36} />
          </VideoHighlighterSweep>
        </div>

        <div style={{display: 'flex',
  alignItems: 'center',
  gap: 18}}>
          <span>Underline:</span>
          <VideoHighlighterSweep variant="underline" delayFrames={20} durationFrames={22} color={theme.colors.accent}>
            <Latex latex="\int_a^b f(x)\,
  dx" fontSize={36} />
          </VideoHighlighterSweep>
        </div>

        <div style={{display: 'flex',
  alignItems: 'center',
  gap: 18}}>
          <span>Double Underline:</span>
          <VideoHighlighterSweep variant="double-underline" delayFrames={30} durationFrames={22} color={theme.colors.tones.success.ink}>
            <Latex latex="E = mc^2" fontSize={38} color={theme.colors.tones.success.ink} />
          </VideoHighlighterSweep>
        </div>

        <div style={{display: 'flex',
  alignItems: 'center',
  gap: 18}}>
          <span>Cross (Triệt tiêu):</span>
          <VideoHighlighterSweep variant="cross" delayFrames={42} durationFrames={22} padding={8}>
            <Latex latex="2x" fontSize={38} />
          </VideoHighlighterSweep>
          <VideoHighlighterSweep variant="strikethrough" delayFrames={52} durationFrames={18} padding={6}>
            <Latex latex="+ 0" fontSize={38} />
          </VideoHighlighterSweep>
        </div>

        <div style={{display: 'flex',
  alignItems: 'center',
  gap: 20}}>
          <span>Circle &amp; Wave:</span>
          <VideoHighlighterSweep variant="circle" delayFrames={60} durationFrames={22} padding={10} color={theme.colors.tones.warning.ink}>
            <Latex latex="\Delta > 0" fontSize={36} />
          </VideoHighlighterSweep>
          <VideoHighlighterSweep variant="underline-wave" delayFrames={70} durationFrames={20} padding={8} color={theme.colors.tones.danger.ink}>
            <span>Lưu ý dấu</span>
          </VideoHighlighterSweep>
        </div>
      </div>
    </VideoStageLayout>
  );
};

export const VideoPulseWaveDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={80}>
      <div style={{display: 'flex',
  alignItems: 'center',
  gap: 76}}>
        <VideoPulseWave maxRadius={92} minRadius={18} rings={3} color={theme.colors.accent}>
          <div
            style={{
              padding: '20px 34px',
  borderRadius: 999,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${theme.colors.accent}`,
  fontSize: 28,
  fontWeight: 600,
  color: theme.colors.textPrimary,
  }}
          >
            Circle Beacon
          </div>
        </VideoPulseWave>

        <VideoPulseWave
          shape="rect"
          boxWidth={230}
          boxHeight={86}
          maxRadius={58}
          minRadius={16}
          borderRadius={16}
          rings={3}
          color={theme.colors.tones.success.ink}
        >
          <div
            style={{
              width: 230,
  height: 86,
  borderRadius: 16,
  backgroundColor: theme.colors.surface,
  border: `2px solid ${theme.colors.tones.success.ink}`,
  fontSize: 26,
  fontWeight: 600,
  color: theme.colors.textPrimary,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  }}
          >
            Rect Border Ripple
          </div>
        </VideoPulseWave>

        <svg
          width={420}
          height={320}
          viewBox="0 0 420 320"
          style={{
            backgroundColor: theme.colors.surface,
  borderRadius: 20,
  border: `1px solid ${theme.colors.border}`,
  }}
        >
          <line x1={30} y1={260} x2={390} y2={260} stroke={theme.colors.axis} strokeWidth={2} />
          <line x1={60} y1={30} x2={60} y2={290} stroke={theme.colors.axis} strokeWidth={2} />
          <path
            d="M 60 240 Q 210 40 360 220"
            fill="none"
            stroke={theme.colors.tones.success.ink}
            strokeWidth={4}
          />
          <VideoSvgPulseWave
            cx={210}
            cy={135}
            shape="crosshair"
            rings={3}
            minRadius={10}
            maxRadius={58}
            color={theme.colors.tones.warning.ink}
            mode="loop"
            periodFrames={48}
          />
          <text
            x={210}
            y={46}
            textAnchor="middle"
            fill={theme.colors.textPrimary}
            fontSize={20}
            fontWeight={600}
            fontFamily={theme.fonts.body}
          >
            VideoSvgPulseWave (Crosshair)
          </text>
        </svg>
      </div>
    </VideoStageLayout>
  );
};

export const VideoLeaderCalloutDemo: React.FC = () => {
  const theme = useVideoTheme();
  return (
    <VideoStageLayout padding={64}>
      <div
        style={{
          position: 'relative',
  width: 1520,
  height: 680,
  borderRadius: 24,
  backgroundColor: theme.colors.surface,
  border: `1px solid ${theme.colors.border}`,
  overflow: 'hidden',
  }}
      >
        <svg
          width={1520}
          height={680}
          viewBox="0 0 1520 680"
          style={{display: 'block'}}
        >
          <line x1={120} y1={560} x2={1380} y2={560} stroke={theme.colors.axis} strokeWidth={2} />
          <line x1={220} y1={70} x2={220} y2={600} stroke={theme.colors.axis} strokeWidth={2} />
          <path
            d="M 220 520 C 440 500 540 160 720 160 C 900 160 1000 440 1280 280"
            fill="none"
            stroke={theme.colors.accent}
            strokeWidth={5}
          />
          <VideoSvgLeaderCallout
            anchorX={720}
            anchorY={160}
            placement="top-left"
            distancePx={125}
            routing="elbow-45"
            marker="ring"
            latex="f'(x_0) = 0"
            badgeWidth={195}
            badgeHeight={54}
            color={theme.colors.tones.warning.ink}
            delayFrames={6}
            durationFrames={26}
          />
        </svg>

        <VideoLeaderCalloutGroup
          width={1520}
          height={680}
          minGapPx={96}
          delayFrames={24}
          staggerFrames={14}
          items={[
            {
              id: 'c1',
  anchorX: 890,
  anchorY: 295,
  labelX: 1120,
  labelY: 270,
  routing: 'elbow-45',
  marker: 'dot',
  title: 'Điểm uốn đồ thị',
  latex: "f''(x_1) = 0",
  color: theme.colors.tones.success.ink,
  badgeVariant: 'glass',
  },
  {
              id: 'c2',
  anchorX: 1015,
  anchorY: 345,
  labelX: 1120,
  labelY: 290,
  routing: 'orthogonal',
  marker: 'arrow',
  title: 'Chống đè nhãn tự động',
  subtitle: 'VideoLeaderCalloutGroup tách dọc',
  color: theme.colors.accent,
  badgeVariant: 'solid',
  },
  ]}
        />
      </div>
    </VideoStageLayout>
  );
};
