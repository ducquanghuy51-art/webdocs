"use client";

// M8 nhóm 1: nút chọn phương án và chế độ màu cho trang so sánh. Lựa chọn lưu trong
// trình duyệt nên khung bài đổi theo ngay, không tải lại và không mất chỗ đang cuộn.
import type { ReactNode } from "react";

import { CLASSIC_THEMES, isClassicThemeId, type ClassicThemeId } from "../../src/reader/themes/classic/theme-root";
import { DeviceFrame } from "./device-frame";
import { useStoredChoice } from "./theme-choice";

const DRAFTS = [
  { id: "a", label: "N-A Vở ô li", note: "Nền kẻ ô mờ, tiêu đề chữ viết tay (Patrick Hand), thân bài Nunito, khối đóng khung nét mảnh." },
  { id: "b", label: "N-B Sổ ghi chép", note: "Nền kẻ dòng, vạch lề dọc, tiêu đề Itim, thân bài Nunito, nhãn khối tô kiểu bút dạ quang." },
  { id: "c", label: "N-C Giấy dán", note: "Nền trơn, nhãn viết tay (Patrick Hand), lưu ý và các khối phụ như mẩu giấy dán vào trang." },
] as const;

type DraftId = (typeof DRAFTS)[number]["id"];

const isDraftId = (value: unknown): value is DraftId => DRAFTS.some((draft) => draft.id === value);

const useDraft = () => useStoredChoice<DraftId>("mdx-books.draft", isDraftId, "a");
// Ba chế độ màu dùng cùng tên với các theme đang có, nhưng lưu riêng để không đổi lựa chọn của đường đọc thường.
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
    <div data-style="notebook-draft" data-draft={draft} data-theme={mode}>
      {children}
    </div>
  );
}
