import { useMemo, useState } from 'react';
import { Check, Copy, RotateCcw, Search } from 'lucide-react';
import { DOMAIN_CATALOG_METADATA, type DomainCatalogItem } from '@webdocs/domain-visuals/catalog';
import { COMPUTE_VISUAL_CONTRACT } from '@webdocs/domain-visuals/schemas';
import {
  CANONICAL_THEME_IDS,
  ConnectorAnnotation,
  CycleRadialDiagram,
  HierarchyTreeGraph,
  MatrixQuadrant2x2,
  ProcessChevronFlow,
  SlideCoreRendererShell,
  SlideThemeProvider,
  TimelineRail,
  VennOverlapDiagram,
  type CanonicalThemeId,
} from '../../../lib';
import {
  SLIDE_DIAGRAM_ITEMS,
  buildDomainSlideSnippets,
  filterDomainCatalog,
  type DomainSubjectFilter,
} from './domainCatalogUtils';

const DOMAIN_PILLS: ReadonlyArray<{ readonly id: DomainSubjectFilter; readonly label: string }> = [
  { id: 'all', label: `Tất cả (${DOMAIN_CATALOG_METADATA.length})` },
  { id: 'math', label: 'Toán (10)' },
  { id: 'charts', label: 'Thống kê (10)' },
  { id: 'physics', label: 'Vật lý (8)' },
  { id: 'chemistry', label: 'Hóa học (9)' },
  { id: 'code', label: 'Mã nguồn (3)' },
];

export function renderDiagramPreview(id: string) {
  switch (id) {
    case 'TimelineRail':
      return <TimelineRail milestones={[{ id: 'm1', date: '2024', title: 'Mốc 1', highlight: true }, { id: 'm2', date: '2025', title: 'Mốc 2' }]} />;
    case 'ProcessChevronFlow':
      return <ProcessChevronFlow steps={[{ id: 's1', label: 'Bước 1' }, { id: 's2', label: 'Bước 2' }, { id: 's3', label: 'Bước 3' }]} />;
    case 'CycleRadialDiagram':
      return <CycleRadialDiagram centerLabel="Chu trình" stages={[{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }, { id: 'c', label: 'C' }]} />;
    case 'HierarchyTreeGraph':
      return <HierarchyTreeGraph root={{ id: 'r', label: 'Gốc', children: [{ id: 'c1', label: 'Nhánh 1' }, { id: 'c2', label: 'Nhánh 2' }] }} />;
    case 'MatrixQuadrant2x2':
      return <MatrixQuadrant2x2 xAxis="Độ khó" yAxis="Tác động" quadrants={['Q1', 'Q2', 'Q3', 'Q4']} items={[{ id: 'i1', label: 'Mục tiêu', x: 75, y: 80, highlight: true }]} />;
    case 'VennOverlapDiagram':
      return <VennOverlapDiagram sets={[{ id: 'a', label: 'Tập A' }, { id: 'b', label: 'Tập B' }]} intersectionLabel="A ∩ B" />;
    case 'ConnectorAnnotation':
      return <ConnectorAnnotation annotations={[{ id: 'a1', from: { x: 40, y: 40 }, to: { x: 200, y: 120 }, label: 'Điểm cực trị' }]} />;
    default:
      return null;
  }
}

