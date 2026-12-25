import {StudioExamplesGallery} from '@webdocs/studio-shell';
import type {StudioApp} from '../studio/useStudioApp';

export function ExamplesGalleryScreen({app}: {app: StudioApp}) {
  const {visibleCount, setVisibleCount, canonicalTheme, filteredItems, handleSelectItem} = app;

  return (
    <StudioExamplesGallery
      title="Examples"
      subtitle="Video bài giảng và minh họa hoàn chỉnh — nhấn vào thẻ để mở Live Preview."
      maxVisible={visibleCount}
      onLoadMore={() => setVisibleCount((prev) => prev + 24)}
      items={filteredItems.map((it) => ({
        id: it.id,
        title: it.name,
        description: it.summary,
        mediumLabel: 'Video',
        themeBadge: canonicalTheme.toUpperCase(),
        metaLabel: `${Math.round(it.durationInFrames / it.fps)}s · ${it.fps}fps`,
        category: it.subgroupLabel,
        tags: it.compatibleCommands.slice(0, 3),
        actionLabel: 'Mở xem →',
        onSelect: () => handleSelectItem(it),
      }))}
    />
  );
}
