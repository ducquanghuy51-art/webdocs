// Ảnh có sẵn (M2 nhóm 4), lớp nối với trình biên dịch. Thư viện **không đặt địa chỉ ảnh**: web đưa vào hàm `assetUrl`.
import type { ImageFile } from "../../../schema/assets.ts";
import type { AssetUrl } from "../../core/links/links.ts";
import { BookFrameImage } from "./book-frame-image.tsx";

interface BookImageProps {
  image: ImageFile;
  /** `null`: ảnh của cả cuốn (bìa). */
  lessonId: string | null;
  alt: string;
  assetUrl?: AssetUrl;
  /** Ảnh ở đầu trang tải ngay; ảnh trong bài tải khi gần tới. */
  eager?: boolean;
}

export function BookImage({ image, lessonId, alt, assetUrl, eager }: BookImageProps) {
  // Web quên đưa hàm địa chỉ thì báo ngay tại chỗ, không âm thầm bỏ ảnh.
  if (!assetUrl) {
    return (
      <p data-part="missing-image">
        <span>Chưa hiện được ảnh vì trang web chưa khai địa chỉ ảnh.</span> {alt}
      </p>
    );
  }
  return (
    <BookFrameImage
      src={assetUrl({ lessonId, file: image.file })}
      alt={alt}
      // Ghi sẵn kích thước để trang không giật khi ảnh tải xong.
      width={image.width}
      height={image.height}
      eager={eager}
    />
  );
}
