'use client';

export interface SlideOverviewSearchProps {
  readonly query: string;
  readonly onQueryChange: (next: string) => void;
  readonly placeholder?: string;
}

export function SlideOverviewSearch({
  query,
  onQueryChange,
  placeholder = 'Tìm slide...',
}: SlideOverviewSearchProps) {
  return (
    <input
      data-part="slide-overview-search"
      type="search"
      value={query}
      onChange={(e) => onQueryChange(e.target.value)}
      placeholder={placeholder}
      className="px-2.5 py-1 text-sm border rounded"
    />
  );
}
