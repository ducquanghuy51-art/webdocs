import { AlertTriangle, BookOpen, CheckCircle2, ChevronRight, Compass, LayoutGrid } from 'lucide-react';
import {
  countLibraryGroups,
  countLibraryItems,
  countMajorGroupItems,
} from '../../data/libraries';
import type { JsApiItem, JsLibrary } from '../../types/atlas';
import { JsCodeBlock } from '../ui/JsCodeBlock';
import { JsLiveRunner } from '../ui/JsLiveRunner';

function pickFeaturedItem(library: JsLibrary): JsApiItem | undefined {
  const publicItems = library.majorGroups
    .filter((mg) => mg.scope === 'public')
    .flatMap((mg) => mg.groups)
    .flatMap((grp) => grp.items);

  const svgItem = publicItems.find((it) =>
    /(renderSvg|SvgDriver|fig\.render|svg:)/.test(it.exampleCode)
  );
  if (svgItem) return svgItem;

  const realItem = publicItems.find(
    (it) =>
      it.kind !== 'type' &&
      it.exampleCode.trim().length > 0 &&
      !/exported:\s*typeof|method:\s*'[^']+',\s*type:\s*typeof/.test(it.exampleCode)
  );
  if (realItem) return realItem;

  return publicItems.find((it) => it.exampleCode.trim().length > 0);
}

interface LibraryOverviewProps {
  activeLibrary: JsLibrary;
  onOpenGroup: (groupId: string) => void;
  onSelectItem: (itemId: string) => void;
  onOpenEcosystem: () => void;
  onOpenExamples: () => void;
}

