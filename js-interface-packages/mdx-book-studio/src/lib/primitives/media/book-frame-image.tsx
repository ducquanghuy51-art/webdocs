import type { ImgHTMLAttributes } from "react";

/** Thẻ ảnh chung của `BookMediaFrame` và `BookImage` (lớp nối). Ảnh ở đầu trang tải ngay; ảnh trong bài tải khi gần tới. */
export function BookFrameImage({ eager, src, alt, ...image }: ImgHTMLAttributes<HTMLImageElement> & { alt: string; eager?: boolean }) {
  return <img data-part="image" src={src} alt={alt} {...image} loading={eager ? "eager" : "lazy"} decoding="async" />;
}
