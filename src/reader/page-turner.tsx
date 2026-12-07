"use client";

// Chế độ lật trang (M10): bài chia thành các trang bằng một màn hình; bấm nút, bấm phím mũi tên,
// Page Up/Down hoặc vuốt ngang để sang trang. CSS (themes/paged.css) xếp chữ thành các cột
// ngang; file này chỉ tính chiều cao một trang rồi cuộn ngang từng trang một.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

import { clampPage, keyToPageStep, pageCount, pageOfOffset, pageStep, swipeToPageStep } from "./paging.ts";
import { useReaderPreferences } from "./preferences-store.ts";

/** Chiều cao tối thiểu của một trang: màn hình quá thấp thì cả trang web cuộn dọc thay vì ép trang lùn. */
const MIN_PAGE_HEIGHT = 320;
/** Các phần tử dùng làm mốc "đang đọc tới đâu" khi chia lại trang. */
const ANCHORS = "h1,h2,h3,h4,p,li,figure,section,[data-block]";

const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;

function isTyping(target: EventTarget | null): boolean {
  const element = target as HTMLElement | null;
  if (!element?.closest) return false;
  return element.closest("input, textarea, select, [contenteditable=''], [contenteditable='true']") !== null;
}

/** Đặt sau bài. Không hiện gì khi người đọc chọn "Cuộn" hoặc khi mã chưa chạy trên trình duyệt. */
export function PageTurner() {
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
    const where = anchor.current && lesson.contains(anchor.current) ? pageOfOffset(contentLeft(anchor.current, lesson), measured.step, measured.count) : state.current.page;
    show(lesson, where, false);
  }, [article, measure, show]);

  // Bật hoặc tắt: đặt chiều cao trang, đưa đầu bài vào màn hình.
  useLayoutEffect(() => {
    if (!paged) return;
    const lesson = article();
    if (!lesson) return;
    anchor.current = null;
    state.current.page = 0;
    window.scrollTo({ top: 0 });
    layout();
    return () => {
      lesson.style.removeProperty("--page-height");
      lesson.scrollLeft = 0;
      anchor.current = null;
    };
  }, [paged, article, layout]);

  // Chia lại khi kích thước, cỡ chữ, chủ đề hay phông đổi (cả hai đều làm chữ chảy khác đi).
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
    void document.fonts?.ready.then(layout);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", layout);
      document.removeEventListener("toggle", layout, true);
      lesson.removeEventListener("load", onLoad, true);
    };
  }, [paged, article, layout, preferences?.textSize, preferences?.theme]);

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
      if (event.defaultPrevented || isTyping(event.target)) return;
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
  }, [paged, article, go]);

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
