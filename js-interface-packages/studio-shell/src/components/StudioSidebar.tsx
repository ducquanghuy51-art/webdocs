import { useEffect, useId, useState, type FC, type KeyboardEvent, type ReactNode } from 'react';
import { COMPONENT_SLOT_IDS, navEntry, templateEntry, type CatalogEntry } from '../catalog.js';
import { TEMPLATE_CATALOG } from '../generated/catalog.js';
import {
  JSATLAS_URL,
  STUDIO_TARGETS,
  type CanonicalShellThemeId,
  type ComponentSlotId,
  type ComponentSlotMeta,
  type StudioId,
  type StudioLabNavItem,
  type StudioPillarId,
  type TemplateTreeGroup,
} from '../types.js';
import {
  IconBook,
  IconChevron,
  IconClose,
  IconMonitor,
  IconPlay,
  IconSearch,
  NAV_ICONS,
} from './StudioIcons.js';
import { StudioSwitcher } from './StudioSwitcher.js';

export interface StudioSidebarProps {
  readonly activeStudio: StudioId;
  readonly onSelectStudio?: (studio: StudioId) => void;
  readonly activePillar: StudioPillarId;
  readonly onSelectPillar: (pillar: StudioPillarId) => void;
  readonly examplesCount?: number;
  readonly templateGroups?: readonly TemplateTreeGroup[];
  readonly activeTemplateId?: string;
  readonly activeThemeId?: CanonicalShellThemeId | 'book';
  readonly onSelectTemplate?: (templateId: string, themeId: string) => void;
  readonly componentSlots?: readonly ComponentSlotMeta[];
  readonly activeComponentSlot?: ComponentSlotId;
  readonly onSelectComponentSlot?: (slot: ComponentSlotId) => void;
  readonly labItems?: readonly StudioLabNavItem[];
  readonly activeLabId?: string;
  readonly onSelectLab?: (labId: string) => void;
  readonly devMode?: boolean;
  readonly onToggleDevMode?: (enabled: boolean) => void;
  readonly onOpenSearch: () => void;
  readonly onOpenAgentsDoc: () => void;
  /** Có khi thanh bên đang mở dạng ngăn kéo ở màn hẹp. */
  readonly onCloseMobile?: () => void;
}

const BRAND_ICONS: Readonly<Record<StudioId, ReactNode>> = {
  remotion: <IconPlay />,
  slidekit: <IconMonitor />,
  mdxbook: <IconBook />,
};

interface NavButtonProps {
  readonly entry: CatalogEntry;
  readonly group: string;
  readonly active: boolean;
  readonly count?: number;
  readonly nested?: boolean;
  readonly onClick: () => void;
}

const NavButton: FC<NavButtonProps> = ({ entry, group, active, count, nested = false, onClick }) => {
  const Icon = nested ? undefined : NAV_ICONS[entry.id];
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      data-item-id={entry.id}
      data-item-group={group}
      data-count={count}
      className={`ws-btn ws-nav-item ${nested ? 'ws-nav-nested' : ''} ${active ? 'ws-active' : ''}`}
    >
      {Icon ? <Icon /> : null}
      <span className="ws-nav-text">
        <span className="ws-nav-label">{entry.labelVi}</span>
        {entry.technicalName ? (
          <span className="ws-nav-tech" lang="en">
            {entry.technicalName}
          </span>
        ) : null}
      </span>
      {count === undefined ? null : <span className="ws-nav-count">{count}</span>}
    </button>
  );
};

/** Mũi tên lên/xuống, Home và End di chuyển giữa các mục đang thấy. */
function moveFocus(event: KeyboardEvent<HTMLElement>) {
  if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
  const items = [...event.currentTarget.querySelectorAll<HTMLElement>('button')].filter(
    (node) => node.getClientRects().length > 0,
  );
  const current = items.indexOf(document.activeElement as HTMLElement);
  if (current < 0) return;
  event.preventDefault();
  const next = { ArrowDown: current + 1, ArrowUp: current - 1, Home: 0, End: items.length - 1 }[event.key]!;
  items[Math.min(items.length - 1, Math.max(0, next))].focus();
}

