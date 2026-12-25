import {
  ArrowLeft,
  Code2,
  Columns2,
  Cpu,
  Eye,
  FileCode2,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useEffect, useMemo, useState, type KeyboardEvent } from 'react';
import type {
  JsLibrary,
  JsLibraryExample,
  LibraryExampleCodeTab,
} from '../../types/atlas';
import { JsCodeBlock } from '../ui/JsCodeBlock';
import { JsLiveRunner } from '../ui/JsLiveRunner';

interface LibraryExamplesViewProps {
  library: JsLibrary;
  selectedExample: JsLibraryExample | undefined;
  onSelectExample: (exampleId: string) => void;
  onSelectItem: (itemId: string) => void;
  onBackToOverview: () => void;
}

const CODE_TABS: Array<{
  id: LibraryExampleCodeTab;
  label: string;
  description: string;
}> = [
  {
    id: 'full',
    label: 'Đầy đủ',
    description: 'Mã nguồn đầy đủ: import thư viện, tính toán và kết xuất kết quả.',
  },
  {
    id: 'with-lib',
    label: 'Dùng fast*',
    description: 'Phần tính toán sử dụng API của package.',
  },
  {
    id: 'without-lib',
    label: 'JS thuần',
    description: 'Phần tính toán cài đặt bằng JavaScript, không import package.',
  },
  {
    id: 'render-browser',
    label: 'Kết xuất',
    description: 'Phần dựng SceneIR và kết xuất SVG/Canvas trên trình duyệt.',
  },
];

function getCodeForTab(example: JsLibraryExample, tab: LibraryExampleCodeTab): string {
  const { importsLib, computeWithLib, computeWithoutLib, renderBrowser, fullCode } =
    example.sections;

  switch (tab) {
    case 'full':
      return (
        fullCode?.trim() ||
        [importsLib, computeWithLib, renderBrowser]
          .map((section) => section.trim())
          .filter(Boolean)
          .join('\n\n')
      );
    case 'with-lib':
      return [importsLib, computeWithLib]
        .map((section) => section.trim())
        .filter(Boolean)
        .join('\n\n');
    case 'without-lib':
      return computeWithoutLib.trim();
    case 'render-browser':
      return renderBrowser.trim();
  }
}

function getComparableLibraryCode(example: JsLibraryExample): string {
  const computeImports = example.sections.importsLib.replace(
    /(^|\n)\s*import\s+(?:\{[\s\S]*?\}|\*\s+as\s+[\w$]+|[\w$]+)\s+from\s+['"][^'"]+\/(?:svg|canvas)['"];?/g,
    '$1'
  );
  return [computeImports.trim(), example.sections.computeWithLib.trim()]
    .filter(Boolean)
    .join('\n\n');
}

function getRunnerCode(
  example: JsLibraryExample,
  tab: LibraryExampleCodeTab,
  liveCode: string,
  compareTarget: 'with-lib' | 'without-lib' | null
): string {
  if (compareTarget === 'with-lib') return getCodeForTab(example, 'with-lib');
  if (compareTarget === 'without-lib') return getCodeForTab(example, 'without-lib');

  if (tab === 'render-browser') {
    if (liveCode === example.sections.renderBrowser.trim() && example.sections.fullCode) {
      return example.sections.fullCode.trim();
    }
    const strippedCompute = example.sections.computeWithLib
      .trim()
      .replace(/\n*return\s+\{[\s\S]*?\};\s*$/, '');
    return [example.sections.importsLib.trim(), strippedCompute, liveCode.trim()]
      .filter(Boolean)
      .join('\n\n');
  }
  return liveCode;
}

function countLines(text: string): number {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\r?\n/).length : 0;
}

