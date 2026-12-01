"use client";

import { createContext, type ReactNode } from "react";

export interface PreviewSlots {
  /** `id` của đoạn văn đang được chèn ô xem nhanh ngay bên dưới, và nội dung ô. */
  active: { slot: string; panel: ReactNode } | null;
}

/** `null`: web không bật xem nhanh. */
export const PreviewContext = createContext<PreviewSlots | null>(null);
