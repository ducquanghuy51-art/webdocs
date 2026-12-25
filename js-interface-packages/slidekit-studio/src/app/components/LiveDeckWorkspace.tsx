import type { ReactNode } from 'react';
import { Code2, Columns2, Keyboard, Play, Printer } from 'lucide-react';
import { SlideDeck, type TransitionName } from '../../lib';
import type { DeckMdxBundle, LiveDeckExample } from '../data/live-decks';
import { DeckSelector } from './DeckSelector';
import { LiveDeckCodeInspector } from './LiveDeckCodeInspector';

export type DeckViewMode = 'split' | 'stage' | 'code';

export interface TransitionGroupOption {
  category: { id: string; label: string };
  presets: Array<{ id: string; name: string }>;
}

export interface LiveDeckWorkspaceProps {
  decks: LiveDeckExample[];
  activeDeck?: LiveDeckExample;
  activeDeckMdx?: DeckMdxBundle;
  slides: ReactNode[];
  activeSlideIndex: number;
  viewMode: DeckViewMode;
  transition: TransitionName;
  transitionGroups: TransitionGroupOption[];
  onSelectDeck: (deckId: string) => void;
  onViewModeChange: (mode: DeckViewMode) => void;
  onSlideChange: (slideIndex: number) => void;
  onTransitionChange: (transition: TransitionName) => void;
  onEnablePrintMode: () => void;
  onPrintModeChange: (enabled: boolean) => void;
  onOpenInCompiler: (mdxSource: string) => void;
  onNavigateCatalog: () => void;
  onNavigateMdxCompiler: () => void;
}

