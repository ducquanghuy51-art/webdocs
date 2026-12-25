import { useState, type FC } from 'react';
import { templateEntry } from '../catalog.js';
import { CANONICAL_THEME_SWATCHES, type StudioTemplateViewTab, type StudioTemplateWorkbenchProps } from '../types.js';
import { StudioErrorBoundary } from './StudioStates.js';
import { useTabsId } from './StudioTabs.js';
import { StageView, ViewTabs } from './StudioViews.js';

export const StudioTemplateWorkbench: FC<StudioTemplateWorkbenchProps> = ({
  purpose,
  title,
  description,
  themeId,
  componentName,
  mdxSnippet,
  jsxSnippet,
  stageFooter,
  activeViewTab,
  onViewTabChange,
  mediaControls,
  children,
}) => {
  const [internalView, setInternalView] = useState<StudioTemplateViewTab>('preview');
  const idBase = useTabsId();
  const view = activeViewTab ?? internalView;
  const entry = templateEntry(purpose);
  const themeLabel = CANONICAL_THEME_SWATCHES.find((theme) => theme.id === themeId)?.label ?? themeId;

  return (
    <div className="ws-workbench" data-template-workbench={purpose}>
      <div className="ws-stage-head">
        <div className="ws-stage-title" data-item-id={purpose} data-item-group={entry?.group.id ?? 'unknown'}>
          <h1>{entry?.labelVi ?? title}</h1>
          <p className="ws-stage-sub">
            <span className="ws-mono">{componentName ?? purpose}</span>
            <span className="ws-item-meta">{[entry?.group.labelVi, themeLabel].filter(Boolean).join(' · ')}</span>
          </p>
        </div>
        <div className="ws-stage-tools">
          {mediaControls}
          <ViewTabs idBase={idBase} view={view} onSelect={onViewTabChange ?? setInternalView} />
        </div>
      </div>

      {description ? <p className="ws-stage-desc">{description}</p> : null}

      <StageView idBase={idBase} view={view} snippets={{ mdx: mdxSnippet, jsx: jsxSnippet }}>
        <StudioErrorBoundary label={entry?.labelVi ?? title} resetKey={`${purpose}|${themeId}`}>
          {children}
        </StudioErrorBoundary>
      </StageView>

      {stageFooter && view === 'preview' ? (
        <div className="ws-stage-footer" data-ws-varies="stage-controls">
          {stageFooter}
        </div>
      ) : null}
    </div>
  );
};
