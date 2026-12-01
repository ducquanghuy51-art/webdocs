"use client";

// Phần duy nhất của trình đọc chạy trên trình duyệt (M1 nhóm 4). Khi mã chưa chạy,
// mọi cách giải hiện lần lượt kèm tên, nên không mất nội dung.
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export interface SolutionTab {
  title: ReactNode;
  content: ReactNode;
}

export function SolutionsTabs({ label, tabs }: { label: string; tabs: SolutionTab[] }) {
  const base = useId();
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState(0);
  /** Đích dẫn chiếu cần cuộn tới sau khi tab chứa nó được mở. */
  const [pending, setPending] = useState<{ id: string } | null>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const panels = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => setReady(true), []);

  // Dẫn chiếu tới thứ nằm trong tab đang ẩn: mở tab đó, rồi cuộn tới.
  useEffect(() => {
    if (!ready) return;
    const reveal = (hash: string) => {
      const id = hash.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      const index = panels.current.findIndex((panel) => panel?.contains(target));
      if (index < 0) return;
      setSelected(index);
      setPending({ id });
    };
    const fromLocation = () => reveal(window.location.hash);
    // Bấm lại đúng dẫn chiếu vừa bấm thì địa chỉ không đổi, nên phải nghe cả cú bấm.
    const fromClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href^="#"]');
      if (link) reveal(link.getAttribute("href") ?? "");
    };
    fromLocation();
    window.addEventListener("hashchange", fromLocation);
    document.addEventListener("click", fromClick);
    return () => {
      window.removeEventListener("hashchange", fromLocation);
      document.removeEventListener("click", fromClick);
    };
  }, [ready]);

  useEffect(() => {
    if (pending) document.getElementById(pending.id)?.scrollIntoView();
  }, [pending]);

  const move = (event: KeyboardEvent) => {
    const last = tabs.length - 1;
    const next = {
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    buttons.current[next]?.focus();
  };

  return (
    <div data-block="solutions">
      {ready ? (
        <div data-part="tablist" role="tablist" aria-label={label} onKeyDown={move}>
          {tabs.map((tab, index) => (
            <button
              key={index}
              ref={(element) => {
                buttons.current[index] = element;
              }}
              type="button"
              role="tab"
              data-part="tab"
              id={`${base}-tab-${index}`}
              aria-controls={`${base}-panel-${index}`}
              aria-selected={index === selected}
              tabIndex={index === selected ? 0 : -1}
              onClick={() => setSelected(index)}
            >
              {tab.title}
            </button>
          ))}
        </div>
      ) : null}
      {tabs.map((tab, index) => (
        <div
          key={index}
          ref={(element) => {
            panels.current[index] = element;
          }}
          data-block="way"
          id={`${base}-panel-${index}`}
          role={ready ? "tabpanel" : undefined}
          aria-labelledby={ready ? `${base}-tab-${index}` : undefined}
          tabIndex={ready ? 0 : undefined}
          hidden={ready && index !== selected}
        >
          {ready ? null : <div data-part="way-title">{tab.title}</div>}
          <div data-part="body">{tab.content}</div>
        </div>
      ))}
    </div>
  );
}
