import {CANONICAL_TEMPLATE_GROUP_TAGS} from '@webdocs/domain-visuals/templates';
import {StudioTemplateWorkbench} from '@webdocs/studio-shell';
import {ItemStage} from '../studio/ItemStage';
import type {StudioApp} from '../studio/useStudioApp';

export default function TemplateDetailScreen({app}: {app: StudioApp}) {
  const {canonicalTheme, inspectorOpen, setInspectorOpen, activeItem} = app;

  const rawPurposeKey = activeItem.name
    .replace(/^Video/, '')
    .replace(/Scene$/, '')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase();
  const purposeKey = rawPurposeKey === 'theorem-corollary' ? 'theorem-corollary-edge' : rawPurposeKey;
  const groupTag = CANONICAL_TEMPLATE_GROUP_TAGS[purposeKey] ?? 'TEMPLATE';
  const jsxSnippet = activeItem.usageCode || `<${activeItem.name} />`;
  const mdxSnippet = `import { ${activeItem.name} } from '@webdocs/remotion-studio/video';\n\n<${activeItem.name} />`;

  return (
    <StudioTemplateWorkbench
      purpose={activeItem.id}
      title={activeItem.name}
      description={activeItem.summary}
      themeId={canonicalTheme}
      componentName={activeItem.name}
      groupTag={groupTag}
      mdxSnippet={mdxSnippet}
      jsxSnippet={jsxSnippet}
      inspectorOpen={inspectorOpen}
      onToggleInspector={() => setInspectorOpen((v) => !v)}
    >
      <ItemStage app={app} item={activeItem} />
    </StudioTemplateWorkbench>
  );
}
