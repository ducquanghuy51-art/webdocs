import type { Metadata } from "next";
import Link from "next/link";

import { ReaderOptions } from "../../../../../src/reader/reader-options";
import { ReaderToolbar } from "../../../../../src/reader/reader-toolbar";
import { SearchForm, SearchResults, searchResultHref } from "../../../../../src/reader/search";
import { AccessSwitch } from "../../../../components/access-switch";
import { ThemedArea } from "../../../../components/theme-choice";
import { currentUser, gate, lockVariant, searchVariant } from "../../../../lib/published";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "mdx-books: tìm trong sách" };

/** Trang tìm kiếm do máy chủ dựng: biểu mẫu GET, gọi cổng đọc, vẽ kết quả; chạy cả khi tắt JavaScript. */
export default async function PublishedSearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ book: string }>;
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const { book: param } = await params;
  const id = decodeURIComponent(param);
  const raw = (await searchParams).q;
  const query = typeof raw === "string" ? raw : "";
  const user = await currentUser();
  const base = `/published/${encodeURIComponent(id)}`;
  const [catalog, outcome] = await Promise.all([gate().catalog(id, user), query ? gate().search(id, query, user) : undefined]);

  return (
    <ThemedArea book={catalog.status === "ok" ? catalog.book : undefined}>
      <main>
        <p data-part="links">
          <Link href={base}>← Trang sách</Link>
        </p>
        <AccessSwitch
          user={user}
          variant={await lockVariant()}
          searchVariant={await searchVariant()}
          next={`${base}/search${query ? `?q=${encodeURIComponent(query)}` : ""}`}
        />
        <ReaderToolbar>
          <ReaderOptions />
        </ReaderToolbar>
        <SearchForm action={`${base}/search`} query={query} />
        {outcome ? (
          <SearchResults
            outcome={outcome}
            query={query}
            variant={await searchVariant()}
            resultHref={(row) => searchResultHref(row, (lessonId) => `${base}/${encodeURIComponent(lessonId)}`)}
          />
        ) : null}
      </main>
    </ThemedArea>
  );
}