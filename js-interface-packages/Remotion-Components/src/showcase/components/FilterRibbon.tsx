import {
  COMPONENT_LIBRARY_LABELS,
  EXAMPLE_TRACK_LABELS,
  type AspectFilter,
  type BackendFilter,
  type ExampleTrackId,
  type LibraryFilter,
  type ShowcaseMode,
} from '../catalogFilters';

export interface FilterRibbonProps {
  showcaseMode: ShowcaseMode;
  exampleTrack: ExampleTrackId;
  onExampleTrackChange: (track: ExampleTrackId) => void;
  libraryFilter: LibraryFilter;
  onLibraryFilterChange: (library: LibraryFilter) => void;
  mathSubgroupFilter?: string;
  onMathSubgroupFilterChange?: (subgroup: string) => void;
  aspectFilter: AspectFilter;
  onAspectFilterChange: (aspect: AspectFilter) => void;
  backendFilter: BackendFilter;
  onBackendFilterChange: (backend: BackendFilter) => void;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

const ASPECT_OPTIONS: ReadonlyArray<{id: AspectFilter; label: string}> = [
  {id: 'all', label: 'Mọi tỷ lệ'},
  {id: '16:9', label: '16:9'},
  {id: '9:16', label: '9:16'},
  {id: '4:5', label: '4:5'},
  {id: '1:1', label: '1:1'},
  {id: 'multi-aspect', label: 'Multi'},
];

const SHORT_TRACK_LABELS: Record<Exclude<ExampleTrackId, 'all'>, string> = {
  fastcalc: 'FastCalc',
  thcs: 'THCS',
  thpt: 'THPT',
  hsg: 'HSG',
  olympiad: 'Olympiad',
  mixed: 'Tổng hợp',
};

export function FilterRibbon({
  showcaseMode,
  exampleTrack,
  onExampleTrackChange,
  libraryFilter,
  onLibraryFilterChange,
  mathSubgroupFilter = 'all',
  onMathSubgroupFilterChange,
  aspectFilter,
  onAspectFilterChange,
  backendFilter,
  onBackendFilterChange,
  hasActiveFilters,
  onResetFilters,
}: FilterRibbonProps) {
  return (
    <div className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Left: Primary Track / Library Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {showcaseMode === 'examples' ? (
            <>
              <button
                type="button"
                onClick={() => onExampleTrackChange('all')}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  exampleTrack === 'all'
                    ? 'bg-slate-900 text-white font-semibold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                Tất cả cấp độ
              </button>
              {(
                Object.keys(EXAMPLE_TRACK_LABELS) as Exclude<
                  ExampleTrackId,
                  'all'
                >[]
              ).map((trackId) => {
                const active = exampleTrack === trackId;
                return (
                  <button
                    key={trackId}
                    type="button"
                    title={EXAMPLE_TRACK_LABELS[trackId]}
                    onClick={() => onExampleTrackChange(trackId)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      active
                        ? 'bg-slate-900 text-white font-semibold'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                    }`}
                  >
                    {SHORT_TRACK_LABELS[trackId]}
                  </button>
                );
              })}
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onLibraryFilterChange('all')}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  libraryFilter === 'all'
                    ? 'bg-slate-900 text-white font-semibold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                Tất cả thư viện
              </button>
              {(
                Object.keys(COMPONENT_LIBRARY_LABELS) as Exclude<
                  LibraryFilter,
                  'all'
                >[]
              ).map((libId) => {
                const active = libraryFilter === libId;
                return (
                  <button
                    key={libId}
                    type="button"
                    onClick={() => onLibraryFilterChange(libId)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      active
                        ? 'bg-slate-900 text-white font-semibold'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                    }`}
                  >
                    {COMPONENT_LIBRARY_LABELS[libId]}
                  </button>
                );
              })}
            </>
          )}
        </div>

        {/* Right: Aspect Ratio & Backend Quick Chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          {ASPECT_OPTIONS.map((opt) => {
            const active = aspectFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onAspectFilterChange(opt.id)}
                className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono font-semibold transition-colors ${
                  active
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            );
          })}

          {showcaseMode === 'examples' && (
            <button
              type="button"
              aria-pressed={backendFilter === 'pure-fast'}
              onClick={() =>
                onBackendFilterChange(
                  backendFilter === 'pure-fast' ? 'all' : 'pure-fast',
                )
              }
              className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors ${
                backendFilter === 'pure-fast'
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
              }`}
            >
              100% fast*
            </button>
          )}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="px-2.5 py-1 rounded-lg text-[11px] font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              Xóa bộ lọc
            </button>
          )}
        </div>
      </div>

      {showcaseMode === 'components' &&
        (libraryFilter === 'math' || libraryFilter === 'charts') &&
        onMathSubgroupFilterChange && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-3 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-400 mr-1">
              {libraryFilter === 'math' ? 'Nhóm Math:' : 'Nhóm Charts:'}
            </span>
            {(libraryFilter === 'math'
              ? ([
                  {id: 'all', label: 'Tất cả Math'},
                  {id: 'math-fastgeo', label: 'Tương thích fastgeo'},
                  {id: 'math-fastcalc', label: 'Tương thích fastcalc'},
                  {id: 'math-fastgraph', label: 'Tương thích fastgraph'},
                  {id: 'math-unclassified', label: 'Chưa phân loại'},
                ] as const)
              : ([
                  {id: 'all', label: 'Tất cả Charts'},
                  {id: 'charts-faststats', label: 'Tương thích faststats'},
                  {id: 'charts-comparison', label: 'So sánh & Phân phối'},
                  {id: 'charts-trends', label: 'Xu hướng & Tương quan'},
                  {id: 'charts-composition', label: 'Tỷ trọng & Ma trận'},
                  {id: 'charts-tables', label: 'KPI & Bảng'},
                ] as const)
            ).map((sub) => {
              const active = mathSubgroupFilter === sub.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => onMathSubgroupFilterChange(sub.id)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
                    active
                      ? 'bg-indigo-600 text-white font-semibold'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {sub.label}
                </button>
              );
            })}
          </div>
        )}
    </div>
  );
}
