import { StudioExamplesGallery } from '@webdocs/studio-shell';
import { LIVE_DECK_INDEX } from '../../data/live-deck-index';

export function ExamplesGalleryScreen({ onOpenDeck }: { readonly onOpenDeck: (deckId: string) => void }) {
  return (
    <StudioExamplesGallery
      subtitle="Bộ slide bài giảng tương tác kèm mã nguồn js-compute, js-interface và MDX."
      items={LIVE_DECK_INDEX.map((deck) => ({
        id: deck.id,
        title: deck.title,
        description: deck.summary,
        mediumLabel: 'Bài trình chiếu',
        metaLabel: `${deck.slideCount} slide`,
        category: deck.subjectLabel.split('·')[0]?.trim() || 'Khác',
        tags: deck.packagesUsed,
        onSelect: () => onOpenDeck(deck.id),
      }))}
    />
  );
}
