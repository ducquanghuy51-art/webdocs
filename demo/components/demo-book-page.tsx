"use client";

import type { BookDocument } from "../../src/core/document";
import { BookPage } from "../../src/reader/book-page";
import { ReaderOptions } from "../../src/reader/reader-options";
import { ReaderToolbar } from "../../src/reader/reader-toolbar";
import { demoAssetUrl } from "../lib/asset-url";
import { useBookPageStyle } from "./theme-choice";

/** Trang sách của web xem trước, theo phương án đang chọn để so. */
export function DemoBookPage({ book, bookPath }: { book: BookDocument; bookPath: string }) {
  const [layout] = useBookPageStyle();
  return (
    <>
      <ReaderToolbar>
        <ReaderOptions />
      </ReaderToolbar>
      <BookPage
        book={book}
        lessonHref={(id) => `/frame/${bookPath}/${encodeURIComponent(id)}`}
        assetUrl={demoAssetUrl(bookPath)}
        layout={layout}
      />
    </>
  );
}
