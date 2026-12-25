"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { BookThemeId } from "../../../schema/document.ts";

const BookStyleContext = createContext<BookThemeId>("editorial");

export function BookStyleProvider({
  style,
  children,
}: {
  style: BookThemeId;
  children: ReactNode;
}) {
  return <BookStyleContext.Provider value={style}>{children}</BookStyleContext.Provider>;
}

export function useBookStyle(): BookThemeId {
  return useContext(BookStyleContext);
}
