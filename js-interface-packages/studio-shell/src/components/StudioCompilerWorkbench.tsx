import type { ReactNode } from 'react';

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
  /** When false, renders full-width `alternateSlot` (e.g., Next.js App Router / Sách mẫu TOC). */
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
  dark?: boolean;
}

export function StudioCompilerWorkbench({
  title,
  statusText,
  statusTone = 'ok',
  modeTabs,
  activeModeTab,
  onSelectModeTab,
  toolbarActions,
  onReset,
  resetLabel = 'Mẫu gốc',
  onCopy,
  copied = false,
  copyLabel = 'Copy',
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
  dark,
}: StudioCompilerWorkbenchProps) {
  const toneClass =
    statusTone === 'error'
      ? 'ws-lab-status-error'
      : statusTone === 'neutral'
        ? 'ws-lab-status-neutral'
        : 'ws-lab-status-ok';

  return (
    <section
      className={`ws-compiler-wb${dark ? ' ws-compiler-dark' : ''}`}
      data-studio-compiler-workbench=""
    >
      <header className="ws-lab-toolbar">
        <div className="ws-lab-toolbar-left">
          <h2 className="ws-lab-title">{title}</h2>
          {statusText && (
            <span className={`ws-lab-status ${toneClass}`}>{statusText}</span>
          )}
          {modeTabs && modeTabs.length > 0 && (
            <div className="ws-lab-mode-tabs" role="tablist">
              {modeTabs.map((tab) => {
                const active = tab.id === activeModeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`ws-lab-mode-tab${active ? ' is-active' : ''}`}
                    onClick={() => onSelectModeTab?.(tab.id)}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="ws-lab-toolbar-right">
          {toolbarActions}
          {onReset && (
            <button type="button" className="ws-lab-btn" onClick={onReset}>
              {resetLabel}
            </button>
          )}
          {onCopy && (
            <button
              type="button"
              className={`ws-lab-btn${copied ? ' is-copied' : ''}`}
              onClick={onCopy}
            >
              {copied ? 'Đã copy' : copyLabel}
            </button>
          )}
        </div>
      </header>

      {showSplitPane ? (
        <div className="ws-compiler-grid">
          <div className="ws-compiler-pane ws-compiler-editor-pane">
            <div className="ws-compiler-pane-head">
              <span className="ws-compiler-filename ws-mono">{editorFilename}</span>
              {editorBadge && (
                <span className="ws-compiler-badge ws-mono">{editorBadge}</span>
              )}
            </div>
            <div className="ws-compiler-editor-body">{editorSlot}</div>
            {editorError && (
              <div className="ws-compiler-error ws-mono" role="alert">
                {editorError}
              </div>
            )}
            {editorFooter && (
              <div className="ws-compiler-pane-foot">{editorFooter}</div>
            )}
          </div>

          <div
            className="ws-compiler-pane ws-compiler-preview-pane"
            style={previewBackground ? { background: previewBackground } : undefined}
          >
            <div className="ws-compiler-preview-body">{previewSlot}</div>
            {previewFooter && (
              <div className="ws-compiler-pane-foot">{previewFooter}</div>
            )}
          </div>
        </div>
      ) : (
        <div className="ws-compiler-alt">{alternateSlot}</div>
      )}
    </section>
  );
}
