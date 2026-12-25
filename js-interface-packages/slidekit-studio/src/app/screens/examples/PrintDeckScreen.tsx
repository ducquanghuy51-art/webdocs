import { useMemo } from 'react';
import type { TransitionName } from '../../../lib/core/transitions';
import { SlideDeck } from '../../../lib/slide/stage/shell/SlideDeck';
import { getRegisteredLiveDeckById } from '../../data/live-deck-registry';

export interface PrintDeckScreenProps {
  readonly deckId: string;
  readonly transition: TransitionName;
  readonly onPrintModeChange: (enabled: boolean) => void;
}

/** Trang in / xuất PDF toàn màn hình, mở bằng `?print=1`. */
export function PrintDeckScreen({ deckId, transition, onPrintModeChange }: PrintDeckScreenProps) {
  const activeDeck = useMemo(() => getRegisteredLiveDeckById(deckId), [deckId]);
  const slides = useMemo(() => (activeDeck ? activeDeck.createSlides() : []), [activeDeck]);
  if (!activeDeck) return null;

  return (
    <div className="min-h-screen w-full bg-zinc-200/80">
      <SlideDeck
        key={`print-${activeDeck.id}`}
        slides={slides}
        transition={transition}
        syncUrl={true}
        printMode={true}
        onPrintModeChange={onPrintModeChange}
      />
    </div>
  );
}
