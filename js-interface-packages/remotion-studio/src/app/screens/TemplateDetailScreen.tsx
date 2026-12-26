import {StudioTemplateWorkbench} from '@webdocs/studio-shell';
import {templateMdx} from '../studio/copyMdx';
import {ItemStage} from '../studio/ItemStage';
import type {StudioApp} from '../studio/useStudioApp';

export default function TemplateDetailScreen({app}: {app: StudioApp}) {
  const {canonicalTheme, activeItem} = app;
  const {name, usageCode} = activeItem;

  return (
    <StudioTemplateWorkbench
      purpose={activeItem.templatePurpose!}
      title={name}
      themeId={canonicalTheme}
      componentName={name}
      mdxSnippet={templateMdx(name)}
      jsxSnippet={usageCode || `<${name} />`}
    >
      <ItemStage app={app} item={activeItem} />
    </StudioTemplateWorkbench>
  );
}
