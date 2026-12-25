import React from 'react';
import {TONE_ICON_PATHS, type Tone} from '@webdocs/scene-renderer/theme';

/** Tên của từng sắc thái, dùng khi hộp không có tiêu đề lẫn biểu tượng. */
export const CALLOUT_TONE_LABELS: Readonly<Record<Tone, string>> = {
  neutral: 'Ghi chú',
  info: 'Thông tin',
  success: 'Kết luận',
  warning: 'Lưu ý',
  danger: 'Cảnh báo',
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
    {TONE_ICON_PATHS[tone].map((d) => (
      <path key={d} d={d} />
    ))}
  </svg>
);
