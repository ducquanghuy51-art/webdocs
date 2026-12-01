"use client";

// Xem nhanh dẫn chiếu (M2 nhóm 3): bấm dẫn chiếu thì nội dung đích hiện tại chỗ.
//
// Nội dung đích **không nằm sẵn** trong bài đang đọc: nó có thể thuộc bài người đọc chưa
// mua. Web đưa vào hàm `load`; máy chủ của web tự kiểm quyền rồi mới trả nội dung.
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";

import type { PreviewResult } from "../core/preview.ts";
import { PreviewBody } from "./preview-content.tsx";
import { PreviewContext } from "./preview-context.ts";
import { placePopup } from "./preview-position.ts";

/** Lấy nội dung xem nhanh. Ném lỗi cũng được: ô sẽ báo "Chưa tải được". */
export type PreviewLoader = (lessonId: string, targetId: string) => Promise<PreviewResult>;

/** `popup`: ô nổi gần dẫn chiếu. `inline`: mở ngay dưới đoạn văn. */
export type PreviewLayout = "popup" | "inline";

interface Opened {
  /** Đếm số lần mở, để bỏ qua câu trả lời đến muộn của lần trước. */
  turn: number;
  link: HTMLAnchorElement;
  label: string;
  /** Đoạn văn sẽ chèn ô bên dưới; không có thì hiện ô nổi. */
  slot: string | undefined;
  result: PreviewResult | null;
}

export function PreviewProvider({
  load,
  layout = "popup",
  children,
}: {
  load: PreviewLoader;
  layout?: PreviewLayout;
  children: ReactNode;
}) {
  const [opened, setOpened] = useState<Opened | null>(null);
  const turns = useRef(0);
  /** Đúng khi nút "Đi tới" đang bấm hộ dẫn chiếu gốc. */
  const passing = useRef(false);
  const going = useRef<HTMLAnchorElement | null>(null);
  const panel = useRef<HTMLDivElement | null>(null);
  /** Phần tử vừa bấm và chỗ của nó trên màn hình, để ô đóng mở không làm nó nhảy đi. */
  const keep = useRef<{ element: Element; top: number } | null>(null);
  const hold = (element: Element) => {
    keep.current = { element, top: element.getBoundingClientRect().top };
  };

  useLayoutEffect(() => {
    const held = keep.current;
    keep.current = null;
    if (!held?.element.isConnected) return;
    const moved = held.element.getBoundingClientRect().top - held.top;
    if (Math.abs(moved) >= 1) window.scrollBy({ top: moved, behavior: "instant" });
  }, [opened?.turn]);

  const close = useCallback(() => {
    setOpened((current) => {
      if (current) {
        const active = document.activeElement;
        // Trả tiêu điểm về dẫn chiếu, trừ khi người đọc đã bấm sang chỗ khác.
        if (!active || active === document.body || panel.current?.contains(active)) {
          current.link.focus({ preventScroll: true });
        }
      }
      return null;
    });
  }, []);

  const onClickCapture = (event: MouseEvent) => {
    if (passing.current) return;
    // Bấm nút giữa, hay kèm phím để mở thẻ mới, thì để liên kết chạy như thường.
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element).closest?.<HTMLAnchorElement>('a[data-part="ref"]');
    const { lesson, target } = link?.dataset ?? {};
    if (!link || !lesson || !target) return;
    event.preventDefault();
    hold(link);

    const turn = ++turns.current;
    const slot =
      layout === "inline"
        ? link.closest<HTMLElement>("[data-preview-slot]")?.dataset["previewSlot"]
        : undefined;
    setOpened({ turn, link, label: link.textContent ?? "", slot, result: null });
    const finish = (result: PreviewResult) =>
      setOpened((current) => (current?.turn === turn ? { ...current, result } : current));
    void Promise.resolve()
      .then(() => load(lesson, target))
      .then(finish, () => finish({ status: "error" }));
  };

  /** Đi tới bằng chính dẫn chiếu gốc, nên giữ đúng cách chuyển trang của web. */
  const go = () => {
    going.current = opened?.link ?? null;
    setOpened(null);
  };

  // Chỉ đi sau khi ô đã gỡ khỏi trang, để ô mở dưới đoạn văn không làm đích lệch chỗ.
  useEffect(() => {
    const link = going.current;
    if (opened || !link) return;
    going.current = null;
    passing.current = true;
    link.click();
    passing.current = false;
  }, [opened]);

  const isOpen = opened !== null;
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    // Bấm ra ngoài thì đóng, nhưng chỉ khi đã bấm xong (`click`). Đóng ngay lúc vừa nhấn
    // xuống sẽ làm phần dưới ô dịch lên trước khi nhả chuột, và cú bấm bị trượt.
    let startedInside = false;
    const onPointer = (event: PointerEvent) => {
      startedInside = panel.current?.contains(event.target as Node) ?? false;
    };
    const onClick = (event: Event) => {
      const target = event.target as Element;
      // Kéo chọn chữ từ trong ô ra ngoài không tính. Dẫn chiếu do `onClickCapture` lo.
      if (startedInside || !target.isConnected) return;
      if (panel.current?.contains(target) || target.closest('a[data-part="ref"]')) return;
      hold(target);
      close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", close);
    };
  }, [isOpen, close]);

  const view = opened ? (
    <PreviewPanel
      key={opened.turn}
      opened={opened}
      onGo={go}
      onClose={close}
      onElement={(element) => (panel.current = element)}
    />
  ) : null;
  const slots = useMemo(
    () => ({ active: opened?.slot ? { slot: opened.slot, panel: view } : null }),
    [opened?.slot, view],
  );

  return (
    <PreviewContext.Provider value={slots}>
      <div data-part="preview-root" onClickCapture={onClickCapture}>
        {children}
        {opened && !opened.slot ? view : null}
      </div>
    </PreviewContext.Provider>
  );
}

