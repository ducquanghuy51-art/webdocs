import { useMemo } from 'react';
import { StudioExampleDetailView } from '@webdocs/studio-shell';
import type { TransitionName } from '../../../lib/core/transitions';
import { SlideDeck } from '../../../lib/slide/stage/shell/SlideDeck';
import { LIVE_DECK_INDEX } from '../../data/live-deck-index';
import { getRegisteredLiveDeckById } from '../../data/live-deck-registry';
import { getLiveDeckMdxData } from '../../data/live-decks';

export interface ExampleDetailScreenProps {
  readonly deckId: string;
  readonly activeSlide: number;
  readonly transition: TransitionName;
  readonly onBack: () => void;
  readonly onSelectDeck: (deckId: string) => void;
  readonly onSlideChange: (slideIndex: number) => void;
  readonly onPrintModeChange: (enabled: boolean) => void;
}

export function ExampleDetailScreen({
  deckId,
  activeSlide,
  transition,
  onBack,
  onSelectDeck,
  onSlideChange,
  onPrintModeChange,
}: ExampleDetailScreenProps) {
  const activeDeck = useMemo(() => getRegisteredLiveDeckById(deckId), [deckId]);
  const slides = useMemo(() => (activeDeck ? activeDeck.createSlides() : []), [activeDeck]);
  const activeDeckMdx = useMemo(
    () => (activeDeck ? getLiveDeckMdxData(activeDeck, transition) : undefined),
    [activeDeck, transition],
  );
  if (!activeDeck || !activeDeckMdx) return null;

  const deckIdx = LIVE_DECK_INDEX.findIndex((d) => d.id === activeDeck.id);
  const hasPrevDeck = deckIdx > 0;
  const hasNextDeck = deckIdx >= 0 && deckIdx < LIVE_DECK_INDEX.length - 1;
  const runtimeJson = (() => {
    try {
      return JSON.stringify(activeDeck.getRuntimeOutput(activeSlide), null, 2);
    } catch (err) {
      return JSON.stringify({ error: String(err) }, null, 2);
    }
  })();
  return (
    <div style={{ height: 'calc(100vh - 114px)', minHeight: 460 }}>
      <StudioExampleDetailView
        title={activeDeck.title}
        backLabel="← Quay lại Gallery"
        onBack={onBack}
        badges={activeDeck.packagesUsed}
        metaText={`${activeDeck.slideCount} slide`}
        hasPrev={hasPrevDeck}
        hasNext={hasNextDeck}
        onPrev={() => {
          if (hasPrevDeck) onSelectDeck(LIVE_DECK_INDEX[deckIdx - 1].id);
        }}
        onNext={() => {
          if (hasNextDeck) onSelectDeck(LIVE_DECK_INDEX[deckIdx + 1].id);
        }}
        codeSources={{
          compute: activeDeck.sources.computeTs,
          interface: activeDeck.sources.interfaceTsx,
          mdx: activeDeckMdx.fullDocument,
          runtime: runtimeJson,
        }}
        codeFilenameMap={{
          compute: `${activeDeck.id}.compute.ts`,
          interface: `${activeDeck.id}.interface.tsx`,
          mdx: `${activeDeck.id}.deck.mdx`,
          runtime: `${activeDeck.id}.output.json`,
        }}
        stageFooter={
          <>
            <span className="ws-mono">
              {activeDeck.subjectLabel} · Slide {activeSlide + 1}/{activeDeck.slideCount}
            </span>
            <button
              type="button"
              onClick={() => onPrintModeChange(true)}
              className="ws-btn ws-btn-outline"
              style={{ height: 26, padding: '0 10px', fontSize: 11.5 }}
            >
              In / Xuất PDF
            </button>
          </>
        }
      >
        <div className="w-full h-full min-h-[380px] rounded-lg overflow-hidden bg-zinc-950">
          <SlideDeck
            key={activeDeck.id}
            slides={slides}
            transition={transition}
            syncUrl={true}
            onSlideChange={onSlideChange}
            onPrintModeChange={onPrintModeChange}
          />
        </div>
      </StudioExampleDetailView>
    </div>
  );
}
