// Hồ sơ 9 phần của "Điểm nhấn cốt lõi" ở sách. Không nhập React để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookKeyTakeawayQuoteProfile: TemplateProfile<"book", "key-takeaway-quote"> = {
  id: "key-takeaway-quote",
  medium: "book",
  purposeVi: "Người đọc mang theo đúng một câu đáng nhớ sau mục này.",
  rules: { pageBreak: "keep-together" },
  fields: {
    quote: "Câu cần nhớ: lời trích nguyên văn (đã dịch) hoặc kết luận của tác giả sách.",
    author: "Người nói câu đó; bỏ trống nếu là kết luận của sách.",
    source: "Tác phẩm, năm; chỉ ghi nguồn đã kiểm.",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 24, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 90 } },
    quote: { characters: { min: 20, ideal: 120, max: 240 } },
    author: { characters: { min: 0, ideal: 20, max: 32 } },
    source: { characters: { min: 0, ideal: 40, max: 70 } },
  },
  overflow: { strategy: "error", noteVi: "Quá sức chứa thì hiện thông báo nêu trường sai; câu dài hơn nên tách thành đoạn văn thường." },
  focalPoint: { field: "quote", reasonVi: "Câu trích là khối duy nhất được nhấn, cỡ chữ lớn hơn thân bài." },
  layout: "focus",
  samples: {
    typical: {
      anchorId: "ghi-nho-phat-minh",
      title: "Giải toán là khám phá",
      quote: "Một phát minh lớn giải được một bài toán lớn, nhưng lời giải của bất kì bài toán nào cũng có một chút phát minh.",
      author: "George Pólya",
      source: "How to Solve It, 1945, lời tựa",
    },
    shortest: {
      anchorId: "ghi-nho-tuong-quan",
      title: "Ghi nhớ",
      quote: "Tương quan không phải là nhân quả.",
    },
    longest: {
      anchorId: "ghi-nho-nu-hoang-khoa-hoc",
      eyebrow: "Ghi nhớ · Lịch sử toán học",
      title: "Toán học và số học giữa các ngành khoa học tự nhiên",
      subtitle: "Một nhận xét nổi tiếng của Gauss được đồng nghiệp ở Göttingen ghi lại sau khi ông mất",
      quote:
        "Toán học là nữ hoàng của các khoa học, và số học là nữ hoàng của toán học. Bà thường hạ mình giúp đỡ thiên văn học và các khoa học tự nhiên khác, nhưng trong mọi mối quan hệ, vị trí đứng đầu vẫn thuộc về bà.",
      author: "Johann Carl Friedrich Gauss",
      source: "W. Sartorius von Waltershausen, Gauss zum Gedächtniss, 1856",
      caption: "Câu nói được thuật lại trong sách tưởng niệm, không phải trong công trình của Gauss.",
      highlights: ["Số học ở đây là lí thuyết số", "Ứng dụng không làm toán học mất tính độc lập"],
      footer: "Bản tiếng Việt dịch thoát ý từ nguyên văn tiếng Đức.",
    },
  },
  docs: {
    jsx: `import { BookKeyTakeawayQuoteSection } from "mdx-books/lib";

<BookKeyTakeawayQuoteSection
  anchorId="ghi-nho-tuong-quan"
  title="Ghi nhớ"
  quote="Tương quan không phải là nhân quả."
/>`,
  },
};