export function LiveDeckWorkspace({
  decks,
  activeDeck,
  activeDeckMdx,
  slides,
  activeSlideIndex,
  viewMode,
  transition,
  transitionGroups,
  onSelectDeck,
  onViewModeChange,
  onSlideChange,
  onTransitionChange,
  onEnablePrintMode,
  onPrintModeChange,
  onOpenInCompiler,
  onNavigateCatalog,
  onNavigateMdxCompiler,
}: LiveDeckWorkspaceProps) {
  if (!activeDeck || !activeDeckMdx) {
    return (
      <div className="flex-1 min-w-0 h-full flex items-center justify-center bg-zinc-50 p-6">
        <div className="max-w-lg w-full bg-white border border-zinc-200 rounded-2xl p-8 text-center shadow-xs space-y-4">
          <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-zinc-100 text-zinc-700 mx-auto">
            <Play className="w-5 h-5" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-[18px] font-bold tracking-[-0.02em] text-zinc-950">
              Live Deck Demo đang được thiết kế lại
            </h1>
            <p className="text-[13.5px] leading-relaxed text-zinc-600">
              Các ví dụ Live Deck Demo cũ đã được gỡ bỏ. Giao diện mới hỗ trợ chế độ Chia đôi cùng 4 thẻ kiểm tra code (
              <code className="font-mono text-[12px] px-1 py-0.5 rounded bg-zinc-100 text-zinc-800">js-compute</code>,{' '}
              <code className="font-mono text-[12px] px-1 py-0.5 rounded bg-zinc-100 text-zinc-800">js-interface</code>,{' '}
              <code className="font-mono text-[12px] px-1 py-0.5 rounded bg-zinc-100 text-zinc-800">Mã MDX</code>,{' '}
              <code className="font-mono text-[12px] px-1 py-0.5 rounded bg-zinc-100 text-zinc-800">Đầu ra Runtime</code>
              ) và sẵn sàng nạp ví dụ ở Giai đoạn 4.
            </p>
          </div>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={onNavigateCatalog}
              className="px-3.5 py-2 rounded-lg bg-zinc-900 text-white text-[13px] font-medium hover:bg-zinc-800 transition-colors"
            >
              Mở Slide Catalog
            </button>
            <button
              type="button"
              onClick={onNavigateMdxCompiler}
              className="px-3.5 py-2 rounded-lg border border-zinc-200 bg-white text-zinc-700 text-[13px] font-medium hover:bg-zinc-50 transition-colors"
            >
              Mở MDX Compiler
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 min-w-0 h-full flex flex-col bg-zinc-50">
      {/* Compact Top Bar: DeckSelector + View Mode (Split/Stage/Code) + Tools */}
      <header className="h-14 px-4 lg:px-5 bg-white border-b border-zinc-200 flex items-center justify-between gap-3 shrink-0">
        <DeckSelector
          decks={decks}
          activeDeck={activeDeck}
          onSelectDeck={onSelectDeck}
        />

        <div className="flex items-center gap-2 shrink-0">
          <div
            role="tablist"
            aria-label="Chế độ xem Live Deck Demo"
            className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 border border-zinc-200/80 shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'split'}
              onClick={() => onViewModeChange('split')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[12px] font-medium transition-colors whitespace-nowrap ${
                viewMode === 'split'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              <Columns2 className="w-3 h-3" />
              Chia đôi
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'stage'}
              onClick={() => onViewModeChange('stage')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[12px] font-medium transition-colors whitespace-nowrap ${
                viewMode === 'stage'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              <Play className="w-3 h-3" />
              Trình chiếu
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'code'}
              onClick={() => onViewModeChange('code')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[12px] font-medium transition-colors whitespace-nowrap ${
                viewMode === 'code'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              <Code2 className="w-3 h-3" />
              Toàn bộ Code
            </button>
          </div>

          <div className="hidden 2xl:flex items-center gap-1.5 text-[12px] text-zinc-500 whitespace-nowrap">
            <Keyboard className="w-3.5 h-3.5 text-zinc-400" />
            <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-zinc-100 border border-zinc-200 text-zinc-700">
              ←/→
            </kbd>
            <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-zinc-100 border border-zinc-200 text-zinc-700">
              O
            </kbd>
          </div>

          <button
            type="button"
            onClick={onEnablePrintMode}
            className="h-8 inline-flex items-center gap-1.5 px-2.5 rounded-lg border border-zinc-200 bg-white text-[12px] font-medium text-zinc-700 hover:bg-zinc-50 transition-colors whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" />
            PDF
          </button>

          <label htmlFor="deck-transition-select" className="sr-only">
            Chọn hiệu ứng chuyển slide cho Live Deck Demo
          </label>
          <select
            id="deck-transition-select"
            value={transition}
            onChange={(e) => onTransitionChange(e.target.value as TransitionName)}
            className="h-8 px-2 rounded-lg border border-zinc-200 bg-white text-[12px] font-medium text-zinc-800 focus:outline-none focus:border-zinc-900 max-w-[146px]"
          >
            {transitionGroups.map((group) => (
              <optgroup key={group.category.id} label={group.category.label}>
                {group.presets.map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {preset.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      </header>

      {/* Main Viewport: Split (~58/42) / Stage / Full Code */}
      <div className="flex-1 min-h-0 p-4 lg:p-5 catalog-stage-grid bg-[#F2F2F5] flex items-center justify-center overflow-hidden">
        <div
          className={
            viewMode === 'split'
              ? 'w-full h-full grid grid-cols-1 xl:grid-cols-12 gap-4 min-h-0'
              : 'w-full h-full max-w-[1360px] min-h-0 flex items-center justify-center'
          }
        >
          <div
            className={
              viewMode === 'code'
                ? 'hidden'
                : viewMode === 'split'
                  ? 'xl:col-span-7 min-h-0 h-full rounded-xl overflow-hidden shadow-[0_24px_64px_-20px_rgba(9,9,11,0.34)] ring-1 ring-zinc-950/15 bg-zinc-950'
                  : 'w-full h-full max-w-[1280px] rounded-xl overflow-hidden shadow-[0_24px_64px_-20px_rgba(9,9,11,0.34)] ring-1 ring-zinc-950/15 bg-zinc-950'
            }
          >
            <SlideDeck
              key={activeDeck.id}
              slides={slides}
              transition={transition}
              syncUrl={true}
              onSlideChange={onSlideChange}
              onPrintModeChange={onPrintModeChange}
            />
          </div>

          {viewMode !== 'stage' && (
            <div
              className={
                viewMode === 'split'
                  ? 'xl:col-span-5 min-h-0 h-full'
                  : 'w-full h-full min-h-0'
              }
            >
              <LiveDeckCodeInspector
                deck={activeDeck}
                mdxData={activeDeckMdx}
                activeSlideIndex={activeSlideIndex}
                onOpenInCompiler={onOpenInCompiler}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
