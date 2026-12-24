// Màn hình khóa (M3 nhóm 4): hiện khi người đọc chưa có quyền đọc bài. Không có một chữ nào của nội dung bài;
// "khung mờ" chỉ là các vạch vẽ bằng CSS. Thư viện không biết giá: web chèn nút mua vào `children`.
import type { ReactNode } from "react";

import type { LessonDocument } from "../../../../schema/document.ts";
import { BookLessonHeader } from "./book-lesson-header.tsx";
import type { LinkComponent } from "../../../core/links/links.ts";

/** Chỉ thông tin công khai của bài (tên bài, chương); khớp `LockedPage` của cổng đọc ở máy chủ. */
export interface LockedLessonPage {
  id: string;
  title: string;
  chapterNumber: number;
  chapterTitle: string;
  part?: "front" | "back";
}

interface BookLockedLessonProps {
  page: LockedLessonPage;
  /** `card`: thẻ giữa trang (tạm dùng). `blurred`: khung mờ có thẻ nổi lên. */
  variant?: "card" | "blurred";
  /** Nút mua, giá, đường đăng nhập... do web bán sách đưa vào. */
  children?: ReactNode;
  /** Địa chỉ trang sách, để quay về mục lục. */
  bookHref?: string;
  linkComponent?: LinkComponent;
}

const PLACEHOLDER_LINES = 7;

export function BookLockedLesson({ page, variant = "card", children, bookHref, linkComponent }: BookLockedLessonProps) {
  const Link = linkComponent ?? "a";
  // Dựng phần đầu trang từ thông tin công khai; `blocks` rỗng nên không thể lộ nội dung.
  const header: LessonDocument = {
    formatVersion: 0,
    bookId: "",
    ...(page.part ? { part: page.part } : {}),
    chapterId: "",
    chapterNumber: page.chapterNumber,
    chapterTitle: page.chapterTitle,
    lessonIndex: 2,
    id: page.id,
    title: page.title,
    blocks: [],
  };
  return (
    <div data-part="shell">
      <article data-part="lesson" data-locked="true" data-variant={variant}>
        <BookLessonHeader lesson={header} />
        {variant === "blurred" ? (
          <div data-part="lock-placeholder" aria-hidden="true">
            {Array.from({ length: PLACEHOLDER_LINES }, (_, index) => (
              <span key={index} data-part="lock-line" />
            ))}
          </div>
        ) : null}
        <section data-part="lock-card" aria-label="Bài chưa mở khóa">
          <p data-part="lock-title">Bài này thuộc phần trả phí</p>
          <p data-part="lock-text">Mở khóa sách để đọc bài này và các bài còn lại.</p>
          {children ? <div data-part="lock-action">{children}</div> : null}
          {bookHref !== undefined ? (
            <Link href={bookHref} data-part="lock-back">
              Về trang sách
            </Link>
          ) : null}
        </section>
      </article>
    </div>
  );
}