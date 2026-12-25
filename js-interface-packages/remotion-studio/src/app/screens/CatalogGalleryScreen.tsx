import {FILTER_CATALOGS, navEntry, templateEntry} from '@webdocs/studio-shell';
import {Layers, LayoutGrid, List} from 'lucide-react';
import {ShowcaseCard} from '../showcase/components/ShowcaseCard';
import {ShowcaseListView} from '../showcase/components/ShowcaseListView';
import {PAGE_SIZE} from '../studio/useStudioApp';
import type {StudioApp} from '../studio/useStudioApp';

export default function CatalogGalleryScreen({app}: {app: StudioApp}) {
  const {galleryGrouping, setGalleryGrouping, setVisibleCount, activeItem, filteredItems, handleResetFilters, handleSelectItem, visibleFlatItems, remainingCount, canonicalTheme} = app;

  const groupedSections = FILTER_CATALOGS.templates.flatMap((group) => {
    const items = filteredItems.filter((item) => templateEntry(item.templatePurpose!)?.group.id === group.id);
    return items.length ? [{id: group.id, label: group.labelVi, items}] : [];
  });

  return (
    <div className="max-w-7xl w-full mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
            {navEntry('templates').labelVi}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Hiển thị{' '}
            <span className="font-mono font-semibold text-slate-800">
              {filteredItems.length}
            </span>{' '}
            mẫu phù hợp · Nhấn vào thẻ để mở bản xem trực tiếp
          </p>
        </div>

        <div
          role="group"
          aria-label="Gallery layout"
          className="inline-flex items-center p-1 rounded-lg bg-white border border-slate-200"
        >
          <button
            type="button"
            onClick={() => setGalleryGrouping('flat')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-normal transition-colors ${
              galleryGrouping === 'flat'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutGrid size={13} />
            <span>Lưới phẳng</span>
          </button>
          <button
            type="button"
            onClick={() => setGalleryGrouping('grouped')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-normal transition-colors ${
              galleryGrouping === 'grouped'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers size={13} />
            <span>Theo nhóm</span>
          </button>
          <button
            type="button"
            onClick={() => setGalleryGrouping('list')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-normal transition-colors ${
              galleryGrouping === 'list'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <List size={13} />
            <span>Danh sách</span>
          </button>
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center space-y-3">
          <p className="text-sm font-normal text-slate-700">
            Không tìm thấy mục nào khớp với bộ lọc hiện tại.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors"
          >
            Xóa toàn bộ bộ lọc
          </button>
        </div>
      ) : galleryGrouping === 'flat' ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleFlatItems.map((item) => (
              <ShowcaseCard
                key={item.id}
                item={item}
                themeId={canonicalTheme}
                isSelected={item.id === activeItem.id}
                onSelect={handleSelectItem}
              />
            ))}
          </div>
          {remainingCount > 0 && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                className="px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:border-indigo-300 hover:text-indigo-700 shadow-xs transition-all"
              >
                Xem thêm {Math.min(PAGE_SIZE, remainingCount)} mục (còn{' '}
                {remainingCount})
              </button>
            </div>
          )}
        </>
      ) : galleryGrouping === 'list' ? (
        <ShowcaseListView
          items={filteredItems}
          selectedId={activeItem.id}
          onSelect={handleSelectItem}
        />
      ) : (
        <div className="space-y-10">
          {groupedSections.map((section) => (
            <section key={section.id} className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <h2 className="text-base font-semibold text-slate-900">
                  {section.label}
                </h2>
                <span className="font-mono text-xs text-slate-500">
                  {section.items.length} mục
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {section.items.map((item) => (
                  <ShowcaseCard
                    key={item.id}
                    item={item}
                    themeId={canonicalTheme}
                    isSelected={item.id === activeItem.id}
                    onSelect={handleSelectItem}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
