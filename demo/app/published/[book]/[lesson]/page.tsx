import Link from "next/link";

import { BookToc } from "../../../../../src/reader/book-toc";
import { LessonNav } from "../../../../../src/reader/lesson-nav";
import { LessonView } from "../../../../../src/reader/lesson-view";
import { LockedLesson } from "../../../../../src/reader/locked-lesson";
import { LessonDone } from "../../../../../src/reader/progress";
import { ReaderOptions } from "../../../../../src/reader/reader-options";
import { ReaderToolbar } from "../../../../../src/reader/reader-toolbar";
import { SearchForm } from "../../../../../src/reader/search";
import { AccessSwitch } from "../../../../components/access-switch";
import { PublishedPreview } from "../../../../components/published-preview";
import { ThemedArea } from "../../../../components/theme-choice";
import { currentUser, gate, lockVariant } from "../../../../lib/published";
import { publishedAssetUrl } from "../../../../lib/published-url";
import { publishedMediaUrl, publishedSimulationUrl } from "../../../../lib/simulation-url";

export const dynamic = "force-dynamic";

export default async function PublishedLessonPage({
  params,
}: {
  params: Promise<{ book: string; lesson: string }>;
}) {
  const { book: bookParam, lesson: lessonParam } = await params;
  const id = decodeURIComponent(bookParam);
  const lessonId = decodeURIComponent(lessonParam);
  const user = await currentUser();
  const [catalog, result] = await Promise.all([gate().catalog(id, user), gate().lesson(id, lessonId, user)]);
  const base = `/published/${encodeURIComponent(id)}`;
  const here = `${base}/${encodeURIComponent(lessonId)}`;
  const lessonHref = (target: string) => `${base}/${encodeURIComponent(target)}`;
  const locked = new Set(catalog.status === "ok" ? catalog.locked : []);

  return (
    <ThemedArea book={catalog.status === "ok" ? catalog.book : undefined}>
      <main>
        <p data-part="links">
          <Link href={base}>← Trang sách</Link>
        </p>
        <AccessSwitch user={user} variant={await lockVariant()} next={here} />
        {catalog.status !== "ok" || result.status === "notfound" ? <p>Không tìm thấy bài này trong sách đã đăng.</p> : null}
        {catalog.status === "ok" && result.status === "error" ? (
          <p>Không kiểm tra được quyền đọc bài này. Thử lại sau.</p>
        ) : null}
        {catalog.status === "ok" && result.status !== "notfound" ? <SearchForm action={`${base}/search`} /> : null}
        {catalog.status === "ok" && result.status === "locked" ? (
          <>
            <ReaderToolbar>
              <BookToc book={catalog.book} lessonHref={lessonHref} bookHref={base} locked={locked} />
              <ReaderOptions />
            </ReaderToolbar>
            <LockedLesson page={result.page} variant={await lockVariant()} bookHref={base}>
              <button type="button" disabled>
                Mua sách (nút do web bán sách đưa vào)
              </button>
            </LockedLesson>
          </>
        ) : null}
        {catalog.status === "ok" && result.status === "ok" ? (
          <PublishedPreview book={id}>
            <ReaderToolbar>
              <BookToc book={catalog.book} lesson={result.lesson} lessonHref={lessonHref} bookHref={base} locked={locked} />
              <ReaderOptions />
            </ReaderToolbar>
            <LessonView
              lesson={result.lesson}
              lessonHref={lessonHref}
              assetUrl={publishedAssetUrl(id)}
              simulationUrl={publishedSimulationUrl(id)}
              mediaUrl={publishedMediaUrl(id)}
            />
            {result.lesson.part ? null : <LessonDone bookId={id} lessonId={result.lesson.id} />}
            <LessonNav book={catalog.book} lessonId={result.lesson.id} lessonHref={lessonHref} bookHref={base} />
          </PublishedPreview>
        ) : null}
      </main>
    </ThemedArea>
  );
}