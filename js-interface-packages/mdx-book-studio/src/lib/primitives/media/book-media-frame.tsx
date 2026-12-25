import type { MediaFrameProps, PrimitiveNativePropsMap } from "@webdocs/domain-visuals/contracts";

import { BookPrimitiveFrame, SMALL_TEXT } from "../surfaces/book-primitive-frame.tsx";
import { BookFrameImage } from "./book-frame-image.tsx";

export type BookMediaFrameProps = MediaFrameProps & PrimitiveNativePropsMap["book"]["MediaFrame"];

/** Khung ảnh (`src` kèm `alt`) hoặc nội dung tự vẽ (`children`), có chú thích và nguồn. */
export function BookMediaFrame({ src, alt, children, source, aspectRatio, fit = "contain", eager, title, caption, className, style }: BookMediaFrameProps) {
  return (
    <BookPrimitiveFrame block="book-media-frame" title={title} caption={caption} className={className} style={style}>
      <div data-part="media" style={{ aspectRatio, width: "100%", minWidth: 0, overflow: "hidden", borderRadius: "var(--theme-radius-md)" }}>
        {src !== undefined ? (
          <BookFrameImage
            src={src}
            alt={alt}
            eager={eager}
            style={{
              display: "block",
              margin: "0 auto",
              maxWidth: "100%",
              width: aspectRatio ? "100%" : undefined,
              height: aspectRatio ? "100%" : "auto",
              objectFit: fit,
            }}
          />
        ) : (
          children
        )}
      </div>
      {source ? (
        <div data-part="media-source" style={{ fontSize: SMALL_TEXT, color: "var(--theme-text-secondary)" }}>
          Nguồn: {source.normalize("NFC")}
        </div>
      ) : null}
    </BookPrimitiveFrame>
  );
}
