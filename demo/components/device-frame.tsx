"use client";

import { useState } from "react";

import { ThemeButtons, TocButtons, useThemeChoice, useTocChoice } from "./theme-choice";

const SIZES = [
  { id: "phone", label: "Điện thoại (375)", width: "375px" },
  { id: "tablet", label: "Máy tính bảng (768)", width: "768px" },
  { id: "desktop", label: "Máy tính", width: "calc(100% - 2px)" },
  { id: "wide", label: "Máy tính rộng (1280)", width: "1280px" },
] as const;

type SizeId = (typeof SIZES)[number]["id"];

/** Bài nằm trong khung nhúng, nên dàn trang theo đúng bề rộng của khung. */
export function DeviceFrame({ src, title }: { src: string; title: string }) {
  const [selected, setSelected] = useState<SizeId>("desktop");
  const size = SIZES.find((item) => item.id === selected) ?? SIZES[2];
  const [theme, chooseTheme] = useThemeChoice();
  const [toc, chooseToc] = useTocChoice();

  return (
    <>
      <ThemeButtons theme={theme} onChoose={chooseTheme} />
      <TocButtons toc={toc} onChoose={chooseToc} />
      <div data-part="toolbar" role="group" aria-label="Cỡ khung xem">
        {SIZES.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === selected}
            onClick={() => setSelected(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div data-part="stage">
        <iframe data-part="device" src={src} title={title} style={{ width: size.width }} />
      </div>
    </>
  );
}
