"use client";

// M7 nhóm 1: nút chọn phương án và chế độ màu cho trang so sánh. Lựa chọn lưu trong
// trình duyệt nên khung bài đổi theo ngay, không tải lại và không mất chỗ đang cuộn.
import type { ReactNode } from "react";

import { CLASSIC_THEMES, isClassicThemeId, type ClassicThemeId } from "../../src/reader/themes/classic/theme-root";
import { DeviceFrame } from "./device-frame";
import { useStoredChoice } from "./theme-choice";

const DRAFTS = [
  { id: "a", label: "M-A Phẳng", note: "Chữ Inter, nền trơn, khối phân biệt bằng vạch màu và khoảng trắng." },
  { id: "b", label: "M-B Thẻ", note: "Chữ Be Vietnam Pro, nền nhạt, mỗi khối là một thẻ bo góc." },
  { id: "c", label: "M-C Tạp chí", note: "Tiêu đề Be Vietnam Pro lớn đậm, thân bài Inter thoáng, màu nhấn mạnh." },
] as const;

type DraftId = (typeof DRAFTS)[number]["id"];

const isDraftId = (value: unknown): value is DraftId => DRAFTS.some((draft) => draft.id === value);

const useDraft = () => useStoredChoice<DraftId>("mdx-books.draft", isDraftId, "a");
// Ba chế độ màu dùng cùng tên với classic, nhưng lưu riêng để không đổi lựa chọn của đường đọc thường.
const useMode = () => useStoredChoice<ClassicThemeId>("mdx-books.draft-mode", isClassicThemeId, "paper");

export function DraftCompare() {
  const [draft, chooseDraft] = useDraft();
  const [mode, chooseMode] = useMode();
  return (
    <>
      <div data-part="toolbar" role="group" aria-label="Phương án">
        {DRAFTS.map((item) => (
          <button key={item.id} type="button" aria-pressed={item.id === draft} onClick={() => chooseDraft(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <p>{DRAFTS.find((item) => item.id === draft)?.note}</p>
      <div data-part="toolbar" role="group" aria-label="Chế độ màu">
        {CLASSIC_THEMES.map((item) => (
          <button key={item.id} type="button" aria-pressed={item.id === mode} onClick={() => chooseMode(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <DeviceFrame src="/theme-drafts/frame" title="Bài theo phương án đang chọn" />
    </>
  );
}

export function DraftArea({ children }: { children: ReactNode }) {
  const [draft] = useDraft();
  const [mode] = useMode();
  return (
    <div data-style="modern-draft" data-draft={draft} data-theme={mode}>
      {children}
    </div>
  );
}
