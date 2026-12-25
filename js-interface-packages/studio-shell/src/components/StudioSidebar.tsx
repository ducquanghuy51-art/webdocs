import { useState, type FC } from 'react';
import {
  JSATLAS_URL,
  STUDIO_TARGETS,
  type ComponentSlotId,
  type ComponentSlotMeta,
  type StudioId,
  type StudioLabNavItem,
  type StudioPillarId,
  type TemplateTreeGroup,
} from '../types.js';
import {
  IconBook,
  IconGrid,
  IconMonitor,
  IconPlay,
  IconSearch,
  IconSparkles,
  IconX,
} from './StudioIcons.js';
import { StudioSwitcher } from './StudioSwitcher.js';

export interface StudioSidebarProps {
  readonly activeStudio: StudioId;
  readonly onSelectStudio?: (studio: StudioId) => void;
  readonly activePillar: StudioPillarId;
  readonly onSelectPillar: (pillar: StudioPillarId) => void;
  readonly examplesCount?: number | string;
  readonly templatesCount?: number | string;
  readonly templateGroups?: readonly TemplateTreeGroup[];
  readonly activeTemplateId?: string;
  readonly onSelectTemplate?: (templateId: string, themeId: string) => void;
  readonly componentSlots?: readonly ComponentSlotMeta[];
  readonly activeComponentSlot?: ComponentSlotId;
  readonly onSelectComponentSlot?: (slot: ComponentSlotId) => void;
  readonly labItems?: readonly StudioLabNavItem[];
  readonly activeLabId?: string;
  readonly onSelectLab?: (labId: string) => void;
  readonly devMode?: boolean;
  readonly onToggleDevMode?: (enabled: boolean) => void;
  readonly onOpenSearch?: () => void;
  readonly onOpenAgentsDoc?: () => void;
  readonly onCloseMobile?: () => void;
}

const DEFAULT_SLOTS: readonly ComponentSlotMeta[] = [
  { id: 'domains', label: 'Domains (Chuyên ngành)', count: 48 },
  { id: 'primitives', label: 'Primitives (Nguyên tử)', count: '24+' },
  { id: 'layouts', label: 'Layouts (Khung bố cục)', count: 5 },
  { id: 'compute', label: 'Compute (js-compute)', count: 2 },
  { id: 'core', label: 'Core (Dev Runtime)', count: 4 },
];

