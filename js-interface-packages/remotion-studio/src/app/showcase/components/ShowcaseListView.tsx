import {ChevronDown, ChevronRight} from 'lucide-react';
import {useMemo, useState} from 'react';
import {getItemPlatformBadges, hasCustomBackendHelpers} from '../catalogFilters';
import {
  LIBRARY_GROUPS,
  LIBRARY_SUBGROUPS,
  type ShowcaseItem,
} from '../registry';

export interface ShowcaseListViewProps {
  items: readonly ShowcaseItem[];
  selectedId: string;
  onSelect: (item: ShowcaseItem) => void;
}

interface FunctionalGroup {
  id: string;
  title: string;
  subtitle?: string;
  items: ShowcaseItem[];
}

export function ShowcaseListView({
  items,
  selectedId,
  onSelect,
}: ShowcaseListViewProps) {
  const [expandedGroups, setExpandedGroups] = useState<
    Record<string, boolean>
  >({});

  const groups = useMemo<FunctionalGroup[]>(() => {
    const groupLabelById = new Map(
      LIBRARY_GROUPS.map((g) => [g.id, g.label] as const),
    );
    const itemsBySubgroup = new Map<string, ShowcaseItem[]>();

    for (const item of items) {
      const list = itemsBySubgroup.get(item.subgroupId) ?? [];
      list.push(item);
      itemsBySubgroup.set(item.subgroupId, list);
    }

    const ordered: FunctionalGroup[] = [];
    for (const subgroup of LIBRARY_SUBGROUPS) {
      const subgroupItems = itemsBySubgroup.get(subgroup.id);
      if (!subgroupItems || subgroupItems.length === 0) continue;
      ordered.push({
        id: subgroup.id,
        title: subgroup.label,
        subtitle:
          subgroup.libraryId === 'examples'
            ? 'Examples & Bài giảng'
            : groupLabelById.get(subgroup.libraryId),
        items: subgroupItems,
      });
    }

    return ordered;
  }, [items]);

  const toggleGroup = (groupId: string) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [groupId]: !(prev[groupId] ?? false),
    }));
  };

  return (
    <div className="space-y-4">
      {groups.map((group) => {
        const isExpanded = expandedGroups[group.id] ?? false;
        return (
          <section
            key={group.id}
            className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
          >
            <button
              type="button"
              aria-expanded={isExpanded}
              onClick={() => toggleGroup(group.id)}
              className={`w-full px-5 py-3.5 bg-slate-50/70 hover:bg-slate-100/80 flex items-center justify-between gap-4 text-left transition-colors ${
                isExpanded ? 'border-b border-slate-200/80' : ''
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {isExpanded ? (
                  <ChevronDown size={16} className="text-slate-500 shrink-0" />
                ) : (
                  <ChevronRight size={16} className="text-slate-400 shrink-0" />
                )}
                <div className="min-w-0 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  {group.subtitle && (
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
                      {group.subtitle}
                    </span>
                  )}
                  <h2 className="text-sm font-semibold text-slate-900 truncate">
                    {group.title}
                  </h2>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 font-mono text-[11px] font-semibold text-slate-600 tabular-nums shrink-0">
                {group.items.length} mục
              </span>
            </button>

            {isExpanded && (
              <ul className="divide-y divide-slate-100">
                {group.items.map((item) => {
                  const isActive = item.id === selectedId;
                  const badges = getItemPlatformBadges(item);
                  const hasHelpers = hasCustomBackendHelpers(item);
                  const durationSeconds = Math.max(
                    1,
                    Math.round(item.durationInFrames / Math.max(1, item.fps)),
                  );

                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => onSelect(item)}
                        className={`w-full px-5 py-3 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-indigo-600 ${
                          isActive ? 'bg-indigo-50/50' : ''
                        }`}
                      >
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`text-sm font-semibold truncate ${
                                isActive ? 'text-indigo-700' : 'text-slate-900'
                              }`}
                            >
                              {item.name}
                            </span>
                            {item.libraryId !== 'examples' && (
                              <span className="font-mono text-[11px] text-slate-400 shrink-0">
                                {item.packageName}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 line-clamp-1">
                            {item.summary}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                          <span className="font-mono text-[11px] text-slate-400 tabular-nums mr-1">
                            {durationSeconds}s · {item.fps}fps
                          </span>
                          {badges.map((badge) => (
                            <span
                              key={badge}
                              className="px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-mono font-semibold text-slate-700"
                            >
                              {badge}
                            </span>
                          ))}
                          {item.libraryId === 'examples' && (
                            <span
                              className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                                hasHelpers
                                  ? 'bg-amber-50 text-amber-700'
                                  : 'bg-emerald-50 text-emerald-700'
                              }`}
                            >
                              {hasHelpers ? 'Có helper' : '100% fast*'}
                            </span>
                          )}
                          <span className="ml-1 text-xs font-semibold text-indigo-600">
                            Xem →
                          </span>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}
