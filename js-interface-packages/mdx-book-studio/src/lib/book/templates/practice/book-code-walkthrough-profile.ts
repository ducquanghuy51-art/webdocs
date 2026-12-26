// Hồ sơ 9 phần của "Giải thích mã nguồn" ở sách. Không nhập React để công cụ đọc được.
import type { TemplateProfile } from "@webdocs/domain-visuals/contracts";

const TYPICAL = `// Vị trí đầu tiên có arr[i] >= target trong mảng đã sắp tăng.
export function lowerBound(arr: number[], target: number): number {
  let left = 0;
  let right = arr.length;
  while (left < right) {
    const mid = left + ((right - left) >> 1);
    if (arr[mid] < target) left = mid + 1;
    else right = mid;
  }
  return left;
}`;

const LONG = `import heapq

def dijkstra(graph, source):
    """Khoảng cách ngắn nhất từ source đến mọi đỉnh.

    graph[u] là danh sách cặp (v, w), trong đó w >= 0 là trọng số cạnh u -> v.
    """
    dist = {u: float("inf") for u in graph}
    parent = {u: None for u in graph}
    dist[source] = 0
    queue = [(0, source)]

    while queue:
        d, u = heapq.heappop(queue)
        # Bản ghi cũ: đỉnh u đã được cập nhật bằng đường ngắn hơn.
        if d > dist[u]:
            continue

        for v, w in graph[u]:
            candidate = d + w
            if candidate < dist[v]:
                dist[v] = candidate
                parent[v] = u
                heapq.heappush(queue, (candidate, v))

    return dist, parent


def path_to(parent, target):
    """Dựng lại đường đi bằng cách lần ngược theo đỉnh cha."""
    path = []
    while target is not None:
        path.append(target)
        target = parent[target]
    return path[::-1]`;

export const bookCodeWalkthroughProfile: TemplateProfile<"book", "code-walkthrough"> = {
  id: "code-walkthrough",
  medium: "book",
  purposeVi: "Người đọc hiểu đoạn mã làm gì và chỉ ra được dòng giữ cho nó đúng.",
  rules: { pageBreak: "between-items" },
  fields: { code: "Mã nguồn nguyên văn; số dòng do khối mã đánh tự động." },
  capacity: {
    title: { characters: { min: 4, ideal: 32, max: 56 } },
    subtitle: { characters: { min: 0, ideal: 48, max: 90 } },
    code: { lines: { min: 1, ideal: 14, max: 40 } },
  },
  overflow: { strategy: "error", noteVi: "Quá 40 dòng thì hiện thông báo; tách mã theo hàm. Dòng dài tự xuống dòng trong khối." },
  focalPoint: { field: "code", reasonVi: "Khối mã là mảng duy nhất có nền riêng trên trang." },
  layout: "focus",
  samples: {
    typical: {
      anchorId: "tim-can-duoi",
      title: "Tìm cận dưới bằng tìm kiếm nhị phân",
      subtitle: "Giữ bất biến trên nửa khoảng [left, right)",
      code: TYPICAL,
      caption: "Bất biến: mọi phần tử trước left nhỏ hơn target, mọi phần tử từ right trở đi không nhỏ hơn target.",
      highlights: ["Thời gian $O(\\log n)$", "Bộ nhớ $O(1)$"],
    },
    shortest: {
      anchorId: "ham-binh-phuong",
      title: "Bình phương",
      code: "def square(x):\n    return x * x",
    },
    longest: {
      anchorId: "dijkstra-hang-doi-uu-tien",
      eyebrow: "Thuật toán đồ thị",
      title: "Đường đi ngắn nhất Dijkstra với hàng đợi ưu tiên",
      subtitle: "Cài đặt bằng heap nhị phân, bỏ qua bản ghi cũ thay vì giảm khóa trực tiếp trong hàng đợi",
      code: LONG,
      caption: "Thuật toán chỉ đúng khi mọi trọng số không âm; có cạnh âm thì dùng Bellman–Ford.",
      highlights: ["Thời gian $O((V + E)\\log V)$ với đơn đồ thị"],
      footer: "Đỉnh không tới được giữ khoảng cách vô cùng.",
    },
  },
  docs: {
    jsx: `import { BookCodeWalkthroughSection } from "mdx-books/lib";

<BookCodeWalkthroughSection
  anchorId="ham-binh-phuong"
  title="Bình phương"
  code={"def square(x):\\n    return x * x"}
/>`,
  },
};
