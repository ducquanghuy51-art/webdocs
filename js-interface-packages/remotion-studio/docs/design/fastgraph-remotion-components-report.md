# Báo cáo: Hệ thống Remotion Components cần thiết để khai thác tối đa sức mạnh của `fastgraph`

Tài liệu này đối chiếu toàn bộ năng lực của [fastgraph-ver-2](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastgraph-ver-2/src/index.ts) với tập component hiện có trong [@lib/math](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/index.ts), [@lib/charts](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/charts/index.ts), [@lib/code](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/code/index.ts) và [jsCompute.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/adapters/jsCompute.tsx), từ đó đề xuất hệ thống **Remotion Components & Adapters** cần xây dựng để trình diễn trực quan Lý thuyết Đồ thị, Thuật toán và Tin học Chuyên.

---

## 1. Đối chiếu hiện trạng: `fastgraph` đã có gì vs `Remotion-Components` đã phủ tới đâu?

| Nhóm chức năng của `fastgraph` | Hàm / Cấu trúc tiêu biểu trong `fastgraph-ver-2` | Hiện có ở `Remotion-Components` | Mức độ bao phủ |
| :--- | :--- | :--- | :--- |
| **Đồ thị cơ bản & Bố trí đỉnh-cạnh** | `createGraph`, `createGraphFromPoints`, `createGraphFromPrufer`, `transformGraph`, `toPruferCode` | Mới có `SceneIRCanvas` tĩnh/đơn giản; **chưa có** `GraphCanvas` chuyên dụng | **Thiếu (0%)** |
| **Duyệt đồ thị & Đường đi ngắn nhất / MST** | `traverseGraph` (BFS/DFS), `dijkstra`, `bellmanFord`, `floydWarshall`, `solveMST` | Có `TraceTruthTable` (`@lib/charts`) & `ExecutionWatchPanel` (`@lib/code`), chưa có bộ diễn hoạt trên đồ thị | **Thấp (~15%)** |
| **Luồng cực đại & Cặp ghép (Flow & Matching)** | `computeMaxFlow`, `solveBipartiteMatching`, `solveGeneralMatching`, `solveArborescence` | *Chưa có* | **Thiếu (0%)** |
| **Cây, DSU, DAG, Liên thông mạnh** | `analyzeTree`, `analyzeTreeDecomposition`, `DisjointSet`, `LinkCutTree`, `analyzeDag`, `analyzeConnectivity` | *Chưa có* (`ProbabilityTree` chỉ dành cho xác suất) | **Thiếu (0%)** |
| **Euler, Hamilton, Tô màu, 2-SAT** | `solveEuler`, `explainEuler`, `solveHamilton`, `colorGraph`, `solveTwoSat` | *Chưa có* | **Thiếu (0%)** |
| **Ma trận kề, Bảng bậc, Bảng vết** | `renderMatrix`, `renderDegreeTable`, `renderTraceTable`, `renderProofBox` | Có `HeatmapMatrix`, `DataTable`, `TraceTruthTable` ở `@lib/charts`, nhưng **chưa có adapter `fromFastGraph*`** | **Trung bình (~40%)** |
| **Hình học tổ hợp & Lát gạch lưới** | `computeConvexHull`, `analyzeLatticePolygon`, `solveGridTiling`, `computeFarey` | Có `GeometryCanvas` + `CombinatorialGrid` (`@lib/math`), chưa có adapter nối trực tiếp | **Trung bình (~50%)** |

---

## 2. Danh sách các Remotion Component cần xây dựng (chia theo mức ưu tiên)

> **Đề xuất vị trí đặt:** Đặt tại `@lib/math` (hoặc tạo thư viện con/nhóm `math-fastgraph` trong `@lib/math` theo kiến trúc DAG hiện hành của `AGENTS.md`, dùng `useSafeFrame()`, `useVideoTheme()`, `SvgLatex`, `useSvgId()`).

### Nhóm P0 — Nền tảng Đồ thị & Diễn hoạt Thuật toán Cốt lõi

