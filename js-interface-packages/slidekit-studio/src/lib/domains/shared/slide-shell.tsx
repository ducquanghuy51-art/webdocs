'use client';

import {getCoreRenderer} from '@webdocs/domain-visuals/renderers';
import type {DomainLatexMode, VisualThemeInput} from '@webdocs/domain-visuals/theme';
import type {SlideComputeStyleId} from '../../compute/theme/theme-mapper';
import {resolveSlideDomainTheme, useSlideDomainProgress} from './theme';

export interface SlideCoreRendererShellProps {
  readonly component: string;
  readonly data: Record<string, unknown>;
  readonly slideStyle?: SlideComputeStyleId;
  readonly theme?: VisualThemeInput;
  readonly animateOnStep?: boolean;
  readonly step?: number;
  readonly latexMode?: DomainLatexMode;
  readonly className?: string;
}

/**
 * Presentation Deck Shell: wraps any stateless @webdocs/domain-visuals/renderers component
 * with SlideDeck StepContext progress and slide theme mapping.
 */
export function SlideCoreRendererShell({
  component,
  data,
  slideStyle,
  theme,
  animateOnStep = false,
  step = 1,
  latexMode = 'svg-foreign-object',
  className,
}: SlideCoreRendererShellProps) {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const resolvedTheme = theme ?? resolveSlideDomainTheme(slideStyle);
  const resolvedLatexMode = (data.latexMode as DomainLatexMode | undefined) ?? latexMode;
  const Renderer = getCoreRenderer(component);

  if (!Renderer) {
    return null;
  }

  return (
    <div data-medium="slide" data-core-component={component} className={className}>
      <Renderer
        {...data}
        theme={resolvedTheme}
        medium="slide"
        progress={progress}
        latexMode={resolvedLatexMode}
      />
    </div>
  );
}
