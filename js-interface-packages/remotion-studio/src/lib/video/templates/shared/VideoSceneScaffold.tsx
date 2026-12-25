import React from 'react';
import {
  resolveSpacing,
  toRgba,
  useMotionProgress,
  useRenderCapabilities,
  useSafeFrame,
  useSafeVideoConfig,
  useVideoTheme,
} from '@lib/core';
import { VideoSceneShell } from '../../stage/shell/VideoSceneShell';
import { useStageContext } from '../../stage/shell/VideoStageLayout';
import {
  DEFAULT_STAGGER_FRAMES,
  resolveSceneEntranceOpacity,
  resolveSceneProgress,
  resolveStaggeredReveal,
  type VideoSceneTemplateBaseProps,
} from './video-template-helpers';

export interface VideoSceneScaffoldProps extends VideoSceneTemplateBaseProps {
  purpose: string;
  defaultEyebrow: string;
  defaultTitle: string;
  groupTag?: string;
  accentStrip?: boolean;
}

/**
 * Shared deterministic scaffold for all 28 canonical Video*Scene templates.
 */
export const VideoSceneScaffold: React.FC<VideoSceneScaffoldProps> = ({
  purpose,
  defaultEyebrow,
  defaultTitle,
  title,
  subtitle,
  eyebrow,
  highlights,
  caption,
  footer,
  delayFrames = 0,
  staggerFrames = DEFAULT_STAGGER_FRAMES,
  showProgressBar = true,
  surfaceMode = 'read',
  archetype = 'asymmetric-split',
  chromeVariant = 'standard',
  density = 'standard',
  opticalCenterLift = false,
  showDevMeta = false,
  groupTag,
  accentStrip = true,
  style,
  children,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const { durationInFrames } = useSafeVideoConfig();
  const { reducedMotion } = useRenderCapabilities();
  const stage = useStageContext();
  const stageScale = Math.max(0.62, Math.min(1, Math.min(stage.width / 1920, stage.height / 1080)));
  const sceneTitleSize = Math.round(Math.min(54, theme.typography.headingSize * 0.92) * stageScale);
  const eyebrowFontSize = Math.max(
    Math.round(theme.typography.scaleFloors.minCaptionPx * stageScale * 0.78),
    Math.round(theme.typography.captionSize * 0.78 * stageScale),
  );
  const subtitleFontSize = Math.max(
    Math.round(theme.typography.scaleFloors.minBodyPx * stageScale),
    Math.round(theme.typography.subtitleSize * 0.72 * stageScale),
  );
  const isCenteredHero = archetype === 'editorial-hero';
  const showEyebrowBadge = chromeVariant === 'standard';
  const effectiveShowProgress = showProgressBar && chromeVariant === 'standard';
  const applyOpticalLift = opticalCenterLift || isCenteredHero;
  const shellGap = resolveSpacing(theme, 's4', density, stageScale);
  const bodyGap = resolveSpacing(theme, 's4', density, stageScale);
  const opacity = resolveSceneEntranceOpacity(frame, delayFrames, 12, reducedMotion);
  const { progress: headerMotion } = useMotionProgress({
    delayFrames,
    easing: 'spring',
    damping: 18,
    stiffness: 140,
  });
  const headerShiftY = reducedMotion ? '0.00' : ((1 - headerMotion) * 16).toFixed(2);
  const progressPct = Math.round(
    resolveSceneProgress(frame, durationInFrames) * 100,
  );

  const headerNode =
    chromeVariant === 'immersive' ? undefined : (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: isCenteredHero ? 'center' : 'flex-start',
          textAlign: isCenteredHero ? 'center' : 'left',
          gap: resolveSpacing(theme, 's2', density, stageScale),
          transform: `translateY(${headerShiftY}px)`,
        }}
      >
        {showEyebrowBadge ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span
              style={{
                display: 'inline-block',
                padding: `${Math.max(3, Math.round(4 * stageScale))}px ${Math.max(10, Math.round(12 * stageScale))}px`,
                borderRadius: 999,
                backgroundColor: theme.colors.accentSoft,
                border: `1px solid ${toRgba(theme.colors.accent, 0.4)}`,
                color: theme.colors.textPrimary,
                fontSize: eyebrowFontSize,
                fontWeight: 700,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              {eyebrow ?? defaultEyebrow}
            </span>
            {showDevMeta && groupTag ? (
              <span
                style={{
                  fontSize: eyebrowFontSize,
                  color: theme.colors.textMuted,
                  fontFamily: theme.typography.monoFamily,
                  letterSpacing: '0.04em',
                }}
              >
                {groupTag}
              </span>
            ) : null}
          </div>
        ) : null}
        <div
          style={{
            fontSize: sceneTitleSize,
            fontWeight: 800,
            color: theme.colors.textPrimary,
            lineHeight: theme.typography.lineHeights.display,
            letterSpacing: theme.typography.letterSpacings.display,
            textWrap: 'balance',
            maxWidth: `${theme.typography.measureMaxCh}ch`,
          }}
        >
          {title ?? defaultTitle}
        </div>
        {subtitle ? (
          <div
            style={{
              fontSize: subtitleFontSize,
              color: theme.colors.textSecondary,
              lineHeight: theme.typography.lineHeights.body,
              textWrap: 'pretty',
              maxWidth: `${theme.typography.measureMaxCh}ch`,
            }}
          >
            {subtitle}
          </div>
        ) : null}
      </div>
    );

  const hasFooterContent =
    chromeVariant !== 'immersive' &&
    (Boolean(footer) ||
      Boolean(highlights && highlights.length > 0) ||
      Boolean(caption) ||
      effectiveShowProgress);

  const footerNode = hasFooterContent ? (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        paddingTop: 12,
        borderTop: `1px solid ${theme.colors.borderSubtle}`,
      }}
    >
      {highlights && highlights.length > 0 ? (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {highlights.map((item, idx) => {
            const reveal = resolveStaggeredReveal(
              frame,
              idx,
              staggerFrames,
              delayFrames + 6,
              12,
              reducedMotion,
            );
            return (
              <span
                key={idx}
                style={{
                  padding: '6px 12px',
                  borderRadius: theme.layout.radiusSm,
                  backgroundColor: theme.colors.surfaceElevated,
                  border: `1px solid ${theme.colors.border}`,
                  color: theme.colors.textPrimary,
                  fontSize: theme.typography.captionSize,
                  fontWeight: 600,
                  opacity: reveal.opacity,
                  transform: `translateY(${reveal.translateY}px)`,
                }}
              >
                {item}
              </span>
            );
          })}
        </div>
      ) : null}
      {caption ? (
        <div
          style={{
            fontSize: theme.typography.captionSize,
            color: theme.colors.textMuted,
          }}
        >
          {caption}
        </div>
      ) : null}
      {footer}
      {effectiveShowProgress ? (
        <div
          data-video-scene-progress="true"
          style={{
            width: '100%',
            height: 4,
            borderRadius: 999,
            backgroundColor: toRgba(theme.colors.textMuted, 0.2),
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: '100%',
              backgroundColor: theme.colors.accent,
            }}
          />
        </div>
      ) : null}
    </div>
  ) : undefined;

  return (
    <VideoSceneShell
      header={headerNode}
      footer={footerNode}
      gap={shellGap}
      style={{
        opacity,
        ...style,
      }}
    >
      <div
        data-video-scene-purpose={purpose}
        data-video-scene-surface={surfaceMode}
        data-video-scene-archetype={archetype}
        data-video-scene-chrome={chromeVariant}
        data-video-scene-density={density}
        style={{
          width: '100%',
          flex: 1,
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          overflow: 'hidden',
          ...(surfaceMode === 'read' || surfaceMode === 'experience'
            ? {
                backgroundColor: 'transparent',
                border: 'none',
                borderTop: 'none',
                padding: 0,
              }
            : surfaceMode === 'operate'
              ? {
                  backgroundColor: theme.colors.surfaceElevated,
                  border: `1px solid ${theme.colors.border}`,
                  borderTop: `1px solid ${theme.colors.border}`,
                  borderRadius: theme.layout.radiusLg,
                  padding: Math.round(theme.layout.panelPadding * 0.85 * stageScale),
                }
              : {
                  backgroundColor: theme.colors.surface,
                  border: `1px solid ${toRgba(theme.colors.accent, 0.35)}`,
                  borderTop: accentStrip
                    ? `3px solid ${theme.colors.accent}`
                    : `1px solid ${toRgba(theme.colors.accent, 0.35)}`,
                  borderRadius: theme.layout.radiusLg,
                  padding: Math.round(theme.layout.panelPadding * 0.85 * stageScale),
                }),
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            marginBlock: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: bodyGap,
            width: '100%',
            minHeight: 0,
            transform: applyOpticalLift ? 'translateY(-3.5%)' : undefined,
          }}
        >
          {children}
        </div>
      </div>
    </VideoSceneShell>
  );
};
