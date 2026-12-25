import {
  COMPONENT_LIBRARY_LABELS,
  type AspectFilter,
  type AudienceViewMode,
  type LibraryFilter,
  type PackageFilter,
  type RoleFilter,
} from '../catalogFilters';
import {
  FAST_PACKAGE_LABELS,
  ROLE_LABELS,
  type FastPackageId,
  type ShowcaseRole,
} from '../classification';

export interface FilterRibbonProps {
  /** Các thư viện có thể chọn; rỗng thì không hiện hàng chọn thư viện. */
  libraries: readonly Exclude<LibraryFilter, 'all'>[];
  audienceView: AudienceViewMode;
  onAudienceViewChange: (view: AudienceViewMode) => void;
  roleFilter: RoleFilter;
  onRoleFilterChange: (role: RoleFilter) => void;
  packageFilter: PackageFilter;
  onPackageFilterChange: (pkg: PackageFilter) => void;
  libraryFilter: LibraryFilter;
  onLibraryFilterChange: (library: LibraryFilter) => void;
  mathSubgroupFilter: string;
  onMathSubgroupFilterChange: (subgroup: string) => void;
  aspectFilter: AspectFilter;
  onAspectFilterChange: (aspect: AspectFilter) => void;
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

export function FilterRibbon({
  libraries,
  audienceView,
  onAudienceViewChange,
  roleFilter,
  onRoleFilterChange,
  packageFilter,
  onPackageFilterChange,
  libraryFilter,
  onLibraryFilterChange,
  mathSubgroupFilter,
  onMathSubgroupFilterChange,
  aspectFilter,
  onAspectFilterChange,
  hasActiveFilters,
  onResetFilters,
}: FilterRibbonProps) {
  return (
    <div className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Trái: chọn thư viện */}
        <div className="flex flex-wrap items-center gap-1.5">
          {libraries.length > 0 &&
            (['all', ...libraries] as const).map((libId) => (
              <button
                key={libId}
                type="button"
                onClick={() => onLibraryFilterChange(libId)}
                className={`px-3 py-1.5 rounded-full text-xs font-normal transition-colors ${
                  libraryFilter === libId
                    ? 'bg-slate-900 text-white font-semibold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {libId === 'all' ? 'Tất cả thư viện' : COMPONENT_LIBRARY_LABELS[libId]}
              </button>
            ))}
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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {(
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

            {(
              <select
                aria-label="Lọc theo vai trò"
                value={roleFilter}
                onChange={(e) => onRoleFilterChange(e.target.value as RoleFilter)}
                className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white text-[11px] font-normal text-slate-700"
              >
                <option value="all">Mọi vai trò</option>
                {(Object.keys(ROLE_LABELS) as ShowcaseRole[]).map((role) => (
                  <option key={role} value={role}>
                    {ROLE_LABELS[role]}
                  </option>
                ))}
              </select>
            )}

            {(
              <select
                aria-label="Lọc theo gói fast*"
                value={packageFilter}
                onChange={(e) =>
                  onPackageFilterChange(e.target.value as PackageFilter)
                }
                className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white text-[11px] font-normal text-slate-700"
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

      {(libraryFilter === 'math' || libraryFilter === 'charts') && (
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
                  className={`px-2.5 py-1 rounded-full text-[11px] font-normal transition-colors ${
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
