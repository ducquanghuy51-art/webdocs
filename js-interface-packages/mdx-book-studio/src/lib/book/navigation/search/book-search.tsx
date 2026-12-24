// Giao diện tìm kiếm (M4 nhóm 2). Mô tả: docs/technical/search.md.
// Cả hai thành phần dùng được trong Server Component, không cần mã chạy trên trình duyệt: ô tìm kiếm là một biểu mẫu
// `GET`, web có trang tìm kiếm riêng gọi `gate.search` rồi đưa kết quả vào `BookSearchResults`.
// Đoạn trích được dựng bằng React từ các khoảng tô sáng, KHÔNG dùng HTML thô, nên chữ trong sách không chèn được mã.
import type { ReactNode } from "react";

import type { SearchOutcome, SearchResultRow, Snippet } from "../../../../schema/search.ts";
import { DEFAULT_RESULT_LIMIT, MAX_QUERY_LENGTH } from "../../../../schema/search.ts";
import { romanNumeral } from "../../stage/view/book-lesson-header.tsx";
import type { LessonHref, LinkComponent } from "../../../core/links/links.ts";

interface SearchFormProps {
  /** Địa chỉ trang tìm kiếm của web; biểu mẫu gửi `?q=...` tới đó. */
  action: string;
  /** Từ khóa vừa nhập, để điền lại vào ô. */
  query?: string;
}

export function BookSearchForm({ action, query = "" }: SearchFormProps) {
  return (
    <div data-part="search-shell">
      <form role="search" method="get" action={action} data-block="search-form">
        <input
          type="search"
          name="q"
          defaultValue={query}
          maxLength={MAX_QUERY_LENGTH}
          placeholder="Tìm trong sách"
          aria-label="Tìm trong sách"
          autoComplete="off"
        />
        <button type="submit">Tìm</button>
      </form>
    </div>
  );
}

/**
 * Địa chỉ của một kết quả: trang bài kèm chỗ dẫn tới. Khối có `id` thì `#<id>`; mục `##` thì `#mdx-section-N`
 * (cùng mã neo với mục lục); không có thì đầu bài.
 */
export function bookSearchResultHref(row: SearchResultRow, lessonHref: LessonHref): string {
  const base = lessonHref(row.lessonId);
  if (row.target.kind === "block") return `${base}#${row.target.id}`;
  if (row.target.kind === "section") return `${base}#mdx-section-${row.target.index}`;
  return base;
}

const KIND_LABEL: Record<SearchResultRow["kind"], string> = {
  title: "Tên bài",
  chapter: "Tên chương",
  heading: "Mục",
  "block-title": "",
  text: "",
  item: "",
  cell: "Bảng",
  note: "Chú thích",
  code: "Mã",
  alt: "Hình",
};

const sourceLabel = (row: SearchResultRow) => row.label ?? KIND_LABEL[row.kind];

/** Đoạn trích với chữ khớp trong thẻ `<mark>`. Các khoảng được sắp, cắt cho nằm trong chuỗi, bỏ khoảng chồng lên nhau. */
function Highlighted({ snippet }: { snippet: Snippet }) {
  const { text } = snippet;
  const ranges = [...snippet.ranges]
    .map(([start, end]) => [Math.max(0, start), Math.min(text.length, end)] as const)
    .filter(([start, end]) => end > start)
    .sort((a, b) => a[0] - b[0]);
  const parts: ReactNode[] = [];
  let cursor = 0;
  for (const [start, end] of ranges) {
    if (start < cursor) continue;
    if (start > cursor) parts.push(text.slice(cursor, start));
    parts.push(<mark key={start}>{text.slice(start, end)}</mark>);
    cursor = end;
  }
  if (cursor < text.length) parts.push(text.slice(cursor));
  return (
    <span data-part="search-snippet">
      {snippet.truncatedStart ? "… " : null}
      {parts}
      {snippet.truncatedEnd ? " …" : null}
    </span>
  );
}

