import { useMemo, useState } from 'react';
import {
  Activity,
  Check,
  Copy,
  Cpu,
  ExternalLink,
  FileCode2,
  Layers,
  Search,
  X,
} from 'lucide-react';
import { CodeBlock, SlideThemeProvider } from '../../lib';
import type { DeckMdxBundle, LiveDeckExample } from '../data/live-decks';
import {
  INSPECTOR_TABS,
  findMatchingCodeLines,
  resolveInspectorContent,
  type InspectorTabId,
} from './liveDeckInspectorUtils';

export interface LiveDeckCodeInspectorProps {
  deck: LiveDeckExample;
  mdxData: DeckMdxBundle;
  activeSlideIndex: number;
  onOpenInCompiler: (mdxSource: string) => void;
}

function getTabIcon(tabId: InspectorTabId) {
  switch (tabId) {
    case 'compute':
      return <Cpu className="w-3.5 h-3.5" />;
    case 'interface':
      return <Layers className="w-3.5 h-3.5" />;
    case 'mdx':
      return <FileCode2 className="w-3.5 h-3.5" />;
    case 'runtime':
      return <Activity className="w-3.5 h-3.5" />;
  }
}

export function LiveDeckCodeInspector({
  deck,
  mdxData,
  activeSlideIndex,
  onOpenInCompiler,
}: LiveDeckCodeInspectorProps) {
  const [activeTab, setActiveTab] = useState<InspectorTabId>('compute');
  const [scope, setScope] = useState<'slide' | 'full'>('slide');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const clampedIndex = Math.max(
    0,
    Math.min(activeSlideIndex, Math.max(0, mdxData.slideBlocks.length - 1)),
  );

  const resolved = useMemo(
    () =>
      resolveInspectorContent({
        deck,
        mdxData,
        tab: activeTab,
        scope,
        slideIndex: clampedIndex,
      }),
    [deck, mdxData, activeTab, scope, clampedIndex],
  );

  const matchingLines = useMemo(
    () => findMatchingCodeLines(resolved.code, searchQuery),
    [resolved.code, searchQuery],
  );

  const lineCount = useMemo(
    () => (resolved.code ? resolved.code.split('\n').length : 0),
    [resolved.code],
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(resolved.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-label="Trình kiểm tra mã nguồn và đầu ra của Live Deck Demo"
      className="h-full min-h-0 flex flex-col bg-[#0D1017] text-slate-100 rounded-xl overflow-hidden ring-1 ring-zinc-950/20 shadow-[0_24px_64px_-20px_rgba(9,9,11,0.34)]"
    >
      {/* Row 1: 4 Inspector Tabs + Primary Actions */}
      <div className="px-3.5 py-2.5 bg-[#121622] border-b border-white/10 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
        <div
          role="tablist"
          aria-label="Thẻ kiểm tra mã nguồn và đầu ra"
          className="inline-flex flex-nowrap items-center p-0.5 rounded-lg bg-white/[0.06] border border-white/10 gap-0.5 overflow-x-auto max-w-full"
        >
          {INSPECTOR_TABS.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11.5px] font-medium transition-colors whitespace-nowrap ${
                  selected
                    ? 'bg-emerald-500/20 text-emerald-200 shadow-xs'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {getTabIcon(tab.id)}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="h-7 inline-flex items-center gap-1.5 px-2.5 rounded-md border border-white/12 bg-white/[0.05] hover:bg-white/[0.1] text-[11.5px] font-medium text-slate-200 transition-colors whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-300">Đã chép</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-300" />
                <span>Sao chép</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onOpenInCompiler(mdxData.fullDocument)}
            className="h-7 inline-flex items-center gap-1.5 px-2.5 rounded-md border border-sky-400/30 bg-sky-500/15 hover:bg-sky-500/25 text-[11.5px] font-medium text-sky-200 transition-colors whitespace-nowrap"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Mở MDX Compiler</span>
          </button>
        </div>
      </div>

      {/* Row 2: Filename, MDX Scope Switch, Quick Search & Line Count */}
      <div className="px-3.5 py-2 bg-[#0F131D] border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-2.5 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-[12px] font-mono font-semibold text-sky-300 truncate">
            {resolved.filename}
          </span>

          {activeTab === 'mdx' && (
            <div
              role="tablist"
              aria-label="Phạm vi mã MDX"
              className="inline-flex items-center p-0.5 rounded-md bg-white/[0.05] border border-white/10"
            >
              <button
                type="button"
                role="tab"
                aria-selected={scope === 'slide'}
                onClick={() => setScope('slide')}
                className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors whitespace-nowrap tabular-nums ${
                  scope === 'slide'
                    ? 'bg-sky-500/20 text-sky-200'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                Slide {clampedIndex + 1}/{Math.max(1, mdxData.slideBlocks.length)}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={scope === 'full'}
                onClick={() => setScope('full')}
                className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors whitespace-nowrap ${
                  scope === 'full'
                    ? 'bg-sky-500/20 text-sky-200'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                Toàn bộ Deck
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="relative flex items-center">
            <Search
              className="w-3 h-3 text-slate-400 absolute left-2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm trong mã..."
              aria-label="Tìm nhanh trong mã nguồn"
              className="h-7 w-40 sm:w-44 pl-6.5 pr-6 rounded-md bg-white/[0.05] border border-white/10 text-[11.5px] text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-400/60"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Xóa từ khóa tìm kiếm"
                className="absolute right-1.5 text-slate-400 hover:text-slate-200"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {searchQuery.trim() && (
            <span className="font-mono text-[11px] text-amber-300 tabular-nums whitespace-nowrap">
              {matchingLines.length} khớp
            </span>
          )}

          <span className="font-mono text-[11px] text-slate-400 tabular-nums whitespace-nowrap">
            {lineCount} dòng
          </span>
        </div>
      </div>

      {/* Scrollable Code / JSON Surface */}
      <div className="flex-1 min-h-0 overflow-auto py-2">
        <SlideThemeProvider theme="modern">
          <CodeBlock
            code={resolved.code}
            language={resolved.language}
            showLineNumbers={true}
            highlightLines={matchingLines}
            dimInactiveLines={matchingLines.length > 0}
            headerClassName="hidden"
            className="text-[12.5px] leading-[1.64] border-0 rounded-none !bg-transparent"
          />
        </SlideThemeProvider>
      </div>

      {/* Bottom Meta Strip */}
      <div className="px-4 py-2 bg-[#121622] border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-slate-400 shrink-0">
        <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
          <span className="truncate font-mono text-slate-300">
            {deck.slideMeta[clampedIndex]?.styleTag ?? deck.subjectLabel}
          </span>
          {deck.packagesUsed.map((pkg) => (
            <span
              key={pkg}
              className="px-1.5 py-0.5 rounded bg-white/[0.06] border border-white/10 font-mono text-[10.5px] text-emerald-300"
            >
              {pkg}
            </span>
          ))}
        </div>
        <span className="shrink-0 text-slate-500">
          Single Source of Truth · SlideKit Studio
        </span>
      </div>
    </section>
  );
}
