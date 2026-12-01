"use client";

import { ThemeButtons, useThemeChoice } from "./theme-choice";

export function CompareFrames({ path }: { path: string }) {
  const [theme, choose] = useThemeChoice();
  return (
    <>
      <ThemeButtons theme={theme} onChoose={choose} />
      <div data-part="compare">
        <figure>
          <figcaption>
            Đối chiếu: CSS mẫu cũ (<a href={`/reference/${path}`}>mở riêng</a>)
          </figcaption>
          <iframe src={`/reference/${path}`} title="Trang đối chiếu" />
        </figure>
        <figure>
          <figcaption>
            Bản mới: theme classic (<a href={`/frame/${path}`}>mở riêng</a>)
          </figcaption>
          <iframe src={`/frame/${path}`} title="Bản mới" />
        </figure>
      </div>
    </>
  );
}
