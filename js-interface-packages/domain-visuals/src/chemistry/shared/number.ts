/** Số viết theo cách Việt Nam: dấu phẩy thập phân, dấu trừ thật; bỏ số 0 thừa trừ khi `fixed`. */
export function formatNumber(value: number, digits = 2, fixed = false): string {
  const rounded = Number(value.toFixed(digits)) + 0;
  return (fixed ? rounded.toFixed(digits) : String(rounded)).replace('.', ',').replace('-', '−');
}

/** Số âm đặt trong ngoặc, để viết sau dấu cộng hoặc trừ. */
export const parenthesizeNegative = (text: string): string => (text.startsWith('−') ? `(${text})` : text);

/** Số chữ số thập phân người soạn đã ghi, ví dụ `−393.5` là 1. */
export function decimalPlaces(value: number): number {
  return Math.min(6, String(value).split('.')[1]?.length ?? 0);
}
