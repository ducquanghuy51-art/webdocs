import { StudioExamplesGallery, type CanonicalShellThemeId } from '@webdocs/studio-shell';
import { LIVE_DECK_INDEX } from '../../data/live-deck-index';

export interface ExamplesGalleryScreenProps {
  readonly activeThemeId: CanonicalShellThemeId;
  readonly onOpenDeck: (deckId: string) => void;
}

export function ExamplesGalleryScreen({ activeThemeId, onOpenDeck }: ExamplesGalleryScreenProps) {
  return (
    <StudioExamplesGallery
      title="Examples"
      subtitle="Bộ slide bài giảng tương tác kèm mã nguồn js-compute, js-interface và MDX."
      items={LIVE_DECK_INDEX.map((deck) => ({
        id: deck.id,
        title: deck.title,
        description: deck.summary,
        mediumLabel: 'Live Deck',
        themeBadge: activeThemeId.toUpperCase(),
        metaLabel: `${deck.slideCount} slide`,
        category: deck.subjectLabel.split('·')[0]?.trim() || 'Khác',
        tags: deck.packagesUsed,
        actionLabel: 'Mở Deck →',
        onSelect: () => onOpenDeck(deck.id),
      }))}
    />
  );
}
