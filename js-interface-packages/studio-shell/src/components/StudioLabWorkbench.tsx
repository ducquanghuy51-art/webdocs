import type { CSSProperties, ReactNode } from 'react';
import { StudioErrorBoundary } from './StudioStates.js';
import { StudioTabs, tabPanelProps, useTabsId } from './StudioTabs.js';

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
  inspectorTabs = [],
  activeInspectorTab,
  onSelectInspectorTab,
  inspectorSlot,
  inspectorWidthPx = 344,
}: StudioLabWorkbenchProps) {
  const idBase = useTabsId();
  const activeTab = activeInspectorTab ?? inspectorTabs[0]?.id;
  return (
    <section className="ws-lab" data-studio-lab-workbench="" aria-label={title}>
      <div className="ws-stage-head">
        <div className="ws-stage-title">
          <h1>{title}</h1>
          {countLabel ? (
            <p className="ws-stage-sub">
              <span className="ws-item-meta">{countLabel}</span>
            </p>
          ) : null}
        </div>
        {filtersSlot || toolbarActions ? (
          <div className="ws-stage-tools">
            {filtersSlot}
            {toolbarActions}
          </div>
        ) : null}
      </div>

      <div className="ws-lab-grid" style={{ '--ws-lab-inspector': `${inspectorWidthPx}px` } as CSSProperties}>
        <div className="ws-lab-stage">
          <div className="ws-lab-stage-body" tabIndex={0} role="region" aria-label="Bản xem">
            <StudioErrorBoundary label={title}>{stageSlot}</StudioErrorBoundary>
          </div>
          {transportBar ? <div className="ws-stage-footer">{transportBar}</div> : null}
        </div>

        <aside className="ws-lab-inspector" aria-label="Tùy chỉnh">
          {activeTab ? (
            <StudioTabs
              look="line"
              label="Tùy chỉnh"
              tabs={inspectorTabs}
              activeId={activeTab}
              onSelect={(id) => onSelectInspectorTab?.(id)}
              idBase={idBase}
            />
          ) : null}
          <div className="ws-lab-inspector-body" {...(activeTab ? tabPanelProps(idBase, activeTab) : {})}>
            {inspectorSlot}
          </div>
        </aside>
      </div>
    </section>
  );
}
