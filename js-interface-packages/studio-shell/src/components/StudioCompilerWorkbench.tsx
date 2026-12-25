import type { ReactNode } from 'react';
import { StudioErrorBoundary } from './StudioStates.js';
import { StudioTabs, tabPanelProps, useTabsId } from './StudioTabs.js';

export interface StudioLabModeTab {
  id: string;
  label: string;
}

export interface StudioCompilerWorkbenchProps {
  title: string;
  statusText?: string;
  statusTone?: 'ok' | 'error' | 'neutral';
  modeTabs?: ReadonlyArray<StudioLabModeTab>;
  activeModeTab?: string;
  onSelectModeTab?: (id: string) => void;
  toolbarActions?: ReactNode;
  onReset?: () => void;
  resetLabel?: string;
  onCopy?: () => void;
  copied?: boolean;
  copyLabel?: string;
  /** `false` thì `alternateSlot` chiếm cả bề ngang, ví dụ mục lục sách mẫu. */
  showSplitPane?: boolean;
  alternateSlot?: ReactNode;
  editorFilename: string;
  editorBadge?: string;
  editorSlot: ReactNode;
  editorError?: string | null;
  editorFooter?: ReactNode;
  previewSlot: ReactNode;
  previewFooter?: ReactNode;
  previewBackground?: string;
}

export function StudioCompilerWorkbench({
  title,
  statusText,
  statusTone = 'ok',
  modeTabs = [],
  activeModeTab,
  onSelectModeTab,
  toolbarActions,
  onReset,
  resetLabel = 'Mẫu gốc',
  onCopy,
  copied = false,
  copyLabel = 'Sao chép',
  showSplitPane = true,
  alternateSlot,
  editorFilename,
  editorBadge,
  editorSlot,
  editorError,
  editorFooter,
  previewSlot,
  previewFooter,
  previewBackground,
}: StudioCompilerWorkbenchProps) {
  const idBase = useTabsId();
  const activeTab = activeModeTab ?? modeTabs[0]?.id;
  return (
    <section className="ws-lab" data-studio-compiler-workbench="" aria-label={title}>
      <div className="ws-stage-head">
        <div className="ws-stage-title">
          <h1>{title}</h1>
          {statusText ? (
            <p className={`ws-status ws-status-${statusTone}`} role="status">
              {statusText}
            </p>
          ) : null}
        </div>
        <div className="ws-stage-tools">
          {activeTab ? (
            <StudioTabs
              label="Chế độ"
              tabs={modeTabs}
              activeId={activeTab}
              onSelect={(id) => onSelectModeTab?.(id)}
              idBase={idBase}
            />
          ) : null}
          {toolbarActions}
          {onReset ? (
            <button type="button" className="ws-btn ws-btn-outline" onClick={onReset}>
              {resetLabel}
            </button>
          ) : null}
          {onCopy ? (
            <button type="button" className="ws-btn ws-btn-outline" onClick={onCopy}>
              {copied ? 'Đã sao chép' : copyLabel}
            </button>
          ) : null}
        </div>
      </div>

      <div className="ws-compiler-panel" {...(activeTab ? tabPanelProps(idBase, activeTab) : {})}>
        {showSplitPane ? (
          <div className="ws-compiler-grid">
            <div className="ws-compiler-pane">
              <div className="ws-compiler-pane-head">
                <span className="ws-mono">{editorFilename}</span>
                {editorBadge ? <span className="ws-item-meta">{editorBadge}</span> : null}
              </div>
              <div className="ws-compiler-editor-body">{editorSlot}</div>
              {editorError ? (
                <div className="ws-compiler-error ws-mono" role="alert">
                  {editorError}
                </div>
              ) : null}
              {editorFooter ? <div className="ws-compiler-pane-foot">{editorFooter}</div> : null}
            </div>

            <div className="ws-compiler-pane" style={previewBackground ? { background: previewBackground } : undefined}>
              <div className="ws-compiler-preview-body" tabIndex={0} role="region" aria-label="Bản xem">
                <StudioErrorBoundary label="bản xem">{previewSlot}</StudioErrorBoundary>
              </div>
              {previewFooter ? <div className="ws-compiler-pane-foot">{previewFooter}</div> : null}
            </div>
          </div>
        ) : (
          alternateSlot
        )}
      </div>
    </section>
  );
}
