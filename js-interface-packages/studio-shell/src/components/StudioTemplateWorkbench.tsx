import { useState, type FC } from 'react';
import type { StudioTemplateViewTab, StudioTemplateWorkbenchProps } from '../types.js';

export const StudioTemplateWorkbench: FC<StudioTemplateWorkbenchProps> = ({
  purpose,
  title,
  description,
  themeId,
  componentName,
  groupTag,
  mdxSnippet,
  jsxSnippet,
  stageFooter,
  activeViewTab,
  onViewTabChange,
  inspectorOpen = false,
  onToggleInspector,
  children,
}) => {
  const [internalTab, setInternalTab] = useState<StudioTemplateViewTab>('preview');
  const [copied, setCopied] = useState(false);

  const currentTab = activeViewTab ?? internalTab;
  const setTab = (next: StudioTemplateViewTab) => {
    if (onViewTabChange) {
      onViewTabChange(next);
    } else {
      setInternalTab(next);
    }
  };

  const hasSnippets = Boolean(mdxSnippet || jsxSnippet);
  const activeSnippet =
    currentTab === 'mdx'
      ? (mdxSnippet ?? '// Chưa có mã MDX cho template này.')
      : currentTab === 'jsx'
        ? (jsxSnippet ?? '// Chưa có mã JSX cho template này.')
        : '';

  const handleCopy = () => {
    if (!activeSnippet) return;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(activeSnippet);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  const primaryName = componentName ?? purpose;
  const showInlineTitle = Boolean(title && title !== primaryName);

  return (
    <div className="ws-workbench-stage-wrap" data-template-workbench={purpose}>
      <div className="ws-workbench-toolbar">
        <div className="ws-workbench-toolbar-left">
          <div className="ws-workbench-heading">
            {groupTag ? <span className="ws-tpl-group-badge">{groupTag}</span> : null}
            <span className="ws-mono ws-workbench-name">{primaryName}</span>
            <span className="ws-workbench-badge">{themeId}</span>
          </div>
          {showInlineTitle ? <span className="ws-workbench-title-inline">{title}</span> : null}
        </div>

        <div className="ws-workbench-toolbar-right">
          {hasSnippets ? (
            <div className="ws-tpl-tabs" role="tablist" aria-label="Chế độ xem Template">
              <button
                type="button"
                role="tab"
                aria-selected={currentTab === 'preview'}
                onClick={() => setTab('preview')}
                className={`ws-tpl-tab ${currentTab === 'preview' ? 'ws-active' : ''}`}
              >
                Preview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={currentTab === 'mdx'}
                onClick={() => setTab('mdx')}
                className={`ws-tpl-tab ${currentTab === 'mdx' ? 'ws-active' : ''}`}
              >
                MDX
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={currentTab === 'jsx'}
                onClick={() => setTab('jsx')}
                className={`ws-tpl-tab ${currentTab === 'jsx' ? 'ws-active' : ''}`}
              >
                JSX
              </button>
            </div>
          ) : null}

          {currentTab !== 'preview' && hasSnippets ? (
            <button type="button" onClick={handleCopy} className="ws-btn ws-btn-outline">
              {copied ? 'Đã sao chép ✓' : 'Sao chép'}
            </button>
          ) : null}
        </div>
      </div>

      {description ? (
        <p className="ws-workbench-desc" style={{ margin: 0 }}>
          {description}
        </p>
      ) : null}

      <div className="ws-workbench-stage">
        {currentTab === 'preview' ? (
          children
        ) : (
          <div className="ws-tpl-code-wrap">
            <div className="ws-tpl-code-head">
              <span className="ws-mono" style={{ fontSize: 12, color: 'var(--ws-ink-3)' }}>
                {currentTab === 'mdx' ? `${componentName ?? purpose}.mdx` : `${componentName ?? purpose}.tsx`}
              </span>
              <span className="ws-workbench-badge">{currentTab.toUpperCase()}</span>
            </div>
            <pre className="ws-code-box" style={{ margin: 0 }}>
              {activeSnippet}
            </pre>
          </div>
        )}
      </div>

      {stageFooter && currentTab === 'preview' ? <div className="ws-tpl-footer">{stageFooter}</div> : null}
    </div>
  );
};
