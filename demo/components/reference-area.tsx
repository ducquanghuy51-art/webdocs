"use client";

import type { ReactNode } from "react";

import { useThemeChoice } from "./theme-choice";

/** Tên chủ đề trong CSS mẫu cũ. */
const OLD_NAMES = { paper: "giay", sepia: "sepia", night: "dem" } as const;

export function ReferenceArea({ children }: { children: ReactNode }) {
  const [theme] = useThemeChoice();
  return (
    <div
      className={`design-a theme-${OLD_NAMES[theme]}`}
      style={{ background: "var(--bg)", color: "var(--text)", minHeight: "100vh" }}
    >
      {children}
    </div>
  );
}
