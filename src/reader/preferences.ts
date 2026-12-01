// Lựa chọn theo máy đang đọc: chủ đề và cỡ chữ (M2 nhóm 2). File này không chạy gì trên
// trình duyệt, nên trang chạy ở máy chủ nạp được.
import { CLASSIC_THEMES } from "./themes/classic/theme-root.tsx";

/** Cỡ chữ thân bài. Giá trị thật nằm ở theme.css; hai nơi được test giữ khớp nhau. */
export const TEXT_SIZES = [
  { id: "small", label: "Nhỏ", px: 18 },
  { id: "medium", label: "Vừa", px: 21 },
  { id: "large", label: "Lớn", px: 24 },
  { id: "x-large", label: "Rất lớn", px: 27 },
] as const;

export type TextSizeId = (typeof TEXT_SIZES)[number]["id"];

export const DEFAULT_TEXT_SIZE: TextSizeId = "medium";

export function isTextSizeId(value: unknown): value is TextSizeId {
  return TEXT_SIZES.some((size) => size.id === value);
}

export const PREFERENCE_KEYS = {
  theme: "mdx-books.theme",
  textSize: "mdx-books.text-size",
} as const;

/** Thuộc tính đặt trên thẻ <html>; CSS của theme bám vào đó. */
export const PREFERENCE_ATTRIBUTES = {
  theme: "data-reader-theme",
  textSize: "data-reader-size",
} as const;

const entry = (key: keyof typeof PREFERENCE_KEYS, ids: readonly string[]) =>
  JSON.stringify([PREFERENCE_KEYS[key], PREFERENCE_ATTRIBUTES[key], ids]);

/**
 * Đoạn mã chạy **trước khi trang được vẽ**, để người chọn chủ đề Đêm hay cỡ chữ khác không
 * thấy nền sáng, cỡ chữ cũ lóe lên. Web đặt nó trong <head> của khung trang gốc:
 * `<script dangerouslySetInnerHTML={{ __html: READER_PREFERENCES_SCRIPT }} />`
 * và thêm `suppressHydrationWarning` cho thẻ <html>.
 */
export const READER_PREFERENCES_SCRIPT = `(function(){var e=document.documentElement;[${entry(
  "theme",
  CLASSIC_THEMES.map((theme) => theme.id),
)},${entry(
  "textSize",
  TEXT_SIZES.map((size) => size.id),
)}].forEach(function(p){try{var v=localStorage.getItem(p[0]);if(p[2].indexOf(v)>=0)e.setAttribute(p[1],v)}catch(x){}})})()`;
