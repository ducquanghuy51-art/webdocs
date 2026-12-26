// Hồ sơ 9 phần của "Mở đầu bài học" ở sách. Không nhập React để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

export const bookLessonIntroProfile: TemplateProfile<"book", "lesson-intro"> = {
  id: "lesson-intro",
  medium: "book",
  purposeVi: "Người đọc biết bài này thuộc đâu và học xong phải làm được những gì.",
  rules: { pageBreak: "between-items" },
  fields: {
    objectives: "Mục tiêu bài học, mỗi mục một việc làm được, đánh số theo thứ tự.",
    courseLabel: "Tên môn hoặc chương trình, đứng đầu dòng thông tin.",
    instructor: "Người hoặc tổ soạn bài.",
    durationLabel: "Thời lượng dự kiến, ghi sẵn đơn vị.",
    lead: "Một đoạn ngắn nêu vì sao cần học bài này.",
  },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 90 } },
    objectives: { items: { min: 1, ideal: 3, max: 6 }, characters: { min: 8, ideal: 60, max: 120 } },
    courseLabel: { characters: { min: 2, ideal: 24, max: 48 } },
    instructor: { characters: { min: 2, ideal: 24, max: 48 } },
    durationLabel: { characters: { min: 2, ideal: 12, max: 24 } },
    lead: { characters: { min: 20, ideal: 140, max: 260 } },
  },
  overflow: { strategy: "error", noteVi: "Quá sức chứa thì hiện thông báo nêu trường sai; bài nhiều mục tiêu hơn thì gộp hoặc tách bài." },
  focalPoint: { field: "objectives", reasonVi: "Mục tiêu là phần người đọc quay lại đối chiếu; chỉ nó có nền nhấn." },
  layout: "focus",
  samples: {
    typical: {
      anchorId: "mo-dau-tinh-don-dieu",
      eyebrow: "Bài 1 · Ứng dụng đạo hàm",
      title: "Tính đơn điệu của hàm số",
      subtitle: "Đọc chiều biến thiên từ dấu của đạo hàm",
      courseLabel: "Giải tích 12",
      instructor: "Tổ Toán",
      durationLabel: "2 tiết · 90 phút",
      lead: "Dấu của đạo hàm cho biết hàm số tăng hay giảm trên từng khoảng, trước khi ta vẽ bất kỳ đồ thị nào.",
      objectives: [
        "Phát biểu được liên hệ giữa dấu của $f'(x)$ và tính đơn điệu",
        "Lập được bảng biến thiên của hàm đa thức bậc ba",
        "Chỉ ra được khoảng đồng biến, nghịch biến và điểm cực trị",
      ],
    },
    shortest: { anchorId: "mo-dau-tap-con", title: "Tập con", objectives: ["Nêu được định nghĩa tập con"] },
    longest: {
      anchorId: "mo-dau-dinh-luat-newton",
      eyebrow: "Chủ đề 3 · Động lực học chất điểm",
      title: "Ba định luật Newton và phương pháp phân tích lực",
      subtitle: "Từ quan sát chuyển động hằng ngày đến phương trình động lực học cho từng vật",
      courseLabel: "Vật lý 10 · Chuyên đề nâng cao cho lớp chuyên",
      instructor: "Tổ Vật lý cùng nhóm biên soạn chuyên đề",
      durationLabel: "4 tiết học · 180 phút",
      lead: "Lực không duy trì chuyển động mà làm thay đổi vận tốc. Từ ý đó, ta viết được phương trình động lực học cho một vật hay một hệ vật, rồi dự đoán gia tốc và lực căng trước khi làm thí nghiệm để kiểm tra lại kết quả tính được.",
      objectives: [
        "Phát biểu được ba định luật Newton, nêu rõ hệ quy chiếu quán tính và phạm vi vận tốc mà chúng được áp dụng",
        "Phân biệt được cặp lực cân bằng với cặp lực và phản lực theo điểm đặt của từng lực",
        "Vẽ được giản đồ vật tự do, chọn hệ trục toạ độ thuận lợi và chiếu các lực lên từng trục",
        "Viết được phương trình $\\sum \\vec{F} = m\\vec{a}$ và giải ra gia tốc trên mặt nghiêng có ma sát",
        { title: "Kiểm tra được kết quả", detail: "Đối chiếu đơn vị và các trường hợp giới hạn của góc nghiêng." },
      ],
      highlights: ["Gia tốc cùng hướng với hợp lực"],
      caption: "Trong cả chủ đề, hệ quy chiếu gắn với mặt đất được coi là hệ quy chiếu quán tính.",
      footer: "Lấy $g = 9{,}8\\ \\text{m/s}^2$ khi tính số.",
    },
  },
  docs: {
    jsx: `import { BookLessonIntroSection } from "mdx-books/lib";

<BookLessonIntroSection
  anchorId="mo-dau-tinh-don-dieu"
  title="Tính đơn điệu của hàm số"
  courseLabel="Giải tích 12"
  durationLabel="2 tiết · 90 phút"
  objectives={["Lập được bảng biến thiên của hàm đa thức bậc ba"]}
/>`,
  },
};
