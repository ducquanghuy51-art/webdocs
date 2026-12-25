"use client";

import {
  FastTableView as UnifiedFastTableView,
  type FastTableData,
} from "@webdocs/scene-renderer";

import type { BookThemeId } from "../../../schema/document.ts";
import { useBookStyle } from "../../core/runtime/book-style-context.tsx";
import { useReadingMode } from "../../core/runtime/reading-mode-context.tsx";

export interface FastTableViewProps {
  data: FastTableData;
  bookTheme?: BookThemeId;
  compact?: boolean;
  className?: string;
}

export function FastTableView({
  data,
  bookTheme,
  compact = false,
  className,
}: FastTableViewProps) {
  const contextStyle = useBookStyle();
  const edition = useReadingMode();
  return (
    <UnifiedFastTableView
      data={data}
      theme={bookTheme ?? contextStyle}
      edition={edition}
      medium="book"
      compact={compact}
      className={className}
    />
  );
}
