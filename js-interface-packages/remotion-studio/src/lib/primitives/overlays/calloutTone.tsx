import React from 'react';
import type {Tone} from '@webdocs/scene-renderer/theme';

/** Tên của từng sắc thái, dùng khi hộp không có tiêu đề lẫn biểu tượng. */
export const CALLOUT_TONE_LABELS: Readonly<Record<Tone, string>> = {
  neutral: 'Ghi chú',
  info: 'Thông tin',
  success: 'Kết luận',
  warning: 'Lưu ý',
  danger: 'Cảnh báo',
};

// Mỗi sắc thái có viền ngoài khác nhau, để nhận ra khi không phân biệt được màu.
const OUTLINES: Readonly<Record<Tone, React.ReactNode>> = {
  neutral: (
    <>
      <path d="M5 3.5h9.5L19 8v12.5H5z" />
      <path d="M8.5 11.5h7M8.5 15.5h5" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.5M12 7.6v.1" />
    </>
  ),
  success: <path d="M3.5 12.8l5.7 5.7L20.5 6" />,
  warning: (
    <>
      <path d="M12 3L2.5 20h19z" />
      <path d="M12 9.5v5M12 17.2v.1" />
    </>
  ),
  danger: (
    <>
      <path d="M8 2.8h8L21.2 8v8L16 21.2H8L2.8 16V8z" />
      <path d="M9 9l6 6M15 9l-6 6" />
    </>
  ),
};

export interface CalloutToneIconProps {
  tone: Tone;
  color: string;
  size: number | string;
  /** Tên đọc cho trình đọc màn hình. Bỏ trống khi bên cạnh đã có chữ. */
  label?: string;
}

/** Biểu tượng nét của từng sắc thái. */
export const CalloutToneIcon: React.FC<CalloutToneIconProps> = ({tone, color, size, label}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={2.2}
    strokeLinecap="round"
    strokeLinejoin="round"
    data-callout-icon={tone}
    role={label ? 'img' : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : true}
    style={{width: size, height: size, flexShrink: 0, display: 'block'}}
  >
    {OUTLINES[tone]}
  </svg>
);
