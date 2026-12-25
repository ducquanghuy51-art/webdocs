import { useCallback, useEffect, useRef, useState, type FC } from 'react';
import { buildTrail, navEntry } from '../catalog.js';
import type { StudioShellLayoutProps } from '../types.js';
import { AgentsDocModal } from './AgentsDocModal.js';
import { StudioCommandSearch } from './StudioCommandSearch.js';
import { StudioInspectorDrawer } from './StudioInspectorDrawer.js';
import { StudioSidebar } from './StudioSidebar.js';
import { StudioErrorBoundary } from './StudioStates.js';
import { StudioTopBar } from './StudioTopBar.js';
import { useDialog } from './use-dialog.js';

/** Từ đây trở xuống thanh bên thành ngăn kéo; khớp với studio-shell.css. */
const DRAWER_QUERY = '(max-width: 1024px)';
/** Từ đây trở xuống bảng thông tin nổi lên trên sân khấu; khớp với studio-shell.css. */
const SHEET_QUERY = '(max-width: 768px)';

export const StudioShellLayout: FC<StudioShellLayoutProps> = ({
  activeStudio,
  onSelectStudio,
  activePillar,
  onSelectPillar,
  examplesCount,
  templateGroups = [],
  activeTemplateId,
  onSelectTemplate,
  componentSlots = [],
  activeComponentSlot,
  onSelectComponentSlot,
  labItems = [],
  activeLabId,
  onSelectLab,
  devMode,
  onToggleDevMode,
  shellDark = false,
  onToggleShellDark,
  activeThemeId,
  onSelectTheme,
  itemTitle,
  viewportControls,
  filterRibbon,
  inspectorOpen = false,
  onToggleInspector,
  inspectorProps,
  searchItems = [],
  agentsDocContent,
  children,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [agentsOpen, setAgentsOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const drawerRef = useDialog<HTMLDivElement>(menuOpen, closeMenu);
  const stageRef = useRef<HTMLDivElement>(null);

  const hasInspector = activePillar !== 'overview' && activePillar !== 'lab';
  const inspectorVisible = Boolean(inspectorProps && hasInspector && inspectorProps.open);
  const modalOpen = menuOpen || searchOpen || agentsOpen;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setMenuOpen(false);
        setAgentsOpen(false);
        setSearchOpen(true);
      } else if (
        event.key === 'Escape' &&
        !event.defaultPrevented &&
        inspectorVisible &&
        !modalOpen &&
        window.matchMedia(SHEET_QUERY).matches
      ) {
        onToggleInspector?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inspectorVisible, modalOpen, onToggleInspector]);

  // Kéo rộng cửa sổ khi ngăn kéo đang mở: thanh bên cố định đã hiện lại nên đóng ngăn kéo.
  useEffect(() => {
    if (!menuOpen) return;
    const query = window.matchMedia(DRAWER_QUERY);
    const onChange = () => !query.matches && setMenuOpen(false);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, [menuOpen]);

  const activeTemplate = templateGroups.find((group) => group.styles.some((style) => style.id === activeTemplateId));
  const trail = buildTrail({
    activeStudio,
    activePillar,
    activeTemplate: activeTemplate?.purpose,
    activeComponentSlot,
    labItems,
    activeLabId,
    itemTitle,
  });

  const slotCount = (id: string) => componentSlots.find((slot) => slot.id === id)?.count;
  const totals = [
    ['examples', examplesCount],
    ['templates', templateGroups.length || undefined],
    ['domains', slotCount('domains')],
    ['primitives', slotCount('primitives')],
  ] as const;

  const sidebar = {
    activeStudio,
    onSelectStudio,
    activePillar,
    onSelectPillar,
    examplesCount,
    templateGroups,
    activeTemplateId,
    activeThemeId,
    onSelectTemplate,
    componentSlots,
    activeComponentSlot,
    onSelectComponentSlot,
    labItems,
    activeLabId,
    onSelectLab,
    devMode,
    onToggleDevMode,
    onOpenSearch: () => {
      setMenuOpen(false);
      setSearchOpen(true);
    },
    onOpenAgentsDoc: () => setAgentsOpen(true),
  };

  return (
    <div className={`ws-shell ${shellDark ? 'ws-dark' : ''}`} data-studio-shell={activeStudio} lang="vi">
      <button type="button" className="ws-btn ws-skip" onClick={() => stageRef.current?.focus()}>
        Tới nội dung
      </button>
      <div className="ws-sidebar-desktop">
        <StudioSidebar {...sidebar} />
      </div>

      {menuOpen ? (
        <div
          className="ws-drawer-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) setMenuOpen(false);
          }}
        >
          <div ref={drawerRef} role="dialog" aria-modal="true" aria-label="Thanh điều hướng" className="ws-drawer">
            <StudioSidebar {...sidebar} onCloseMobile={closeMenu} />
          </div>
        </div>
      ) : null}

      <div className="ws-main">
        <StudioTopBar
          trail={trail}
          activeThemeId={activeThemeId}
          onSelectTheme={onSelectTheme}
          viewportControls={viewportControls}
          shellDark={shellDark}
          onToggleShellDark={onToggleShellDark}
          inspectorOpen={inspectorOpen}
          inspectorAvailable={hasInspector}
          onToggleInspector={onToggleInspector}
          onOpenMenu={() => setMenuOpen(true)}
        />

        <div className="ws-workspace">
          <div className="ws-stage-area">
            {filterRibbon ? (
              <div className="ws-filter-strip" data-studio-region="filter">
                {filterRibbon}
              </div>
            ) : null}
            <div
              ref={stageRef}
              className="ws-stage-scroll"
              tabIndex={0}
              role="region"
              aria-label="Nội dung"
              data-studio-region="stage"
            >
              <StudioErrorBoundary
                label="nội dung"
                resetKey={[activePillar, activeComponentSlot, activeTemplateId, activeLabId, itemTitle].join('|')}
              >
                {children}
              </StudioErrorBoundary>
            </div>
          </div>

          {inspectorProps ? (
            <StudioInspectorDrawer {...inspectorProps} open={inspectorVisible} onClose={onToggleInspector} />
          ) : null}
        </div>

        <footer className="ws-statusbar" data-studio-region="statusbar">
          <span>{trail.slice(1).join(' / ')}</span>
          <span className="ws-status-totals">
            {totals.map(([id, count]) =>
              count === undefined ? null : (
                <span key={id} data-item-id={id} data-item-group="totals" data-count={count}>
                  {navEntry(id).labelVi} {count}
                </span>
              ),
            )}
          </span>
        </footer>
      </div>

      <StudioCommandSearch open={searchOpen} onClose={() => setSearchOpen(false)} items={searchItems} />
      <AgentsDocModal open={agentsOpen} onClose={() => setAgentsOpen(false)}>
        {agentsDocContent}
      </AgentsDocModal>
    </div>
  );
};
