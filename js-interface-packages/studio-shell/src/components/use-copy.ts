import { useEffect, useRef, useState } from 'react';

export type CopyState = 'idle' | 'copied' | 'failed';

export const COPY_LABELS: Readonly<Record<CopyState, string>> = {
  idle: 'Sao chép',
  copied: 'Đã sao chép',
  failed: 'Không sao chép được',
};

/** Sao chép vào bộ nhớ tạm; chỉ báo thành công khi trình duyệt đã ghi xong. */
export function useCopy(): readonly [CopyState, (text: string) => void] {
  const [state, setState] = useState<CopyState>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = (text: string) => {
    const settle = (next: CopyState) => {
      setState(next);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setState('idle'), 1600);
    };
    // Trang mở qua http ở máy khác trong mạng không có navigator.clipboard.
    if (!navigator.clipboard) settle('failed');
    else navigator.clipboard.writeText(text).then(() => settle('copied'), () => settle('failed'));
  };
  return [state, copy];
}
