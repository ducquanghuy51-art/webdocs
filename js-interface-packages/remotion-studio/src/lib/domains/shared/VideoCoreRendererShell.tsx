import React from 'react';
import {useSafeFrame, useVideoTheme} from '@lib/core';
import {resolveMediumProgress, type DomainLatexMode, type VisualThemeInput} from '@webdocs/domain-visuals/theme';
import {getCoreRenderer} from '@webdocs/domain-visuals/renderers';

export interface VideoCoreRendererShellProps {
  readonly component: string;
  readonly data: Record<string, unknown>;
  readonly startFrame?: number;
  readonly durationFrames?: number;
  readonly beatDelayFrames?: number;
  readonly progress?: number;
  readonly theme?: VisualThemeInput;
  readonly aspectRatio?: '16:9' | '9:16';
  readonly latexMode?: DomainLatexMode;
  readonly className?: string;
}

/**
 * Video Engine Shell: wraps any stateless @webdocs/domain-visuals/renderers component
 * with frame-based ChoreographyBeat timing, VideoTheme resolution, and 16:9 / 9:16 metadata.
 */
export const VideoCoreRendererShell: React.FC<VideoCoreRendererShellProps> = ({
  component,
  data,
  startFrame = 0,
  durationFrames = 24,
  beatDelayFrames = 0,
  progress,
  theme,
  aspectRatio = '16:9',
  latexMode = 'svg-foreign-object',
  className,
}) => {
  const frame = useSafeFrame();
  const videoTheme = useVideoTheme();
  const resolvedProgress = resolveMediumProgress({
    medium: 'video',
    progress,
    frame,
    startFrame: startFrame + beatDelayFrames,
    durationFrames,
  });
  const resolvedTheme: VisualThemeInput =
    theme ?? (videoTheme.mode === 'light' ? 'remotion-light' : 'remotion-dark');
  const resolvedLatexMode = (data.latexMode as DomainLatexMode | undefined) ?? latexMode;
  const Renderer = getCoreRenderer(component);

  if (!Renderer) {
    return null;
  }

  return (
    <div
      data-medium="video"
      data-aspect-ratio={aspectRatio}
      data-core-component={component}
      className={className}
    >
      <Renderer
        {...data}
        theme={resolvedTheme}
        medium="video"
        progress={resolvedProgress}
        latexMode={resolvedLatexMode}
      />
    </div>
  );
};
