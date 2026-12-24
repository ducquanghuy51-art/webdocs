import {
  LIVE_DECK_EXAMPLES,
  getLiveDeckById,
  getLiveDeckMdxData,
  type DeckMdxBundle,
  type LiveDeckExample,
  type LiveDeckSlideInfo,
} from './live-decks';

export type StemDeckId = string;
export type DemoDeckSlideInfo = LiveDeckSlideInfo;

export interface StemDeckDefinition extends LiveDeckExample {
  getSlideMdxBlocks?: () => string[];
  getComputeCode?: (slideIndex: number, scope: 'slide' | 'full') => string;
  getInterfaceCode?: (slideIndex: number, scope: 'slide' | 'full') => string;
}

export const STEM_DEMO_DECKS: StemDeckDefinition[] = LIVE_DECK_EXAMPLES;

export function getStemDeckById(id: StemDeckId): StemDeckDefinition | undefined {
  return getLiveDeckById(id);
}

export type { DeckMdxBundle };

export function getDeckMdxData(
  deck: StemDeckDefinition,
  transition?: string,
): DeckMdxBundle {
  return getLiveDeckMdxData(deck, transition);
}