export const StudioSidebar: FC<StudioSidebarProps> = ({
  activeStudio,
  onSelectStudio,
  activePillar,
  onSelectPillar,
  examplesCount,
  templateGroups = [],
  activeTemplateId,
  activeThemeId,
  onSelectTemplate,
  componentSlots = [],
  activeComponentSlot = 'domains',
  onSelectComponentSlot,
  labItems = [],
  activeLabId,
  onSelectLab,
  devMode = false,
  onToggleDevMode,
  onOpenSearch,
  onOpenAgentsDoc,
  onCloseMobile,
}) => {
  const treeId = useId();
  const studio = STUDIO_TARGETS.find((target) => target.id === activeStudio) ?? STUDIO_TARGETS[0];
  const activeTemplate = templateGroups.find((group) => group.styles.some((style) => style.id === activeTemplateId));
  const activeGroup =
    activePillar === 'templates' && activeTemplate ? templateEntry(activeTemplate.purpose)?.group.id : undefined;

  const [expanded, setExpanded] = useState<Readonly<Record<string, boolean>>>(
    activeGroup ? { [activeGroup]: true } : {},
  );
  useEffect(() => {
    if (activeGroup) setExpanded((previous) => ({ ...previous, [activeGroup]: true }));
  }, [activeGroup]);

  const byPurpose = new Map(templateGroups.map((group) => [group.purpose, group]));
  const unknownTemplates = templateGroups.filter((group) => !templateEntry(group.purpose));
  const slotCounts = new Map(componentSlots.map((slot) => [slot.id, slot.count]));

  const go = (action: () => void) => () => {
    action();
    onCloseMobile?.();
  };
  const openTemplate = (group: TemplateTreeGroup) =>
    go(() => {
      const style = group.styles.find((item) => item.themeId === activeThemeId) ?? group.styles[0];
      onSelectPillar('templates');
      if (style) onSelectTemplate?.(style.id, style.themeId);
    });
  const templateButton = (group: TemplateTreeGroup, entry: CatalogEntry, groupId: string) => (
    <li key={group.purpose}>
      <NavButton
        nested
        entry={entry}
        group={groupId}
        active={activePillar === 'templates' && group === activeTemplate}
        onClick={openTemplate(group)}
      />
    </li>
  );
  const slotButton = (id: ComponentSlotId) => (
    <NavButton
      key={id}
      entry={navEntry(id)}
      group="nav"
      count={slotCounts.get(id)}
      active={activePillar === 'components' && activeComponentSlot === id}
      onClick={go(() => {
        onSelectPillar('components');
        onSelectComponentSlot?.(id);
      })}
    />
  );

  return (
    <div className="ws-sidebar" data-studio-region="sidebar">
      <div className="ws-sidebar-head">
        <div className="ws-brand-row">
          <div className="ws-brand-mark" data-ws-varies="studio">
            <span className="ws-brand-icon">{BRAND_ICONS[activeStudio]}</span>
            <span className="ws-brand-title">{studio.fullName}</span>
          </div>
          <a href={JSATLAS_URL} target="_blank" rel="noreferrer" className="ws-link" title="Mở JSAtlas, thư viện tính toán">
            JSAtlas
          </a>
          {onCloseMobile ? (
            <button type="button" onClick={onCloseMobile} aria-label="Đóng thanh điều hướng" className="ws-btn ws-icon-btn">
              <IconClose />
            </button>
          ) : null}
        </div>

        <StudioSwitcher activeStudio={activeStudio} onSelectStudio={onSelectStudio} />

        <button type="button" onClick={onOpenSearch} data-studio-control="search" className="ws-btn ws-search-trigger">
          <IconSearch />
          <span>{navEntry('search').labelVi}</span>
          <kbd className="ws-kbd">Ctrl K</kbd>
        </button>
      </div>

      <nav className="ws-sidebar-nav" aria-label="Các phần của studio" onKeyDown={moveFocus}>
        <div className="ws-nav-section">
          <NavButton
            entry={navEntry('overview')}
            group="nav"
            active={activePillar === 'overview'}
            onClick={go(() => onSelectPillar('overview'))}
          />
          <NavButton
            entry={navEntry('examples')}
            group="nav"
            count={examplesCount}
            active={activePillar === 'examples'}
            onClick={go(() => onSelectPillar('examples'))}
          />
        </div>

        <div className="ws-nav-section">
          <NavButton
            entry={navEntry('templates')}
            group="nav"
            count={templateGroups.length || undefined}
            active={activePillar === 'templates' && !activeTemplate}
            onClick={go(() => onSelectPillar('templates'))}
          />
          {TEMPLATE_CATALOG.map((group) => {
            const templates = group.templates.filter((entry) => byPurpose.has(entry.id));
            if (templates.length === 0) return null;
            const isOpen = Boolean(expanded[group.id]);
            return (
              <div key={group.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${treeId}-${group.id}`}
                  data-item-id={group.id}
                  data-item-group="templates"
                  data-count={templates.length}
                  onClick={() => setExpanded((previous) => ({ ...previous, [group.id]: !isOpen }))}
                  className="ws-btn ws-nav-item ws-nav-group"
                >
                  <IconChevron size={14} />
                  <span className="ws-nav-label">{group.labelVi}</span>
                  <span className="ws-nav-count">{templates.length}</span>
                </button>
                <ul id={`${treeId}-${group.id}`} className="ws-tree" hidden={!isOpen}>
                  {templates.map((entry) => templateButton(byPurpose.get(entry.id)!, entry, group.id))}
                </ul>
              </div>
            );
          })}
          {unknownTemplates.length > 0 ? (
            <ul className="ws-tree" aria-label="Mẫu chưa có trong danh mục chung">
              {unknownTemplates.map((group) =>
                templateButton(
                  group,
                  { id: group.purpose, labelVi: group.label ?? group.purpose, technicalName: '' },
                  'unknown',
                ),
              )}
            </ul>
          ) : null}
        </div>

        <div className="ws-nav-section">
          {COMPONENT_SLOT_IDS.filter((id) => id !== 'core').map(slotButton)}
        </div>

        {labItems.length > 0 ? (
          <div className="ws-nav-section" data-ws-varies="lab">
            <NavButton
              entry={navEntry('lab')}
              group="nav"
              count={labItems.length}
              active={activePillar === 'lab' && !labItems.some((item) => item.id === activeLabId)}
              onClick={go(() => onSelectPillar('lab'))}
            />
            <ul className="ws-tree">
              {labItems.map((item) => (
                <li key={item.id}>
                  <NavButton
                    nested
                    entry={{ id: item.id, labelVi: item.label, technicalName: '' }}
                    group="lab"
                    count={item.count}
                    active={activePillar === 'lab' && activeLabId === item.id}
                    onClick={go(() => {
                      onSelectPillar('lab');
                      onSelectLab?.(item.id);
                    })}
                  />
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {devMode ? <div className="ws-nav-section">{slotButton('core')}</div> : null}
      </nav>

      {onToggleDevMode ? (
        <div className="ws-sidebar-foot">
          <label className="ws-switch" data-studio-control="dev-mode">
            <input
              type="checkbox"
              role="switch"
              checked={devMode}
              onChange={(event) => onToggleDevMode(event.target.checked)}
            />
            <span>{navEntry('dev-mode').labelVi}</span>
          </label>
          {devMode ? (
            <button type="button" onClick={go(onOpenAgentsDoc)} className="ws-btn ws-link">
              Quy tắc mã nguồn
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
};
