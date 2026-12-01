import type { Metadata } from "next";

import { AutoRefresh } from "../../../components/auto-refresh";
import { DemoBookPage } from "../../../components/demo-book-page";
import { ErrorBox } from "../../../components/error-box";
import { ThemedArea } from "../../../components/theme-choice";
import { findBook, loadLibrary } from "../../../lib/books";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "mdx-books: trang sách" };

/** Trang sách, nằm trong khung để xem ở nhiều cỡ. */
export default async function BookFramePage({ params }: { params: Promise<{ book: string }> }) {
  const { book } = await params;
  const { version, entries } = loadLibrary();
  const entry = findBook(entries, book);
  const bookPath = encodeURIComponent(decodeURIComponent(book));

  return (
    <ThemedArea>
      <main>
        <AutoRefresh version={version} />
        {!entry ? <p>Không có cuốn sách này trong thư mục sách.</p> : null}
        {entry && !entry.ok ? <ErrorBox problem={entry.problem} /> : null}
        {entry?.ok ? <DemoBookPage book={entry.compiled.book} bookPath={bookPath} /> : null}
      </main>
    </ThemedArea>
  );
}
