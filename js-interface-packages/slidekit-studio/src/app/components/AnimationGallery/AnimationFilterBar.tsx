import { Search, X } from 'lucide-react';
import type {
  AnimationOriginFilter,
  AnimationStyleFilter,
  AnimationTargetFilter,
} from './galleryUtils';

export interface AnimationFilterBarProps {
  query: string;
  onQueryChange: (query: string) => void;
  origin: AnimationOriginFilter;
  onOriginChange: (origin: AnimationOriginFilter) => void;
  target: AnimationTargetFilter;
  onTargetChange: (target: AnimationTargetFilter) => void;
  styleFilter: AnimationStyleFilter;
  onStyleFilterChange: (style: AnimationStyleFilter) => void;
}

const ORIGIN_OPTIONS: Array<{ id: AnimationOriginFilter; label: string }> = [
  { id: 'all', label: 'Mọi nguồn' },
  { id: 'keynote', label: 'Keynote' },
  { id: 'powerpoint', label: 'PowerPoint' },
  { id: 'signature', label: 'Signature' },
];

export function AnimationFilterBar({
  query,
  onQueryChange,
  origin,
  onOriginChange,
  target,
  onTargetChange,
  styleFilter,
  onStyleFilterChange,
}: AnimationFilterBarProps) {
  return (
    <div className="space-y-2.5">
      {/* Search Input */}
      <div className="relative">
        <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Tìm hiệu ứng (word blur, anvil, line draw, origami...)"
          aria-label="Tìm hiệu ứng hoạt ảnh vật thể"
          data-animation-search
          className="w-full h-8 pl-8 pr-7 rounded-lg border border-zinc-200 bg-zinc-50/70 text-[12px] text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-zinc-900 transition-colors"
        />
        {query.length > 0 && (
          <button
            type="button"
            onClick={() => onQueryChange('')}
            aria-label="Xóa từ khóa tìm kiếm hoạt ảnh"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Origin Filter Buttons */}
      <div
        className="flex flex-wrap items-center gap-1"
        role="group"
        aria-label="Lọc theo nguồn cảm hứng hoạt ảnh"
      >
        {ORIGIN_OPTIONS.map((opt) => {
          const active = origin === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              data-anim-origin-filter={opt.id}
              onClick={() => onOriginChange(opt.id)}
              className={`h-6 px-2 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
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

      {/* Target Subject + Style Compatibility Selects */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label htmlFor="animation-target-filter" className="sr-only">
            Lọc theo loại đối tượng
          </label>
          <select
            id="animation-target-filter"
            data-anim-target-filter
            value={target}
            onChange={(e) => onTargetChange(e.target.value as AnimationTargetFilter)}
            className="w-full h-7 px-2 rounded-md border border-zinc-200 bg-white text-[11px] font-medium text-zinc-700 focus:outline-none focus:border-zinc-900"
          >
            <option value="all">Mọi đối tượng</option>
            <option value="text">Typography / Chữ</option>
            <option value="math">Công thức KaTeX</option>
            <option value="card">Thẻ &amp; KPI</option>
            <option value="svg-diagram">Sơ đồ SVG</option>
            <option value="code">Code Block</option>
          </select>
        </div>

        <div>
          <label htmlFor="animation-style-filter" className="sr-only">
            Lọc theo phong cách SlideKit
          </label>
          <select
            id="animation-style-filter"
            data-anim-style-filter
            value={styleFilter}
            onChange={(e) => onStyleFilterChange(e.target.value as AnimationStyleFilter)}
            className="w-full h-7 px-2 rounded-md border border-zinc-200 bg-white text-[11px] font-medium text-zinc-700 focus:outline-none focus:border-zinc-900"
          >
            <option value="all">Mọi phong cách</option>
            <option value="academic-editorial">Academic Editorial</option>
            <option value="obsidian-kinetic">Obsidian Kinetic</option>
            <option value="blueprint-studio">Blueprint Studio</option>
          </select>
        </div>
      </div>
    </div>
  );
}
