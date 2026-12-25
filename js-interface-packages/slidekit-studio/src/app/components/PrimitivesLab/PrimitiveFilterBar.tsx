import { Search, X } from 'lucide-react';
import {
  PRIMITIVE_ORIGIN_LABELS,
  type PrimitiveOriginFilter,
} from './labUtils';

export interface PrimitiveFilterBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  origin: PrimitiveOriginFilter;
  onOriginChange: (value: PrimitiveOriginFilter) => void;
}

const ORIGIN_OPTIONS: PrimitiveOriginFilter[] = ['all', 'powerpoint', 'keynote', 'academic', 'signature'];

export function PrimitiveFilterBar({
  query,
  onQueryChange,
  origin,
  onOriginChange,
}: PrimitiveFilterBarProps) {
  return (
    <div className="space-y-2">
      <div className="relative">
        <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Tìm 36 primitives (KaTeX, Bento, SmartArt...)"
          aria-label="Tìm kiếm primitives"
          className="w-full h-8 pl-8 pr-7 rounded-lg border border-zinc-200 bg-zinc-50 focus:bg-white text-[12px] text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-900 transition-colors"
        />
        {query && (
          <button
            type="button"
            onClick={() => onQueryChange('')}
            aria-label="Xóa từ khóa tìm kiếm"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1 rounded text-zinc-400 hover:text-zinc-800"
          >
            <X className="w-3 h-3" />
          </button>
        )}
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <select
          aria-label="Lọc theo nguồn cảm hứng"
          value={origin}
          onChange={(e) => onOriginChange(e.target.value as PrimitiveOriginFilter)}
          className="h-7 px-2 rounded-md border border-zinc-200 bg-white text-[11.5px] text-zinc-700 focus:outline-none focus:border-zinc-900"
        >
          {ORIGIN_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {PRIMITIVE_ORIGIN_LABELS[opt]}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
