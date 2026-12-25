import { useMemo, useState } from 'react';
import {
  Activity,
  BookOpenText,
  Boxes,
  ChevronDown,
  ChevronRight,
  FileCode2,
  Layers,
  PlayCircle,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { PRIMITIVE_REGISTRY, SLIDE_PURPOSES } from '../../lib';
import { STEM_DEMO_DECKS } from '../data/stem-decks';
import {
  FLOW_STAGE_FILTER_OPTIONS,
  SUBJECT_FILTER_OPTIONS,
  countPurposesBySubject,
  filterSlidePurposes,
  getFlowStageLabel,
  type FlowStageFilterValue,
  type SubjectFilterValue,
} from './SlideCatalog/catalogFilters';

export type CatalogRoute =
  | { kind: 'slide'; slideId: string }
  | { kind: 'deck-demo' }
  | { kind: 'transitions' }
  | { kind: 'animations' }
  | { kind: 'primitives' }
  | { kind: 'domains' }
  | { kind: 'mdx-compiler' };

export interface CatalogSidebarProps {
  activeRoute: CatalogRoute;
  onSelectRoute: (route: CatalogRoute) => void;
  onOpenAgentsDoc: () => void;
  liveDeckCount?: number;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export function CatalogSidebar({
  activeRoute,
  onSelectRoute,
  onOpenAgentsDoc,
  liveDeckCount,
  mobileOpen = false,
  onCloseMobile,
}: CatalogSidebarProps) {
  const [subjectFilter, setSubjectFilter] = useState<SubjectFilterValue>('all');
  const [flowStageFilter, setFlowStageFilter] = useState<FlowStageFilterValue>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [expandedPurposes, setExpandedPurposes] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const group of SLIDE_PURPOSES) {
      initial[group.purpose] = group.purpose === 'lesson-intro';
    }
    return initial;
  });

  const subjectCounts = useMemo(() => countPurposesBySubject(SLIDE_PURPOSES), []);

  const filteredPurposes = useMemo(
    () =>
      filterSlidePurposes(SLIDE_PURPOSES, {
        subject: subjectFilter,
        flowStage: flowStageFilter,
        query: searchQuery,
      }),
    [subjectFilter, flowStageFilter, searchQuery],
  );

  const totalVisibleSlides = useMemo(
    () => filteredPurposes.reduce((acc, p) => acc + p.styles.length, 0),
    [filteredPurposes],
  );

  const isFiltering =
    subjectFilter !== 'all' || flowStageFilter !== 'all' || searchQuery.trim().length > 0;

  const togglePurpose = (purpose: string) => {
    setExpandedPurposes((prev) => ({ ...prev, [purpose]: !prev[purpose] }));
  };

  const handleSelect = (route: CatalogRoute) => {
    onSelectRoute(route);
    onCloseMobile?.();
  };

  const resetFilters = () => {
    setSubjectFilter('all');
    setFlowStageFilter('all');
    setSearchQuery('');
  };

  const collapseAllPurposes = () => {
    const collapsed: Record<string, boolean> = {};
    for (const group of SLIDE_PURPOSES) {
      collapsed[group.purpose] = false;
    }
    setExpandedPurposes(collapsed);
  };

  const sidebarContent = (
    <div className="h-full flex flex-col bg-white border-r border-zinc-200 select-none">
      {/* Brand header — single clean wordmark */}
      <div className="h-14 px-4 flex items-center justify-between border-b border-zinc-200 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-6 h-6 rounded-md bg-zinc-950 text-white flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <Layers className="w-3.5 h-3.5" strokeWidth={2} />
          </div>
          <span className="text-[14.5px] font-bold tracking-[-0.02em] text-zinc-950 whitespace-nowrap truncate">
            SlideKit Studio
          </span>
        </div>

        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Đóng thanh điều hướng"
            className="lg:hidden p-1.5 rounded-md text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Navigation Tree */}
      <nav aria-label="Điều hướng Catalog" className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {/* Section 1: Live Deck Demo (5 STEM & Keynote Decks) */}
        <div>
          <p className="px-2.5 mb-1.5 text-[11px] font-semibold text-zinc-400 tracking-[0.04em]">
            Trình chiếu mẫu
          </p>
          <button
            type="button"
            onClick={() => handleSelect({ kind: 'deck-demo' })}
            className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-[13.5px] font-medium transition-colors text-left ${
              activeRoute.kind === 'deck-demo'
                ? 'bg-zinc-900 text-white'
                : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
            }`}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <PlayCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
              <span className="truncate">Live Deck Demo</span>
            </span>
            <span
              className={`font-mono text-[11px] font-normal tabular-nums shrink-0 ${
                activeRoute.kind === 'deck-demo' ? 'text-zinc-300' : 'text-zinc-400'
              }`}
            >
              {liveDeckCount ?? STEM_DEMO_DECKS.length}
            </span>
          </button>
        </div>

        {/* Section 2: Slide Catalog (Purpose -> Style) with STEM Subject Filter */}
        <div>
          <div className="px-2 mb-2.5 flex items-center justify-between gap-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-zinc-500">
              Slide Catalog
            </p>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                {filteredPurposes.length} mục đích · {totalVisibleSlides} mẫu
              </span>
              {isFiltering && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-1.5 py-0.5 rounded text-[11px] font-medium text-zinc-700 bg-zinc-100 hover:bg-zinc-200 hover:text-zinc-950 transition-colors shrink-0"
                >
                  Đặt lại
                </button>
              )}
            </div>
          </div>

          {/* Search + Subject Chips + Flow Stage Filter Card */}
          <div className="mx-1 mb-3 p-2.5 rounded-xl bg-zinc-50/80 border border-zinc-200/80 space-y-3">
            <div className="relative">
              <Search
                className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="catalog-purpose-search" className="sr-only">
                Tìm kiếm mẫu slide theo tên hoặc môn học
              </label>
              <input
                id="catalog-purpose-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm định lý, lực, phản ứng..."
                className="w-full h-9 pl-8 pr-7 text-[12.5px] text-zinc-900 bg-white border border-zinc-200 rounded-lg focus:outline-none focus:border-zinc-900 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-zinc-700"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* 6-Subject Flow Chips (no truncation) */}
            <div className="space-y-1.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.06em] text-zinc-400">
                Môn học
              </p>
              <div
                role="group"
                aria-label="Lọc theo môn học"
                className="flex flex-wrap gap-1.5"
              >
                {SUBJECT_FILTER_OPTIONS.map((opt) => {
                  const active = subjectFilter === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSubjectFilter(opt.id)}
                      title={`${opt.label} (${subjectCounts[opt.id]} mục đích)`}
                      className={`h-7 px-2.5 rounded-full text-[11.5px] font-medium whitespace-nowrap transition-colors inline-flex items-center gap-1.5 ${
                        active
                          ? 'bg-zinc-900 text-white shadow-xs'
                          : 'bg-white text-zinc-700 border border-zinc-200 hover:bg-zinc-100 hover:text-zinc-950'
                      }`}
                    >
                      <span>{opt.shortLabel}</span>
                      <span
                        className={`font-mono text-[10px] tabular-nums ${
                          active ? 'text-zinc-300' : 'text-zinc-400'
                        }`}
                      >
                        {subjectCounts[opt.id]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Flow Stage Select */}
            <div className="space-y-1.5">
              <label
                htmlFor="catalog-flow-stage-select"
                className="block text-[10px] font-semibold uppercase tracking-[0.06em] text-zinc-400"
              >
                Chặng bài giảng
              </label>
              <select
                id="catalog-flow-stage-select"
                value={flowStageFilter}
                onChange={(e) => setFlowStageFilter(e.target.value as FlowStageFilterValue)}
                className="w-full h-8 px-2.5 text-[12px] font-medium text-zinc-800 bg-white border border-zinc-200 rounded-lg focus:outline-none focus:border-zinc-900 transition-colors"
              >
                {FLOW_STAGE_FILTER_OPTIONS.map((stage) => (
                  <option key={stage.id} value={stage.id}>
                    {stage.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredPurposes.length > 0 && (
            <div className="px-2 mb-1.5 flex items-center justify-between">
              <span className="text-[10.5px] font-medium text-zinc-400">
                Danh sách mục đích
              </span>
              <button
                type="button"
                onClick={collapseAllPurposes}
                className="text-[10.5px] font-medium text-zinc-500 hover:text-zinc-900 transition-colors"
              >
                Thu gọn tất cả
              </button>
            </div>
          )}

          {/* Filtered Purpose List */}
          {filteredPurposes.length === 0 ? (
            <div className="mx-1 px-3 py-4 rounded-lg border border-dashed border-zinc-200 text-center space-y-2">
              <p className="text-[12px] text-zinc-500">Không tìm thấy mẫu slide phù hợp.</p>
              <button
                type="button"
                onClick={resetFilters}
                className="text-[12px] font-medium text-zinc-900 underline underline-offset-2"
              >
                Hiện lại cả {SLIDE_PURPOSES.length} mục đích
              </button>
            </div>
          ) : (
            <div className="space-y-1">
              {filteredPurposes.map((purposeGroup) => {
                const hasActiveSlide =
                  activeRoute.kind === 'slide' &&
                  purposeGroup.styles.some((s) => s.id === activeRoute.slideId);
                const isExpanded =
                  hasActiveSlide ||
                  (isFiltering && filteredPurposes.length <= 6) ||
                  (expandedPurposes[purposeGroup.purpose] ?? false);

                return (
                  <div key={purposeGroup.purpose}>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      title={`${purposeGroup.label} — ${purposeGroup.viLabel}`}
                      onClick={() => togglePurpose(purposeGroup.purpose)}
                      className={`w-full flex items-center justify-between gap-1.5 px-2 py-1.5 rounded-md text-[12.5px] font-semibold transition-colors text-left ${
                        hasActiveSlide
                          ? 'text-zinc-950 bg-zinc-100/80'
                          : 'text-zinc-800 hover:bg-zinc-100'
                      }`}
                    >
                      <span className="flex items-center gap-1.5 min-w-0">
                        {isExpanded ? (
                          <ChevronDown className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                        )}
                        <span className="truncate">{purposeGroup.label}</span>
                      </span>
                      <span className="text-[10.5px] font-normal text-zinc-400 shrink-0">
                        {getFlowStageLabel(purposeGroup.flowStage)}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="mt-1 ml-3.5 pl-2.5 border-l border-zinc-200 space-y-0.5">
                        {purposeGroup.styles.map((styleItem) => {
                          const isSelected =
                            activeRoute.kind === 'slide' && activeRoute.slideId === styleItem.id;
                          return (
                            <button
                              key={styleItem.id}
                              type="button"
                              onClick={() => handleSelect({ kind: 'slide', slideId: styleItem.id })}
                              className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-[12.5px] transition-colors text-left ${
                                isSelected
                                  ? 'bg-zinc-900 text-white font-medium'
                                  : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 font-normal'
                              }`}
                            >
                              <span className="flex items-center gap-2.5 min-w-0">
                                <span
                                  className={`w-3 h-3 rounded-[3px] shrink-0 border ${
                                    isSelected ? 'border-white/30' : 'border-zinc-300'
                                  }`}
                                  style={{ backgroundColor: styleItem.swatchHex }}
                                  aria-hidden="true"
                                />
                                <span className="truncate">{styleItem.styleLabel}</span>
                              </span>
                              <span
                                className={`text-[11px] shrink-0 ${
                                  isSelected ? 'text-zinc-300' : 'text-zinc-400'
                                }`}
                              >
                                {styleItem.tone === 'light' ? 'Light' : 'Dark'}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Section 3: Slide Engine */}
        <div className="space-y-0.5">
          <p className="px-2.5 mb-1.5 text-[11px] font-semibold text-zinc-400 tracking-[0.04em]">
            Slide Engine
          </p>
          <button
            type="button"
            onClick={() => handleSelect({ kind: 'transitions' })}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13.5px] font-medium transition-colors text-left ${
              activeRoute.kind === 'transitions'
                ? 'bg-zinc-900 text-white'
                : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0" strokeWidth={1.8} />
            <span className="truncate">Transitions Gallery</span>
          </button>
          <button
            type="button"
            onClick={() => handleSelect({ kind: 'animations' })}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13.5px] font-medium transition-colors text-left ${
              activeRoute.kind === 'animations'
                ? 'bg-zinc-900 text-white'
                : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
            }`}
          >
            <Activity className="w-4 h-4 shrink-0" strokeWidth={1.8} />
            <span className="truncate">Animation Gallery</span>
          </button>
          <button
            type="button"
            onClick={() => handleSelect({ kind: 'primitives' })}
            className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-[13.5px] font-medium transition-colors text-left ${
              activeRoute.kind === 'primitives'
                ? 'bg-zinc-900 text-white'
                : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
            }`}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Boxes className="w-4 h-4 shrink-0" strokeWidth={1.8} />
              <span className="truncate">Primitives Lab</span>
            </span>
            <span
              className={`font-mono text-[11px] font-normal tabular-nums shrink-0 ${
                activeRoute.kind === 'primitives' ? 'text-zinc-300' : 'text-zinc-400'
              }`}
            >
              {PRIMITIVE_REGISTRY.length}
            </span>
          </button>
          <button
            type="button"
            onClick={() => handleSelect({ kind: 'domains' })}
            className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-[13.5px] font-medium transition-colors text-left ${
              activeRoute.kind === 'domains'
                ? 'bg-zinc-900 text-white'
                : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
            }`}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Sparkles className="w-4 h-4 shrink-0" strokeWidth={1.8} />
              <span className="truncate">Domain Visuals</span>
            </span>
            <span
              className={`font-mono text-[11px] font-normal tabular-nums shrink-0 ${
                activeRoute.kind === 'domains' ? 'text-zinc-300' : 'text-zinc-400'
              }`}
            >
              40+7
            </span>
          </button>
          <button
            type="button"
            onClick={() => handleSelect({ kind: 'mdx-compiler' })}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13.5px] font-medium transition-colors text-left ${
              activeRoute.kind === 'mdx-compiler'
                ? 'bg-zinc-900 text-white'
                : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
            }`}
          >
            <FileCode2 className="w-4 h-4 shrink-0" strokeWidth={1.8} />
            <span className="truncate">MDX Deck Compiler</span>
          </button>
        </div>
      </nav>

      {/* Bottom pinned AGENTS.md documentation viewer trigger */}
      <div className="p-3 border-t border-zinc-200 shrink-0">
        <button
          type="button"
          onClick={() => {
            onOpenAgentsDoc();
            onCloseMobile?.();
          }}
          className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 text-zinc-800 transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <BookOpenText className="w-4 h-4 text-zinc-600 shrink-0" strokeWidth={1.8} />
            <span className="font-mono text-[12.5px] font-semibold truncate">AGENTS.md</span>
          </span>
          <span className="text-[11.5px] text-zinc-500 shrink-0">Quy chuẩn</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[348px] shrink-0 h-full">{sidebarContent}</aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-zinc-950/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[336px] max-w-[88vw] h-full shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
