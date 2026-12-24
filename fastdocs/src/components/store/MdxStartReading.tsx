"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { serverProgressStore } from "@/lib/mdx-books/progress-store";

const style = {
  backgroundColor: "var(--store-surface)",
  borderColor: "var(--store-border)",
  color: "var(--store-secondary)",
};
const className =
  "mt-5 inline-flex min-h-[44px] items-center rounded-md border px-4 text-sm font-semibold transition-opacity hover:opacity-85";

function readBrowserDone(bookId: string): string[] {
  try {
    const raw = window.localStorage.getItem(`mdx-books.done.${bookId}`);
    const parsed = JSON.parse(raw ?? "[]");
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

function getResumeIndex(
  lessonIds: readonly string[],
  done: ReadonlySet<string>
): number | null {
  if (!lessonIds.some((id) => done.has(id))) return null;
  const next = lessonIds.findIndex((id) => !done.has(id));
  return next < 0 ? null : next;
}

/**
 * Nút đọc ở trang sách đã đăng bằng mdx-books (M6.3): "Bắt đầu đọc" / "Đọc thử miễn phí" / "Đọc tiếp: <bài>".
 * Đọc trực tiếp tiến độ thay vì import barrel `mdx-books/reader` để tránh phình bundle `/books/[slug]`.
 */
export function MdxStartReading({
  bookSlug,
  lessons,
  fullAccess,
  progress,
}: {
  bookSlug: string;
  lessons: { id: string; title: string }[];
  fullAccess: boolean;
  progress: "server" | "browser";
}) {
  const [doneIds, setDoneIds] = useState<readonly string[] | null>(null);

  useEffect(() => {
    let active = true;

    async function syncProgress() {
      if (progress === "server") {
        const list = await serverProgressStore.load(bookSlug);
        if (active) setDoneIds(list);
      } else if (active) {
        setDoneIds(readBrowserDone(bookSlug));
      }
    }

    void syncProgress();

    if (progress === "browser") {
      const onStorage = (e: StorageEvent) => {
        if (e.key === null || e.key === `mdx-books.done.${bookSlug}`) {
          setDoneIds(readBrowserDone(bookSlug));
        }
      };
      window.addEventListener("storage", onStorage);
      return () => {
        active = false;
        window.removeEventListener("storage", onStorage);
      };
    }

    return () => {
      active = false;
    };
  }, [bookSlug, progress]);

  const first = lessons[0];
  if (!first) return null;

  const href = (id: string) => `/read/${bookSlug}/${id}`;
  const resumeIdx = doneIds
    ? getResumeIndex(
        lessons.map((l) => l.id),
        new Set(doneIds)
      )
    : null;
  const target = resumeIdx !== null ? lessons[resumeIdx] : null;

  return (
    <div data-part="start-row">
      {target ? (
        <Link href={href(target.id)} className={className} style={style}>
          Đọc tiếp: {target.title} →
        </Link>
      ) : (
        <Link href={href(first.id)} className={className} style={style}>
          {fullAccess ? "Bắt đầu đọc →" : "Đọc thử miễn phí →"}
        </Link>
      )}
    </div>
  );
}
