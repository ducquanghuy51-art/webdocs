import { lazy } from 'react';
import { CANONICAL_TEMPLATE_GROUP_TAGS } from '@webdocs/domain-visuals/templates';
import { StudioTemplateWorkbench, type CanonicalShellThemeId } from '@webdocs/studio-shell';
import type { TransitionName } from '../../../lib/core/transitions';
import { LazyScreen } from '../../shell/LazyScreen';
import type { SlideIndexItem } from './slide-index';
import type { SlidePropsById } from './slide-props';

const TemplateStage = lazy(() =>
  import('./TemplateStage').then((m) => ({ default: m.TemplateStage })),
);

export interface TemplatesScreenProps {
  readonly slide: SlideIndexItem;
  readonly activeThemeId: CanonicalShellThemeId;
  readonly slideAspect: '16:9' | '4:3';
  readonly propsBySlideId: SlidePropsById;
  readonly onSelectSlideId: (slideId: string) => void;
  readonly transition: TransitionName;
  readonly onTransitionChange: (transition: TransitionName) => void;
  readonly inspectorOpen: boolean;
  readonly onToggleInspector: () => void;
}

export function TemplatesScreen({
  slide,
  activeThemeId,
  slideAspect,
  propsBySlideId,
  onSelectSlideId,
  transition,
  onTransitionChange,
  inspectorOpen,
  onToggleInspector,
}: TemplatesScreenProps) {
  return (
    <StudioTemplateWorkbench
      purpose={slide.purpose}
      title={slide.purposeLabel}
      themeId={activeThemeId}
      componentName={slide.componentName}
      groupTag={CANONICAL_TEMPLATE_GROUP_TAGS[slide.purpose] ?? 'TEMPLATE'}
      mdxSnippet={`import { ${slide.componentName} } from '@webdocs/slidekit-studio/slide';\n\n<${slide.componentName} theme="${activeThemeId}" />`}
      jsxSnippet={`<${slide.componentName} theme="${activeThemeId}" />`}
      inspectorOpen={inspectorOpen}
      onToggleInspector={onToggleInspector}
    >
      <div
        className="h-[calc(100vh-176px)] min-h-[420px] max-h-[560px] flex rounded-xl border border-zinc-200 overflow-hidden bg-white mx-auto w-full"
        style={{ maxWidth: slideAspect === '4:3' ? 880 : undefined }}
      >
        <LazyScreen label="template" resetKey={slide.id}>
          <TemplateStage
            slide={slide}
            themeId={activeThemeId}
            propsBySlideId={propsBySlideId}
            onSelectSlideId={onSelectSlideId}
            transition={transition}
            onTransitionChange={onTransitionChange}
            inspectorOpen={inspectorOpen}
            onToggleInspector={onToggleInspector}
          />
        </LazyScreen>
      </div>
    </StudioTemplateWorkbench>
  );
}