#### 1. `GraphCanvas`, `GraphNode` & `GraphEdge`
- **Khai thác API `fastgraph`:** `createGraph`, `createGraphFromPoints`, `transformGraph`, `colorGraph`, `analyzeConnectivity`.
- **Vai trò:** Bộ 3 thành phần gốc để vẽ bất kỳ đồ thị có hướng/vô hướng, có trọng số hoặc đa đồ thị nào:
  - `GraphCanvas`: Tự động căn khung (auto-fit bounding box) từ tọa độ đỉnh (hoặc tự dàn vòng tròn `circular` / lưới `grid` nếu đỉnh chưa có tọa độ), cung cấp `GraphContext` (`toSvgX`, `toSvgY`).
  - `GraphNode`: Vẽ đỉnh tròn kèm tên LaTeX, hỗ trợ tô màu theo nhóm (`colorGraph` / `SCC`), badge nhãn phụ bên trên/dưới đỉnh (ví dụ giá trị khoảng cách $d[u] = 5$ trong Dijkstra).
  - `GraphEdge`: Vẽ cạnh thẳng hoặc cong (khi có 2 chiều ngược nhau $u \leftrightarrow v$), mũi tên có hướng, trọng số cạnh nằm trên nền halo dễ đọc, trạng thái nét (`default | active | highlighted | dimmed | dashed`).

#### 2. `GraphAlgorithmPlayer` (Bộ diễn hoạt từng bước)
- **Khai thác API `fastgraph`:** `dijkstra`, `bellmanFord`, `floydWarshall`, `traverseGraph` (BFS/DFS), `solveMST` (Kruskal/Prim), `solveEuler`, `solveHamilton`.
- **Vai trò:** Nhận danh sách bước `steps` (mỗi bước gồm: `activeNodeIds`, `visitedNodeIds`, `activeEdgeIds`, `selectedEdgeIds`, `nodeBadges` như $d[u]$, và `caption`), tự động đồng bộ chuyển trạng thái đỉnh/cạnh mượt mà theo `frame` kèm thanh hiển thị bước đang chạy.

#### 3. `MinHeapQueueView` & `GraphMatrixAdapter`
- **Khai thác API `fastgraph`:** `MinHeap`, `renderMatrix`, `renderDegreeTable`, `renderTraceTable`.
- **Vai trò:**
  - `MinHeapQueueView`: Hiển thị trực quan hàng đợi ưu tiên `(u, dist)` hoặc ngăn xếp/hàng đợi BFS/DFS chạy song song bên cạnh `GraphCanvas`.
  - Kết nối `renderMatrix` $\rightarrow$ `HeatmapMatrix` (`@lib/charts`) và `renderTraceTable` $\rightarrow$ `TraceTruthTable` (`@lib/charts`) qua adapter chuẩn.

---

### Nhóm P1 — Luồng Cực đại, Cặp ghép Hai phía, Cây & DSU

#### 4. `FlowNetworkView`
- **Khai thác API `fastgraph`:** `computeMaxFlow`.
- **Vai trò:** Vẽ mạng luồng với nhãn `flow / capacity` trên từng cung, thanh tô tỷ lệ lưu lượng bên trong cung, làm nổi bật **đường tăng luồng (augmenting path)** theo từng bước và **lát cắt cực tiểu (min-cut)** chia đôi tập đỉnh $(S, T)$ khi kết thúc.

#### 5. `BipartiteGraphView`
- **Khai thác API `fastgraph`:** `solveBipartiteMatching`, `solveGraphCover`.
- **Vai trò:** Tự động dàn 2 cột đỉnh Trái ($U$) – Phải ($V$), làm nổi bật tập cạnh ghép cặp cực đại (`matching edges`) và đường mở (`augmenting path`) khi tìm ghép cặp.

#### 6. `TreeHierarchyView`
- **Khai thác API `fastgraph`:** `analyzeTree`, `createGraphFromPrufer`, `toPruferCode`, `analyzeTreeDecomposition`, `solveArborescence`.
- **Vai trò:** Dàn cây phân cấp từ gốc (Reingold-Tilford / layered layout), hỗ trợ đánh dấu **đường kính cây**, **trọng tâm (centroid)**, **tổ tiên chung gần nhất (LCA)**, hoặc hiển thị mã Prüfer tương ứng ở chân khung.

