"use client";

// Nút đổi chủ đề và cỡ chữ (M2 nhóm 2). Khi mã chưa chạy thì không hiện, vì nút không làm
// được gì; bài vẫn đọc được ở chủ đề, cỡ chữ mặc định.
import { useEffect, useRef, useState } from "react";

import { useReaderPreferences } from "./preferences-store.ts";
import { DEFAULT_TEXT_SIZE, TEXT_SIZES } from "./preferences.ts";
import { CLASSIC_THEMES } from "./themes/classic/theme-root.tsx";

/** `menu`: gập lại, mở ra tại chỗ. `bar`: hàng nút luôn hiện. */
export type ReaderOptionsLayout = "menu" | "bar";

export function ReaderOptions({ layout = "menu" }: { layout?: ReaderOptionsLayout }) {
  const { preferences, choose } = useReaderPreferences();
  /** Chủ đề web đặt cho vùng đọc, dùng khi người đọc chưa chọn. */
  const [siteTheme, setSiteTheme] = useState<string>();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSiteTheme(root.current?.closest<HTMLElement>("[data-style]")?.dataset["theme"]);
  }, [preferences, layout]);

  if (!preferences) return null;
  const theme = preferences.theme ?? siteTheme;
  const sizeId = preferences.textSize ?? DEFAULT_TEXT_SIZE;
  const position = TEXT_SIZES.findIndex((size) => size.id === sizeId);

  const themes = (
    <div data-part="choices" role="group" aria-label="Chủ đề màu">
      {CLASSIC_THEMES.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={item.id === theme}
          onClick={() => choose({ theme: item.id })}
        >
          {item.label}
        </button>
      ))}
    </div>
  );

  const step = (offset: number) => {
    const next = TEXT_SIZES[position + offset];
    if (next) choose({ textSize: next.id });
  };

  return (
    <div data-part="nav-shell" data-nav="options" ref={root}>
      <div data-block="reader-options" data-variant={layout}>
        {layout === "menu" ? (
          <details>
            <summary data-part="summary">Tùy chọn đọc</summary>
            <div data-part="panel">
              {themes}
              <div data-part="choices" role="group" aria-label="Cỡ chữ">
                {TEXT_SIZES.map((size) => (
                  <button
                    key={size.id}
                    type="button"
                    aria-pressed={size.id === sizeId}
                    onClick={() => choose({ textSize: size.id })}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>
          </details>
        ) : (
          <div data-part="panel">
            {themes}
            <div data-part="choices" role="group" aria-label="Cỡ chữ">
              <button type="button" aria-label="Giảm cỡ chữ" disabled={position <= 0} onClick={() => step(-1)}>
                A−
              </button>
              <span data-part="size-name" aria-live="polite">
                {TEXT_SIZES[position]?.label}
              </span>
              <button
                type="button"
                aria-label="Tăng cỡ chữ"
                disabled={position >= TEXT_SIZES.length - 1}
                onClick={() => step(1)}
              >
                A+
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
