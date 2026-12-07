import type { Metadata } from "next";

import { BookPage } from "../../../../src/reader/book-page";
import { ReaderOptions } from "../../../../src/reader/reader-options";
import { ReaderToolbar } from "../../../../src/reader/reader-toolbar";
import { AutoRefresh } from "../../../components/auto-refresh";
import { ErrorBox } from "../../../components/error-box";
import { TrialArea } from "../../../components/theme-choice";
import { demoAssetUrl } from "../../../lib/asset-url";
import { findBook, loadLibrary } from "../../../lib/books";
import { requestedDesign } from "../../../lib/design-server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "mdx-books: trang sách" };

/** Trang sách, nằm trong khung để xem ở nhiều cỡ. */
export default async function BookFramePage({ params }: { params: Promise<{ book: string }> }) {
  const { book } = await params;
  const { version, entries } = loadLibrary();
  const entry = findBook(entries, book);
  const bookPath = encodeURIComponent(decodeURIComponent(book));

  return (
    <TrialArea book={entry?.ok ? entry.compiled.book : undefined} initialDesign={await requestedDesign()}>
      <main>
        <AutoRefresh version={version} />
        {!entry ? <p>Không có cuốn sách này trong thư mục sách.</p> : null}
        {entry && !entry.ok ? <ErrorBox problem={entry.problem} /> : null}
        {entry?.ok ? (
          <>
            <ReaderToolbar>
              <ReaderOptions />
            </ReaderToolbar>
            <BookPage
              book={entry.compiled.book}
              lessonHref={(id) => `/frame/${bookPath}/${encodeURIComponent(id)}`}
              assetUrl={demoAssetUrl(bookPath)}
            />
          </>
        ) : null}
      </main>
    </TrialArea>
  );
}
