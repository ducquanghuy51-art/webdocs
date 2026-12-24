"use client";

// Chế độ lật trang (M10): bài chia thành các trang bằng một màn hình; bấm nút, bấm phím mũi tên,
// Page Up/Down hoặc vuốt ngang để sang trang. CSS (themes/paged.css) xếp chữ thành các cột
// ngang; file này tính chiều cao một trang rồi cuộn ngang từng trang một, và giữ số trang khớp
// với màn hình khi liên kết, phím Tab hay trình duyệt tự cuộn tới chỗ khác (nhóm 2).
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

import {
  clampPage,
  keyBelongsToBlock,
  keyToPageStep,
  pageCount,
  pageOfOffset,
  pageStep,
  snapPage,
  swipeToPageStep,
} from "./book-paging.ts";
import { useReaderPreferences } from "../../../core/preferences/preferences-store.ts";

/** Chiều cao tối thiểu của một trang: màn hình quá thấp thì cả trang web cuộn dọc thay vì ép trang lùn. */
const MIN_PAGE_HEIGHT = 320;
/** Các phần tử dùng làm mốc "đang đọc tới đâu" khi chia lại trang. */
const ANCHORS = "h1,h2,h3,h4,p,li,figure,section,[data-block]";
/** Chờ React vẽ xong phần vừa mở (tab, gợi ý) trước khi tìm trang chứa đích. */
const REVEAL_DELAY_MS = 60;

const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;

function targetOfHash(hash: string): HTMLElement | null {
  if (hash.length < 2) return null;
  let id = hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    // Giữ nguyên nếu không giải mã được.
  }
  return document.getElementById(id);
}

/**
 * Đặt sau bài. Không hiện gì khi người đọc chọn "Cuộn" hoặc khi mã chưa chạy trên trình duyệt.
 * `lessonId` đổi (sang bài khác mà thành phần không bị dựng lại) thì chia trang lại từ đầu.
 */
