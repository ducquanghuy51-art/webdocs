// Trang mục lục riêng: phương án 2 của M2 nhóm 1, hiện trong cùng khung với bài.
import { BookToc } from "../../../../src/reader/book-toc";
import { AutoRefresh } from "../../../components/auto-refresh";
import { ErrorBox } from "../../../components/error-box";
import { ThemedArea } from "../../../components/theme-choice";
import { findBook, loadLibrary } from "../../../lib/books";

export const dynamic = "force-dynamic";

export default async function BookContentsPage({
  params,
  searchParams,
}: {
  params: Promise<{ book: string }>;
  searchParams: Promise<{ lesson?: string }>;
}) {
  const { book } = await params;
  const { lesson: lessonId } = await searchParams;
  const { version, entries } = loadLibrary();
  const entry = findBook(entries, book);
  const lesson = entry?.ok ? entry.compiled.lessons.find((item) => item.id === lessonId) : undefined;
  const bookPath = encodeURIComponent(decodeURIComponent(book));
  const lessonHref = (id: string) => `/frame/${bookPath}/${encodeURIComponent(id)}`;

  return (
    <ThemedArea>
      <main>
        <AutoRefresh version={version} />
        {entry && !entry.ok ? <ErrorBox problem={entry.problem} /> : null}
        {entry?.ok ? (
          <BookToc book={entry.compiled.book} lesson={lesson} lessonHref={lessonHref} collapsible={false} />
        ) : null}
        {!entry ? <p>Không tìm thấy cuốn sách này.</p> : null}
      </main>
    </ThemedArea>
  );
}
