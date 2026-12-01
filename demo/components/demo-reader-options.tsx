"use client";

import { ReaderOptions } from "../../src/reader/reader-options";
import { useOptionsStyle } from "./theme-choice";

/** Tùy chọn đọc của thư viện, theo phương án đang chọn để so (M2 nhóm 2). */
export function DemoReaderOptions() {
  const [layout] = useOptionsStyle();
  return <ReaderOptions layout={layout} />;
}
