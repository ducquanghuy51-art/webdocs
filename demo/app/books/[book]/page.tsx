import Link from "next/link";

import { AutoRefresh } from "../../../components/auto-refresh";
import { ErrorBox } from "../../../components/error-box";
import { findBook, loadLibrary } from "../../../lib/books";

export const dynamic = "force-dynamic";

export default async function BookPage({ params }: { params: Promise<{ book: string }> }) {
  const { book } = await params;
  const { version, entries } = loadLibrary();
  const entry = findBook(entries, book);

  return (
    <main>
      <AutoRefresh version={version} />
      <p>
        <Link href="/">← Chọn sách</Link>
      </p>
      {!entry ? <p>Không có cuốn sách này trong thư mục sách.</p> : null}
      {entry && !entry.ok ? <ErrorBox problem={entry.problem} /> : null}
      {entry?.ok ? (
        <>
          <h1>{entry.compiled.book.title}</h1>
          {entry.compiled.warnings.map((warning) => (
            <p key={warning} data-part="warning">
              Cảnh báo: {warning}
            </p>
          ))}
          {entry.compiled.book.chapters.map((chapter) => (
            <section key={chapter.id}>
              <h2>
                Chương {chapter.number}. {chapter.title}
              </h2>
              <ol>
                {chapter.lessons.map((lesson) => (
                  <li key={lesson.id}>
                    <Link href={`/books/${encodeURIComponent(entry.folder)}/${lesson.id}`}>
                      {lesson.title}
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </>
      ) : null}
    </main>
  );
}