function PreviewPanel({
  opened,
  onGo,
  onClose,
  onElement,
}: {
  opened: Opened;
  onGo: () => void;
  onClose: () => void;
  onElement: (element: HTMLDivElement | null) => void;
}) {
  const floating = !opened.slot;
  const element = useRef<HTMLDivElement | null>(null);
  const [place, setPlace] = useState<CSSProperties>();
  const { result } = opened;

  useEffect(() => {
    const node = element.current;
    if (!node) return;
    // Đưa ô nổi lên lớp trên cùng của trình duyệt, để không khung nào cắt mất nó.
    if (floating && "showPopover" in node && !node.matches(":popover-open")) node.showPopover();
    node.focus({ preventScroll: true });
  }, [floating]);

  // Đặt vị trí theo dẫn chiếu; tính lại khi nội dung tới, vì chiều cao ô thay đổi.
  useEffect(() => {
    const node = element.current;
    if (!floating || !node) return;
    setPlace(
      placePopup(opened.link.getBoundingClientRect(), node.getBoundingClientRect(), {
        width: document.documentElement.clientWidth,
        height: document.documentElement.clientHeight,
      }),
    );
  }, [floating, opened.link, result]);

  return (
    <div
      ref={(node) => {
        element.current = node;
        onElement(node);
      }}
      data-block="ref-preview"
      data-variant={floating ? "popup" : "inline"}
      popover={floating ? "manual" : undefined}
      role={floating ? "dialog" : "region"}
      aria-label={`Xem nhanh: ${opened.label}`}
      tabIndex={-1}
      style={place}
    >
      <div data-part="actions">
        <button type="button" data-part="go" onClick={onGo}>
          Đi tới {opened.label}
        </button>
        <button type="button" data-part="close" onClick={onClose}>
          Đóng
        </button>
      </div>
      <div data-part="content" aria-live="polite">
        {result === null ? (
          <p data-part="notice">Đang tải…</p>
        ) : result.status === "ok" ? (
          <PreviewBody content={result.content} />
        ) : (
          <p data-part="notice">
            {result.status === "locked"
              ? "Nội dung thuộc bài chưa mở khóa."
              : "Chưa tải được nội dung xem nhanh."}
          </p>
        )}
      </div>
    </div>
  );
}