function LibraryExamplesEmptyState({
  library,
  onBackToOverview,
}: Pick<LibraryExamplesViewProps, 'library' | 'onBackToOverview'>) {
  return (
    <article className="examples-page mx-auto w-full max-w-[1440px] px-5 py-8 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onBackToOverview}
        className="mb-8 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-neutral-300 dark:hover:text-white"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        Tổng quan {library.name}
      </button>

      <section className="max-w-3xl rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-[#111827] sm:p-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-blue-700 dark:text-blue-300">
          {library.packageName} · Examples
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-3xl">
          Chưa có ví dụ ứng dụng
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-600 dark:text-neutral-300 sm:text-base">
          Chưa có bài minh họa được biên tập cho {library.name}. Bạn vẫn có thể khám phá API của
          package từ danh mục bên cạnh.
        </p>
        <button
          type="button"
          onClick={onBackToOverview}
          className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-blue-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:bg-blue-500 dark:hover:bg-blue-400 dark:focus-visible:ring-offset-[#111827]"
        >
          Mở tổng quan {library.name}
        </button>
      </section>
    </article>
  );
}

function ExampleSelector({
  examples,
  activeExample,
  onSelectExample,
}: {
  examples: JsLibraryExample[];
  activeExample: JsLibraryExample;
  onSelectExample: (id: string) => void;
}) {
  if (examples.length < 2) return null;

  return (
    <div className="examples-selector">
      <div
        role="group"
        aria-label="Chọn ví dụ"
        className="examples-selector-wide flex flex-wrap gap-2"
      >
        {examples.map((example, index) => {
          const isSelected = example.id === activeExample.id;
          return (
            <button
              key={example.id}
              type="button"
              aria-current={isSelected ? 'true' : undefined}
              onClick={() => onSelectExample(example.id)}
              className={`inline-flex min-h-10 items-center gap-2 rounded-xl border px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0F17] ${
                isSelected
                  ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-500 dark:bg-blue-500 dark:text-[#08111F]'
                  : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400 dark:border-neutral-800 dark:bg-[#111827] dark:text-neutral-200 dark:hover:border-neutral-600'
              }`}
            >
              <span className="font-mono text-[11px] opacity-75">#{index + 1}</span>
              <span>{example.title}</span>
            </button>
          );
        })}
      </div>
      <label className="examples-selector-compact">
        <span className="sr-only">Chọn ví dụ</span>
        <select
          value={activeExample.id}
          onChange={(event) => onSelectExample(event.target.value)}
          className="min-h-11 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm font-medium text-neutral-800 outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-neutral-700 dark:bg-[#111827] dark:text-neutral-100"
        >
          {examples.map((example, index) => (
            <option key={example.id} value={example.id}>
              {index + 1}. {example.title}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

export function LibraryExamplesView({
  library,
  selectedExample,
  onSelectExample,
  onSelectItem,
  onBackToOverview,
}: LibraryExamplesViewProps) {
  const examples = library.examples ?? [];
  const activeExample = selectedExample ?? examples[0];
  const [activeTab, setActiveTab] = useState<LibraryExampleCodeTab>('full');
  const [compareMode, setCompareMode] = useState(false);
  const [compareRunnerTarget, setCompareRunnerTarget] = useState<
    'with-lib' | 'without-lib' | null
  >(null);
  const [isEditing, setIsEditing] = useState(false);
  const [liveCode, setLiveCode] = useState('');
  const [runTrigger, setRunTrigger] = useState(0);

  const baseCode = useMemo(
    () => (activeExample ? getCodeForTab(activeExample, activeTab) : ''),
    [activeExample, activeTab]
  );

  useEffect(() => {
    setLiveCode(baseCode);
    setIsEditing(false);
    setCompareRunnerTarget(null);
  }, [baseCode]);

  if (!activeExample) {
    return <LibraryExamplesEmptyState library={library} onBackToOverview={onBackToOverview} />;
  }

  const withLibCode = getComparableLibraryCode(activeExample);
  const withoutLibCode = getCodeForTab(activeExample, 'without-lib');
  const runnerCode = getRunnerCode(activeExample, activeTab, liveCode, compareRunnerTarget);
  const isModified = liveCode !== baseCode;
  const activeTabMeta = CODE_TABS.find((tab) => tab.id === activeTab);
  const panelId = `example-code-panel-${library.id}-${activeExample.id}`;
  const headingId = `example-heading-${library.id}-${activeExample.id}`;

  function activateTab(tabId: LibraryExampleCodeTab) {
    setCompareMode(false);
    setCompareRunnerTarget(null);
    setActiveTab(tabId);
  }

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) {
    let nextIndex: number | undefined;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % CODE_TABS.length;
    if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + CODE_TABS.length) % CODE_TABS.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = CODE_TABS.length - 1;
    if (nextIndex === undefined) return;
    event.preventDefault();
    activateTab(CODE_TABS[nextIndex].id);
    const tabList = event.currentTarget.closest('[role="tablist"]');
    tabList?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[nextIndex]?.focus();
  }

  return (
    <article
      className="examples-page mx-auto w-full max-w-[1440px] space-y-6 px-5 py-6 sm:space-y-7 sm:px-6 sm:py-8 lg:px-8"
      onKeyDown={(event) => {
        if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
          event.preventDefault();
          setRunTrigger((count) => count + 1);
        }
      }}
    >
      <header className="space-y-4 border-b border-neutral-200 pb-5 dark:border-neutral-800 sm:pb-6">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <button
            type="button"
            onClick={onBackToOverview}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-neutral-300 dark:hover:text-white"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Tổng quan {library.name}
          </button>
          <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
            <span className="font-mono">{library.packageName}</span>
            <span aria-hidden="true" className="px-2">·</span>
            {examples.length} ví dụ
          </p>
        </div>

        <ExampleSelector
          examples={examples}
          activeExample={activeExample}
          onSelectExample={onSelectExample}
        />

        <div className="max-w-5xl space-y-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h1
              id={headingId}
              className="text-[1.75rem] font-semibold leading-tight tracking-tight text-neutral-950 dark:text-white sm:text-4xl"
            >
              {activeExample.title}
            </h1>
            {activeExample.tags?.map((tag) => (
              <span
                key={tag}
                className="inline-flex min-h-7 items-center rounded-full border border-neutral-200 bg-white px-2.5 text-xs font-medium text-neutral-600 dark:border-neutral-800 dark:bg-[#111827] dark:text-neutral-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </header>

      <section className="examples-overview-grid" aria-labelledby={headingId}>
        <div className="rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-[#111827] sm:p-5">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-neutral-500 dark:text-neutral-400">
            Bài toán
          </p>
          <p className="text-sm leading-6 text-neutral-700 dark:text-neutral-200 sm:text-[15px]">
            {activeExample.summary}
          </p>
        </div>

        <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-4 dark:border-blue-900/70 dark:bg-blue-950/30 sm:p-5">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-blue-800 dark:text-blue-200">
            Kết quả mong đợi
          </p>
          <p className="text-sm leading-6 text-blue-950 dark:text-blue-100 sm:text-[15px]">
            {activeExample.expectedOutput}
          </p>
        </div>
      </section>

      <div
        className={`examples-workspace-grid items-start${
          compareMode ? ' examples-workspace-grid--compare' : ''
        }`}
      >
        <section className="min-w-0 space-y-3" aria-label="Mã nguồn ví dụ">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {!compareMode ? (
              <div
                role="tablist"
                aria-label="Góc nhìn mã nguồn"
                aria-orientation="horizontal"
                className="examples-code-tabs flex max-w-full flex-wrap items-center gap-1 rounded-xl border border-neutral-200 bg-white p-1 dark:border-neutral-800 dark:bg-[#111827]"
              >
                {CODE_TABS.map((tab, index) => {
                  const isSelected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      id={`${panelId}-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls={panelId}
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => activateTab(tab.id)}
                      onKeyDown={(event) => handleTabKeyDown(event, index)}
                      className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 dark:focus-visible:ring-offset-[#111827] ${
                        isSelected
                          ? 'bg-blue-700 text-white dark:bg-blue-500 dark:text-[#08111F]'
                          : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800'
                      }`}
                    >
                      {tab.id === 'full' && <FileCode2 aria-hidden="true" className="h-4 w-4" />}
                      {tab.id === 'with-lib' && <Cpu aria-hidden="true" className="h-4 w-4" />}
                      {tab.id === 'without-lib' && <Code2 aria-hidden="true" className="h-4 w-4" />}
                      {tab.id === 'render-browser' && <Eye aria-hidden="true" className="h-4 w-4" />}
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex min-h-11 items-center gap-2 text-sm font-semibold text-neutral-900 dark:text-white">
                <Columns2 aria-hidden="true" className="h-4 w-4 text-blue-700 dark:text-blue-300" />
                So sánh hai cách cài đặt
              </div>
            )}

            <button
              type="button"
              aria-pressed={compareMode}
              onClick={() => {
                setCompareMode((current) => !current);
                setCompareRunnerTarget(null);
              }}
              className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-xl border px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0F17] ${
                compareMode
                  ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-500 dark:bg-blue-500 dark:text-[#08111F]'
                  : 'border-neutral-300 bg-white text-neutral-700 hover:border-blue-500 hover:text-blue-800 dark:border-neutral-700 dark:bg-[#111827] dark:text-neutral-200 dark:hover:text-blue-200'
              }`}
            >
              <Columns2 aria-hidden="true" className="h-4 w-4" />
              {compareMode ? 'Đang so sánh' : 'So sánh'}
            </button>
          </div>

          {compareMode ? (
            <section
              aria-label="So sánh mã nguồn dùng package và JavaScript thuần"
              className="space-y-4"
            >
              <div className="rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm leading-6 text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-200">
                <strong className="font-semibold text-neutral-900 dark:text-white">Phạm vi đối chiếu:</strong>{' '}
                bản dùng package gọi API bằng core imports; bản JavaScript thuần tự cài đặt các phép
                tính. Thiết lập hai bản có thể khác nhau; số dòng và cách format không được dùng để
                xếp hạng chất lượng.
              </div>
              <div className="examples-compare-grid items-start">
                <JsCodeBlock
                  code={withLibCode}
                  caption={`Dùng ${library.packageName} · core imports + tính toán`}
                  maxHeight
                />
                <JsCodeBlock
                  code={withoutLibCode}
                  caption="JavaScript thuần · phép tính tự cài đặt"
                  maxHeight
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-pressed={compareRunnerTarget === 'with-lib'}
                  onClick={() => {
                    setCompareRunnerTarget('with-lib');
                    setRunTrigger((count) => count + 1);
                  }}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-blue-700 px-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-blue-500 dark:text-[#08111F] dark:hover:bg-blue-400"
                >
                  <Play aria-hidden="true" className="h-4 w-4" />
                  Chạy bản dùng {library.packageName}
                </button>
                <button
                  type="button"
                  aria-pressed={compareRunnerTarget === 'without-lib'}
                  onClick={() => {
                    setCompareRunnerTarget('without-lib');
                    setRunTrigger((count) => count + 1);
                  }}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-neutral-300 bg-white px-3 text-sm font-semibold text-neutral-800 transition-colors hover:border-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:border-neutral-700 dark:bg-[#111827] dark:text-neutral-100"
                >
                  <Play aria-hidden="true" className="h-4 w-4" />
                  Chạy bản JS thuần
                </button>
              </div>
            </section>
          ) : (
            <section
              id={panelId}
              role="tabpanel"
              aria-labelledby={`${panelId}-tab-${activeTab}`}
              tabIndex={0}
              className="min-w-0 space-y-3 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#0B0F17]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                <p className="text-sm text-neutral-600 dark:text-neutral-300">
                  {activeTabMeta?.description}
                </p>
                <div className="flex items-center gap-2">
                  {isModified && (
                    <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-medium text-amber-900 dark:bg-amber-950/60 dark:text-amber-200">
                      Đã chỉnh sửa
                    </span>
                  )}
                  {isModified && (
                    <button
                      type="button"
                      onClick={() => {
                        setLiveCode(baseCode);
                        setIsEditing(false);
                      }}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-neutral-300 px-2.5 text-xs font-medium text-neutral-700 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
                    >
                      <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
                      Khôi phục
                    </button>
                  )}
                  <span className="hidden text-xs text-neutral-500 dark:text-neutral-400 sm:inline">
                    Ctrl/⌘ + Enter để chạy
                  </span>
                </div>
              </div>
              <JsCodeBlock
                code={liveCode}
                caption={`${activeTabMeta?.label ?? ''} · ${countLines(liveCode)} dòng`}
                editable
                isEditing={isEditing}
                maxHeight
                onRun={() => setRunTrigger((count) => count + 1)}
                onToggleEdit={() => setIsEditing((current) => !current)}
                onChangeCode={setLiveCode}
              />
            </section>
          )}
        </section>

        <section className="examples-runner-column min-w-0 space-y-2" aria-label="Kết quả chạy ví dụ">
          <div className="flex min-h-8 items-center justify-between gap-3 px-1">
            <h2 className="text-sm font-semibold text-neutral-800 dark:text-neutral-100">
              {compareRunnerTarget === 'without-lib'
                ? 'Kết quả · JavaScript thuần'
                : compareRunnerTarget === 'with-lib'
                  ? `Kết quả · ${library.packageName}`
                  : activeTab === 'without-lib'
                    ? 'Kết quả · JavaScript thuần'
                    : `Kết quả · ${library.packageName}`}
            </h2>
          </div>
          <JsLiveRunner
            packageId={library.id}
            code={runnerCode}
            externalRunTrigger={runTrigger}
            showRunButton={false}
          />
        </section>
      </div>

      {activeExample.relatedApiIds && activeExample.relatedApiIds.length > 0 && (
        <section className="border-t border-neutral-200 pt-4 dark:border-neutral-800" aria-label="API trong ví dụ">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-neutral-500 dark:text-neutral-400">
            API trong ví dụ
          </p>
          <div className="flex flex-wrap gap-2">
            {activeExample.relatedApiIds.map((apiId) => (
              <button
                key={apiId}
                type="button"
                onClick={() => onSelectItem(apiId)}
                className="inline-flex min-h-9 items-center rounded-lg border border-blue-200 bg-blue-50 px-2.5 font-mono text-xs font-medium text-blue-800 transition-colors hover:border-blue-400 hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-blue-900/70 dark:bg-blue-950/40 dark:text-blue-200 dark:hover:bg-blue-950"
              >
                {apiId.replace(`${library.id}-`, '')}
              </button>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
