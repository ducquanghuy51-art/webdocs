import {StudioTemplateWorkbench} from '@webdocs/studio-shell';
import {ItemStage} from '../studio/ItemStage';
import type {StudioApp} from '../studio/useStudioApp';

export default function TemplateDetailScreen({app}: {app: StudioApp}) {
  const {canonicalTheme, activeItem} = app;
  const {name, usageCode} = activeItem;

  return (
    <StudioTemplateWorkbench
      purpose={activeItem.templatePurpose!}
      title={name}
      description={activeItem.summary}
      themeId={canonicalTheme}
      componentName={name}
      mdxSnippet={`import { ${name} } from '@webdocs/remotion-studio/video';\n\n<${name} />`}
      jsxSnippet={usageCode || `<${name} />`}
    >
      <ItemStage app={app} item={activeItem} />
    </StudioTemplateWorkbench>
  );
}
