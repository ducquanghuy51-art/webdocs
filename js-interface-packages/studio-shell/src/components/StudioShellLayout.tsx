import { useEffect, useState, type FC } from 'react';
import { STUDIO_TARGETS, type StudioShellLayoutProps } from '../types.js';
import { AgentsDocModal } from './AgentsDocModal.js';
import { StudioCommandSearch } from './StudioCommandSearch.js';
import { StudioInspectorDrawer } from './StudioInspectorDrawer.js';
import { StudioSidebar } from './StudioSidebar.js';
import { StudioTopBar } from './StudioTopBar.js';

export const StudioShellLayout: FC<StudioShellLayoutProps> = ({
  activeStudio,
  onSelectStudio,
  activePillar,
  onSelectPillar,
  examplesCount,
  templatesCount,
  templateGroups,
  activeTemplateId,
  onSelectTemplate,
  componentSlots,
  activeComponentSlot,
  onSelectComponentSlot,
  labItems,
  activeLabId,
  onSelectLab,
  devMode,
  onToggleDevMode,
  shellDark = false,
  onToggleShellDark,
  activeThemeId,
  onSelectTheme,
  allowBookDefaultTheme,
  breadcrumb,
  viewportControls,
  filterRibbon,
  inspectorOpen = false,
  onToggleInspector,
  inspectorProps,
  searchItems = [],
  agentsDocContent,
  statusLeft,
  statusRight = '48/48 Canonical · 28/28 Templates · 4 Themes · WCAG AA',
  children,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [agentsOpen, setAgentsOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setAgentsOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const studioInfo = STUDIO_TARGETS.find((s) => s.id === activeStudio) ?? STUDIO_TARGETS[0];
  const resolvedBreadcrumb = breadcrumb ?? [studioInfo.fullName, activePillar];

  const sidebarNode = (
    <StudioSidebar
      activeStudio={activeStudio}
      onSelectStudio={onSelectStudio}
      activePillar={activePillar}
      onSelectPillar={onSelectPillar}
      examplesCount={examplesCount}
      templatesCount={templatesCount}
      templateGroups={templateGroups}
      activeTemplateId={activeTemplateId}
      onSelectTemplate={onSelectTemplate}
      componentSlots={componentSlots}
      activeComponentSlot={activeComponentSlot}
      onSelectComponentSlot={onSelectComponentSlot}
      labItems={labItems}
      activeLabId={activeLabId}
      onSelectLab={onSelectLab}
      devMode={devMode}
      onToggleDevMode={onToggleDevMode}
      onOpenSearch={searchItems.length > 0 ? () => setSearchOpen(true) : undefined}
      onOpenAgentsDoc={() => setAgentsOpen(true)}
      onCloseMobile={mobileOpen ? () => setMobileOpen(false) : undefined}
    />
  );

  return (
    <div className={`ws-shell ${shellDark ? 'ws-dark' : ''}`} data-studio-shell={activeStudio}>
      <div className="ws-sidebar-desktop">{sidebarNode}</div>

      {mobileOpen ? (
        <div
          className="ws-drawer-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileOpen(false);
          }}
        >
          {sidebarNode}
        </div>
      ) : null}

      <div className="ws-main">
        <StudioTopBar
          breadcrumb={resolvedBreadcrumb}
          activeThemeId={activeThemeId}
          onSelectTheme={onSelectTheme}
          allowBookDefaultTheme={allowBookDefaultTheme}
          viewportControls={viewportControls}
          shellDark={shellDark}
          onToggleShellDark={onToggleShellDark}
          inspectorOpen={inspectorOpen}
          onToggleInspector={onToggleInspector}
          onOpenMobileSidebar={() => setMobileOpen(true)}
        />

        <div className="ws-workspace">
          <div className="ws-stage-area">
            {filterRibbon}
            <div className="ws-stage-scroll">{children}</div>
          </div>

          {inspectorProps ? (
            <StudioInspectorDrawer
              {...inspectorProps}
              open={inspectorProps.open ?? inspectorOpen}
            />
          ) : null}
        </div>

        <footer className="ws-statusbar">
          <span>{statusLeft ?? `${studioInfo.fullName} · ${activePillar}`}</span>
          <span className="ws-mono">{statusRight}</span>
        </footer>
      </div>

      <StudioCommandSearch open={searchOpen} onClose={() => setSearchOpen(false)} items={searchItems} />
      <AgentsDocModal open={agentsOpen} onClose={() => setAgentsOpen(false)}>
        {agentsDocContent}
      </AgentsDocModal>
    </div>
  );
};
