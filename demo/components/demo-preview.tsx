"use client";

import { useCallback, type ReactNode } from "react";

import type { PreviewResult } from "../../src/core/preview";
import { PreviewProvider } from "../../src/reader/preview";
import { usePreviewStyle } from "./theme-choice";

/** Bật xem nhanh cho trang bài của web xem trước. `book` là tên thư mục đã mã hóa. */
export function DemoPreview({ book, children }: { book: string; children: ReactNode }) {
  const [layout] = usePreviewStyle();
  const load = useCallback(
    async (lessonId: string, targetId: string): Promise<PreviewResult> => {
      const query = new URLSearchParams({
        book: decodeURIComponent(book),
        lesson: lessonId,
        target: targetId,
      });
      const response = await fetch(`/api/preview?${query}`);
      if (!response.ok) return { status: "error" };
      return (await response.json()) as PreviewResult;
    },
    [book],
  );
  return (
    <PreviewProvider load={load} layout={layout}>
      {children}
    </PreviewProvider>
  );
}
