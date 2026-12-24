import {
  COMPONENT_LIBRARY_LABELS,
  EXAMPLE_TRACK_LABELS,
  type AspectFilter,
  type AudienceViewMode,
  type BackendFilter,
  type ExampleTrackId,
  type LibraryFilter,
  type PackageFilter,
  type RoleFilter,
  type ShowcaseMode,
} from '../catalogFilters';
import {
  FAST_PACKAGE_LABELS,
  ROLE_LABELS,
  type FastPackageId,
  type ShowcaseRole,
} from '../classification';

export interface FilterRibbonProps {
  showcaseMode: ShowcaseMode;
  audienceView?: AudienceViewMode;
  onAudienceViewChange?: (view: AudienceViewMode) => void;
  roleFilter?: RoleFilter;
  onRoleFilterChange?: (role: RoleFilter) => void;
  packageFilter?: PackageFilter;
  onPackageFilterChange?: (pkg: PackageFilter) => void;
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
  faststats: 'FastStats',
  thcs: 'THCS',
  thpt: 'THPT',
  hsg: 'HSG',
  olympiad: 'Olympiad',
  mixed: 'Tổng hợp',
};

export function FilterRibbon({
  showcaseMode,
  audienceView = 'end-user',
  onAudienceViewChange,
  roleFilter = 'all',
  onRoleFilterChange,
  packageFilter = 'all',
  onPackageFilterChange,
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

      {showcaseMode === 'components' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {onAudienceViewChange && (
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                <button
                  type="button"
                  onClick={() => onAudienceViewChange('end-user')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                    audienceView === 'end-user'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  Người dùng cuối
                </button>
                <button
                  type="button"
                  onClick={() => onAudienceViewChange('developer')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                    audienceView === 'developer'
                      ? 'bg-rose-600 text-white shadow-xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  Nhà phát triển (Dev/Backend)
                </button>
              </div>
            )}

            {onRoleFilterChange && (
              <select
                aria-label="Lọc theo vai trò"
                value={roleFilter}
                onChange={(e) => onRoleFilterChange(e.target.value as RoleFilter)}
                className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white text-[11px] font-medium text-slate-700"
              >
                <option value="all">Mọi vai trò</option>
                {(Object.keys(ROLE_LABELS) as ShowcaseRole[]).map((role) => (
                  <option key={role} value={role}>
                    {ROLE_LABELS[role]}
                  </option>
                ))}
              </select>
            )}

            {onPackageFilterChange && (
              <select
                aria-label="Lọc theo gói fast*"
                value={packageFilter}
                onChange={(e) =>
                  onPackageFilterChange(e.target.value as PackageFilter)
                }
                className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white text-[11px] font-medium text-slate-700"
              >
                <option value="all">Mọi gói tương thích</option>
                {(Object.keys(FAST_PACKAGE_LABELS) as FastPackageId[]).map(
                  (pkg) => (
                    <option key={pkg} value={pkg}>
                      {FAST_PACKAGE_LABELS[pkg]}
                    </option>
                  ),
                )}
              </select>
            )}
          </div>
        </div>
      )}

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
                  {id: 'math-fastgeo', label: 'Hình học (FastGeo)'},
                  {id: 'math-fastcalc', label: 'Giải tích (FastCalc)'},
                  {id: 'math-fastgraph', label: 'Đồ thị (FastGraph)'},
                  {id: 'math-faststats', label: 'Xác suất & Tổ hợp (FastStats)'},
                  {id: 'math-space3d', label: 'Không gian 3D & Oxyz'},
                  {id: 'math-algebra-proof', label: 'Đại số & Chứng minh'},
                ] as const)
              : ([
                  {id: 'all', label: 'Tất cả Charts & Stats'},
                  {id: 'charts-ui-comparison', label: 'So sánh & Tỷ trọng (UI)'},
                  {id: 'charts-ui-trends', label: 'Xu hướng & Ma trận (UI)'},
                  {id: 'charts-ui-tables', label: 'KPI & Bảng (UI)'},
                  {id: 'charts-faststats-descriptive', label: 'Mô tả & Phân phối (FastStats)'},
                  {id: 'charts-faststats-probability', label: 'Xác suất & Biến Ngẫu nhiên (FastStats)'},
                  {id: 'charts-faststats-inference', label: 'Suy diễn & Kiểm định (FastStats)'},
                  {id: 'charts-faststats-stochastic', label: 'Ngẫu nhiên & Mô phỏng (FastStats)'},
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
