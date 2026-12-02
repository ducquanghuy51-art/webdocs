import type { Metadata } from "next";
import Link from "next/link";

import { BookPage } from "../../../../src/reader/book-page";
import { ReaderOptions } from "../../../../src/reader/reader-options";
import { ReaderToolbar } from "../../../../src/reader/reader-toolbar";
import { ThemedArea } from "../../../components/theme-choice";
import { openPublished, readBookDocument } from "../../../lib/published";
import { publishedAssetUrl } from "../../../lib/published-url";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "mdx-books: sách đã đăng" };

export default async function PublishedBookPage({ params }: { params: Promise<{ book: string }> }) {
  const { book: param } = await params;
  const id = decodeURIComponent(param);
  const entry = await openPublished(id);
  const base = `/published/${encodeURIComponent(id)}`;

  return (
    <ThemedArea>
      <main>
        <p data-part="links">
          <Link href="/">← Chọn sách</Link>
        </p>
        {!entry.ok ? <p>Không mở được sách đã đăng: {entry.problem}</p> : null}
        {entry.ok ? (
          <>
            <p data-part="published-note">
              Bản đã đăng <strong>{entry.book.revision}</strong>
              {entry.book.manifest.label ? ` (nhãn ${entry.book.manifest.label})` : ""}, đăng lúc{" "}
              {entry.book.manifest.publishedAt}.
            </p>
            <ReaderToolbar>
              <ReaderOptions />
            </ReaderToolbar>
            <BookPage
              book={readBookDocument(entry.book)}
              lessonHref={(lessonId) => `${base}/${encodeURIComponent(lessonId)}`}
              assetUrl={publishedAssetUrl(id)}
            />
          </>
        ) : null}
      </main>
    </ThemedArea>
  );
}