export function BookPageTurner({ lessonId }: { lessonId?: string }) {
  const { preferences } = useReaderPreferences();
  const paged = preferences?.view === "paged";
  const controls = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [count, setCount] = useState(1);
  const [hasNextLesson, setHasNextLesson] = useState(false);
  // Giữ trong ref để các hàm nghe sự kiện luôn thấy giá trị mới nhất.
  const state = useRef({ page: 0, count: 1, step: 1 });
  /** Phần tử đầu tiên của trang đang đọc; sau khi chia lại trang thì quay về đúng chỗ này. */
  const anchor = useRef<Element | null>(null);

  const article = useCallback(
    () => controls.current?.parentElement?.querySelector<HTMLElement>(':scope > [data-part="lesson"]') ?? null,
    [],
  );

  const measure = useCallback((lesson: HTMLElement) => {
    const gap = parseFloat(getComputedStyle(lesson).columnGap) || 0;
    const step = pageStep(lesson.clientWidth, gap);
    return { step, count: pageCount(lesson.scrollWidth, lesson.clientWidth, gap) };
  }, []);

  /** Hoành độ của phần tử tính từ mép trái cột đầu tiên; không đổi khi cuộn. */
  const contentLeft = (element: Element, lesson: HTMLElement) =>
    element.getBoundingClientRect().left - lesson.getBoundingClientRect().left + lesson.scrollLeft;

  const rememberAnchor = useCallback((lesson: HTMLElement, pageIndex: number, step: number) => {
    const from = pageIndex * step - 0.5;
    anchor.current =
      Array.from(lesson.querySelectorAll(ANCHORS)).find((element) => contentLeft(element, lesson) >= from) ?? null;
  }, []);

  const show = useCallback(
    (lesson: HTMLElement, target: number, smooth: boolean) => {
      const { step, count: total } = state.current;
      const next = clampPage(target, total);
      lesson.scrollTo({ left: next * step, behavior: smooth && !reducedMotion() ? "smooth" : "auto" });
      state.current.page = next;
      setPage(next);
      rememberAnchor(lesson, next, step);
    },
    [rememberAnchor],
  );

  /** Tính lại chiều cao trang và số trang, rồi quay về đoạn đang đọc. */
  const layout = useCallback(() => {
    const lesson = article();
    if (!lesson) return;
    const top = lesson.getBoundingClientRect().top + window.scrollY;
    const barHeight = controls.current?.offsetHeight ?? 0;
    const height = Math.max(MIN_PAGE_HEIGHT, Math.floor(window.innerHeight - top - barHeight - 24));
    lesson.style.setProperty("--page-height", `${height}px`);
    const measured = measure(lesson);
    state.current.step = measured.step;
    state.current.count = measured.count;
    setCount(measured.count);
    const where =
      anchor.current && lesson.contains(anchor.current)
        ? pageOfOffset(contentLeft(anchor.current, lesson), measured.step, measured.count)
        : state.current.page;
    show(lesson, where, false);
  }, [article, measure, show]);

  /** Sang trang chứa `element`; dùng cho liên kết, kết quả tìm kiếm, phím Tab. */
  const showElement = useCallback(
    (element: Element, smooth: boolean) => {
      const lesson = article();
      if (!lesson || !lesson.contains(element)) return;
      const { step, count: total } = state.current;
      show(lesson, pageOfOffset(contentLeft(element, lesson), step, total), smooth);
      // Trình duyệt vừa tự cuộn cả cửa sổ tới đích; trang đã vừa một màn hình nên đưa đầu trang trở lại.
      if (window.scrollY > 0) window.scrollTo({ top: 0 });
    },
    [article, show],
  );

  // Bật hoặc tắt, hoặc sang bài khác: đặt chiều cao trang, đưa đầu bài vào màn hình; địa chỉ có
  // `#đích` thì vào thẳng trang chứa đích.
  useLayoutEffect(() => {
    if (!paged) return;
    const lesson = article();
    if (!lesson) return;
    anchor.current = null;
    state.current.page = 0;
    window.scrollTo({ top: 0 });
    layout();
    const first = targetOfHash(window.location.hash);
    let frame = 0;
    if (first) frame = requestAnimationFrame(() => showElement(first, false));
    return () => {
      cancelAnimationFrame(frame);
      lesson.style.removeProperty("--page-height");
      lesson.scrollLeft = 0;
      anchor.current = null;
    };
  }, [paged, lessonId, article, layout, showElement]);

  // Chia lại khi kích thước, cỡ chữ, chủ đề, phông, ảnh hay phần mở/đóng trong bài đổi
  // (tất cả đều làm chữ chảy khác đi).
  useEffect(() => {
    if (!paged) return;
    const lesson = article();
    if (!lesson) return;
    // Mở hay gập mục lục, tùy chọn đọc đẩy bài lên xuống nên chiều cao còn lại cho trang đổi theo:
    // theo dõi cả thân trang (kích thước bài không đổi nên không đủ), và sự kiện đóng/mở <details>.
    const observer = new ResizeObserver(layout);
    observer.observe(lesson);
    observer.observe(document.body);
    window.addEventListener("resize", layout);
    document.addEventListener("toggle", layout, true);
    const onLoad = () => layout();
    // Ảnh nạp xong làm khối cao hơn; sự kiện load không nổi bọt nên nghe ở pha bắt.
    lesson.addEventListener("load", onLoad, true);
    // Đổi tab nhiều cách giải, mở gợi ý hay lời giải làm bài dài ngắn đi mà kích thước khung không đổi.
    let frame = 0;
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(layout);
    });
    mutations.observe(lesson, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["hidden", "open"],
    });
    void document.fonts?.ready.then(layout);
    return () => {
      observer.disconnect();
      mutations.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", layout);
      document.removeEventListener("toggle", layout, true);
      lesson.removeEventListener("load", onLoad, true);
    };
  }, [paged, lessonId, article, layout, preferences?.textSize, preferences?.theme]);

  // Nhảy đúng trang khi người đọc đi tới một chỗ khác trong bài bằng liên kết, phím Tab hay
  // nút Tới của ô xem nhanh; sau cùng đồng bộ lại nếu trình duyệt tự cuộn lệch.
  useEffect(() => {
    if (!paged) return;
    const lesson = article();
    if (!lesson) return;
    const toHash = () => {
      const target = targetOfHash(window.location.hash);
      if (target) showElement(target, true);
    };
    const onHashChange = () => setTimeout(toHash, REVEAL_DELAY_MS);
    // Bấm lại đúng liên kết vừa bấm thì địa chỉ không đổi, nên phải nghe cả cú bấm.
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      const link = (event.target as Element | null)?.closest?.('a[href^="#"]');
      if (!link) return;
      const target = targetOfHash(link.getAttribute("href") ?? "");
      if (target) setTimeout(() => showElement(target, true), REVEAL_DELAY_MS);
    };
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target as Element | null;
      if (target && lesson.contains(target)) showElement(target, false);
    };
    let settle = 0;
    const onScroll = () => {
      clearTimeout(settle);
      settle = window.setTimeout(() => {
        // Cuộn đã dừng: nếu lệch khỏi ranh giới trang thì kéo về trang gần nhất.
        const { step, count: total } = state.current;
        const near = snapPage(lesson.scrollLeft, step, total);
        if (near !== state.current.page || Math.abs(lesson.scrollLeft - near * step) > 1) show(lesson, near, false);
      }, 120);
    };
    window.addEventListener("hashchange", onHashChange);
    document.addEventListener("click", onClick);
    lesson.addEventListener("focusin", onFocusIn);
    lesson.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(settle);
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("click", onClick);
      lesson.removeEventListener("focusin", onFocusIn);
      lesson.removeEventListener("scroll", onScroll);
    };
  }, [paged, lessonId, article, show, showElement]);

  const go = useCallback(
    (delta: -1 | 1) => {
      const lesson = article();
      if (!lesson) return;
      const { page: current, count: total } = state.current;
      const target = current + delta;
      if (target >= total) {
        // Hết bài thì sang bài kế, bằng chính liên kết "Bài sau" của thanh đi lại.
        document.querySelector<HTMLElement>('[data-block="lesson-nav"] a[rel="next"]')?.click();
        return;
      }
      if (target < 0) return;
      show(lesson, target, true);
    },
    [article, show],
  );

  // Bàn phím và vuốt.
  useEffect(() => {
    if (!paged) return;
    const lesson = article();
    const onKey = (event: KeyboardEvent) => {
      // Khối khác (tab, video, ô nhập, ô xem nhanh đang mở) đã dùng phím này thì thôi.
      if (event.defaultPrevented || keyBelongsToBlock(event.target as Element | null)) return;
      if (document.querySelector(":popover-open")) return;
      const delta = keyToPageStep(event);
      if (delta === 0) return;
      event.preventDefault();
      go(delta);
    };
    let start: { x: number; y: number } | null = null;
    const onTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      start = touch && event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
    };
    const onTouchEnd = (event: TouchEvent) => {
      const touch = event.changedTouches[0];
      if (!start || !touch) return;
      const delta = swipeToPageStep(touch.clientX - start.x, touch.clientY - start.y);
      start = null;
      if (delta !== 0) go(delta);
    };
    document.addEventListener("keydown", onKey);
    lesson?.addEventListener("touchstart", onTouchStart, { passive: true });
    lesson?.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      lesson?.removeEventListener("touchstart", onTouchStart);
      lesson?.removeEventListener("touchend", onTouchEnd);
    };
  }, [paged, lessonId, article, go]);

  // Có bài kế hay không quyết định nút "Sau" ở trang cuối còn bấm được không.
  useEffect(() => {
    if (paged) setHasNextLesson(document.querySelector('[data-block="lesson-nav"] a[rel="next"]') !== null);
  }, [paged, page, count]);

  if (!paged) return null;
  const last = page >= count - 1;
  return (
    <div data-part="pager" ref={controls}>
      <nav data-block="pager" aria-label="Lật trang">
        <button type="button" data-part="prev" onClick={() => go(-1)} disabled={page <= 0}>
          ← Trước
        </button>
        <span data-part="count" aria-live="polite">
          {page + 1} / {count}
        </span>
        <button type="button" data-part="next" onClick={() => go(1)} disabled={last && !hasNextLesson}>
          {last && hasNextLesson ? "Bài sau →" : "Sau →"}
        </button>
      </nav>
    </div>
  );
}
