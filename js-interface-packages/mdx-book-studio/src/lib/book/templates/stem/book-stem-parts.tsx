"use client";

// Phần dùng chung của sáu template chuyên ngành: chỗ đứng của hình theo bề rộng cột, danh sách cặp
// nhãn–giá trị và bảng số liệu. Màu và khoảng cách lấy từ theme.
import type { DataTableData, FactItem } from "@webdocs/domain-visuals/contracts";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { BookText } from "../shared/book-template-text.tsx";

const ROOT = '[data-block="book-section"]';

const CSS = `
/* Hình có bề rộng tối thiểu lớn hơn cột (bảng nhiều mốc trên điện thoại) thì cuộn ngang, không thu chữ. */
${ROOT} [data-part="stem-figure"] { width: 100%; min-width: 0; overflow-x: auto; break-inside: avoid; }
/* Công thức trong đoạn dẫn không bị ngắt giữa chừng: cả công thức xuống dòng cùng nhau. */
${ROOT} [data-part="stem-note"] .katex { white-space: nowrap; }
/* Giấy không cuộn được, và khổ giấy có thể hẹp hơn lúc đo: hình thu lại, không bị cắt. */
@media print { ${ROOT} [data-part="stem-figure"] svg[viewBox] { max-width: 100%; height: auto; } }
${ROOT} [data-part="stem-figure"] > * { margin-inline: auto; }
${ROOT} [data-part="stem-facts"] { display: flex; flex-direction: column; gap: var(--theme-space-8); margin: 0; padding: 0; list-style: none; }
${ROOT} [data-part="stem-facts"] li { margin: 0; break-inside: avoid; }
${ROOT} [data-part="stem-term"] { color: var(--theme-text-secondary); }
${ROOT} [data-part="stem-value"] { font-variant-numeric: tabular-nums; }
${ROOT} [data-part="stem-scroll"] { overflow-x: auto; }
${ROOT} [data-part="stem-table"] { width: 100%; margin: 0; border-collapse: collapse; font-variant-numeric: tabular-nums; line-height: 1.5; }
${ROOT} [data-part="stem-table"] :is(th, td) {
  padding: var(--theme-space-4) var(--theme-space-8);
  border: 0;
  border-bottom: 1px var(--theme-border-style) var(--theme-border);
  background: none;
  white-space: nowrap;
}
${ROOT} [data-part="stem-table"] th { border-bottom-color: var(--theme-border-strong); font-weight: 700; }
`;

export const BookStemStyles = () => (
  <style href="mdx-books-template-stem" precedence="mdx-books">
    {CSS}
  </style>
);

/**
 * Hình vẽ lại theo bề rộng thật của cột nên chữ trong hình giữ nguyên cỡ, không co theo khung.
 * Trước khi đo được (dựng ở máy chủ) thì dùng bề rộng lớn nhất.
 */
export function BookStemFigure({ max, children }: { max: number; children: (width: number) => ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(max);
  const [scrolls, setScrolls] = useState(false);

  useEffect(() => {
    const element = host.current;
    if (!element || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => {
      const next = Math.min(max, Math.floor(entry.contentRect.width));
      if (next > 0) setWidth(next);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [max]);

  useEffect(() => {
    const element = host.current;
    if (element) setScrolls(element.scrollWidth > element.clientWidth + 1);
  }, [width]);

  return (
    // Cho phép đưa tiêu điểm vào để cuộn bằng bàn phím.
    <div ref={host} data-part="stem-figure" tabIndex={scrolls ? 0 : undefined}>
      {children(width)}
    </div>
  );
}

/** Danh sách "nhãn: giá trị đơn vị"; mục viết gọn là một câu. */
export function BookStemFacts({ items }: { items: readonly (string | FactItem)[] }) {
  return (
    <ul data-part="stem-facts">
      {items.map((item, index) => (
        <li key={index}>
          {typeof item === "string" ? (
            <BookText text={item} />
          ) : (
            <>
              <span data-part="stem-term">
                <BookText text={item.label} />:{" "}
              </span>
              <strong data-part="stem-value">
                <BookText text={item.unit ? `${item.value} ${item.unit}` : item.value} />
              </strong>
              {item.detail ? (
                <>
                  {" · "}
                  <BookText text={item.detail} />
                </>
              ) : null}
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export function BookStemTable({ data }: { data: DataTableData }) {
  return (
    <div data-part="stem-scroll" tabIndex={0} role="group" aria-label={data.title ?? "Bảng số liệu"}>
      <table data-part="stem-table">
        {data.title ? <caption>{data.title}</caption> : null}
        <thead>
          <tr>
            {data.columns.map((column) => (
              <th key={column.key} scope="col" style={{ textAlign: column.align ?? "left" }}>
                <BookText text={column.unit ? `${column.label} (${column.unit})` : column.label} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row) => (
            <tr key={row.id}>
              {data.columns.map((column) => (
                <td key={column.key} style={{ textAlign: column.align ?? "left", fontWeight: row.emphasis ? 700 : undefined }}>
                  <BookText text={String(row.cells[column.key] ?? "")} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
