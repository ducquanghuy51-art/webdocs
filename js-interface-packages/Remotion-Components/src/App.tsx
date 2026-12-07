import {Layers, LayoutGrid, List} from 'lucide-react';
import {useEffect, useMemo, useRef, useState} from 'react';
import {
  filterShowcaseItems,
  groupComponentsByLibrary,
  groupExamplesByTrack,
  type AspectFilter,
  type BackendFilter,
  type ExampleTrackId,
  type LibraryFilter,
  type ShowcaseMode,
} from './showcase/catalogFilters';
import {FilterRibbon} from './showcase/components/FilterRibbon';
import {
  FocusStageView,
  type ShowcaseAspectId,
  type ShowcaseThemeId,
} from './showcase/components/FocusStageView';
import {GalleryHeader} from './showcase/components/GalleryHeader';
import {ShowcaseCard} from './showcase/components/ShowcaseCard';
import {ShowcaseListView} from './showcase/components/ShowcaseListView';
import {SourceCodeDialog} from './showcase/components/SourceCodeDialog';
import {SHOWCASE_ITEMS, type ShowcaseItem} from './showcase/registry';
import {analyzeComponentUsage} from './showcase/sourceAnalysis';

const SOURCE_MODULES = import.meta.glob<string>(
  ['./examples/**/*.tsx', './libs/**/*.tsx'],
  {query: '?raw', import: 'default'},
);

const PAGE_SIZE = 24;

