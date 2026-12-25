import { MEDIUM_TUNING_LIMITS } from './contract.js';
import type { InterfaceMedium, MediumTuning, TuningValues } from './contract.js';

/**
 * Giá trị gốc khi studio không khai báo gì. Cỡ chữ lấy theo khung slide 1280×720,
 * vì guide-008 (bảng 4.4) coi slide là mức chuẩn.
 */
export function baseTuning(medium: InterfaceMedium): TuningValues {
  return {
    textSizes: { display: 64, title: 40, subtitle: 26, body: 22, label: 16, caption: 16, figureLabel: 14, code: 18 },
    lineHeights: { display: 1.2, heading: 1.3, body: 1.55, code: 1.5 },
    measureCh: 62,
    strokeMultiplier: 1,
    density: 1,
    shadow: 'none',
    glow: 'none',
    grain: 'none',
    motion: { driver: MEDIUM_TUNING_LIMITS[medium].motionDriver, tempo: 1 },
    readingModes: ['screen', 'paper'],
  };
}

/** EB Garamond có chữ thường thấp hơn ba phông thân còn lại nên cần cỡ lớn hơn để trông bằng nhau. */
const SERIF_SIZE_REASON = 'Chữ thường của EB Garamond thấp, tăng cỡ để trông bằng các theme khác';

export const VIDEO_TUNING: MediumTuning<'video'> = {
  medium: 'video',
  all: {
    textSizes: {
      value: { display: 96, title: 60, subtitle: 38, body: 30, label: 22, caption: 20, figureLabel: 18, code: 26 },
      reasonVi: 'Khung 1920×1080 thường được xem thu nhỏ trên điện thoại',
    },
    measureCh: { value: 54, reasonVi: 'Chữ chỉ hiện vài giây nên dòng phải ngắn hơn slide' },
    strokeMultiplier: { value: 1.18, reasonVi: 'Nén video làm mờ và mất nét mảnh' },
    density: { value: 1.3, reasonVi: 'Khung lớn hơn slide 1,5 lần nên khoảng cách cũng phải rộng ra' },
    shadow: { value: 'restrained', reasonVi: 'Tách các lớp khi cảnh chuyển động' },
    glow: { value: 'subtle', reasonVi: 'Dẫn mắt tới điểm nhấn trên nền tối' },
  },
  byTheme: {
    editorial: {
      textSizes: {
        value: { display: 104, title: 66, subtitle: 42, body: 34, label: 25, caption: 23, figureLabel: 21, code: 26 },
        reasonVi: SERIF_SIZE_REASON,
      },
      strokeMultiplier: { value: 1.15, reasonVi: 'Giữ nét mảnh của sách in, chỉ tăng ở mức thấp nhất' },
      glow: { value: 'none', reasonVi: 'Phát sáng trên nền giấy ngà trông như vết bẩn' },
      grain: { value: 'subtle', reasonVi: 'Hạt giấy ngà, đồng thời che vằn màu khi nén' },
    },
    chalkboard: {
      glow: { value: 'none', reasonVi: 'Phấn không phát sáng' },
      grain: { value: 'subtle', reasonVi: 'Bụi phấn trên mặt bảng' },
    },
  },
};

export const SLIDE_TUNING: MediumTuning<'slide'> = {
  medium: 'slide',
  all: {
    shadow: { value: 'subtle', reasonVi: 'Máy chiếu làm nhạt màu nền nên cần bóng rất nhẹ để tách thẻ' },
  },
  byTheme: {
    editorial: {
      textSizes: {
        value: { display: 70, title: 44, subtitle: 29, body: 25, label: 18, caption: 18, figureLabel: 16, code: 18 },
        reasonVi: SERIF_SIZE_REASON,
      },
    },
    blueprint: {
      shadow: { value: 'none', reasonVi: 'Bản vẽ kỹ thuật tách khối bằng đường kẻ' },
    },
  },
};

export const BOOK_TUNING: MediumTuning<'book'> = {
  medium: 'book',
  all: {
    textSizes: {
      value: { display: 40, title: 28, subtitle: 20, body: 18, label: 14, caption: 14, figureLabel: 12, code: 15 },
      reasonVi: 'Đọc gần trên màn hình và trên giấy A4; thân bài 18px là cỡ chủ dự án đã duyệt cho sách',
    },
    lineHeights: {
      value: { display: 1.2, heading: 1.3, body: 1.65, code: 1.55 },
      reasonVi: 'Đọc lâu, dấu tiếng Việt chồng hai tầng cần dòng thoáng',
    },
    measureCh: { value: 68, reasonVi: 'Bề rộng cột đọc quen thuộc của sách' },
    strokeMultiplier: { value: 0.9, reasonVi: 'Nhìn gần và in ở độ phân giải cao, nét mảnh vẫn rõ' },
    readingModes: {
      value: ['screen', 'paper', 'sepia', 'night'],
      reasonVi: 'Sách được đọc lâu, ở nhiều điều kiện sáng và được in',
    },
  },
  byTheme: {
    editorial: {
      textSizes: {
        value: { display: 44, title: 31, subtitle: 22, body: 21, label: 16, caption: 16, figureLabel: 14, code: 15 },
        reasonVi: `${SERIF_SIZE_REASON}; thân bài 21px là cỡ chủ dự án đã duyệt cho sách`,
      },
    },
  },
};

export const MEDIUM_TUNINGS: { readonly [M in InterfaceMedium]: MediumTuning<M> } = {
  video: VIDEO_TUNING,
  slide: SLIDE_TUNING,
  book: BOOK_TUNING,
};
