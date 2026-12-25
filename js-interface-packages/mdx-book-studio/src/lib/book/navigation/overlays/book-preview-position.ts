// Chỗ đặt ô nổi. Tách riêng để kiểm được không cần trình duyệt.

/** Hẹp hơn mốc này thì ô là tấm hiện từ mép dưới (CSS lo vị trí). */
export const SHEET_BELOW = 600;
const GAP = 8;
const EDGE = 12;

interface Box {
  top: number;
  bottom: number;
  left: number;
}

interface Size {
  width: number;
  height: number;
}

/**
 * Ưu tiên đặt dưới dẫn chiếu; không đủ chỗ thì đặt phía trên; cả hai đều không đủ thì
 * dán vào mép dưới. Luôn nằm trọn trong chiều ngang màn hình.
 */
export function placePopup(link: Box, popup: Size, screen: Size): { top?: number; left?: number } {
  if (screen.width < SHEET_BELOW) return {};
  const below = link.bottom + GAP;
  const above = link.top - GAP - popup.height;
  const top =
    below + popup.height <= screen.height - EDGE
      ? below
      : above >= EDGE
        ? above
        : Math.max(EDGE, screen.height - EDGE - popup.height);
  const left = Math.max(EDGE, Math.min(link.left, screen.width - EDGE - popup.width));
  return { top: Math.round(top), left: Math.round(left) };
}

export { placePopup as placeBookPreviewPopup };