#### 7. `DisjointSetVisualizer`
- **Khai thác API `fastgraph`:** `DisjointSet`, `LinkCutTree`, `solveMST` (Kruskal).
- **Vai trò:** Hiển thị các cụm tập hợp rời nhau (các cây cha-con hoặc nhóm màu bao quanh), diễn hoạt thao tác `find(u)` (nén đường đi) và `union(u, v)` khi thuật toán Kruskal xét từng cạnh.

---

### Nhóm P2 — Thuật toán Nâng cao & Hình học Tổ hợp

#### 8. `TwoSatImplicationView`
- **Khai thác API `fastgraph`:** `solveTwoSat`, `analyzeConnectivity` (Tarjan SCC).
- **Vai trò:** Vẽ đồ thị kéo theo $(x_i, \neg x_i)$, khoanh vùng các **Thành phần liên thông mạnh (SCC)** theo thứ tự topo và tô màu chân trị `True / False` cho từng biến.

#### 9. `GridTilingBoard`
- **Khai thác API `fastgraph`:** `solveGridTiling`, `analyzeLatticePolygon`.
- **Vai trò:** Mở rộng trên nền `CombinatorialGrid` để diễn hoạt bài toán lát gạch (domino / tromino / pentomino) theo từng bước đặt mảnh ghép màu sắc phân biệt.

---

## 3. Nâng cấp Cầu nối Adapter (`src/adapters/jsCompute.tsx`)

Để lập trình viên chỉ cần gọi trực tiếp hàm của `fastgraph` rồi truyền thẳng vào component mà không phải viết helper tay:

1. `fromFastGraphEntity(graph, layoutMode?)` $\rightarrow$ chuyển `GraphEntity` của `fastgraph` sang `{ nodes, edges }` chuẩn cho `GraphCanvas`.
2. `fromFastGraphShortestPath(graph, pathResult)` $\rightarrow$ chuyển kết quả `dijkstra` / `bellmanFord` sang danh sách `steps` cho `GraphAlgorithmPlayer`.
3. `fromFastGraphMst(graph, mstResult)` $\rightarrow$ chuyển kết quả `solveMST` sang `steps` cho `GraphAlgorithmPlayer` + `DisjointSetVisualizer`.
4. `fromFastGraphMaxFlow(graph, flowResult)` $\rightarrow$ chuyển cung `(flow, capacity)` + min-cut sang props cho `FlowNetworkView`.
5. `fromFastGraphMatrix(matrixResult)` $\rightarrow$ chuyển đầu ra ma trận kề/trọng số sang `HeatmapMatrix` (`@lib/charts`).
6. `fromFastGraphTrace(traceResult)` $\rightarrow$ chuyển bảng vết thuật toán sang `TraceTruthTable` (`@lib/charts`).

---

## 4. Lộ trình triển khai đề xuất (3 Wave)

| Wave | Phạm vi | Mục tiêu chính |
| :--- | :--- | :--- |
| **Wave 1 (Nền tảng Đồ thị & Thuật toán)** | `GraphCanvas` + `GraphNode` + `GraphEdge`, `GraphAlgorithmPlayer`, `MinHeapQueueView` | Vẽ và diễn hoạt trọn vẹn BFS/DFS, Dijkstra, Bellman-Ford, Kruskal/Prim, Euler |
| **Wave 2 (Luồng, Cặp ghép, Cây & DSU)** | `FlowNetworkView`, `BipartiteGraphView`, `TreeHierarchyView`, `DisjointSetVisualizer` | Phủ trọn đề thi HSG Tin học & ICPC (MaxFlow, Matching, Cây, Prüfer, DSU) |
| **Wave 3 (Nâng cao & Cầu nối Adapter)** | `TwoSatImplicationView`, `GridTilingBoard`, bộ 6 hàm `fromFastGraph*` trong `jsCompute.tsx` | Kết nối 100% đầu ra `fastgraph` trực tiếp vào component mà không cần helper tay |
