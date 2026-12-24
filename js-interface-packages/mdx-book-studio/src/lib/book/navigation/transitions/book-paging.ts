// Tính toán của chế độ lật trang (M10). File này không chạy gì trên trình duyệt: các hàm chỉ
// nhận số và trả số, để test được mà không cần màn hình.

/** Bước nhảy giữa hai trang liền nhau, tính bằng điểm ảnh: bề rộng một trang cộng khe giữa hai cột. */
export function pageStep(pageWidth: number, gap: number): number {
  return Math.max(1, pageWidth + gap);
}

/**
 * Số trang. Trình duyệt xếp mỗi trang thành một cột; `scrollWidth` là bề rộng toàn bộ các cột
 * (n trang rộng n * pageWidth + (n - 1) * gap). Luôn có ít nhất một trang.
 */
export function pageCount(scrollWidth: number, pageWidth: number, gap: number): number {
  return Math.max(1, Math.round((scrollWidth + gap) / pageStep(pageWidth, gap)));
}

/** Trang (đếm từ 0) chứa điểm có hoành độ `contentLeft` tính từ mép trái của cột đầu tiên. */
export function pageOfOffset(contentLeft: number, step: number, count: number): number {
  const page = Math.floor((contentLeft + 0.5) / Math.max(1, step));
  return Math.min(Math.max(page, 0), count - 1);
}

export function clampPage(page: number, count: number): number {
  return Math.min(Math.max(page, 0), Math.max(count, 1) - 1);
}

/** Phím lật trang: +1 sang trang sau, -1 về trang trước, 0 là không phải phím lật trang. */
export function keyToPageStep(event: {
  key: string;
  shiftKey?: boolean;
  altKey?: boolean;
  ctrlKey?: boolean;
  metaKey?: boolean;
}): -1 | 0 | 1 {
  // Tổ hợp có Ctrl, Alt, Cmd là phím tắt của trình duyệt (vd. Alt+← là quay lại).
  if (event.altKey || event.ctrlKey || event.metaKey) return 0;
  if (event.key === "ArrowRight" || event.key === "PageDown") return 1;
  if (event.key === "ArrowLeft" || event.key === "PageUp") return -1;
  return 0;
}

/**
 * Cú vuốt ngang: vuốt sang trái (dx âm) là sang trang sau. Chỉ tính khi vuốt đủ dài và nghiêng
 * về chiều ngang, để cuộn dọc trong khối cao không bị hiểu nhầm là lật trang.
 */
export function swipeToPageStep(dx: number, dy: number, minDistance = 48): -1 | 0 | 1 {
  if (Math.abs(dx) < minDistance || Math.abs(dx) < Math.abs(dy) * 1.5) return 0;
  return dx < 0 ? 1 : -1;
}

/** Trang gần nhất với vị trí cuộn hiện tại; dùng khi trình duyệt tự cuộn (Tab, liên kết) làm lệch trang. */
export function snapPage(scrollLeft: number, step: number, count: number): number {
  return clampPage(Math.round(scrollLeft / Math.max(1, step)), count);
}

/**
 * Phần tử mà phím mũi tên thuộc về chính nó, không phải để lật trang: ô nhập, hàng tab (nhiều cách
 * giải, lời giải), thanh trượt, video, âm thanh, mô phỏng, ô xem nhanh đang mở.
 */
export const KEY_OWNER_SELECTOR = [
  "input",
  "textarea",
  "select",
  "[contenteditable='']",
  "[contenteditable='true']",
  "[role='tab']",
  "[role='tablist']",
  "[role='slider']",
  "[role='listbox']",
  "[role='menu']",
  "video",
  "audio",
  "iframe",
  "[data-block='video']",
  "[data-block='audio']",
  "[data-block='simulation']",
  "[popover]",
].join(", ");

/** `target` thuộc một khối tự dùng phím mũi tên thì phím không lật trang. */
export function keyBelongsToBlock(target: { closest?: (selector: string) => unknown } | null): boolean {
  return typeof target?.closest === "function" && target.closest(KEY_OWNER_SELECTOR) !== null;
}
