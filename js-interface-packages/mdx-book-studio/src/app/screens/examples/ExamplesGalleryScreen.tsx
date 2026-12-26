import { CANONICAL_THEME_SWATCHES, StudioExamplesGallery, StudioStateView } from "@webdocs/studio-shell";
import { navigateHash } from "../../state/studio-route";
import type { StudioState } from "../../state/use-studio-state";

export function ExamplesGalleryScreen({ studio }: { studio: StudioState }) {
  const { entries, error, loading } = studio;
  if (loading) return <StudioStateView kind="loading" title="Đang tải thư viện sách" />;
  if (error && entries.length === 0) return <StudioStateView kind="error" title={error} />;
  return (
    <>
      {error ? <p data-part="error">{error}</p> : null}
      <StudioExamplesGallery
        subtitle="Bài giảng hoàn chỉnh kèm mã nguồn — nhấn vào thẻ để mở bản xem trực tiếp."
        items={entries.map((item) => {
          const book = item.book;
          const theme = CANONICAL_THEME_SWATCHES.find((swatch) => swatch.id === (book?.theme ?? "editorial"));
          const chapterCount = book?.chapters?.length ?? 0;
          const lessonCount = book?.chapters?.reduce((sum, chapter) => sum + chapter.lessons.length, 0) ?? 0;
          return {
            id: item.folder,
            title: book?.title ?? item.folder,
            description: book?.subtitle ?? `Thư mục: ${item.folder}`,
            mediumLabel: "Sách",
            themeBadge: theme?.id,
            metaLabel: `${chapterCount} chương · ${lessonCount} bài`,
            category: theme?.label,
            tags: [item.folder],
            problem: item.ok ? undefined : (item.problem?.message ?? "Không mở được cuốn này"),
            onSelect: () => navigateHash(`#/books/${encodeURIComponent(item.folder)}`),
          };
        })}
      />
    </>
  );
}
