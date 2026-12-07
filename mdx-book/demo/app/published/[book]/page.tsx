import type { Metadata } from "next";
import Link from "next/link";

import { BookPage } from "../../../../src/reader/book-page";
import { ReaderOptions } from "../../../../src/reader/reader-options";
import { ReaderToolbar } from "../../../../src/reader/reader-toolbar";
import { SearchForm } from "../../../../src/reader/search";
import { AccessSwitch } from "../../../components/access-switch";
import { ThemedArea } from "../../../components/theme-choice";
import { currentUser, gate, lockVariant } from "../../../lib/published";
import { publishedAssetUrl } from "../../../lib/published-url";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "mdx-books: sách đã đăng" };

export default async function PublishedBookPage({ params }: { params: Promise<{ book: string }> }) {
  const { book: param } = await params;
  const id = decodeURIComponent(param);
  const user = await currentUser();
  const catalog = await gate().catalog(id, user);
  const base = `/published/${encodeURIComponent(id)}`;

  return (
    <ThemedArea book={catalog.status === "ok" ? catalog.book : undefined}>
      <main>
        <p data-part="links">
          <Link href="/">← Chọn sách</Link>
        </p>
        <AccessSwitch user={user} variant={await lockVariant()} next={base} />
        {catalog.status === "notfound" ? <p>Không có sách đã đăng này.</p> : null}
        {catalog.status === "error" ? <p>Không đọc được sách đã đăng (lỗi nội bộ).</p> : null}
        {catalog.status === "ok" ? (
          <>
            <p data-part="published-note">Bản đã đăng <strong>{catalog.revision}</strong>.</p>
            <ReaderToolbar>
              <ReaderOptions />
            </ReaderToolbar>
            <SearchForm action={`${base}/search`} />
            <BookPage
              book={catalog.book}
              lessonHref={(lessonId) => `${base}/${encodeURIComponent(lessonId)}`}
              assetUrl={publishedAssetUrl(id)}
              locked={new Set(catalog.locked)}
            />
          </>
        ) : null}
      </main>
    </ThemedArea>
  );
}