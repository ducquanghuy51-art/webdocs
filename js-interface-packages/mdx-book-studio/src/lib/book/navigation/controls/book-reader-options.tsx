"use client";

// Nút đổi chủ đề, cỡ chữ (M2 nhóm 2) và cách đọc (M10). Khi mã chưa chạy thì không hiện, vì nút không làm
// được gì; bài vẫn đọc được ở chủ đề, cỡ chữ mặc định.
import { useEffect, useRef, useState } from "react";

import { useReaderPreferences } from "../../../core/preferences/preferences-store.ts";
import { DEFAULT_READER_VIEW, DEFAULT_TEXT_SIZE, READER_VIEWS, TEXT_SIZES } from "../../../core/preferences/preferences.ts";
import { CLASSIC_THEMES } from "../../themes/editorial/theme-root.tsx";

/** Đặt ở đầu trang bài, cạnh mục lục: gập lại, mở ra tại chỗ. */
export function BookReaderOptions() {
  const { preferences, choose } = useReaderPreferences();
  /** Chủ đề web đặt cho vùng đọc, dùng khi người đọc chưa chọn. */
  const [siteTheme, setSiteTheme] = useState<string>();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSiteTheme(root.current?.closest<HTMLElement>("[data-style]")?.dataset["theme"]);
  }, [preferences]);

  if (!preferences) return null;
  const theme = preferences.theme ?? siteTheme;
  const sizeId = preferences.textSize ?? DEFAULT_TEXT_SIZE;
  const viewId = preferences.view ?? DEFAULT_READER_VIEW;

  return (
    <div data-part="nav-shell" data-nav="options" ref={root}>
      <div data-block="reader-options">
        <details>
          <summary data-part="summary">Tùy chọn đọc</summary>
          <div data-part="panel">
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
            <div data-part="choices" role="group" aria-label="Cách đọc">
              {READER_VIEWS.map((view) => (
                <button
                  key={view.id}
                  type="button"
                  aria-pressed={view.id === viewId}
                  onClick={() => choose({ view: view.id })}
                >
                  {view.label}
                </button>
              ))}
            </div>
          </div>
        </details>
      </div>
    </div>
  );
}
