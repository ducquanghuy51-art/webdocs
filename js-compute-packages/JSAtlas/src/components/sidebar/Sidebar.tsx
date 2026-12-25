import { BookOpen, ChevronDown, ChevronRight, LayoutGrid, Search, X } from 'lucide-react';
import { countMajorGroupItems } from '../../data/libraries';
import type { AtlasOutputFilter, AtlasViewMode } from '../../hooks/useLibraryExplorer';
import type { JsApiItem, JsLibrary } from '../../types/atlas';
import { getApiSearchMatch, normalizeApiSearchText } from '../../utils/apiSearch';
import { LibrarySwitcher } from './LibrarySwitcher';

interface SidebarProps {
  libraries: JsLibrary[];
  activeLibrary: JsLibrary;
  expandedMajorGroupIds: Set<string>;
  expandedGroupIds: Set<string>;
  selectedItemId: string | null;
  isExamplesView: boolean;
  selectedExampleId: string | null;
  searchQuery: string;
  viewMode: AtlasViewMode;
  outputFilter: AtlasOutputFilter;
  onSelectLibrary: (libraryId: string) => void;
  onSearchChange: (value: string) => void;
  onOutputFilterChange: (filter: AtlasOutputFilter) => void;
  onToggleMajorGroup: (majorGroupId: string) => void;
  onToggleGroup: (groupId: string) => void;
  onSelectItem: (itemId: string) => void;
  onOpenExamples: (exampleId?: string) => void;
  onGoHome: () => void;
  onOpenEcosystem: () => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

const isDrawable = (item: JsApiItem) =>
  item.exampleOutput === 'svg' || item.exampleOutput === 'scene-ir' || item.exampleOutput === 'canvas';

function getItemBadge(item: JsApiItem): { label: string; cls: string } | null {
  if (item.kind === 'type') {
    return { label: 'TYPE', cls: 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400' };
  }
  if (item.outputContract?.kind === 'svg') {
    return { label: 'SVG', cls: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300' };
  }
  if (item.outputContract?.kind === 'scene-ir') {
    return { label: 'IR', cls: 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300' };
  }
  if (item.outputContract?.kind === 'table') {
    return { label: 'TBL', cls: 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300' };
  }
  return null;
}

function matchesOutputFilter(
  item: JsApiItem,
  filter: AtlasOutputFilter,
  pillarKind?: string
): boolean {
  if (filter === 'all') return true;
  if (filter === 'svg') return item.kind !== 'type' && isDrawable(item);
  if (filter === 'table') return item.outputContract?.kind === 'table';
  return (
    pillarKind === 'compute' ||
    ['math-value', 'metrics', 'entity', 'boolean', 'number'].includes(item.outputContract?.kind ?? '')
  );
}

export function Sidebar({
  libraries,
  activeLibrary,
  expandedMajorGroupIds,
  expandedGroupIds,
  selectedItemId,
  isExamplesView,
  selectedExampleId,
  searchQuery,
  viewMode,
  outputFilter,
  onSelectLibrary,
  onSearchChange,
  onOutputFilterChange,
  onToggleMajorGroup,
  onToggleGroup,
  onSelectItem,
  onOpenExamples,
  onGoHome,
  onOpenEcosystem,
  isOpenMobile,
  onCloseMobile,
}: SidebarProps) {
  const normalizedQuery = normalizeApiSearchText(searchQuery);

  const filteredMajorGroups = activeLibrary.majorGroups
    .filter((majorGroup) => {
      if (viewMode === 'public') {
        if (majorGroup.scope === 'internal') return false;
        if (majorGroup.id.endsWith('-types') && !normalizedQuery) return false;
      }
      return true;
    })
    .map((majorGroup) => {
      const majorMatches = normalizedQuery
        ? normalizeApiSearchText(majorGroup.name).includes(normalizedQuery)
        : false;
      const matchingGroups = majorGroup.groups
        .map((group) => {
          const groupMatches = normalizedQuery
            ? normalizeApiSearchText(group.name).includes(normalizedQuery)
            : false;
          const outputMatchedItems = group.items.filter((it) => {
            if (viewMode === 'public' && it.kind === 'type' && !normalizedQuery) return false;
            return matchesOutputFilter(it, outputFilter, majorGroup.pillarKind);
          });
          const matchingItems = normalizedQuery && !groupMatches && !majorMatches
            ? outputMatchedItems.filter((item) => getApiSearchMatch(item, normalizedQuery))
            : outputMatchedItems;
          if (normalizedQuery && (groupMatches || majorMatches) && matchingItems.length === 0) return null;
          return { ...group, items: matchingItems };
        })
        .filter((group): group is NonNullable<typeof group> => Boolean(group && group.items.length > 0));

      return { ...majorGroup, groups: matchingGroups };
    })
    .filter((majorGroup) => majorGroup.groups.length > 0);
  const filteredItemCount = filteredMajorGroups.reduce(
    (total, majorGroup) => total + majorGroup.groups.reduce((groupTotal, group) => groupTotal + group.items.length, 0),
    0
  );

  return (
    <>
      {isOpenMobile && (
        <div
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        id="jsatlas-sidebar"
        className={`atlas-sidebar fixed lg:static inset-y-0 left-0 z-40 w-80 shrink-0 border-r flex flex-col transition-transform duration-200 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                onGoHome();
                onCloseMobile();
              }}
              className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
            >
              <span className="text-base font-bold tracking-tight text-neutral-900 dark:text-white">
                JSAtlas
              </span>
              <span className="ml-2 text-[11px] font-mono text-blue-600 dark:text-blue-400">
                12 fast* packages
              </span>
            </button>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  onOpenEcosystem();
                  onCloseMobile();
                }}
                title="Bản đồ Năng lực 12 Gói"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-neutral-200 dark:border-neutral-800 text-[11px] font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                <LayoutGrid className="w-3 h-3" />
                <span>12 gói</span>
              </button>
              <button
                type="button"
                onClick={onCloseMobile}
                className="lg:hidden p-1.5 rounded-md text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                aria-label="Đóng thanh điều hướng"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <LibrarySwitcher
            libraries={libraries}
            activeLibrary={activeLibrary}
            onSelectLibrary={onSelectLibrary}
          />

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-neutral-600 dark:text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Tìm tên, kiểu, tham số, chữ ký..."
              aria-label="Tìm API theo tên, mô tả, chữ ký, tham số hoặc kiểu"
              className="atlas-control atlas-focus-ring w-full pl-8 pr-3 py-2 text-xs rounded-md border placeholder:text-slate-500 dark:placeholder:text-slate-400"
            />
          </div>

          <div className="flex flex-wrap gap-1">
            {(
              [
                ['all', 'Tất cả'],
                ['svg', 'Vẽ hình'],
                ['table', 'Bảng'],
                ['compute', 'Tính toán'],
              ] as Array<[AtlasOutputFilter, string]>
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => onOutputFilterChange(key)}
                aria-pressed={outputFilter === key}
                className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                  outputFilter === key
                    ? 'bg-[var(--atlas-selected)] text-[var(--atlas-selected-text)]'
                    : 'atlas-control atlas-muted hover:bg-[var(--atlas-hover)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {normalizedQuery && (
          <p role="status" className="px-4 pb-2 text-[11px] text-neutral-500 dark:text-neutral-400">
            {filteredItemCount === 0
              ? 'Không tìm thấy API phù hợp.'
              : `${filteredItemCount} kết quả theo thứ tự nhóm API.`}
          </p>
        )}

        <nav className="flex-1 overflow-y-auto p-3 space-y-3" aria-label="Danh mục API">
          <div className="space-y-1 pb-2 border-b border-neutral-100 dark:border-neutral-800/80">
            <button
              type="button"
              onClick={() => {
                onOpenExamples();
                onCloseMobile();
              }}
              aria-current={isExamplesView ? 'page' : undefined}
              className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left text-xs font-semibold transition-colors ${
                isExamplesView
                    ? 'bg-[var(--atlas-selected)] text-[var(--atlas-selected-text)] border border-[var(--atlas-border)]'
                  : 'text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800/60 border border-transparent'
              }`}
            >
              <span className="flex items-center gap-2 min-w-0">
                <BookOpen className="w-3.5 h-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
                <span className="truncate">Examples (Ví dụ ứng dụng)</span>
              </span>
              <span className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-[10px] font-mono text-neutral-600 dark:text-neutral-300 shrink-0">
                {activeLibrary.examples?.length ?? activeLibrary.stats?.exampleCount ?? 0}
              </span>
            </button>

            {isExamplesView && activeLibrary.examples && activeLibrary.examples.length > 0 && (
              <ul className="pl-3 space-y-0.5 pt-1">
                {activeLibrary.examples.map((ex) => {
                  const isExSelected = ex.id === selectedExampleId;
                  return (
                    <li key={ex.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onOpenExamples(ex.id);
                          onCloseMobile();
                        }}
                        className={`w-full text-left px-2.5 py-1.5 rounded-md text-xs transition-colors truncate ${
                          isExSelected
                            ? 'bg-blue-600 text-white font-medium'
                            : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800/60'
                        }`}
                      >
                        {ex.title}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {filteredMajorGroups.length === 0 ? (
            <div className="px-2 py-4" aria-hidden="true" />
          ) : (
            filteredMajorGroups.map((majorGroup) => {
              const isMajorOpen = normalizedQuery || outputFilter !== 'all'
                ? true
                : expandedMajorGroupIds.has(majorGroup.id);

              return (
                <div key={majorGroup.id} className="space-y-1">
                  <button
                    type="button"
                    onClick={() => onToggleMajorGroup(majorGroup.id)}
                    aria-expanded={isMajorOpen}
                    aria-controls={`sidebar-major-${majorGroup.id}`}
                    className="atlas-muted atlas-focus-ring w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-md text-left text-xs font-semibold hover:bg-[var(--atlas-hover)]"
                  >
                    <span className="flex items-center gap-1.5 min-w-0">
                      {isMajorOpen ? (
                        <ChevronDown className="w-3.5 h-3.5 shrink-0 text-neutral-600 dark:text-neutral-400" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 shrink-0 text-neutral-600 dark:text-neutral-400" />
                      )}
                      <span className="truncate">{majorGroup.name}</span>
                    </span>
                    <span className="text-[11px] font-mono text-neutral-600 dark:text-neutral-400 shrink-0">
                      {countMajorGroupItems(majorGroup)}
                    </span>
                  </button>

                  <div
                    id={`sidebar-major-${majorGroup.id}`}
                    className="pl-3 space-y-1"
                    hidden={!isMajorOpen}
                  >
                      {majorGroup.groups.map((group) => {
                        const isGroupOpen = normalizedQuery || outputFilter !== 'all'
                          ? true
                          : expandedGroupIds.has(group.id);

                        return (
                          <div key={group.id} className="space-y-0.5">
                            <button
                              type="button"
                              onClick={() => onToggleGroup(group.id)}
                              aria-expanded={isGroupOpen}
                              aria-controls={`sidebar-group-${group.id}`}
                              className="atlas-muted atlas-focus-ring w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-md text-left text-xs font-medium hover:bg-[var(--atlas-hover)]"
                            >
                              <span className="flex items-center gap-1.5 min-w-0">
                                {isGroupOpen ? (
                                  <ChevronDown className="w-3 h-3 shrink-0 text-neutral-600 dark:text-neutral-400" />
                                ) : (
                                  <ChevronRight className="w-3 h-3 shrink-0 text-neutral-600 dark:text-neutral-400" />
                                )}
                                <span className="truncate">{group.name}</span>
                              </span>
                              <span className="text-[10px] font-mono text-neutral-600 dark:text-neutral-400 shrink-0">
                                {group.items.length}
                              </span>
                            </button>

                            <ul
                              id={`sidebar-group-${group.id}`}
                              className="pl-4 space-y-0.5"
                              hidden={!isGroupOpen}
                            >
                                {group.items.map((item) => {
                                  const isSelected = item.id === selectedItemId;
                                  const badge = getItemBadge(item);
                                  return (
                                    <li key={item.id}>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          onSelectItem(item.id);
                                          onCloseMobile();
                                        }}
                                        aria-current={isSelected ? 'page' : undefined}
                                        className={`w-full px-2.5 py-1.5 rounded-md text-left text-xs font-mono flex items-center justify-between gap-1.5 transition-colors ${
                                          isSelected
                    ? 'bg-[var(--atlas-selected)] text-[var(--atlas-selected-text)] font-semibold'
                                            : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800/40 hover:text-neutral-900 dark:hover:text-neutral-100'
                                        }`}
                                      >
                                        <div className="min-w-0 flex-1">
                                          <div className="truncate">{item.name}</div>
                                          {normalizedQuery && item.semanticIdentity && (
                                            <div className="truncate text-[10px] font-sans text-neutral-600 dark:text-neutral-400">
                                              [{item.semanticIdentity.packagePrefix}] {item.semanticIdentity.intent} · {item.semanticIdentity.targetObject}
                                            </div>
                                          )}
                                          {normalizedQuery && (() => {
                                            const match = getApiSearchMatch(item, normalizedQuery);
                                            return match ? (
                                              <div className="truncate text-[10px] font-sans text-blue-600 dark:text-blue-400">
                                                Khớp {match.label}: {match.value}
                                              </div>
                                            ) : null;
                                          })()}
                                        </div>
                                        <div className="flex items-center gap-1 shrink-0">
                                          {item.importSource && item.importSource !== 'package' && (
                                            <span className="px-1 rounded text-[9px] font-mono bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300">
                                              {item.importSource}
                                            </span>
                                          )}
                                          {badge && (
                                            <span className={`px-1 py-0.2 rounded text-[9px] font-sans font-semibold ${badge.cls}`}>
                                              {badge.label}
                                            </span>
                                          )}
                                        </div>
                                      </button>
                                    </li>
                                  );
                                })}
                              </ul>
                          </div>
                        );
                      })}
                    </div>
                </div>
              );
            })
          )}
        </nav>
      </aside>
    </>
  );
}
