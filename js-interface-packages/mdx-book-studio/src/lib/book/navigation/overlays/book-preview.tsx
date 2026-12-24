"use client";

// Xem nhanh dẫn chiếu (M2 nhóm 3): bấm dẫn chiếu thì nội dung đích hiện tại chỗ.
//
// Nội dung đích **không nằm sẵn** trong bài đang đọc: nó có thể thuộc bài người đọc chưa
// mua. Web đưa vào hàm `load`; máy chủ của web tự kiểm quyền rồi mới trả nội dung.
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";

import type { PreviewResult } from "../../../../schema/preview.ts";
import type { AssetUrl } from "../../../core/links/links.ts";
import { BookPreviewBody } from "./book-preview-content.tsx";
import { placeBookPreviewPopup } from "./book-preview-position.ts";

/** Lấy nội dung xem nhanh. Ném lỗi cũng được: ô sẽ báo "Chưa tải được". */
export type PreviewLoader = (lessonId: string, targetId: string) => Promise<PreviewResult>;

interface Opened {
  /** Đếm số lần mở, để bỏ qua câu trả lời đến muộn của lần trước. */
  turn: number;
  link: HTMLAnchorElement;
  label: string;
  result: PreviewResult | null;
}

export function BookPreviewProvider({
  load,
  assetUrl,
  children,
}: {
  load: PreviewLoader;
  /** Địa chỉ ảnh có sẵn, cùng hàm đưa cho `BookLessonView`. */
  assetUrl?: AssetUrl;
  children: ReactNode;
}) {
  const [opened, setOpened] = useState<Opened | null>(null);
  const turns = useRef(0);
  /** Đúng khi nút "Đi tới" đang bấm hộ dẫn chiếu gốc. */
  const passing = useRef(false);
  const panel = useRef<HTMLDivElement | null>(null);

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

    const turn = ++turns.current;
    setOpened({ turn, link, label: link.textContent ?? "", result: null });
    const finish = (result: PreviewResult) =>
      setOpened((current) => (current?.turn === turn ? { ...current, result } : current));
    void Promise.resolve()
      .then(() => load(lesson, target))
      .then(finish, () => finish({ status: "error" }));
  };

  /** Đi tới bằng chính dẫn chiếu gốc, nên giữ đúng cách chuyển trang của web. */
  const go = () => {
    const link = opened?.link;
    setOpened(null);
    if (!link) return;
    passing.current = true;
    link.click();
    passing.current = false;
  };

  const isOpen = opened !== null;
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    // Bấm ra ngoài thì đóng, tính khi đã bấm xong (`click`): vuốt để cuộn trang không đóng ô.
    let startedInside = false;
    const onPointer = (event: PointerEvent) => {
      startedInside = panel.current?.contains(event.target as Node) ?? false;
    };
    const onClick = (event: Event) => {
      const target = event.target as Element;
      // Kéo chọn chữ từ trong ô ra ngoài không tính. Dẫn chiếu do `onClickCapture` lo.
      if (startedInside || !target.isConnected) return;
      if (panel.current?.contains(target) || target.closest('a[data-part="ref"]')) return;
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

  return (
    <div data-part="preview-root" onClickCapture={onClickCapture}>
      {children}
      {opened ? (
        <PreviewPanel
          key={opened.turn}
          opened={opened}
          assetUrl={assetUrl}
          onGo={go}
          onClose={close}
          onElement={(element) => (panel.current = element)}
        />
      ) : null}
    </div>
  );
}

function PreviewPanel({
  opened,
  assetUrl,
  onGo,
  onClose,
  onElement,
}: {
  opened: Opened;
  assetUrl: AssetUrl | undefined;
  onGo: () => void;
  onClose: () => void;
  onElement: (element: HTMLDivElement | null) => void;
}) {
  const element = useRef<HTMLDivElement | null>(null);
  const [place, setPlace] = useState<CSSProperties>();
  const { result } = opened;

  useEffect(() => {
    const node = element.current;
    if (!node) return;
    // Đưa ô nổi lên lớp trên cùng của trình duyệt, để không khung nào cắt mất nó.
    if ("showPopover" in node && !node.matches(":popover-open")) node.showPopover();
    node.focus({ preventScroll: true });
  }, []);

  // Đặt vị trí theo dẫn chiếu; tính lại khi nội dung tới, vì chiều cao ô thay đổi.
  useEffect(() => {
    const node = element.current;
    if (!node) return;
    setPlace(
      placeBookPreviewPopup(opened.link.getBoundingClientRect(), node.getBoundingClientRect(), {
        width: document.documentElement.clientWidth,
        height: document.documentElement.clientHeight,
      }),
    );
  }, [opened.link, result]);

  return (
    <div
      ref={(node) => {
        element.current = node;
        onElement(node);
      }}
      data-block="ref-preview"
      popover="manual"
      role="dialog"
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
          <BookPreviewBody content={result.content} assetUrl={assetUrl} />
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
