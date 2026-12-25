"use client";

// Khung video chỉ được dựng khi người đọc BẤM "Xem video" (M5 nhóm 2). Vì sao cần mã chạy trên trình duyệt: một <iframe> đặt sẵn
// trong <details> đóng vẫn bị trình duyệt tải (đã thấy ở Chromium), tức là mở trang đã gửi yêu cầu tới YouTube hay Vimeo. Ở đây
// khung không tồn tại cho tới khi bấm; đóng lại thì khung bị gỡ (video dừng). Tắt JavaScript: dùng liên kết tới trang xem.
import { useState, type ReactNode } from "react";

/**
 * Chuỗi `sandbox` của khung video. `allow-same-origin` ở đây chỉ cho **trình phát** dùng nguồn gốc riêng của nó
 * (youtube-nocookie.com, player.vimeo.com), không phải nguồn gốc của web. Tuyệt đối không thêm `allow-top-navigation`,
 * `allow-popups`, `allow-forms`.
 */
export const VIDEO_SANDBOX = "allow-scripts allow-same-origin allow-presentation";

interface BookVideoPlayerProps {
  /** Địa chỉ khung (do `videoEmbedUrl` dựng; chỉ tới youtube-nocookie.com hoặc player.vimeo.com). */
  embedUrl: string;
  /** Tên video, làm `title` của khung. */
  name: string;
  /** Phần đầu của mục gập. */
  summary: ReactNode;
  /** Mở sẵn (khung tải ngay). Mặc định đóng. */
  defaultOpen?: boolean;
}

export function BookVideoPlayer({ embedUrl, name, summary, defaultOpen = false }: BookVideoPlayerProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <details data-part="player" open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary data-part="head">{summary}</summary>
      {open ? (
        <iframe
          data-part="frame"
          src={embedUrl}
          title={`Video: ${name}`}
          sandbox={VIDEO_SANDBOX}
          allow="fullscreen; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          width="100%"
        />
      ) : (
        <noscript>
          <p data-part="needs-script">Cần bật JavaScript để xem video tại đây. Dùng liên kết &quot;Xem trên ...&quot; bên dưới.</p>
        </noscript>
      )}
    </details>
  );
}