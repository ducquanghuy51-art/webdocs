"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

const INTERVAL_MS = 1000;

/** Hỏi máy chủ xem file sách có đổi không; đổi thì tải lại nội dung, giữ vị trí cuộn. */
export function AutoRefresh({ version }: { version: string }) {
  const router = useRouter();
  const shown = useRef(version);

  useEffect(() => {
    shown.current = version;
  }, [version]);

  useEffect(() => {
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;

    async function check() {
      try {
        const response = await fetch("/api/version", { cache: "no-store" });
        const data = (await response.json()) as { version: string };
        if (!stopped && data.version !== shown.current) {
          shown.current = data.version;
          router.refresh();
        }
      } catch {
        // Máy chủ đang tắt hoặc khởi động lại: thử lại ở lần sau.
      }
      if (!stopped) timer = setTimeout(check, INTERVAL_MS);
    }

    timer = setTimeout(check, INTERVAL_MS);
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [router]);

  return null;
}