export function LibraryOverview({
  activeLibrary,
  onOpenGroup,
  onSelectItem,
  onOpenEcosystem,
  onOpenExamples,
}: LibraryOverviewProps) {
  const activeGroupCount = countLibraryGroups(activeLibrary);
  const activeItemCount = countLibraryItems(activeLibrary);
  const featuredItem = pickFeaturedItem(activeLibrary);
  const stats = activeLibrary.stats;
  const cap = activeLibrary.capabilities;
  const coverageNotes = cap ? [...cap.constraints, ...cap.gaps] : [];

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-8 sm:py-10 xl:px-10 space-y-9">
      <header className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-600 dark:text-neutral-300">
            <span className="font-medium text-blue-700 dark:text-blue-300">Thư viện đang chọn</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{activeLibrary.packageName} v{activeLibrary.version}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenExamples}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-blue-300 dark:border-blue-700 bg-blue-50 dark:bg-blue-950/50 px-3 text-xs font-medium text-blue-800 dark:text-blue-200 transition-colors hover:bg-blue-100 dark:hover:bg-blue-900/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Examples ({activeLibrary.examples?.length ?? stats?.exampleCount ?? 0})</span>
            </button>
            <button
              type="button"
              onClick={onOpenEcosystem}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#111827] px-3 text-xs font-medium text-neutral-800 dark:text-neutral-200 transition-colors hover:border-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <LayoutGrid className="h-3.5 w-3.5 text-blue-700 dark:text-blue-300" aria-hidden="true" />
              <span>Xem Ma trận 12 Gói</span>
            </button>
          </div>
        </div>

        <div className="max-w-4xl space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
            {activeLibrary.name}
          </h1>
          <p className="text-base leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-lg">
            {activeLibrary.description}
          </p>
        </div>
      </header>

      <section aria-labelledby="library-groups-heading" className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="library-groups-heading" className="text-lg font-semibold text-neutral-900 dark:text-white">
              Bắt đầu từ nhóm API
            </h2>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
              Chọn một chuyên đề để mở danh mục API theo đúng thứ tự kiến thức.
            </p>
          </div>
          <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
            {activeGroupCount} nhóm · {activeItemCount} mục
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {activeLibrary.majorGroups.map((majorGroup) => (
            <section
              key={majorGroup.id}
              aria-label={majorGroup.name}
              className="rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#111827] p-4"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-neutral-900 dark:text-white">{majorGroup.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {majorGroup.description}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs text-neutral-500 dark:text-neutral-400">
                  {countMajorGroupItems(majorGroup)} mục
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {majorGroup.groups.map((group) => (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => onOpenGroup(group.id)}
                    aria-label={`Mở nhóm ${group.name}, ${group.items.length} mục`}
                    className="flex min-h-10 items-center justify-between gap-2 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-[#0b0f17] px-3 py-2 text-left text-sm text-neutral-800 dark:text-neutral-200 transition-colors hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <span className="truncate font-medium">{group.name}</span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-neutral-600 dark:text-neutral-300">
                      {group.items.length}
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      {stats && (
        <section aria-label="Chỉ số thư viện" className="grid grid-cols-2 gap-x-5 gap-y-3 border-y border-neutral-300 dark:border-neutral-700 py-4 sm:grid-cols-4">
          <div>
            <div className="text-xs text-neutral-600 dark:text-neutral-400">Hàm tính toán</div>
            <div className="mt-0.5 text-xl font-semibold text-blue-700 dark:text-blue-300">{stats.computeCount}</div>
          </div>
          <div>
            <div className="text-xs text-neutral-600 dark:text-neutral-400">SceneIR / SVG API</div>
            <div className="mt-0.5 text-xl font-semibold text-emerald-700 dark:text-emerald-300">{stats.sceneBuilderCount}</div>
          </div>
          <div>
            <div className="text-xs text-neutral-600 dark:text-neutral-400">Ví dụ SVG</div>
            <div className="mt-0.5 text-xl font-semibold text-amber-700 dark:text-amber-300">{stats.visualExampleCount}</div>
          </div>
          <div>
            <div className="text-xs text-neutral-600 dark:text-neutral-400">Kiểu TypeScript</div>
            <div className="mt-0.5 text-xl font-semibold text-neutral-700 dark:text-neutral-200">{stats.typeCount}</div>
          </div>
        </section>
      )}

      {cap && (
        <section aria-labelledby="library-capabilities-heading" className="space-y-5">
          <div>
            <h2 id="library-capabilities-heading" className="text-lg font-semibold text-neutral-900 dark:text-white">
              Năng lực theo chuyên đề
            </h2>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
              Những miền đã được mô tả và các API tiêu biểu tương ứng.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {cap.supported.map((topic) => (
              <article
                key={topic.id}
                className="rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#111827] p-4"
              >
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-neutral-900 dark:text-white">{topic.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                      {topic.summary}
                    </p>
                  </div>
                </div>
                {topic.apiIds.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {topic.apiIds.map((apiId) => (
                      <button
                        key={apiId}
                        type="button"
                        onClick={() => onSelectItem(apiId)}
                        aria-label={`Mở API ${apiId}`}
                        className="min-h-7 rounded bg-blue-50 px-2 py-1 text-xs font-mono text-blue-800 transition-colors hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-blue-950/60 dark:text-blue-200 dark:hover:bg-blue-900/70"
                      >
                        {apiId.replace(`${activeLibrary.id}-`, '')}
                      </button>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>

          {(coverageNotes.length > 0 || cap.roadmap.length > 0) && (
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              {coverageNotes.length > 0 && (
                <section className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/25 p-4" aria-labelledby="library-gaps-heading">
                  <h3 id="library-gaps-heading" className="flex items-center gap-2 text-sm font-semibold text-amber-900 dark:text-amber-200">
                    <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                    Giới hạn hỗ trợ
                  </h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-neutral-800 dark:text-neutral-200">
                    {coverageNotes.map((line) => <li key={line}>{line}</li>)}
                  </ul>
                </section>
              )}
              {cap.roadmap.length > 0 && (
                <section className="rounded-xl border border-blue-300 dark:border-blue-800 bg-blue-50/70 dark:bg-blue-950/25 p-4" aria-labelledby="library-roadmap-heading">
                  <h3 id="library-roadmap-heading" className="flex items-center gap-2 text-sm font-semibold text-blue-900 dark:text-blue-200">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    Hướng phát triển
                  </h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-neutral-800 dark:text-neutral-200">
                    {cap.roadmap.map((line) => <li key={line}>{line}</li>)}
                  </ul>
                </section>
              )}
            </div>
          )}
        </section>
      )}

      {featuredItem && (
        <section aria-labelledby="library-featured-heading" className="space-y-4 border-t border-neutral-300 pt-7 dark:border-neutral-700">
          <div>
            <h2 id="library-featured-heading" className="text-lg font-semibold text-neutral-900 dark:text-white">
              Ví dụ thực thi: <code className="font-mono">{featuredItem.name}</code>
            </h2>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
              Chạy trực tiếp trên Web Worker từ bản build <code className="font-mono">{activeLibrary.packageName}</code>.
            </p>
          </div>
          <JsCodeBlock code={featuredItem.exampleCode} />
          <JsLiveRunner packageId={activeLibrary.id} code={featuredItem.exampleCode} />
        </section>
      )}
    </div>
  );
}
