import { Search, X } from 'lucide-react';
import type { TransitionOriginFilter, TransitionStyleFilter } from './galleryUtils';

export interface TransitionFilterBarProps {
  query: string;
  onQueryChange: (query: string) => void;
  origin: TransitionOriginFilter;
  onOriginChange: (origin: TransitionOriginFilter) => void;
  styleFilter: TransitionStyleFilter;
  onStyleFilterChange: (style: TransitionStyleFilter) => void;
}

const ORIGIN_OPTIONS: Array<{ id: TransitionOriginFilter; label: string }> = [
  { id: 'all', label: 'Mọi nguồn' },
  { id: 'keynote', label: 'Keynote' },
  { id: 'powerpoint', label: 'PowerPoint' },
  { id: 'signature', label: 'Signature' },
];

export function TransitionFilterBar({
  query,
  onQueryChange,
  origin,
  onOriginChange,
  styleFilter,
  onStyleFilterChange,
}: TransitionFilterBarProps) {
  return (
    <div className="space-y-2.5">
      {/* Search Input */}
      <div className="relative">
        <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Tìm hiệu ứng (cube, morph, laser, glass...)"
          aria-label="Tìm hiệu ứng chuyển slide"
          data-transition-search
          className="w-full h-8 pl-8 pr-7 rounded-lg border border-zinc-200 bg-zinc-50/70 text-[12px] text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-zinc-900 transition-colors"
        />
        {query.length > 0 && (
          <button
            type="button"
            onClick={() => onQueryChange('')}
            aria-label="Xóa từ khóa tìm kiếm"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Origin Filter + Style Compatibility */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="inline-flex items-center gap-1"
          role="group"
          aria-label="Lọc theo nguồn cảm hứng"
        >
          {ORIGIN_OPTIONS.map((opt) => {
            const active = origin === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                data-origin-filter={opt.id}
                onClick={() => onOriginChange(opt.id)}
                className={`h-6 px-2 rounded-md text-[11px] font-medium transition-colors ${
                  active
                    ? 'bg-zinc-900 text-white'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <label htmlFor="transition-style-filter" className="sr-only">
          Lọc theo phong cách phù hợp
        </label>
        <select
          id="transition-style-filter"
          value={styleFilter}
          onChange={(e) => onStyleFilterChange(e.target.value as TransitionStyleFilter)}
          className="h-6 px-2 rounded-md border border-zinc-200 bg-white text-[11px] font-medium text-zinc-700 focus:outline-none focus:border-zinc-900"
        >
          <option value="all">Mọi phong cách</option>
          <option value="academic-editorial">Academic Editorial</option>
          <option value="obsidian-kinetic">Obsidian Kinetic</option>
          <option value="blueprint-studio">Blueprint Studio</option>
        </select>
      </div>
    </div>
  );
}
