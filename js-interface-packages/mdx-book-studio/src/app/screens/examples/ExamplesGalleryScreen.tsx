import { StudioExamplesGallery } from "@webdocs/studio-shell";
import { navigateHash } from "../../state/studio-route";
import type { StudioState } from "../../state/use-studio-state";

export function ExamplesGalleryScreen({ studio }: { studio: StudioState }) {
  const { entries, error } = studio;
  return (
    <>
      {error ? <p data-part="error">{error}</p> : null}
      <StudioExamplesGallery
        title="Examples"
        subtitle="Thư viện sách mẫu gốc — nhấn vào thẻ để mở đọc trọn vẹn nội dung và giao diện ruột."
        items={entries.map((item) => {
          const b = item.book;
          const rawTheme = (b?.theme ?? "editorial") as string;
          const canonicalThemeBadge = (rawTheme === "classic" ? "editorial" : rawTheme === "notebook" ? "blueprint" : rawTheme).toUpperCase();
          const chapterCount = b?.chapters?.length ?? 0;
          const lessonCount = b?.chapters?.reduce((acc, ch) => acc + ch.lessons.length, 0) ?? 0;
          return {
            id: item.folder,
            title: b?.title ?? item.folder,
            description: b?.subtitle ?? `Thư mục: ${item.folder}`,
            mediumLabel: "Book",
            themeBadge: canonicalThemeBadge,
            metaLabel: `${chapterCount} chương · ${lessonCount} bài`,
            category: canonicalThemeBadge,
            tags: [item.folder],
            actionLabel: item.ok ? "Mở đọc →" : item.problem?.message ?? "Lỗi",
            onSelect: () => navigateHash(`#/books/${encodeURIComponent(item.folder)}`),
          };
        })}
      />
    </>
  );
}
