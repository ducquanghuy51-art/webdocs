"use client";

import { useCallback, type ReactNode } from "react";

import type { PreviewResult } from "../../src/core/preview";
import { PreviewProvider } from "../../src/reader/preview";
import { publishedAssetUrl } from "../lib/published-url";

/** Bật xem nhanh cho trang bài của khu "Sách đã đăng": nội dung lấy qua cổng đọc, theo quyền. */
export function PublishedPreview({ book, children }: { book: string; children: ReactNode }) {
  const load = useCallback(
    async (lessonId: string, targetId: string): Promise<PreviewResult> => {
      const query = new URLSearchParams({ book, lesson: lessonId, target: targetId });
      const response = await fetch(`/api/published-preview?${query}`);
      if (!response.ok) return { status: "error" };
      return (await response.json()) as PreviewResult;
    },
    [book],
  );
  return (
    <PreviewProvider load={load} assetUrl={publishedAssetUrl(book)}>
      {children}
    </PreviewProvider>
  );
}