import { Code2, Eye, LayoutGrid, Menu, Moon, Sun } from 'lucide-react';
import type { AtlasViewMode } from '../../hooks/useLibraryExplorer';
import type { JsApiItem, JsGroup, JsLibrary, JsLibraryExample, JsMajorGroup } from '../../types/atlas';

interface TopBarProps {
  library: JsLibrary;
  isEcosystemView: boolean;
  isExamplesView: boolean;
  majorGroup: JsMajorGroup | undefined;
  group: JsGroup | undefined;
  item: JsApiItem | undefined;
  example: JsLibraryExample | undefined;
  viewMode: AtlasViewMode;
  onChangeViewMode: (mode: AtlasViewMode) => void;
  isDark: boolean;
  isMobileSidebarOpen: boolean;
  onToggleTheme: () => void;
  onOpenMobileSidebar: () => void;
  onGoLibraryOverview: () => void;
  onOpenEcosystem: () => void;
  onOpenExamples: () => void;
}

export function TopBar({
  library,
  isEcosystemView,
  isExamplesView,
  majorGroup,
  group,
  item,
  example,
  viewMode,
  onChangeViewMode,
  isDark,
  isMobileSidebarOpen,
  onToggleTheme,
  onOpenMobileSidebar,
  onGoLibraryOverview,
  onOpenEcosystem,
  onOpenExamples,
}: TopBarProps) {
  return (
    <header className="atlas-topbar h-14 px-5 sm:px-8 border-b backdrop-blur-sm sticky top-0 z-20 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="lg:hidden p-2 -ml-2 rounded-md text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          aria-label="Mở danh mục thư viện và nhóm API"
              aria-expanded={isMobileSidebarOpen}
              aria-controls="jsatlas-sidebar"
        >
          <Menu className="w-4 h-4" />
        </button>

        <nav
          className="atlas-muted flex items-center gap-2 text-xs sm:text-sm min-w-0"
          aria-label="Đường dẫn hiện tại"
        >
          <button
            type="button"
            onClick={onOpenEcosystem}
            aria-label="12 gói"
            className="inline-flex items-center gap-1 hover:text-neutral-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">12 gói</span>
          </button>

          {!isEcosystemView && (
            <>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={onGoLibraryOverview}
                aria-current={!isEcosystemView && !isExamplesView && !item ? 'page' : undefined}
                className="hover:text-neutral-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
              >
                {library.name}
              </button>
            </>
          )}

          {!isEcosystemView && isExamplesView && (
            <>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={onOpenExamples}
                aria-current={isExamplesView && !example ? 'page' : undefined}
                className="hover:text-neutral-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Examples
              </button>
              {example && (
                <>
                  <span aria-hidden="true">/</span>
                  <span className="font-medium text-neutral-900 dark:text-white truncate">
                    <span aria-current="page">{example.title}</span>
                  </span>
                </>
              )}
            </>
          )}

          {!isEcosystemView && !isExamplesView && majorGroup && (
            <>
              <span className="hidden xl:inline" aria-hidden="true">/</span>
              <span className="hidden xl:inline truncate" title={majorGroup.name}>{majorGroup.name}</span>
            </>
          )}

          {!isEcosystemView && group && (
            <>
              <span className="hidden xl:inline" aria-hidden="true">
                /
              </span>
              <span className="hidden xl:inline truncate" title={group.name}>{group.name}</span>
            </>
          )}

          {!isEcosystemView && item && (
            <>
              <span aria-hidden="true">/</span>
              <span className="font-mono font-medium text-neutral-900 dark:text-white truncate" title={item.name}>
                <span aria-current="page">{item.name}</span>
              </span>
            </>
          )}
        </nav>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <div
          className="atlas-control inline-flex rounded-md border p-0.5"
          role="group"
          aria-label="Chế độ hiển thị API"
        >
          <button
            type="button"
            onClick={() => onChangeViewMode('public')}
            aria-pressed={viewMode === 'public'}
            className={`atlas-focus-ring inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-colors ${
              viewMode === 'public'
                ? 'bg-[var(--atlas-selected)] text-[var(--atlas-selected-text)] shadow-xs'
                : 'atlas-muted'
            }`}
          >
            <Eye className="w-3 h-3" />
            <span>Public</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeViewMode('dev')}
            aria-pressed={viewMode === 'dev'}
            className={`atlas-focus-ring inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-colors ${
              viewMode === 'dev'
                ? 'bg-[var(--atlas-selected)] text-[var(--atlas-selected-text)] shadow-xs'
                : 'atlas-muted'
            }`}
          >
            <Code2 className="w-3 h-3" />
            <span>Dev</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          className="atlas-control atlas-focus-ring inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-medium transition-colors whitespace-nowrap shrink-0"
          aria-label={isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
          aria-pressed={isDark}
        >
          {isDark ? (
            <>
              <Sun className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sáng</span>
            </>
          ) : (
            <>
              <Moon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Tối</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
