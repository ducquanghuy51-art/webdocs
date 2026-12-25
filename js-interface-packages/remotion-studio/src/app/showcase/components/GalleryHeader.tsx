import {Search, X} from 'lucide-react';
import type {RefObject} from 'react';
import type {ShowcaseMode} from '../catalogFilters';

export interface GalleryHeaderProps {
  showcaseMode: ShowcaseMode;
  onModeChange: (mode: ShowcaseMode) => void;
  examplesCount: number;
  componentsCount: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  searchInputRef?: RefObject<HTMLInputElement | null>;
}

export function GalleryHeader({
  showcaseMode,
  onModeChange,
  examplesCount,
  componentsCount,
  searchQuery,
  onSearchChange,
  searchInputRef,
}: GalleryHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-semibold text-sm shrink-0">
            R
          </div>
          <div className="min-w-0">
            <div className="text-[15px] font-semibold tracking-tight text-slate-900 truncate">
              Remotion Showcase
            </div>
            <div className="hidden sm:block text-[11px] text-slate-500 truncate">
              Thư viện Mô phỏng Toán · Khoa học
            </div>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Showcase mode"
          className="inline-flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200 shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={showcaseMode === 'examples'}
            onClick={() => onModeChange('examples')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-[13px] font-semibold transition-all whitespace-nowrap flex items-center gap-2 ${
              showcaseMode === 'examples'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <span>Examples &amp; Bài giảng</span>
            <span
              className={`font-mono text-[11px] tabular-nums ${
                showcaseMode === 'examples' ? 'text-indigo-600' : 'text-slate-400'
              }`}
            >
              {examplesCount}
            </span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={showcaseMode === 'components'}
            onClick={() => onModeChange('components')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-[13px] font-semibold transition-all whitespace-nowrap flex items-center gap-2 ${
              showcaseMode === 'components'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <span>Components (@lib/*)</span>
            <span
              className={`font-mono text-[11px] tabular-nums ${
                showcaseMode === 'components' ? 'text-indigo-600' : 'text-slate-400'
              }`}
            >
              {componentsCount}
            </span>
          </button>
        </div>

        <div className="relative w-52 sm:w-72 shrink-0 hidden md:block">
          <label htmlFor="gallery-search" className="sr-only">
            Tìm kiếm
          </label>
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
          <input
            ref={searchInputRef}
            id="gallery-search"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={
              showcaseMode === 'examples'
                ? 'Tìm bài giảng, định lý...'
                : 'Tìm component, @lib/*...'
            }
            className="w-full h-9 pl-9 pr-14 text-[13px] bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
          />
          {searchQuery ? (
            <button
              type="button"
              aria-label="Xóa tìm kiếm"
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded text-slate-400 hover:text-slate-700"
            >
              <X size={14} />
            </button>
          ) : (
            <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded bg-white border border-slate-200 font-mono text-[10px] text-slate-400 pointer-events-none">
              Ctrl K
            </kbd>
          )}
        </div>
      </div>

      {/* Mobile Search Row */}
      <div className="md:hidden px-4 pb-3">
        <div className="relative">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={
              showcaseMode === 'examples'
                ? 'Tìm bài giảng, định lý...'
                : 'Tìm component, @lib/*...'
            }
            className="w-full h-9 pl-9 pr-8 text-[13px] bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Xóa tìm kiếm"
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-700"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
