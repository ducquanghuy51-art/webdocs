import {StudioCatalogFilter, StudioSegmented, templateEntry} from '@webdocs/studio-shell';
import type {AspectFilter, PackageFilter, RoleFilter} from '../showcase/catalogFilters';
import {FAST_PACKAGE_LABELS, ROLE_LABELS} from '../showcase/classification';
import {TEMPLATE_ITEMS} from './templateFilter';
import type {StudioApp} from './useStudioApp';

const COUNTS: Record<string, number> = {};
for (const item of TEMPLATE_ITEMS) {
  const group = templateEntry(item.templatePurpose!)!.group.id;
  COUNTS[group] = (COUNTS[group] ?? 0) + 1;
}

const AUDIENCES = [
  {id: 'end-user', label: 'Người dùng cuối'},
  {id: 'developer', label: 'Nhà phát triển'},
] as const;

const ASPECTS: ReadonlyArray<{id: AspectFilter; label: string}> = [
  {id: 'all', label: 'Mọi tỷ lệ'},
  {id: '16:9', label: '16:9'},
  {id: '9:16', label: '9:16'},
  {id: '4:5', label: '4:5'},
  {id: '1:1', label: '1:1'},
  {id: 'multi-aspect', label: 'Nhiều tỷ lệ'},
];

/** Dải lọc của danh mục mẫu: nhóm, ô tìm, người dùng, vai trò, gói và khổ. */
export function TemplateFilters({app}: {app: StudioApp}) {
  const active =
    app.templateGroupFilter !== 'all' ||
    app.templateQuery !== '' ||
    app.roleFilter !== 'all' ||
    app.packageFilter !== 'all' ||
    app.aspectFilter !== 'all';

  return (
    <StudioCatalogFilter
      catalog="templates"
      counts={COUNTS}
      activeChipId={app.templateGroupFilter}
      onSelectChip={app.setTemplateGroupFilter}
      query={app.templateQuery}
      onQueryChange={app.setTemplateQuery}
      queryPlaceholder="Tìm mẫu"
      packageOptions={[
        {id: 'all', label: 'Mọi gói tương thích'},
        ...Object.entries(FAST_PACKAGE_LABELS).map(([id, label]) => ({id, label})),
      ]}
      activePackageId={app.packageFilter}
      onSelectPackage={(id) => app.setPackageFilter(id as PackageFilter)}
      rightExtra={
        <>
          <StudioSegmented label="Đối tượng" options={AUDIENCES} activeId={app.audienceView} onSelect={app.setAudienceView} />
          <select
            className="ws-select"
            aria-label="Lọc theo vai trò"
            value={app.roleFilter}
            onChange={(event) => app.setRoleFilter(event.target.value as RoleFilter)}
          >
            <option value="all">Mọi vai trò</option>
            {Object.entries(ROLE_LABELS).map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
          <select
            className="ws-select"
            aria-label="Lọc theo tỷ lệ khung"
            value={app.aspectFilter}
            onChange={(event) => app.setAspectFilter(event.target.value as AspectFilter)}
          >
            {ASPECTS.map((aspect) => (
              <option key={aspect.id} value={aspect.id}>
                {aspect.label}
              </option>
            ))}
          </select>
          {active ? (
            <button type="button" onClick={app.handleResetFilters} className="ws-btn ws-btn-outline">
              Xóa bộ lọc
            </button>
          ) : null}
        </>
      }
    />
  );
}
