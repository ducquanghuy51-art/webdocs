import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, AlertTriangle, Sparkles, LayoutGrid } from 'lucide-react';
import { countRuntimeApis, loadLibraryById } from '../../data/libraries';
import type { JsLibrary } from '../../types/atlas';

interface EcosystemDashboardProps {
  libraries: JsLibrary[];
  onSelectLibrary: (libraryId: string) => void;
}

const SUBJECT_CLUSTERS: Array<{ title: string; badge: string; ids: string[] }> = [
  {
    title: 'Toán học (4 gói)',
    badge: 'Math',
    ids: ['fastgeo', 'fastcalc', 'fastgraph', 'faststats'],
  },
  {
    title: 'Vật lý (4 gói)',
    badge: 'Physics',
    ids: ['fastmechanicdynamics', 'fastthermodynamics', 'fastelectromagnetics', 'fastnuclearquantum'],
  },
  {
    title: 'Hóa học (4 gói)',
    badge: 'Chemistry',
    ids: ['fastgeneralchemistry', 'fastinorganicchemistry', 'fastorganicchemistry', 'fastappliedchemistry'],
  },
];

export function EcosystemDashboard({ libraries, onSelectLibrary }: EcosystemDashboardProps) {
  const [loadedMap, setLoadedMap] = useState<Record<string, JsLibrary>>({});

  useEffect(() => {
    let cancelled = false;
    Promise.allSettled(libraries.map((lib) => loadLibraryById(lib.id))).then((results) => {
      if (cancelled) return;
      const next: Record<string, JsLibrary> = {};
      for (const result of results) if (result.status === 'fulfilled') next[result.value.id] = result.value;
      setLoadedMap(next);
    });
    return () => {
      cancelled = true;
    };
  }, [libraries]);

  const resolvedLibs = libraries.map((lib) => loadedMap[lib.id] ?? lib);
  const totalRuntime = resolvedLibs.reduce((s, l) => s + countRuntimeApis(l), 0);
  const totalCompute = resolvedLibs.reduce((s, l) => s + (l.stats?.computeCount ?? 0), 0);
  const totalScenes = resolvedLibs.reduce((s, l) => s + (l.stats?.sceneBuilderCount ?? 0), 0);
  const totalVisuals = resolvedLibs.reduce((s, l) => s + (l.stats?.visualExampleCount ?? 0), 0);

  return (
    <div className="max-w-5xl mx-auto px-6 sm:px-10 py-10 sm:py-14 space-y-10">
      <header className="space-y-4 border-b border-neutral-200 dark:border-neutral-800 pb-8">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 text-xs font-medium">
          <LayoutGrid className="w-3.5 h-3.5" />
          <span>Bản đồ Năng lực Hệ sinh thái js-compute-packages (12 gói)</span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
          Tổng quan Năng lực &amp; Độ phủ Toàn hệ thống
        </h1>

        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-3xl leading-relaxed">
          Theo dõi trực tiếp các bài toán đã hỗ trợ, số lượng hàm tính toán thực chất (tách riêng khỏi{' '}
          <code className="font-mono text-xs">type</code>), khả năng xuất{' '}
          <code className="font-mono text-xs">SceneIR / SVG / Table</code> và khoảng trống cần phát triển tiếp.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111827] p-4">
            <div className="text-xs text-neutral-500 dark:text-neutral-400">Tổng gói thư viện</div>
            <div className="mt-1 text-2xl font-bold text-neutral-900 dark:text-white">{resolvedLibs.length}</div>
          </div>
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111827] p-4">
            <div className="text-xs text-neutral-500 dark:text-neutral-400">API runtime</div>
            <div className="mt-1 text-2xl font-bold text-neutral-900 dark:text-white">{totalRuntime}</div>
          </div>
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111827] p-4">
            <div className="text-xs text-neutral-500 dark:text-neutral-400">Hàm tính toán (3a–3c)</div>
            <div className="mt-1 text-2xl font-bold text-blue-600 dark:text-blue-400">{totalCompute}</div>
          </div>
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111827] p-4">
            <div className="text-xs text-neutral-500 dark:text-neutral-400">SceneIR / SVG API</div>
            <div className="mt-1 text-2xl font-bold text-emerald-600 dark:text-emerald-400">{totalScenes}</div>
          </div>
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111827] p-4">
            <div className="text-xs text-neutral-500 dark:text-neutral-400">Ví dụ có hình vẽ</div>
            <div className="mt-1 text-2xl font-bold text-amber-600 dark:text-amber-400">{totalVisuals}</div>
          </div>
        </div>
      </header>

      <div className="space-y-10">
        {SUBJECT_CLUSTERS.map((cluster) => {
          const clusterLibs = cluster.ids
            .map((id) => resolvedLibs.find((l) => l.id === id))
            .filter((l): l is JsLibrary => Boolean(l));

          return (
            <section key={cluster.badge} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  {cluster.title}
                </h2>
                <span className="text-xs font-mono text-neutral-600 dark:text-neutral-400">{cluster.badge}</span>
              </div>

              <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
                {clusterLibs.map((lib) => {
                  const st = lib.stats;
                  const cap = lib.capabilities;
                  return (
                    <article
                      key={lib.id}
                      aria-labelledby={`ecosystem-${lib.id}-title`}
                      className="flex flex-col gap-4 rounded-xl border border-neutral-200 bg-white p-5 transition-colors hover:border-blue-500/50 dark:border-neutral-800 dark:bg-[#111827]"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 id={`ecosystem-${lib.id}-title`} className="text-base font-semibold text-neutral-900 dark:text-white">
                              {lib.name}
                            </h3>
                            <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400">{lib.packageName} · v{lib.version}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onSelectLibrary(lib.id)}
                            className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-md bg-blue-50 px-3 text-xs font-medium text-blue-800 transition-colors hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-blue-950/50 dark:text-blue-200 dark:hover:bg-blue-900/60"
                          >
                            <span>Mở</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                          {lib.description}
                        </p>

                        {st && (
                          <dl aria-label={`Chỉ số ${lib.name}`} className="grid grid-cols-3 gap-2 border-t border-neutral-200 pt-3 dark:border-neutral-800">
                            <div className="min-w-0">
                              <dt className="text-[11px] leading-snug text-neutral-500 dark:text-neutral-400">Hàm tính toán</dt>
                              <dd className="mt-0.5 font-mono text-sm font-semibold text-neutral-900 dark:text-white">{st.computeCount}</dd>
                            </div>
                            <div className="min-w-0">
                              <dt className="text-[11px] leading-snug text-neutral-500 dark:text-neutral-400">SceneIR / SVG API</dt>
                              <dd className="mt-0.5 font-mono text-sm font-semibold text-neutral-900 dark:text-white">{st.sceneBuilderCount}</dd>
                            </div>
                            <div className="min-w-0">
                              <dt className="text-[11px] leading-snug text-neutral-500 dark:text-neutral-400">Ví dụ SVG</dt>
                              <dd className="mt-0.5 font-mono text-sm font-semibold text-emerald-700 dark:text-emerald-400">{st.visualExampleCount}</dd>
                            </div>
                          </dl>
                        )}
                      </div>

                      {(cap || st) && (
                        <details className="group border-t border-neutral-200 pt-3 text-sm dark:border-neutral-800">
                          <summary className="min-h-10 cursor-pointer list-none rounded-md text-sm font-medium text-blue-800 marker:hidden hover:text-blue-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-blue-300 dark:hover:text-blue-200 [&::-webkit-details-marker]:hidden">
                            <span className="inline-flex min-h-10 items-center gap-2">
                              <span aria-hidden="true" className="text-xs transition-transform group-open:rotate-90">▶</span>
                              Phạm vi và dữ liệu chi tiết
                            </span>
                          </summary>
                          <div className="space-y-4 pt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                            {st && (
                              <dl className="grid grid-cols-2 gap-x-4 gap-y-2 rounded-lg bg-neutral-50 p-3 dark:bg-neutral-900/70">
                                <div>
                                  <dt className="text-xs text-neutral-500 dark:text-neutral-400">Kiểu TypeScript</dt>
                                  <dd className="font-mono font-semibold text-neutral-900 dark:text-white">{st.typeCount}</dd>
                                </div>
                                <div>
                                  <dt className="text-xs text-neutral-500 dark:text-neutral-400">Module nội bộ</dt>
                                  <dd className="font-mono font-semibold text-neutral-900 dark:text-white">{st.internalCount}</dd>
                                </div>
                              </dl>
                            )}
                            {cap && (
                              <>
                                {cap.supported.length > 0 && (
                                  <div>
                                    <h4 className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Đang hỗ trợ
                                    </h4>
                                    <ul className="list-disc space-y-1 pl-5">
                                      {cap.supported.map((topic) => <li key={topic.id}>{topic.title}</li>)}
                                    </ul>
                                  </div>
                                )}
                                {(cap.constraints.length > 0 || cap.gaps.length > 0) && (
                                  <div>
                                    <h4 className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300">
                                      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" /> Giới hạn và khoảng trống
                                    </h4>
                                    <ul className="list-disc space-y-1 pl-5">
                                      {[...cap.constraints, ...cap.gaps].map((note) => <li key={note}>{note}</li>)}
                                    </ul>
                                  </div>
                                )}
                                {cap.roadmap.length > 0 && (
                                  <div>
                                    <h4 className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Hướng phát triển
                                    </h4>
                                    <ul className="list-disc space-y-1 pl-5">
                                      {cap.roadmap.map((item) => <li key={item}>{item}</li>)}
                                    </ul>
                                  </div>
                                )}
                              </>
                            )}
                          </div>
                        </details>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
