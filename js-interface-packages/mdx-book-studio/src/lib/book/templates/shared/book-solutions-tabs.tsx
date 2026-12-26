"use client";

// Tab nhiều cách giải, chạy trên trình duyệt (M1 nhóm 4). Khi mã chưa chạy,
// mọi cách giải hiện lần lượt kèm tên, nên không mất nội dung.
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { useRefTarget } from "../../../core/links/use-ref-target.ts";

export interface SolutionTab {
  title: ReactNode;
  content: ReactNode;
}

export function BookSolutionsTabs({ label, tabs }: { label: string; tabs: SolutionTab[] }) {
  const base = useId();
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const panels = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => setReady(true), []);

  useRefTarget(ready, panels, setSelected);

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
          {/* Ẩn khi đã có tab; bản in bỏ tab nên hiện lại tên. */}
          <div data-part="way-title" hidden={ready}>{tab.title}</div>
          <div data-part="body">{tab.content}</div>
        </div>
      ))}
    </div>
  );
}
