import type { ReactNode } from 'react';

export interface StudioLabInspectorTab {
  id: string;
  label: string;
  icon?: ReactNode;
}

export interface StudioLabWorkbenchProps {
  title: string;
  countLabel?: string;
  filtersSlot?: ReactNode;
  toolbarActions?: ReactNode;
  stageSlot: ReactNode;
  transportBar?: ReactNode;
  inspectorTabs?: ReadonlyArray<StudioLabInspectorTab>;
  activeInspectorTab?: string;
  onSelectInspectorTab?: (id: string) => void;
  inspectorSlot: ReactNode;
  inspectorWidthPx?: number;
}

export function StudioLabWorkbench({
  title,
  countLabel,
  filtersSlot,
  toolbarActions,
  stageSlot,
  transportBar,
  inspectorTabs,
  activeInspectorTab,
  onSelectInspectorTab,
  inspectorSlot,
  inspectorWidthPx = 360,
}: StudioLabWorkbenchProps) {
  return (
    <section className="ws-lab-wb" data-studio-lab-workbench="">
      <header className="ws-lab-toolbar">
        <div className="ws-lab-toolbar-left">
          <h2 className="ws-lab-title">{title}</h2>
          {countLabel && <span className="ws-lab-count ws-mono">{countLabel}</span>}
          {filtersSlot && <div className="ws-lab-filters">{filtersSlot}</div>}
        </div>
        {toolbarActions && (
          <div className="ws-lab-toolbar-right">{toolbarActions}</div>
        )}
      </header>

      <div
        className="ws-lab-grid"
        style={{ gridTemplateColumns: `minmax(0, 1fr) ${inspectorWidthPx}px` }}
      >
        <div className="ws-lab-stage-pane">
          <div className="ws-lab-stage-body">{stageSlot}</div>
          {transportBar && <div className="ws-lab-transport">{transportBar}</div>}
        </div>

        <aside className="ws-lab-inspector-pane">
          {inspectorTabs && inspectorTabs.length > 0 && (
            <div className="ws-lab-inspector-tabs" role="tablist">
              {inspectorTabs.map((tab) => {
                const active = tab.id === activeInspectorTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`ws-lab-inspector-tab${active ? ' is-active' : ''}`}
                    onClick={() => onSelectInspectorTab?.(tab.id)}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          )}
          <div className="ws-lab-inspector-body">{inspectorSlot}</div>
        </aside>
      </div>
    </section>
  );
}