export function DomainCatalogStudio() {
  const [subTab, setSubTab] = useState<'domains' | 'diagrams'>('domains');
  const [domainFilter, setDomainFilter] = useState<DomainSubjectFilter>('all');
  const [computeFilter, setComputeFilter] = useState<string>('all');
  const [query, setQuery] = useState<string>('');
  const [selectedId, setSelectedId] = useState<string>(DOMAIN_CATALOG_METADATA[0].id);
  const [selectedDiagramId, setSelectedDiagramId] = useState<string>(SLIDE_DIAGRAM_ITEMS[0].id);
  const [theme, setTheme] = useState<CanonicalThemeId>('editorial');
  const [animateOnStep, setAnimateOnStep] = useState<boolean>(false);
  const [step, setStep] = useState<number>(1);
  const [jsonOverride, setJsonOverride] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filteredItems = useMemo(
    () => filterDomainCatalog(DOMAIN_CATALOG_METADATA, { domain: domainFilter, computePackage: computeFilter, query }),
    [domainFilter, computeFilter, query],
  );

  const activeItem: DomainCatalogItem = useMemo(
    () => filteredItems.find((i) => i.id === selectedId) ?? filteredItems[0] ?? DOMAIN_CATALOG_METADATA[0],
    [filteredItems, selectedId],
  );

  const activeDiagram = useMemo(
    () => SLIDE_DIAGRAM_ITEMS.find((d) => d.id === selectedDiagramId) ?? SLIDE_DIAGRAM_ITEMS[0],
    [selectedDiagramId],
  );

  const { parsedProps, jsonError } = useMemo(() => {
    if (jsonOverride === null) return { parsedProps: activeItem.defaultProps, jsonError: null };
    try {
      const parsed = JSON.parse(jsonOverride);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return { parsedProps: activeItem.defaultProps, jsonError: 'JSON phải là một object.' };
      }
      return { parsedProps: { ...activeItem.defaultProps, ...parsed }, jsonError: null };
    } catch (e) {
      return { parsedProps: activeItem.defaultProps, jsonError: e instanceof Error ? e.message : 'JSON không hợp lệ' };
    }
  }, [activeItem, jsonOverride]);

  const snippets = useMemo(
    () => buildDomainSlideSnippets(activeItem, { theme, animateOnStep, step }),
    [activeItem, theme, animateOnStep, step],
  );

  const handleCopy = (key: string, text: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(text);
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  };

  const hasFunctions = typeof activeItem.defaultProps.fn === 'function' || typeof activeItem.defaultProps.field === 'function';

  return (
    <div className="flex-1 overflow-y-auto bg-zinc-50 p-6" data-domain-catalog="slidekit">
      <div className="max-w-7xl mx-auto space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-4">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-zinc-950">
              Danh mục Component Miền & Sơ đồ SlideKit
            </h1>
            <p className="text-sm text-zinc-600">
              {DOMAIN_CATALOG_METADATA.length} Canonical Domain Visuals (`@webdocs/domain-visuals/catalog`) & 7 sơ đồ tư duy (`primitives/diagrams/`).
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSubTab('domains')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium ${subTab === 'domains' ? 'bg-zinc-900 text-white' : 'bg-white border border-zinc-200 text-zinc-700'}`}
            >
              Domain Visuals ({DOMAIN_CATALOG_METADATA.length})
            </button>
            <button
              type="button"
              onClick={() => setSubTab('diagrams')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium ${subTab === 'diagrams' ? 'bg-zinc-900 text-white' : 'bg-white border border-zinc-200 text-zinc-700'}`}
            >
              Diagrams (7)
            </button>
          </div>
        </div>

        {subTab === 'domains' ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {DOMAIN_PILLS.map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => {
                    setDomainFilter(pill.id);
                    setJsonOverride(null);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium ${domainFilter === pill.id ? 'bg-zinc-900 text-white' : 'bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-100'}`}
                >
                  {pill.label}
                </button>
              ))}
              <select
                aria-label="Lọc theo gói js-compute"
                value={computeFilter}
                onChange={(e) => {
                  setComputeFilter(e.target.value);
                  setJsonOverride(null);
                }}
                className="px-2.5 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs text-zinc-800"
              >
                <option value="all">Tất cả gói fast* (12)</option>
                {COMPUTE_VISUAL_CONTRACT.computePackages.map((pkg) => (
                  <option key={pkg} value={pkg}>{pkg}</option>
                ))}
              </select>
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tìm kiếm tiếng Việt hoặc tên component..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-zinc-200 bg-white text-xs text-zinc-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-4 bg-white border border-zinc-200 rounded-xl p-2 max-h-[620px] overflow-y-auto space-y-1">
                {filteredItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(item.id);
                      setJsonOverride(null);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors ${activeItem.id === item.id ? 'bg-zinc-900 text-white' : 'hover:bg-zinc-100 text-zinc-800'}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold">Slide{item.baseName}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded ${activeItem.id === item.id ? 'bg-zinc-700 text-zinc-200' : 'bg-zinc-100 text-zinc-600'}`}>
                        {item.domainLabelVi}
                      </span>
                    </div>
                    <p className={`text-xs mt-0.5 truncate ${activeItem.id === item.id ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      {item.titleVi}
                    </p>
                  </button>
                ))}
              </div>

              <div className="lg:col-span-8 space-y-4">
                <div className="bg-white border border-zinc-200 rounded-xl p-4 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-base font-bold text-zinc-950">
                        Slide{activeItem.baseName} <span className="font-mono text-xs font-normal text-zinc-500">({activeItem.id})</span>
                      </h2>
                      <p className="text-xs text-zinc-600">{activeItem.descriptionVi}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {CANONICAL_THEME_IDS.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTheme(t)}
                          className={`px-2.5 py-1 rounded text-xs font-medium capitalize ${theme === t ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-700'}`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-700 border-y border-zinc-100 py-2">
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={animateOnStep}
                        onChange={(e) => setAnimateOnStep(e.target.checked)}
                      />
                      <span>animateOnStep</span>
                    </label>
                    {animateOnStep && (
                      <label className="flex items-center gap-1.5">
                        <span>Step:</span>
                        <input
                          type="number"
                          min={1}
                          max={6}
                          value={step}
                          onChange={(e) => setStep(Math.max(1, Number(e.target.value) || 1))}
                          className="w-14 px-2 py-0.5 rounded border border-zinc-200"
                        />
                      </label>
                    )}
                    {activeItem.computePackages.length > 0 && (
                      <span className="font-mono text-[11px] text-zinc-500">
                        Compute: {activeItem.computePackages.join(', ')}
                      </span>
                    )}
                  </div>

                  <SlideThemeProvider theme={theme}>
                    <div className="rounded-xl border border-zinc-200 bg-zinc-100 p-4 flex items-center justify-center overflow-auto">
                      <SlideCoreRendererShell
                        component={activeItem.id}
                        data={parsedProps}
                        theme={theme}
                        animateOnStep={animateOnStep}
                        step={step}
                      />
                    </div>
                  </SlideThemeProvider>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-zinc-800">Props Editor (JSON)</span>
                        <button
                          type="button"
                          onClick={() => setJsonOverride(null)}
                          className="inline-flex items-center gap-1 text-xs text-zinc-600 hover:text-zinc-950"
                        >
                          <RotateCcw className="w-3 h-3" /> Reset
                        </button>
                      </div>
                      <textarea
                        aria-label="Props JSON"
                        rows={7}
                        disabled={hasFunctions}
                        value={jsonOverride ?? JSON.stringify(activeItem.defaultProps, null, 2)}
                        onChange={(e) => setJsonOverride(e.target.value)}
                        className="w-full font-mono text-[11px] p-2.5 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-900"
                      />
                      {jsonError && <p className="text-[11px] text-red-600">{jsonError}</p>}
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-zinc-800">Snippet JSX / Shell</span>
                        <button
                          type="button"
                          onClick={() => handleCopy('shell', snippets.shell)}
                          className="inline-flex items-center gap-1 text-xs text-zinc-600 hover:text-zinc-950"
                        >
                          {copiedKey === 'shell' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                          Copy
                        </button>
                      </div>
                      <pre className="font-mono text-[11px] p-2.5 rounded-lg bg-zinc-900 text-zinc-100 overflow-x-auto">
                        {snippets.shell}
                      </pre>
                      <div className="text-[11px] text-zinc-600 space-y-1">
                        {activeItem.props.map((p) => (
                          <div key={p.name}>
                            <code className="font-semibold text-zinc-900">{p.name}</code>
                            {p.required ? ' *' : ''}: <span className="text-zinc-500">{p.type}</span> — {p.description}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-4 bg-white border border-zinc-200 rounded-xl p-2 space-y-1">
              {SLIDE_DIAGRAM_ITEMS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedDiagramId(d.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg ${activeDiagram.id === d.id ? 'bg-zinc-900 text-white' : 'hover:bg-zinc-100 text-zinc-800'}`}
                >
                  <div className="font-mono text-xs font-semibold">{d.id}</div>
                  <div className={`text-xs ${activeDiagram.id === d.id ? 'text-zinc-300' : 'text-zinc-500'}`}>{d.titleVi}</div>
                </button>
              ))}
            </div>
            <div className="lg:col-span-8 bg-white border border-zinc-200 rounded-xl p-4 space-y-4">
              <div>
                <h2 className="text-base font-bold text-zinc-950">{activeDiagram.id}</h2>
                <p className="text-xs text-zinc-600">{activeDiagram.descriptionVi}</p>
              </div>
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 flex items-center justify-center overflow-auto">
                {renderDiagramPreview(activeDiagram.id)}
              </div>
              <pre className="font-mono text-[11px] p-3 rounded-lg bg-zinc-900 text-zinc-100 overflow-x-auto">
                {activeDiagram.snippetJsx}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