export const StudioSidebar: FC<StudioSidebarProps> = ({
  activeStudio,
  onSelectStudio,
  activePillar,
  onSelectPillar,
  examplesCount,
  templatesCount = 28,
  templateGroups = [],
  activeTemplateId,
  onSelectTemplate,
  componentSlots = DEFAULT_SLOTS,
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
  const [expandedPurposes, setExpandedPurposes] = useState<Record<string, boolean>>({});
  const studioInfo = STUDIO_TARGETS.find((s) => s.id === activeStudio) ?? STUDIO_TARGETS[0];

  const visibleSlots = componentSlots.filter((slot) => devMode || slot.id !== 'core');

  const togglePurpose = (purpose: string) => {
    setExpandedPurposes((prev) => ({ ...prev, [purpose]: !prev[purpose] }));
  };

  return (
    <div className="ws-sidebar">
      <div className="ws-sidebar-head">
        <div className="ws-brand-row">
          <div className="ws-brand-mark">
            <div className="ws-brand-icon">
              {activeStudio === 'remotion' ? (
                <IconPlay />
              ) : activeStudio === 'slidekit' ? (
                <IconMonitor />
              ) : (
                <IconBook />
              )}
            </div>
            <div className="ws-brand-title">{studioInfo.fullName}</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <a
              href={JSATLAS_URL}
              target="_blank"
              rel="noreferrer"
              className="ws-badge-atlas"
              title="Mở JSAtlas (12 gói js-compute)"
            >
              JSAtlas
            </a>
            {onCloseMobile ? (
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Đóng thanh điều hướng"
                className="ws-btn ws-mobile-only ws-icon-btn"
              >
                <IconX />
              </button>
            ) : null}
          </div>
        </div>

        <StudioSwitcher activeStudio={activeStudio} onSelectStudio={onSelectStudio} />

        {onOpenSearch ? (
          <button type="button" onClick={onOpenSearch} className="ws-btn ws-search-trigger">
            <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <IconSearch />
              <span>Tìm nhanh...</span>
            </span>
            <span className="ws-kbd">Ctrl K</span>
          </button>
        ) : null}
      </div>

      <nav className="ws-sidebar-nav" aria-label="Điều hướng 5 trụ cột Studio">
        <div>
          <div className="ws-nav-section-label">
            <span>Điều hướng chung</span>
          </div>
          <button
            type="button"
            onClick={() => {
              onSelectPillar('overview');
              onCloseMobile?.();
            }}
            className={`ws-btn ws-nav-item ${activePillar === 'overview' ? 'ws-active' : ''}`}
          >
            <span className="ws-nav-item-left">
              <IconGrid />
              <span>Tổng quan Studio</span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              onSelectPillar('examples');
              onCloseMobile?.();
            }}
            className={`ws-btn ws-nav-item ${activePillar === 'examples' ? 'ws-active' : ''}`}
          >
            <span className="ws-nav-item-left">
              <IconBook />
              <span>Examples</span>
            </span>
            {examplesCount !== undefined ? (
              <span className="ws-nav-count">{examplesCount}</span>
            ) : null}
          </button>
        </div>

        <div>
          <div className="ws-nav-section-label">
            <span>Templates</span>
            <span className="ws-mono">{templatesCount}</span>
          </div>
          {templateGroups.length === 0 ? (
            <button
              type="button"
              onClick={() => {
                onSelectPillar('templates');
                onCloseMobile?.();
              }}
              className={`ws-btn ws-nav-item ${activePillar === 'templates' ? 'ws-active' : ''}`}
            >
              <span className="ws-nav-item-left">
                <span>28 Mẫu bài trình bày</span>
              </span>
              <span className="ws-nav-count">{templatesCount}</span>
            </button>
          ) : (
            templateGroups.map((group) => {
              const hasActive =
                activePillar === 'templates' &&
                group.styles.some((st) => st.id === activeTemplateId);
              const isExpanded = hasActive || Boolean(expandedPurposes[group.purpose]);
              return (
                <div key={group.purpose}>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => togglePurpose(group.purpose)}
                    className="ws-btn ws-nav-item"
                    style={{ padding: '5px 8px', fontSize: 12.5 }}
                  >
                    <span className="ws-nav-item-left">
                      <span style={{ fontSize: 10.5, opacity: 0.7 }}>{isExpanded ? '▾' : '▸'}</span>
                      <span>{group.label}</span>
                    </span>
                    {group.badge ? <span className="ws-nav-count">{group.badge}</span> : null}
                  </button>
                  {isExpanded ? (
                    <div className="ws-tree-children">
                      {group.styles.map((styleItem) => {
                        const isSelected =
                          activePillar === 'templates' && activeTemplateId === styleItem.id;
                        return (
                          <button
                            key={styleItem.id}
                            type="button"
                            onClick={() => {
                              onSelectPillar('templates');
                              onSelectTemplate?.(styleItem.id, styleItem.themeId);
                              onCloseMobile?.();
                            }}
                            className={`ws-btn ws-style-btn ${isSelected ? 'ws-active' : ''}`}
                          >
                            <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                              <span
                                className="ws-swatch-dot"
                                style={{ background: styleItem.swatchHex }}
                                aria-hidden="true"
                              />
                              <span>{styleItem.label}</span>
                            </span>
                            <span style={{ fontSize: 10.5, opacity: 0.72 }}>{styleItem.tone}</span>
                          </button>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              );
            })
          )}
        </div>

        <div>
          <div className="ws-nav-section-label">
            <span>Components (5 ngăn)</span>
          </div>
          {visibleSlots.map((slot) => {
            const isActive = activePillar === 'components' && activeComponentSlot === slot.id;
            return (
              <button
                key={slot.id}
                type="button"
                onClick={() => {
                  onSelectPillar('components');
                  onSelectComponentSlot?.(slot.id);
                  onCloseMobile?.();
                }}
                className={`ws-btn ws-nav-item ${isActive ? 'ws-active' : ''}`}
              >
                <span className="ws-nav-item-left">
                  <span>{slot.label}</span>
                </span>
                <span className="ws-nav-count">{slot.count}</span>
              </button>
            );
          })}
        </div>

        {labItems.length > 0 ? (
          <div>
            <div className="ws-nav-section-label">
              <span>Studio Lab</span>
            </div>
            {labItems.map((lab) => {
              const isActive = activePillar === 'lab' && activeLabId === lab.id;
              return (
                <button
                  key={lab.id}
                  type="button"
                  onClick={() => {
                    onSelectPillar('lab');
                    onSelectLab?.(lab.id);
                    onCloseMobile?.();
                  }}
                  className={`ws-btn ws-nav-item ${isActive ? 'ws-active' : ''}`}
                >
                  <span className="ws-nav-item-left">
                    <IconSparkles />
                    <span>{lab.label}</span>
                  </span>
                  {lab.count !== undefined ? (
                    <span className="ws-nav-count">{lab.count}</span>
                  ) : null}
                </button>
              );
            })}
          </div>
        ) : null}
      </nav>

      <div className="ws-sidebar-foot">
        {onToggleDevMode ? (
          <label className="ws-dev-toggle">
            <span>
              Chế độ Dev (hiện <span className="ws-mono">Core</span>)
            </span>
            <input
              type="checkbox"
              checked={devMode}
              onChange={(e) => onToggleDevMode(e.target.checked)}
            />
          </label>
        ) : null}
        {onOpenAgentsDoc ? (
          <button
            type="button"
            onClick={() => {
              onOpenAgentsDoc();
              onCloseMobile?.();
            }}
            className="ws-btn ws-agents-btn"
          >
            <span className="ws-mono">AGENTS.md</span>
            <span style={{ color: 'var(--ws-ink-3)', fontWeight: 500 }}>Quy chuẩn 5 ngăn</span>
          </button>
        ) : null}
      </div>
    </div>
  );
};
