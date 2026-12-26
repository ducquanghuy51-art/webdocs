// Âm thanh tự lưu (M5 nhóm 2). Thư viện **không đặt địa chỉ**: web đưa vào hàm `mediaUrl` (đường trả file phải đi qua cổng đọc:
// `gate.media`, và trả từng đoạn bằng `serveRange`). `preload="none"`: không tải gì trước khi người đọc bấm phát.
import type { ReactNode } from "react";

import type { ContentBlock } from "../../../schema/document.ts";
import type { MediaUrl } from "../../core/links/links.ts";
import { plainText } from "../../core/text/plain-text.ts";

interface BookAudioViewProps {
  block: ContentBlock;
  title: ReactNode;
  /** Bản ghi lời (phần bên trong thẻ). */
  children: ReactNode;
  mediaUrl?: MediaUrl;
}

export function BookAudioView({ block, title, children, mediaUrl }: BookAudioViewProps) {
  const audio = block.audio!;
  const name = plainText(block.title) || "Âm thanh";
  return (
    <figure id={block.id} data-block="audio">
      <div data-part="head">
        <span data-part="label">{block.label}</span>
        {title ? <span data-part="title">{title}</span> : null}
      </div>
      {mediaUrl ? (
        <audio data-part="player" controls preload="none" src={mediaUrl({ lessonId: audio.lessonId, file: audio.file })} aria-label={name}>
          Trình duyệt của bạn không phát được âm thanh này.
        </audio>
      ) : (
        <p data-part="unavailable">Âm thanh chưa khả dụng ở trang này.</p>
      )}
      <p data-part="description">{audio.description}</p>
      {block.children.length ? (
        <details data-part="transcript">
          <summary>Bản ghi lời</summary>
          <div data-part="body">{children}</div>
        </details>
      ) : null}
    </figure>
  );
}