interface SearchResultsProps {
  /** Câu trả lời của `gate.search`. */
  outcome: SearchOutcome;
  /** Từ khóa đã tìm, để nhắc lại trong thông báo. */
  query: string;
  /** Từ một kết quả ra địa chỉ; thường là `(row) => bookSearchResultHref(row, lessonHref)`. */
  resultHref: (row: SearchResultRow) => string;
  /** `grouped`: gộp theo bài (mặc định). `flat`: mỗi đoạn một dòng. */
  variant?: "grouped" | "flat";
  /** Số kết quả tối đa web đã xin cổng; để ghi chú khi danh sách đã đầy. */
  limit?: number;
  linkComponent?: LinkComponent;
}

function chapterText(row: SearchResultRow): string {
  if (row.part) return row.part === "front" ? "Đầu sách" : "Cuối sách";
  return `Chương ${romanNumeral(row.chapterNumber)} · ${row.chapterTitle}`;
}

export function BookSearchResults({ outcome, query, resultHref, variant = "grouped", limit = DEFAULT_RESULT_LIMIT, linkComponent }: SearchResultsProps) {
  const Link = linkComponent ?? "a";
  const message = (text: string, role?: "alert") => (
    <div data-part="search-shell">
      <section data-block="search-results" data-variant={variant} aria-label="Kết quả tìm kiếm">
        <p data-part="search-message" role={role}>
          {text}
        </p>
      </section>
    </div>
  );

  switch (outcome.status) {
    case "invalid":
      return message(outcome.message, "alert");
    case "noindex":
      return message("Sách này chưa hỗ trợ tìm kiếm.");
    case "notfound":
      return message("Không tìm thấy sách này.");
    case "error":
      return message("Chưa tìm được. Thử lại sau.", "alert");
    case "ok":
      break;
  }

  const rows = outcome.results;
  if (rows.length === 0) return message(`Không tìm thấy kết quả cho “${query}”. Thử viết không dấu hoặc bớt từ.`);

  // Chỉ đếm số hiện ra: không bao giờ nhắc tới phần bị ẩn do quyền.
  const count = rows.length >= limit ? `Hiển thị tối đa ${limit} kết quả` : `${rows.length} kết quả`;

  const hit = (row: SearchResultRow, key: string) => {
    const label = sourceLabel(row);
    return (
      <li key={key} data-part="search-hit" data-kind={row.kind}>
        <Link href={resultHref(row)}>
          {label ? <span data-part="search-source">{label}</span> : null}
          <Highlighted snippet={row.snippet} />
        </Link>
      </li>
    );
  };

  let body: ReactNode;
  if (variant === "flat") {
    body = (
      <ol data-part="search-list">
        {rows.map((row, index) => (
          <li key={index} data-part="search-item">
            <span data-part="search-where">
              {row.lessonTitle} · {chapterText(row)}
            </span>
            <ul data-part="search-hits">{hit(row, `h${index}`)}</ul>
          </li>
        ))}
      </ol>
    );
  } else {
    const groups: { row: SearchResultRow; hits: SearchResultRow[] }[] = [];
    for (const row of rows) {
      const group = groups.find((g) => g.row.lessonId === row.lessonId);
      if (group) group.hits.push(row);
      else groups.push({ row, hits: [row] });
    }
    body = (
      <ol data-part="search-list">
        {groups.map(({ row, hits }) => (
          <li key={row.lessonId} data-part="search-group">
            <h3 data-part="search-lesson">
              <Link href={resultHref({ ...row, target: { kind: "lesson" } })}>{row.lessonTitle}</Link>
            </h3>
            <p data-part="search-where">{chapterText(row)}</p>
            <ul data-part="search-hits">{hits.map((h, index) => hit(h, `h${index}`))}</ul>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <div data-part="search-shell">
      <section data-block="search-results" data-variant={variant} aria-label="Kết quả tìm kiếm">
        <p data-part="search-count">{count}</p>
        {body}
      </section>
    </div>
  );
}