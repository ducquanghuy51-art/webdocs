"use client";

import type { ReactNode } from "react";

import { useThemeChoice } from "./theme-choice";

/** Tên chủ đề trong CSS mẫu cũ. */
const OLD_NAMES = { paper: "giay", sepia: "sepia", night: "dem" } as const;

export function ReferenceArea({ children }: { children: ReactNode }) {
  const [theme] = useThemeChoice();
  return (
    <div
      // "v1 khoi k2": kiểu khối "vạch lề" mà chủ dự án đã chọn trong bản mẫu cũ.
      className={`design-a v1 khoi k2 theme-${OLD_NAMES[theme]}`}
      style={{ background: "var(--bg)", color: "var(--text)", minHeight: "100vh" }}
    >
      {children}
    </div>
  );
}
