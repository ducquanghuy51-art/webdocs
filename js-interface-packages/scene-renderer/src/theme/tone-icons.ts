import type { Tone } from './contract.js';

/**
 * Biểu tượng nét của năm sắc thái, dùng chung cho hộp ghi chú của video, slide và sách.
 * Mỗi mục là danh sách `d` của `<path>` trong khung 24×24, vẽ bằng nét (không tô). Mỗi sắc thái một
 * hình ngoài khác nhau, để nhận ra khi in đen trắng hoặc không phân biệt được màu.
 */
export const TONE_ICON_PATHS: Readonly<Record<Tone, readonly string[]>> = {
  neutral: ['M5 3.5h9.5L19 8v12.5H5z', 'M8.5 11.5h7M8.5 15.5h5'],
  info: ['M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z', 'M12 11v5.5M12 7.6v.1'],
  success: ['M3.5 12.8l5.7 5.7L20.5 6'],
  warning: ['M12 3L2.5 20h19z', 'M12 9.5v5M12 17.2v.1'],
  danger: ['M8 2.8h8L21.2 8v8L16 21.2H8L2.8 16V8z', 'M9 9l6 6M15 9l-6 6'],
};
