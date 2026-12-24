import React from 'react';
import {UnifiedSceneView} from '@webdocs/scene-renderer';
import {useRenderCapabilities, useSafeFrame, useVideoTheme} from '@lib/core';
import type {SceneIR} from '@webdocs/scene-renderer';
import {resolveVideoUnifiedTheme} from '../theme/theme-mapper';
import {computeScenePlaybackProgress} from '../runtime/scene-helpers';

export interface FastSceneViewProps {
  scene: SceneIR;
  delayFrames?: number;
  durationFrames?: number;
  progressOverride?: number;
  stepIndex?: number;
  latexOverlayMode?: 'dom-overlay' | 'svg-foreign-object';
  background?: string;
  style?: React.CSSProperties;
}

/**
 * Canonical Remotion SVG renderer for any `SceneIR` produced by
 * `js-compute-packages`, powered by `@webdocs/scene-renderer`.
 */
export const FastSceneView: React.FC<FastSceneViewProps> = ({
  scene,
  delayFrames = 0,
  durationFrames = 30,
  progressOverride,
  stepIndex,
  latexOverlayMode = 'svg-foreign-object',
  background,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedBg = background ?? theme.colors.background;
  const unifiedTheme = resolveVideoUnifiedTheme(theme.mode);
  const frame = useSafeFrame();
  const {reducedMotion} = useRenderCapabilities();
  const autoProgress = reducedMotion ? 1 : computeScenePlaybackProgress(frame, delayFrames, durationFrames);
  const progress = Math.max(0, Math.min(1, progressOverride ?? autoProgress));

  return (
    <div
      style={{
        width: scene.width,
        maxWidth: '100%',
        background: resolvedBg,
        borderRadius: theme.layout.radiusMd,
        overflow: 'hidden',
        ...style,
      }}
    >
      <UnifiedSceneView
        scene={scene}
        theme={unifiedTheme}
        playback={{stepIndex, progress}}
        latexOverlay={{enabled: true, mode: latexOverlayMode}}
        interactive={false}
        ariaLabel={scene.title ?? 'JS-Compute SceneIR'}
      />
    </div>
  );
};
