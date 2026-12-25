import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Layers } from 'lucide-react';
import {
  LIVE_DECK_SUBJECT_LABELS,
  type LiveDeckExample,
  type LiveDeckSubject,
} from '../data/live-decks';

export interface DeckSelectorProps {
  decks: LiveDeckExample[];
  activeDeck: LiveDeckExample;
  onSelectDeck: (deckId: string) => void;
}

const SUBJECT_ORDER: LiveDeckSubject[] = ['math', 'physics', 'chemistry', 'cs', 'general'];

export function DeckSelector({ decks, activeDeck, onSelectDeck }: DeckSelectorProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const groupedDecks = useMemo(() => {
    const groups: Array<{ subject: LiveDeckSubject; label: string; items: LiveDeckExample[] }> = [];
    for (const subject of SUBJECT_ORDER) {
      const items = decks.filter((d) => d.subject === subject);
      if (items.length > 0) {
        groups.push({
          subject,
          label: LIVE_DECK_SUBJECT_LABELS[subject],
          items,
        });
      }
    }
    return groups;
  }, [decks]);

  return (
    <div ref={containerRef} className="relative min-w-0">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Chọn bộ Live Deck Demo"
        onClick={() => setOpen((prev) => !prev)}
        className="h-9 px-3 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-50 transition-colors flex items-center gap-2.5 max-w-full shadow-2xs"
      >
        <Layers className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
        <span className="text-[12.5px] font-semibold text-zinc-900 truncate max-w-[180px] sm:max-w-[260px]">
          {activeDeck.shortLabel}
        </span>
        <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-600 font-mono text-[10.5px] tabular-nums shrink-0">
          {activeDeck.slideCount} slide
        </span>
        <div className="hidden md:flex items-center gap-1 shrink-0">
          {activeDeck.packagesUsed.slice(0, 3).map((pkg) => (
            <span
              key={pkg}
              className="px-1.5 py-0.5 rounded bg-emerald-50 border border-emerald-200/80 text-emerald-700 font-mono text-[10px]"
            >
              {pkg}
            </span>
          ))}
        </div>
        <ChevronDown
          className={`w-3.5 h-3.5 text-zinc-400 shrink-0 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Danh sách bộ slide mẫu"
          className="absolute left-0 top-full mt-1.5 w-[340px] sm:w-[400px] max-h-[420px] overflow-y-auto rounded-xl bg-white border border-zinc-200 shadow-[0_20px_48px_-12px_rgba(9,9,11,0.22)] z-50 p-2 space-y-2"
        >
          {groupedDecks.map((group) => (
            <div key={group.subject} className="space-y-1">
              <div className="px-2 py-1 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-zinc-400">
                {group.label}
              </div>
              {group.items.map((deck) => {
                const selected = deck.id === activeDeck.id;
                return (
                  <button
                    key={deck.id}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => {
                      onSelectDeck(deck.id);
                      setOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-2 rounded-lg transition-colors flex items-start justify-between gap-2 ${
                      selected
                        ? 'bg-zinc-900 text-white'
                        : 'hover:bg-zinc-100 text-zinc-900'
                    }`}
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[13px] font-semibold truncate">
                          {deck.title}
                        </span>
                        <span
                          className={`font-mono text-[10.5px] px-1.5 py-0.5 rounded tabular-nums shrink-0 ${
                            selected
                              ? 'bg-white/15 text-zinc-200'
                              : 'bg-zinc-100 text-zinc-600'
                          }`}
                        >
                          {deck.slideCount} slide
                        </span>
                      </div>
                      <p
                        className={`text-[11.5px] line-clamp-1 ${
                          selected ? 'text-zinc-300' : 'text-zinc-500'
                        }`}
                      >
                        {deck.summary}
                      </p>
                      <div className="flex flex-wrap items-center gap-1 pt-0.5">
                        {deck.packagesUsed.map((pkg) => (
                          <span
                            key={pkg}
                            className={`px-1.5 py-0.5 rounded font-mono text-[10px] ${
                              selected
                                ? 'bg-emerald-500/20 text-emerald-200'
                                : 'bg-emerald-50 border border-emerald-200/70 text-emerald-700'
                            }`}
                          >
                            {pkg}
                          </span>
                        ))}
                      </div>
                    </div>
                    {selected && <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