export default function App() {
  const [screen, setScreen] = useState<'gallery' | 'detail'>('gallery');
  const [showcaseMode, setShowcaseMode] = useState<ShowcaseMode>('examples');
  const [selectedId, setSelectedId] = useState<string>(
    'example-probability-statistics',
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [exampleTrack, setExampleTrack] = useState<ExampleTrackId>('all');
  const [libraryFilter, setLibraryFilter] = useState<LibraryFilter>('all');
  const [mathSubgroupFilter, setMathSubgroupFilter] = useState<string>('all');
  const [aspectFilter, setAspectFilter] = useState<AspectFilter>('all');
  const [backendFilter, setBackendFilter] = useState<BackendFilter>('all');
  const [galleryGrouping, setGalleryGrouping] = useState<
    'flat' | 'grouped' | 'list'
  >('flat');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewTheme, setPreviewTheme] = useState<ShowcaseThemeId>('dark');
  const [previewAspect, setPreviewAspect] = useState<ShowcaseAspectId>('16:9');
  const [showHudOverlay, setShowHudOverlay] = useState<boolean>(false);
  const [renderMode, setRenderMode] = useState<'player' | 'static'>('player');
  const [staticFrame, setStaticFrame] = useState<number>(120);

  const [isCodeOpen, setIsCodeOpen] = useState<boolean>(false);
  const [sourceCode, setSourceCode] = useState<string | null>(null);
  const [sourceError, setSourceError] = useState<string | null>(null);
  const [sourceCopied, setSourceCopied] = useState<boolean>(false);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const activeItem: ShowcaseItem = useMemo(
    () =>
      SHOWCASE_ITEMS.find((item) => item.id === selectedId) ?? SHOWCASE_ITEMS[0],
    [selectedId],
  );

  const modeCounts = useMemo(() => {
    const examples = SHOWCASE_ITEMS.filter(
      (item) => item.libraryId === 'examples',
    ).length;
    return {
      examples,
      components: SHOWCASE_ITEMS.length - examples,
    };
  }, []);

  const filteredItems = useMemo(
    () =>
      filterShowcaseItems(SHOWCASE_ITEMS, {
        mode: showcaseMode,
        query: searchQuery,
        exampleTrack: showcaseMode === 'examples' ? exampleTrack : undefined,
        libraryId: showcaseMode === 'components' ? libraryFilter : undefined,
        subgroupId:
          showcaseMode === 'components' &&
          (libraryFilter === 'math' || libraryFilter === 'charts')
            ? mathSubgroupFilter
            : undefined,
        aspect: aspectFilter,
        backend: showcaseMode === 'examples' ? backendFilter : undefined,
      }),
    [
      showcaseMode,
      searchQuery,
      exampleTrack,
      libraryFilter,
      mathSubgroupFilter,
      aspectFilter,
      backendFilter,
    ],
  );

  const groupedSections = useMemo(() => {
    if (showcaseMode === 'examples') {
      return groupExamplesByTrack(filteredItems).map((g) => ({
        id: g.track,
        label: g.label,
        items: g.items,
      }));
    }
    return groupComponentsByLibrary(filteredItems).map((g) => ({
      id: g.libraryId,
      label: g.label,
      items: g.items,
    }));
  }, [filteredItems, showcaseMode]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    aspectFilter !== 'all' ||
    (showcaseMode === 'examples'
      ? exampleTrack !== 'all' || backendFilter !== 'all'
      : libraryFilter !== 'all' || mathSubgroupFilter !== 'all');

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [
    showcaseMode,
    searchQuery,
    exampleTrack,
    libraryFilter,
    mathSubgroupFilter,
    aspectFilter,
    backendFilter,
  ]);

  // Load source code when Code & Props modal is open
  useEffect(() => {
    if (!isCodeOpen) return;
    let cancelled = false;
    setSourceCode(null);
    setSourceError(null);
    const sourceKey = `./${activeItem.filePath.replace(/^src\//, '')}`;
    const loadSource = SOURCE_MODULES[sourceKey];
    if (!loadSource) {
      setSourceError(`Không tìm thấy mã nguồn: ${activeItem.filePath}`);
      return () => {
        cancelled = true;
      };
    }
    void loadSource()
      .then((code) => {
        if (!cancelled) setSourceCode(code);
      })
      .catch(() => {
        if (!cancelled) {
          setSourceError(`Không tải được mã nguồn: ${activeItem.filePath}`);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [activeItem.filePath, isCodeOpen]);

  // Global keyboard shortcuts: Ctrl/Cmd+K for search, Esc to close/back
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (screen !== 'gallery') setScreen('gallery');
        window.requestAnimationFrame(() => {
          searchInputRef.current?.focus();
          searchInputRef.current?.select();
        });
        return;
      }
      if (event.key === 'Escape') {
        if (isCodeOpen) {
          setIsCodeOpen(false);
        } else if (screen === 'detail') {
          setScreen('gallery');
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCodeOpen, screen]);

  const handleModeChange = (nextMode: ShowcaseMode) => {
    setShowcaseMode(nextMode);
    setScreen('gallery');
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setExampleTrack('all');
    setLibraryFilter('all');
    setMathSubgroupFilter('all');
    setAspectFilter('all');
    setBackendFilter('all');
  };

  const handleSelectItem = (item: ShowcaseItem) => {
    setSelectedId(item.id);
    setScreen('detail');
    window.scrollTo({top: 0, behavior: 'instant'});
  };

  const handleCopyUsage = async () => {
    try {
      await navigator.clipboard.writeText(activeItem.usageCode);
      setCopiedId(activeItem.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === activeItem.id ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleCopySource = async () => {
    if (!sourceCode) return;
    try {
      await navigator.clipboard.writeText(sourceCode);
      setSourceCopied(true);
      window.setTimeout(() => setSourceCopied(false), 1800);
    } catch {
      setSourceCopied(false);
    }
  };

  const activeIndex = filteredItems.findIndex(
    (item) => item.id === activeItem.id,
  );
  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex >= 0 && activeIndex < filteredItems.length - 1;

  const componentUsages = sourceCode
    ? activeItem.libraryId === 'examples'
      ? analyzeComponentUsage(sourceCode)
      : [
          {
            name: activeItem.name,
            props: activeItem.props.map((prop) => prop.name),
          },
        ]
    : [];

  const visibleFlatItems = filteredItems.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredItems.length - visibleCount);

  return (
    <>
      {screen === 'detail' ? (
        <FocusStageView
          item={activeItem}
          hasPrev={hasPrev}
          hasNext={hasNext}
          onPrev={() => {
            if (hasPrev) handleSelectItem(filteredItems[activeIndex - 1]);
          }}
          onNext={() => {
            if (hasNext) handleSelectItem(filteredItems[activeIndex + 1]);
          }}
          onBackToGallery={() => setScreen('gallery')}
          previewTheme={previewTheme}
          onPreviewThemeChange={setPreviewTheme}
          previewAspect={previewAspect}
          onPreviewAspectChange={setPreviewAspect}
          showHudOverlay={showHudOverlay}
          onToggleHudOverlay={() => setShowHudOverlay((prev) => !prev)}
          renderMode={renderMode}
          onToggleRenderMode={() =>
            setRenderMode((m) => (m === 'player' ? 'static' : 'player'))
          }
          staticFrame={staticFrame}
          onStaticFrameChange={setStaticFrame}
          isCopied={copiedId === activeItem.id}
          onCopyUsage={handleCopyUsage}
          onOpenCodeDialog={() => setIsCodeOpen(true)}
        />
      ) : (
        <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
          <GalleryHeader
            showcaseMode={showcaseMode}
            onModeChange={handleModeChange}
            examplesCount={modeCounts.examples}
            componentsCount={modeCounts.components}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            searchInputRef={searchInputRef}
          />

          <FilterRibbon
            showcaseMode={showcaseMode}
            exampleTrack={exampleTrack}
            onExampleTrackChange={setExampleTrack}
            libraryFilter={libraryFilter}
            onLibraryFilterChange={(lib) => {
              setLibraryFilter(lib);
              if (lib !== 'math' && lib !== 'charts') {
                setMathSubgroupFilter('all');
              } else if (lib !== libraryFilter) {
                setMathSubgroupFilter('all');
              }
            }}
            mathSubgroupFilter={mathSubgroupFilter}
            onMathSubgroupFilterChange={setMathSubgroupFilter}
            aspectFilter={aspectFilter}
            onAspectFilterChange={setAspectFilter}
            backendFilter={backendFilter}
            onBackendFilterChange={setBackendFilter}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={handleResetFilters}
          />

          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  {showcaseMode === 'examples'
                    ? 'Danh mục Examples & Bài giảng'
                    : 'Danh mục Components (@lib/*)'}
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                  Hiển thị{' '}
                  <span className="font-mono font-semibold text-slate-800">
                    {filteredItems.length}
                  </span>{' '}
                  mục phù hợp · Nhấn vào thẻ để mở Live Preview
                </p>
              </div>

              <div
                role="group"
                aria-label="Gallery layout"
                className="inline-flex items-center p-1 rounded-lg bg-white border border-slate-200"
              >
                <button
                  type="button"
                  onClick={() => setGalleryGrouping('flat')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    galleryGrouping === 'flat'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <LayoutGrid size={13} />
                  <span>Lưới phẳng</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryGrouping('grouped')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    galleryGrouping === 'grouped'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Layers size={13} />
                  <span>Theo nhóm</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryGrouping('list')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    galleryGrouping === 'list'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <List size={13} />
                  <span>Danh sách</span>
                </button>
              </div>
            </div>

            {filteredItems.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center space-y-3">
                <p className="text-sm font-medium text-slate-700">
                  Không tìm thấy mục nào khớp với bộ lọc hiện tại.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors"
                >
                  Xóa toàn bộ bộ lọc
                </button>
              </div>
            ) : galleryGrouping === 'flat' ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {visibleFlatItems.map((item) => (
                    <ShowcaseCard
                      key={item.id}
                      item={item}
                      isSelected={item.id === activeItem.id}
                      onSelect={handleSelectItem}
                    />
                  ))}
                </div>
                {remainingCount > 0 && (
                  <div className="flex justify-center pt-2">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                      className="px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:border-indigo-300 hover:text-indigo-700 shadow-xs transition-all"
                    >
                      Xem thêm {Math.min(PAGE_SIZE, remainingCount)} mục (còn{' '}
                      {remainingCount})
                    </button>
                  </div>
                )}
              </>
            ) : galleryGrouping === 'list' ? (
              <ShowcaseListView
                items={filteredItems}
                selectedId={activeItem.id}
                onSelect={handleSelectItem}
              />
            ) : (
              <div className="space-y-10">
                {groupedSections.map((section) => (
                  <section key={section.id} className="space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                      <h2 className="text-base font-bold text-slate-900">
                        {section.label}
                      </h2>
                      <span className="font-mono text-xs text-slate-500">
                        {section.items.length} mục
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {section.items.map((item) => (
                        <ShowcaseCard
                          key={item.id}
                          item={item}
                          isSelected={item.id === activeItem.id}
                          onSelect={handleSelectItem}
                        />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </main>
        </div>
      )}

      {isCodeOpen && (
        <SourceCodeDialog
          item={activeItem}
          sourceCode={sourceCode}
          sourceError={sourceError}
          sourceCopied={sourceCopied}
          componentUsages={componentUsages}
          onCopySource={handleCopySource}
          onClose={() => setIsCodeOpen(false)}
        />
      )}
    </>
  );
}
