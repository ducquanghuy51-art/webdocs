"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

const INTERVAL_MS = 1000;

/**
 * Hỏi máy chủ xem file sách có đổi không; đổi thì tải lại nội dung, giữ vị trí cuộn.
 * Chỉ hỏi khi trang đang được nhìn thấy: tab ẩn hoặc cửa sổ thu nhỏ thì dừng, quay lại thì hỏi ngay một lần
 * (F5 của docs/reviews/2026-12-02-reading-speed.md; nhiều khung mở cùng lúc không còn hỏi nhau liên tục).
 */
export function AutoRefresh({ version }: { version: string }) {
  const router = useRouter();
  const shown = useRef(version);

  useEffect(() => {
    shown.current = version;
  }, [version]);

  useEffect(() => {
    let stopped = false;
    let inFlight = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    function schedule() {
      clearTimeout(timer);
      // Ẩn thì không hẹn lần sau; sự kiện `visibilitychange` sẽ khởi động lại khi trang hiện ra.
      if (!stopped && !document.hidden) timer = setTimeout(check, INTERVAL_MS);
    }

    async function check() {
      if (stopped || document.hidden || inFlight) return;
      inFlight = true;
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
      inFlight = false;
      schedule();
    }

    function onVisibility() {
      clearTimeout(timer);
      // Đang có một lần hỏi dở thì để nó tự hẹn lần sau, không mở thêm vòng thứ hai.
      if (!document.hidden && !inFlight) void check();
    }

    document.addEventListener("visibilitychange", onVisibility);
    schedule();
    return () => {
      stopped = true;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [router]);

  return null;
}
