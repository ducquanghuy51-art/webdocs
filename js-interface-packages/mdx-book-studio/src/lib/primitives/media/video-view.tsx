// Video nhúng từ YouTube hoặc Vimeo (M5 nhóm 2). Địa chỉ khung do thư viện dựng từ `provider` và `video` (không nhận địa chỉ tự do).
// Mặc định **không tải gì từ nhà cung cấp**: khung chỉ được dựng khi người đọc bấm "Xem video" (xem video-player.tsx).
// Video KHÔNG được cổng đọc bảo vệ: ai biết mã đều xem được trên nhà cung cấp (xem docs/technical/reader-gate.md).
import type { ReactNode } from "react";

import { videoEmbedUrl, videoWatchUrl } from "../../../schema/assets.ts";
import type { ContentBlock } from "../../../schema/document.ts";
import { plainText } from "../../core/text/plain-text.ts";
import { BookVideoPlayer } from "./video-player.tsx";

const PROVIDER_NAME = { youtube: "YouTube", vimeo: "Vimeo" } as const;

interface BookVideoViewProps {
  block: ContentBlock;
  title: ReactNode;
  /** Chú thích. */
  children: ReactNode;
}

export function BookVideoView({ block, title, children }: BookVideoViewProps) {
  const video = block.video!;
  const name = plainText(block.title) || "Video";
  return (
    <figure id={block.id} data-block="video">
      <BookVideoPlayer
        embedUrl={videoEmbedUrl(video)}
        name={name}
        summary={
          <>
            <span data-part="label">{block.label}</span>
            {title ? <span data-part="title">{title}</span> : null}
            <span data-part="action">Xem video</span>
          </>
        }
      />
      <p data-part="description">{video.description}</p>
      <p data-part="watch">
        <a href={videoWatchUrl(video)} rel="noopener noreferrer">
          {`Xem trên ${PROVIDER_NAME[video.provider]}`}
        </a>
      </p>
      {block.children.length ? <figcaption data-part="caption">{children}</figcaption> : null}
    </figure>
  );
}